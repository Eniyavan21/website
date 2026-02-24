import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  DollarSign,
  Activity,
  TrendingUp,
  Shield,
  BarChart3,
  Database,
  AlertTriangle,
  Zap,
  Cloud,
  Eye,
  Target,
  GitBranch,
  ScanEye,
  Tag,
  Layers,
  Siren,
  Globe,
  ChartNoAxesCombined
} from 'lucide-react';
import { Button } from '../components/Button';
import { StatCard } from '../components/Card';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// Helper function to get CSS variable value
const getCSSVariable = (variable: string) => {
  if (typeof window === 'undefined') return '';
  return getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
};

export function AstraFinPage() {
  const [email, setEmail] = useState('');
  const [chartColors, setChartColors] = useState({
    border: '#2A2F4A',
    text: '#AAB0C6',
    primary: '#6C5DD3',
    background: '#161A33',
    foreground: '#F7F8FA',
  });

  // Update chart colors when theme changes
  useEffect(() => {
    const updateColors = () => {
      setChartColors({
        border: getCSSVariable('--border') || '#2A2F4A',
        text: getCSSVariable('--muted-foreground') || '#AAB0C6',
        primary: getCSSVariable('--primary') || '#6C5DD3',
        background: getCSSVariable('--card') || '#161A33',
        foreground: getCSSVariable('--foreground') || '#F7F8FA',
      });
    };

    updateColors();

    // Listen for theme changes
    const observer = new MutationObserver(updateColors);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you! We'll contact you at ${email}`);
    setEmail('');
  };

  const costData = [
    { time: 'Mon', cost: 1800, budget: 2000 },
    { time: 'Tue', cost: 2200, budget: 2000 },
    { time: 'Wed', cost: 2600, budget: 2000 },
    { time: 'Thu', cost: 2400, budget: 2000 },
    { time: 'Fri', cost: 2847, budget: 2000 },
  ];

  const namespaceData = [
    { name: 'prod-ml', value: 45, color: '#6C5DD3' },
    { name: 'dev-gpu', value: 25, color: '#4F46E5' },
    { name: 'staging', value: 18, color: '#8E3FF2' },
    { name: 'others', value: 12, color: '#AAB0C6' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background"></div>

        {/* Animated Background */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-2 bg-primary/20 border border-primary rounded-full text-primary mb-8">
              AI Workload Intelligence Platform
            </div>

            <h1 className="text-foreground mb-6">
              AstraFin AI
            </h1>

            <p className="text-muted-foreground text-2xl mb-4 max-w-3xl mx-auto">
              AI is powerful. Uncontrolled AI is expensive.
            </p>

            <p className="text-muted-foreground text-xl mb-10 max-w-3xl mx-auto">
              Real-time visibility into GPU burn rates, model costs, and AI spending. Know what you're spending before finance does.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="#early-access">Request Early Access</Button>
              <Button variant="outline" href="#features">Explore Features</Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section with Stats */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-foreground mb-4">The AI Cost Crisis</h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
              Most enterprises discover their AI spending weeks after the damage is done. By then, budgets are blown and finance is asking questions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <StatCard
                label="GPU Burn Rate"
                value="$2,847/hr"
                trend="↑ 23% today"
                color="#FF5B5B"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <StatCard
                label="Inference Cost"
                value="$0.42"
                trend="Per 1K requests"
                color="#6C5DD3"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <StatCard
                label="Anomaly Alerts"
                value="3 Active"
                trend="Requires attention"
                color="#FF5B5B"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 p-8 bg-gradient-to-br from-card to-background border border-border rounded-xl"
          >
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-[#FF5B5B] text-4xl font-bold mb-2">78%</div>
                <div className="text-muted-foreground">of AI projects exceed budget</div>
              </div>
              <div>
                <div className="text-primary text-4xl font-bold mb-2">14 days</div>
                <div className="text-muted-foreground">average delay in cost visibility</div>
              </div>
              <div>
                <div className="text-[#8E3FF2] text-4xl font-bold mb-2">3.2x</div>
                <div className="text-muted-foreground">unplanned GPU cost overruns</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-foreground mb-4">Complete AI Cost Intelligence</h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
              Everything you need to control AI spending before it controls your budget
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <ScanEye size={40} />,
                title: 'Real-time GPU visibility',
                description: 'Live tracking of GPU utilization, costs, and performance across all clusters.',
              },
              {
                icon: <Tag size={40} />,
                title: 'Model-level cost tracking',
                description: 'Know exactly how much each AI model costs to train and run in production.',
              },
              {
                icon: <Layers size={40} />,
                title: 'Kubernetes allocation',
                description: 'Namespace-level spend breakdown with team and project attribution.',
              },
              {
                icon: <Siren size={40} />,
                title: 'Predictive anomaly detection',
                description: 'AI-powered alerts catch cost spikes before they become budget disasters.',
              },
              {
                icon: <ChartNoAxesCombined size={40} />,
                title: 'AI cost forecasting',
                description: 'Predict future spending based on workload trends and usage patterns.',
              },
              {
                icon: <Globe size={40} />,
                title: 'Multi-cloud roadmap',
                description: 'Unified cost view across AWS, Azure, GCP, and hybrid environments.',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-card border border-border rounded-xl hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="text-primary mb-4">{feature.icon}</div>
                <h3 className="text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Dashboard Showcase */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-foreground mb-4">See Everything in One Place</h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
              Real-time dashboard that gives your team complete visibility into AI costs
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-card to-background border-2 border-border rounded-2xl p-8 shadow-2xl"
          >
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
              <div>
                <h3 className="text-foreground mb-1">AI Workload Dashboard</h3>
                <p className="text-muted-foreground text-sm">Real-time cost intelligence</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="px-4 py-2 bg-[#22C55E]/20 border border-[#22C55E] rounded-lg text-[#22C55E] text-sm">
                  ● Live
                </div>
                <select className="px-4 py-2 bg-input-background border border-border rounded-lg text-muted-foreground text-sm">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>This month</option>
                </select>
              </div>
            </div>

            {/* Top Stats */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="p-6 bg-background border border-border rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground text-sm">Total Spend</span>
                  <DollarSign className="text-primary" size={20} />
                </div>
                <div className="text-foreground text-3xl font-bold mb-1">$48.2K</div>
                <div className="text-[#FF5B5B] text-sm">↑ 18% vs last week</div>
              </div>

              <div className="p-6 bg-background border border-border rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground text-sm">GPU Burn Rate</span>
                  <Activity className="text-[#FF5B5B]" size={20} />
                </div>
                <div className="text-foreground text-3xl font-bold mb-1">$2.8K/hr</div>
                <div className="text-[#FF5B5B] text-sm">Above budget</div>
              </div>

              <div className="p-6 bg-background border border-border rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground text-sm">Active Models</span>
                  <Zap className="text-[#4F46E5]" size={20} />
                </div>
                <div className="text-foreground text-3xl font-bold mb-1">24</div>
                <div className="text-[#22C55E] text-sm">6 optimized</div>
              </div>

              <div className="p-6 bg-background border border-border rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground text-sm">Forecast</span>
                  <TrendingUp className="text-[#8E3FF2]" size={20} />
                </div>
                <div className="text-foreground text-3xl font-bold mb-1">$156K</div>
                <div className="text-muted-foreground text-sm">This month</div>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              {/* Cost Trend Chart */}
              <div className="p-6 bg-background border border-border rounded-xl">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-foreground">Cost Trend vs Budget</h4>
                  <BarChart3 className="text-primary" size={20} />
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={costData}>
                    <defs>
                      <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6C5DD3" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6C5DD3" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={chartColors.border} />
                    <XAxis dataKey="time" stroke={chartColors.text} style={{ fontSize: 12 }} />
                    <YAxis stroke={chartColors.text} style={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: chartColors.background,
                        border: `1px solid ${chartColors.border}`,
                        borderRadius: '8px',
                        color: chartColors.foreground
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="budget"
                      stroke={chartColors.text}
                      fill="transparent"
                      strokeDasharray="5 5"
                      strokeWidth={2}
                    />
                    <Area
                      type="monotone"
                      dataKey="cost"
                      stroke={chartColors.primary}
                      fill="url(#costGradient)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Namespace Breakdown */}
              <div className="p-6 bg-background border border-border rounded-xl">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-foreground">Namespace Spend</h4>
                  <Database className="text-[#4F46E5]" size={20} />
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex-1">
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={namespaceData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {namespaceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: chartColors.background,
                            border: `1px solid ${chartColors.border}`,
                            borderRadius: '8px',
                            color: chartColors.foreground
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-3">
                    {namespaceData.map((item) => (
                      <div key={item.name} className="flex items-center gap-3">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <div>
                          <div className="text-foreground text-sm">{item.name}</div>
                          <div className="text-muted-foreground text-xs">{item.value}%</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Alerts Section */}
            <div className="space-y-4">
              <h4 className="text-foreground mb-4">Active Alerts</h4>

              <div className="p-4 bg-[#FF5B5B]/10 border border-[#FF5B5B]/30 rounded-lg flex items-start gap-4">
                <AlertTriangle className="text-[#FF5B5B] flex-shrink-0" size={24} />
                <div className="flex-1">
                  <div className="text-[#FF5B5B] font-semibold mb-1">Critical: GPU-3A Cluster Overspend</div>
                  <div className="text-muted-foreground text-sm mb-2">
                    Current burn rate of $3.2K/hr exceeds budget threshold by 42%. Projected monthly overage: $48K
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>prod-ml namespace</span>
                    <span>•</span>
                    <span>Triggered 2h ago</span>
                  </div>
                </div>
                <button className="px-4 py-2 bg-[#FF5B5B] text-white rounded-lg hover:bg-[#FF5B5B]/80 transition-colors text-sm">
                  Investigate
                </button>
              </div>

              <div className="p-4 bg-[#8E3FF2]/10 border border-[#8E3FF2]/30 rounded-lg flex items-start gap-4">
                <Activity className="text-[#8E3FF2] flex-shrink-0" size={24} />
                <div className="flex-1">
                  <div className="text-[#8E3FF2] font-semibold mb-1">Warning: Inference Cost Spike</div>
                  <div className="text-muted-foreground text-sm mb-2">
                    Model "gpt-4-turbo-qa" inference costs increased 28% in last 6 hours. Review usage patterns.
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>staging namespace</span>
                    <span>•</span>
                    <span>Triggered 45m ago</span>
                  </div>
                </div>
                <button className="px-4 py-2 bg-[#8E3FF2] text-white rounded-lg hover:bg-[#8E3FF2]/80 transition-colors text-sm">
                  Review
                </button>
              </div>

              <div className="p-4 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-lg flex items-start gap-4">
                <Target className="text-[#22C55E] flex-shrink-0" size={24} />
                <div className="flex-1">
                  <div className="text-[#22C55E] font-semibold mb-1">Success: Optimization Applied</div>
                  <div className="text-muted-foreground text-sm mb-2">
                    GPU utilization improved 15% after batch size optimization. Cost savings: $2.4K/week projected.
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>dev-gpu namespace</span>
                    <span>•</span>
                    <span>3h ago</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Early Access Section */}
      <section id="early-access" className="py-24 lg:py-32 bg-gradient-to-b from-background to-card relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/20 to-[#8E3FF2]/20 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-foreground mb-6">Join the Early Access Program</h2>
            <p className="text-muted-foreground text-xl mb-10">
              AstraFin AI is currently in private beta. Request early access to get complete visibility into your AI costs before your next budget review.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-8">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@company.com"
                required
                className="flex-1 px-6 py-4 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-[#4F46E5] to-[#8E3FF2] text-white rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all hover:scale-105"
              >
                Request Access
              </button>
            </form>

            <p className="text-muted-foreground text-sm">
              Priority access for enterprises running production AI workloads on AWS, Azure, or GCP
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Recap */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-foreground mb-4">Built for Production AI Teams</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[#4F46E5] to-[#6C5DD3] rounded-full flex items-center justify-center">
                <Shield className="text-white" size={28} />
              </div>
              <h3 className="text-foreground mb-3">Engineering Teams</h3>
              <p className="text-muted-foreground">
                Real-time visibility into infrastructure costs, GPU utilization, and model performance
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[#6C5DD3] to-[#8E3FF2] rounded-full flex items-center justify-center">
                <DollarSign className="text-white" size={28} />
              </div>
              <h3 className="text-foreground mb-3">Finance Teams</h3>
              <p className="text-muted-foreground">
                Budget tracking, forecasting, and alerts that prevent overspend before month-end
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-[#8E3FF2] to-[#FF5B5B] rounded-full flex items-center justify-center">
                <Target className="text-white" size={28} />
              </div>
              <h3 className="text-foreground mb-3">Leadership</h3>
              <p className="text-muted-foreground">
                Strategic insights into AI ROI, cost efficiency, and infrastructure investment
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-foreground mb-6">Stop Discovering Costs. Start Controlling Them.</h2>
            <p className="text-muted-foreground text-xl mb-10 max-w-3xl mx-auto">
              AstraFin AI gives you the visibility and control you need to run AI at scale without budget surprises.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="#early-access">Request Early Access</Button>
              <Button variant="outline" href="/">Explore Our Services</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}