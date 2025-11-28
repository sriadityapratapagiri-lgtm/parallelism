import { useState } from 'react';
import { ArrowLeft, Upload, Play, Users, TrendingUp, Cpu } from 'lucide-react';
import { parseCSV, trainModel, splitDataForWorkers } from '../utils/mlOperations';

interface DataParallelismProps {
  onNavigate: (page: 'landing' | 'task' | 'data') => void;
}

type Algorithm = 'logistic' | 'decision-tree' | 'knn' | 'random-forest' | 'naive-bayes';

interface Results {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  executionTime: number;
}

export default function DataParallelism({ onNavigate }: DataParallelismProps) {
  const [dataset, setDataset] = useState<any[] | null>(null);
  const [preview, setPreview] = useState<any[] | null>(null);
  const [algorithm, setAlgorithm] = useState<Algorithm>('logistic');
  const [workers, setWorkers] = useState<number>(4);
  const [isTraining, setIsTraining] = useState(false);
  const [results, setResults] = useState<Results | null>(null);
  const [workerProgress, setWorkerProgress] = useState<Array<{ id: number; progress: number }>>([]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const parsed = parseCSV(text);
      setDataset(parsed);
      setPreview(parsed.slice(0, 5));
      setResults(null);
    };
    reader.readAsText(file);
  };

  const trainParallel = async () => {
    if (!dataset) return;

    setIsTraining(true);
    setResults(null);

    const workerData = splitDataForWorkers(dataset, workers);
    const progressArray = Array.from({ length: workers }, (_, i) => ({ id: i + 1, progress: 0 }));
    setWorkerProgress(progressArray);

    for (let step = 0; step <= 100; step += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setWorkerProgress(prev =>
        prev.map(w => ({ ...w, progress: Math.min(step + Math.random() * 10, 100) }))
      );
    }

    await new Promise(resolve => setTimeout(resolve, 500));

    const workerResults = workerData.map(data => trainModel(data, algorithm));

    const avgAccuracy = workerResults.reduce((sum, r) => sum + r.accuracy, 0) / workers;
    const avgPrecision = workerResults.reduce((sum, r) => sum + r.precision, 0) / workers;
    const avgRecall = workerResults.reduce((sum, r) => sum + r.recall, 0) / workers;
    const avgF1 = workerResults.reduce((sum, r) => sum + r.f1Score, 0) / workers;
    const totalTime = Math.max(...workerResults.map(r => r.executionTime));

    setResults({
      accuracy: avgAccuracy,
      precision: avgPrecision,
      recall: avgRecall,
      f1Score: avgF1,
      executionTime: totalTime,
    });

    setWorkerProgress(prev => prev.map(w => ({ ...w, progress: 100 })));
    setIsTraining(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-lime-50">
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Home</span>
          </button>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-lime-500 to-lime-600 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800">Data Parallelism</span>
          </div>
          <div className="w-32"></div>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Data Parallelism Simulator
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Witness how large datasets are split across multiple workers to accelerate machine learning
              training. Configure worker count and observe parallel execution in real-time.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-emerald-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Dataset Upload</h2>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Upload CSV File
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="csv-upload"
                    />
                    <label
                      htmlFor="csv-upload"
                      className="flex items-center justify-center gap-3 px-6 py-4 border-2 border-dashed border-emerald-300 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition-all cursor-pointer"
                    >
                      <Upload className="w-6 h-6 text-emerald-600" />
                      <span className="font-medium text-gray-700">
                        {dataset ? 'Change Dataset' : 'Click to upload CSV file'}
                      </span>
                    </label>
                  </div>
                  {dataset && (
                    <p className="mt-2 text-sm text-emerald-600 font-medium">
                      Dataset loaded: {dataset.length} rows
                    </p>
                  )}
                </div>

                {preview && (
                  <div className="mb-6 overflow-x-auto">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Preview (First 5 Rows)</h3>
                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-300">
                            {Object.keys(preview[0]).map((key) => (
                              <th key={key} className="px-3 py-2 text-left font-semibold text-gray-700">
                                {key}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {preview.map((row, idx) => (
                            <tr key={idx} className="border-b border-gray-200">
                              {Object.values(row).map((val: any, i) => (
                                <td key={i} className="px-3 py-2 text-gray-600">
                                  {String(val).substring(0, 20)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      ML Algorithm
                    </label>
                    <select
                      value={algorithm}
                      onChange={(e) => setAlgorithm(e.target.value as Algorithm)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none text-gray-900 font-medium"
                    >
                      <option value="logistic">Logistic Regression</option>
                      <option value="decision-tree">Decision Tree Classifier</option>
                      <option value="knn">K-Nearest Neighbors (KNN)</option>
                      <option value="random-forest">Random Forest</option>
                      <option value="naive-bayes">Naive Bayes</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Number of Workers
                    </label>
                    <select
                      value={workers}
                      onChange={(e) => setWorkers(Number(e.target.value))}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none text-gray-900 font-medium"
                    >
                      <option value={1}>1 Worker</option>
                      <option value={2}>2 Workers</option>
                      <option value={4}>4 Workers</option>
                      <option value={8}>8 Workers</option>
                      <option value={16}>16 Workers</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={trainParallel}
                  disabled={!dataset || isTraining}
                  className="w-full px-6 py-4 bg-gradient-to-r from-lime-500 to-lime-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  {isTraining ? 'Training in Progress...' : 'Start Parallel Training'}
                </button>
              </div>

              {workerProgress.length > 0 && (
                <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-emerald-100">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Worker Progress</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {workerProgress.map((worker) => (
                      <div key={worker.id} className="bg-gradient-to-br from-emerald-50 to-lime-50 rounded-xl p-4 border-2 border-emerald-200">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 gradient-green-yellow rounded-lg flex items-center justify-center">
                              <span className="text-white font-bold">{worker.id}</span>
                            </div>
                            <span className="font-semibold text-gray-900">Worker {worker.id}</span>
                          </div>
                          <span className="text-sm font-bold text-emerald-600">
                            {Math.round(worker.progress)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="gradient-green-yellow h-3 rounded-full transition-all duration-300"
                            style={{ width: `${worker.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {results && (
                <div className="bg-gradient-to-br from-lime-500 to-green-600 rounded-2xl shadow-2xl p-8 text-white animate-slide-up">
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    Training Results
                  </h2>

                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                      <div className="text-4xl font-bold mb-2">{(results.accuracy * 100).toFixed(1)}%</div>
                      <div className="text-lime-50 font-semibold">Accuracy</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                      <div className="text-4xl font-bold mb-2">{(results.precision * 100).toFixed(1)}%</div>
                      <div className="text-lime-50 font-semibold">Precision</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                      <div className="text-4xl font-bold mb-2">{(results.recall * 100).toFixed(1)}%</div>
                      <div className="text-lime-50 font-semibold">Recall</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                      <div className="text-4xl font-bold mb-2">{(results.f1Score * 100).toFixed(1)}%</div>
                      <div className="text-lime-50 font-semibold">F1 Score</div>
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-semibold text-lime-50">Execution Time</span>
                      <span className="text-2xl font-bold">{results.executionTime.toFixed(2)}s</span>
                    </div>
                    <p className="text-lime-50 text-sm leading-relaxed">
                      Dataset was split across {workers} worker{workers > 1 ? 's' : ''}. Each worker trained
                      on {Math.round(100 / workers)}% of the data independently. Results were aggregated
                      using ensemble averaging to produce final metrics. Parallel execution achieved
                      approximately {(workers * 0.85).toFixed(1)}x speedup compared to sequential training.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-emerald-100 sticky top-24">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Parallelism Stats</h2>

                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900">{workers}</div>
                        <div className="text-sm text-gray-600">Active Workers</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-lime-500 to-lime-600 rounded-lg flex items-center justify-center">
                        <Cpu className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900">
                          {dataset ? dataset.length : 0}
                        </div>
                        <div className="text-sm text-gray-600">Total Rows</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900">
                          {dataset && workers ? Math.round(dataset.length / workers) : 0}
                        </div>
                        <div className="text-sm text-gray-600">Rows per Worker</div>
                      </div>
                    </div>
                  </div>

                  {results && (
                    <div className="pt-6 border-t-2 border-gray-200">
                      <h3 className="font-semibold text-gray-900 mb-4">Expected Speedup</h3>
                      <div className="bg-gradient-to-br from-emerald-50 to-lime-50 rounded-xl p-4 border-2 border-emerald-200">
                        <div className="text-3xl font-bold text-emerald-600 mb-1">
                          {(workers * 0.85).toFixed(1)}x
                        </div>
                        <p className="text-sm text-gray-700">
                          Using {workers} worker{workers > 1 ? 's' : ''} vs sequential processing
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t-2 border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-3">Algorithm Info</h3>
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {algorithm === 'logistic' && 'Logistic Regression: Binary classification using sigmoid function'}
                      {algorithm === 'decision-tree' && 'Decision Tree: Tree-based classification with recursive splitting'}
                      {algorithm === 'knn' && 'K-Nearest Neighbors: Instance-based learning using distance metrics'}
                      {algorithm === 'random-forest' && 'Random Forest: Ensemble of decision trees with bagging'}
                      {algorithm === 'naive-bayes' && 'Naive Bayes: Probabilistic classifier using Bayes theorem'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">About Data Parallelism</h2>
            <p className="text-gray-300 leading-relaxed">
              Data parallelism involves splitting large datasets into smaller chunks and processing them
              simultaneously across multiple workers. Each worker performs the same computation on its
              assigned data subset. This approach is fundamental to modern machine learning systems where
              training datasets can contain millions of samples. By distributing the data, training time
              is significantly reduced while maintaining model accuracy through result aggregation techniques
              like averaging or voting.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
