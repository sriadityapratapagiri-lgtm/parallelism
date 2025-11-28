import { Cpu, Zap, TrendingUp, Users, Code, BarChart3, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: 'landing' | 'task' | 'data') => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-lime-50">
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-green-yellow rounded-lg flex items-center justify-center">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-800">Parallel Engine</span>
          </div>
          <div className="flex gap-6">
            <button className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">
              About
            </button>
            <button className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">
              Features
            </button>
            <button className="text-gray-600 hover:text-emerald-600 transition-colors font-medium">
              Contact
            </button>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h1 className="text-6xl font-bold text-gray-900 leading-tight mb-6">
                Parallel Engine
                <span className="block text-gray-900">
                  Task & Data Parallelism
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Experience the power of parallel computing through interactive visual demonstrations.
                Watch how modern operating systems leverage task and data parallelism to achieve
                unprecedented performance gains.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => onNavigate('task')}
                  className="group px-8 py-4 gradient-green-yellow text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
                >
                  Explore Task Parallelism
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => onNavigate('data')}
                  className="group px-8 py-4 bg-white text-emerald-600 font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 border-2 border-emerald-200 flex items-center gap-2"
                >
                  Explore Data Parallelism
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute top-10 left-10 w-32 h-32 bg-emerald-200 rounded-3xl transform rotate-12 animate-float"></div>
              <div className="absolute bottom-20 right-10 w-24 h-24 bg-lime-300 rounded-2xl transform -rotate-12 animate-float" style={{ animationDelay: '1s' }}></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-emerald-100">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl p-6 text-white">
                    <Cpu className="w-8 h-8 mb-3" />
                    <div className="text-3xl font-bold mb-1">8x</div>
                    <div className="text-sm opacity-90">Faster Processing</div>
                  </div>
                  <div className="bg-gradient-to-br from-lime-400 to-lime-600 rounded-xl p-6 text-white">
                    <Zap className="w-8 h-8 mb-3" />
                    <div className="text-3xl font-bold mb-1">99%</div>
                    <div className="text-sm opacity-90">Efficiency</div>
                  </div>
                  <div className="bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl p-6 text-white">
                    <TrendingUp className="w-8 h-8 mb-3" />
                    <div className="text-3xl font-bold mb-1">16</div>
                    <div className="text-sm opacity-90">Parallel Workers</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-xl p-6 text-white">
                    <Users className="w-8 h-8 mb-3" />
                    <div className="text-3xl font-bold mb-1">Real</div>
                    <div className="text-sm opacity-90">Time Results</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Experience parallelism through interactive demonstrations</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border-2 border-emerald-200 hover:border-emerald-400">
              <div className="w-16 h-16 gradient-green-yellow rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Code className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Task Parallelism</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Distribute different computational tasks across multiple processors simultaneously.
                Watch as matrix operations are broken down and executed in parallel threads,
                demonstrating real OS-level task distribution.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2"></div>
                  <span>Independent task execution across CPU cores</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2"></div>
                  <span>Matrix multiplication and inversion in parallel</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2"></div>
                  <span>Visual thread execution monitoring</span>
                </li>
              </ul>
            </div>

            <div className="group bg-gradient-to-br from-lime-50 to-lime-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border-2 border-lime-200 hover:border-lime-400">
              <div className="w-16 h-16 bg-gradient-to-br from-lime-500 to-lime-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Data Parallelism</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Split large datasets across multiple workers to process them simultaneously.
                Run machine learning algorithms with configurable worker counts and observe
                how data distribution accelerates computation.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-lime-500 rounded-full mt-2"></div>
                  <span>Dataset partitioning across multiple workers</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-lime-500 rounded-full mt-2"></div>
                  <span>5 ML algorithms with parallel training</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-lime-500 rounded-full mt-2"></div>
                  <span>Real-time performance metrics</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-br from-emerald-600 to-lime-600">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Parallelism Matters</h2>
            <p className="text-xl text-emerald-50">The future of computing is parallel</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-5xl font-bold text-white mb-2">10x</div>
              <div className="text-emerald-100 font-semibold mb-3">Execution Speed</div>
              <p className="text-emerald-50">
                Parallel processing can achieve up to 10x speedup compared to sequential execution
                on modern multi-core processors.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-5xl font-bold text-white mb-2">$2.4T</div>
              <div className="text-emerald-100 font-semibold mb-3">Market Value</div>
              <p className="text-emerald-50">
                The global parallel computing market is projected to reach $2.4 trillion by 2030,
                driven by AI and big data applications.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-5xl font-bold text-white mb-2">95%</div>
              <div className="text-emerald-100 font-semibold mb-3">ML Workloads</div>
              <p className="text-emerald-50">
                Over 95% of modern machine learning frameworks leverage data parallelism
                for training large-scale models.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-12 border-4 border-emerald-100">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Investor Pitch</h2>
              <p className="text-xl text-gray-600">Building the future of parallel computing education</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">The Problem</h3>
                <p className="text-gray-700 leading-relaxed">
                  Computer science students and developers struggle to understand parallel computing
                  concepts due to lack of interactive, visual learning tools. Traditional textbooks
                  and static diagrams fail to convey the dynamic nature of parallel execution.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Solution</h3>
                <p className="text-gray-700 leading-relaxed">
                  Parallel Engine provides an interactive, browser-based platform that visualizes
                  task and data parallelism in real-time. Users can experiment with different
                  workloads and worker configurations to understand performance characteristics.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-lime-50 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What Makes Us Unique</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex gap-3">
                  <div className="w-8 h-8 gradient-green-yellow rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Real-Time Visualization</div>
                    <p className="text-gray-700 text-sm">Watch parallel execution happen in real-time with animated worker threads</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 gradient-green-yellow rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Code className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Hands-On Learning</div>
                    <p className="text-gray-700 text-sm">Interactive demos with customizable parameters and real computations</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 gradient-green-yellow rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Performance Metrics</div>
                    <p className="text-gray-700 text-sm">Detailed analytics showing speedup, efficiency, and scalability</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 gradient-green-yellow rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Production ML</div>
                    <p className="text-gray-700 text-sm">Real machine learning algorithms demonstrating practical applications</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Roadmap</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 gradient-emerald rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">Q1</div>
                  <div>
                    <div className="font-semibold text-gray-900">MVP Launch</div>
                    <p className="text-gray-600 text-sm">Core task and data parallelism demonstrations</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-lime-500 to-lime-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">Q2</div>
                  <div>
                    <div className="font-semibold text-gray-900">Educational Platform</div>
                    <p className="text-gray-600 text-sm">Structured courses, tutorials, and assessment tools</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">Q3</div>
                  <div>
                    <div className="font-semibold text-gray-900">Enterprise Features</div>
                    <p className="text-gray-600 text-sm">Team accounts, analytics dashboard, custom workloads</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">Q4</div>
                  <div>
                    <div className="font-semibold text-gray-900">Global Expansion</div>
                    <p className="text-gray-600 text-sm">Multi-language support, university partnerships</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 gradient-green-yellow rounded-lg flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">Parallel Engine</span>
              </div>
              <p className="text-gray-400 text-sm">
                Revolutionizing parallel computing education through interactive visualization.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button className="hover:text-white transition-colors">Features</button></li>
                <li><button className="hover:text-white transition-colors">Pricing</button></li>
                <li><button className="hover:text-white transition-colors">Documentation</button></li>
                <li><button className="hover:text-white transition-colors">Tutorials</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button className="hover:text-white transition-colors">About</button></li>
                <li><button className="hover:text-white transition-colors">Blog</button></li>
                <li><button className="hover:text-white transition-colors">Careers</button></li>
                <li><button className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button className="hover:text-white transition-colors">Twitter</button></li>
                <li><button className="hover:text-white transition-colors">LinkedIn</button></li>
                <li><button className="hover:text-white transition-colors">GitHub</button></li>
                <li><button className="hover:text-white transition-colors">Discord</button></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Parallel Engine. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
