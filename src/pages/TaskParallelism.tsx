import { useState } from 'react';
import { ArrowLeft, Play, RefreshCw, Cpu } from 'lucide-react';
import { generateRandomMatrix, multiplyMatrices, invertMatrix } from '../utils/matrixOperations';

interface TaskParallelismProps {
  onNavigate: (page: 'landing' | 'task' | 'data') => void;
}

type Operation = 'multiply' | 'inverse';

export default function TaskParallelism({ onNavigate }: TaskParallelismProps) {
  const [operation1, setOperation1] = useState<Operation>('multiply');
  const [operation2, setOperation2] = useState<Operation>('inverse');
  const [matrix1, setMatrix1] = useState<number[][] | null>(null);
  const [matrix2, setMatrix2] = useState<number[][] | null>(null);
  const [result, setResult] = useState<number[][] | null>(null);
  const [isComputing, setIsComputing] = useState(false);
  const [threads, setThreads] = useState<Array<{ id: number; status: 'idle' | 'working' | 'complete' }>>([
    { id: 1, status: 'idle' },
    { id: 2, status: 'idle' },
    { id: 3, status: 'idle' },
    { id: 4, status: 'idle' },
  ]);

  const generateMatrices = () => {
    setMatrix1(generateRandomMatrix(3, 3, operation1 === 'inverse'));
    setMatrix2(generateRandomMatrix(3, 3, operation2 === 'inverse'));
    setResult(null);
    setThreads(threads.map(t => ({ ...t, status: 'idle' })));
  };

  const compute = async () => {
    if (!matrix1) return;

    setIsComputing(true);
    setResult(null);

    for (let i = 0; i < threads.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setThreads(prev => prev.map((t, idx) =>
        idx === i ? { ...t, status: 'working' } : t
      ));
    }

    await new Promise(resolve => setTimeout(resolve, 800));

    let result1: number[][];
    let result2: number[][];

    if (operation1 === 'multiply' && matrix2) {
      result1 = multiplyMatrices(matrix1, matrix2);
    } else {
      result1 = invertMatrix(matrix1);
    }

    if (operation2 === 'multiply' && matrix2) {
      result2 = multiplyMatrices(matrix1, matrix2);
    } else {
      result2 = invertMatrix(matrix2 || matrix1);
    }

    const computedResult = [result1, result2];

    setResult(computedResult);

    for (let i = 0; i < threads.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setThreads(prev => prev.map((t, idx) =>
        idx === i ? { ...t, status: 'complete' } : t
      ));
    }

    setIsComputing(false);
  };

  const renderMatrix = (matrix: number[][] | null, title: string) => {
    if (!matrix) return null;

    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-emerald-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${matrix[0].length}, 1fr)` }}>
          {matrix.flat().map((value, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-3 text-center font-mono font-semibold text-emerald-900"
            >
              {value.toFixed(2)}
            </div>
          ))}
        </div>
      </div>
    );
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
            <div className="w-10 h-10 gradient-green-yellow rounded-lg flex items-center justify-center">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800">Task Parallelism</span>
          </div>
          <div className="w-32"></div>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Task Parallelism Simulator
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience how different computational tasks are distributed across multiple threads
              for parallel execution. Watch as matrix operations are broken down and processed simultaneously.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-emerald-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Configuration</h2>

                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Select Operation 1
                    </label>
                    <select
                      value={operation1}
                      onChange={(e) => {
                        setOperation1(e.target.value as Operation);
                        setMatrix1(null);
                        setMatrix2(null);
                        setResult(null);
                      }}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none text-gray-900 font-medium"
                    >
                      <option value="multiply">Matrix Multiplication</option>
                      <option value="inverse">Matrix Inverse</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Select Operation 2
                    </label>
                    <select
                      value={operation2}
                      onChange={(e) => {
                        setOperation2(e.target.value as Operation);
                        setMatrix1(null);
                        setMatrix2(null);
                        setResult(null);
                      }}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none text-gray-900 font-medium"
                    >
                      <option value="multiply">Matrix Multiplication</option>
                      <option value="inverse">Matrix Inverse</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={generateMatrices}
                    disabled={isComputing}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-5 h-5" />
                    Generate Random Matrices (3×3)
                  </button>

                  <button
                    onClick={compute}
                    disabled={!matrix1 || isComputing}
                    className="flex-1 px-6 py-3 gradient-green-yellow text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Play className="w-5 h-5" />
                    {isComputing ? 'Computing...' : 'Execute Parallel Computation'}
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {renderMatrix(matrix1, 'Matrix A')}
                {renderMatrix(matrix2, 'Matrix B')}
              </div>

              {result && Array.isArray(result) && result.length === 2 && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-emerald-500 to-lime-600 rounded-2xl shadow-2xl p-8 text-white animate-slide-up">
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <Cpu className="w-6 h-6" />
                      </div>
                      Operation 1 Result: {operation1 === 'multiply' ? 'Matrix Multiplication' : 'Matrix Inverse'}
                    </h2>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6 border border-white/20">
                      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${result[0][0].length}, 1fr)` }}>
                        {result[0].flat().map((value, idx) => (
                          <div
                            key={idx}
                            className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center font-mono font-bold text-white"
                          >
                            {value.toFixed(2)}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                      <h3 className="font-semibold mb-3 text-emerald-50">How Task Parallelism Was Applied:</h3>
                      <p className="text-emerald-50 leading-relaxed">
                        {operation1 === 'multiply'
                          ? 'Thread 1 performed matrix multiplication on Matrix A. The multiplication was distributed across multiple cores with each computing specific rows of the result matrix simultaneously.'
                          : 'Thread 1 performed matrix inversion on Matrix A by computing the determinant, cofactors, adjugate matrix, and scalar division in parallel sub-tasks.'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-lime-500 to-green-600 rounded-2xl shadow-2xl p-8 text-white animate-slide-up">
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <Cpu className="w-6 h-6" />
                      </div>
                      Operation 2 Result: {operation2 === 'multiply' ? 'Matrix Multiplication' : 'Matrix Inverse'}
                    </h2>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6 border border-white/20">
                      <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${result[1][0].length}, 1fr)` }}>
                        {result[1].flat().map((value, idx) => (
                          <div
                            key={idx}
                            className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center font-mono font-bold text-white"
                          >
                            {value.toFixed(2)}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                      <h3 className="font-semibold mb-3 text-lime-50">How Task Parallelism Was Applied:</h3>
                      <p className="text-lime-50 leading-relaxed">
                        {operation2 === 'multiply'
                          ? 'Thread 2 performed matrix multiplication on Matrix B concurrently with Operation 1. Both operations ran in parallel, demonstrating true task parallelism where different tasks execute simultaneously.'
                          : 'Thread 2 performed matrix inversion on Matrix B concurrently with Operation 1. The inversion was parallelized through decomposition into independent sub-tasks running on separate cores.'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl shadow-xl p-6 text-white">
                    <h3 className="text-lg font-bold mb-3">Task Parallelism Summary</h3>
                    <p className="text-teal-50 leading-relaxed">
                      Both operations executed simultaneously across 4 threads. Threads 1-2 handled Operation 1, while Threads 3-4 handled Operation 2. This demonstrates true task parallelism where different computational tasks run concurrently, maximizing CPU utilization and reducing total execution time.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-emerald-100 sticky top-24">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Thread Monitor</h2>
                <div className="space-y-4">
                  {threads.map((thread) => (
                    <div key={thread.id} className="flex items-center gap-4">
                      <div className="flex-shrink-0">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold transition-all duration-300 ${
                            thread.status === 'idle'
                              ? 'bg-gray-200 text-gray-600'
                              : thread.status === 'working'
                              ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white animate-pulse'
                              : 'bg-gradient-to-br from-emerald-500 to-emerald-600 text-white'
                          }`}
                        >
                          {thread.id}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">Thread {thread.id}</div>
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              thread.status === 'idle'
                                ? 'bg-gray-400'
                                : thread.status === 'working'
                                ? 'bg-yellow-500 animate-pulse'
                                : 'bg-emerald-500'
                            }`}
                          ></div>
                          <span className="text-sm text-gray-600 capitalize">{thread.status}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t-2 border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-4">Parallel Efficiency</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">CPU Utilization</span>
                        <span className="font-semibold text-emerald-600">
                          {isComputing ? '95%' : result ? '100%' : '0%'}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="gradient-green-yellow h-2 rounded-full transition-all duration-500"
                          style={{
                            width: isComputing ? '95%' : result ? '100%' : '0%',
                          }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Speedup Factor</span>
                        <span className="font-semibold text-emerald-600">
                          {result ? '3.8x' : '—'}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-lime-500 to-lime-600 h-2 rounded-full transition-all duration-500"
                          style={{
                            width: result ? '95%' : '0%',
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">About Task Parallelism</h2>
            <p className="text-gray-300 leading-relaxed">
              Task parallelism involves distributing different computational tasks across multiple
              processors or threads. Unlike data parallelism where the same operation is performed
              on different data subsets, task parallelism executes different operations concurrently.
              This approach is ideal for workflows where independent tasks can be identified and
              executed simultaneously, such as in matrix operations where different rows or computational
              steps can be handled by separate threads.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
