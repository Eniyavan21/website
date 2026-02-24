import { motion } from 'motion/react';
import {
  Wallet,
  ServerCrash,
  ShieldAlert,
  EyeOff,
  Cpu,
  Bot,
  ChartLine,
  CheckCircle2,
  ArrowRight,
  Cloud,
  Database,
  GitBranch,
  Shield,
  Activity,
  Phone,
  Zap,
  TrendingUp,
  BarChart3,
  DollarSign,
  Sparkles,
  Code,
  Lock,
  Gauge
} from 'lucide-react';
import { Button } from '../components/Button';

import { PillarCard } from '../components/Card';
import { FeatureCard } from '../components/Card';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { useEffect, useState } from 'react';

// Particle positions
const particles = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
}));

// Helper function to get CSS variable value
const getCSSVariable = (variable: string) => {
  if (typeof window === 'undefined') return '';
  return getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
};

export function HomePage() {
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

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-0 overflow-hidden bg-background">
        {/* Background Gradient - only visible in dark mode */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background dark:from-[#0D0F22] dark:via-[#161A33] dark:to-[#0D0F22]"></div>

        {/* Animated Background Mesh */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-primary/20 rounded-full blur-[100px] opacity-20 dark:opacity-10"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-[40%] -right-[10%] w-[60vw] h-[60vw] bg-purple-500/20 rounded-full blur-[100px] opacity-20 dark:opacity-10"
            animate={{
              x: [0, -50, 0],
              y: [0, 100, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
        </div>

        {/* Floating Particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-primary rounded-full opacity-20"
            style={{ left: `${particle.x}%`, top: `${particle.y}%` }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 5
            }}
          />
        ))}

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-foreground text-5xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight">
                Build. Scale. <br className="hidden lg:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Govern. AI.</span>
              </h1>
              <p className="text-muted-foreground mb-10 text-xl leading-relaxed max-w-2xl">
                We engineer AI infrastructure, automation systems, and cost intelligence platforms that turn AI ambition into production reality. Built for mid-market enterprises in India and UAE.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="#contact" className="text-lg px-8 py-4 shadow-xl shadow-primary/20">Talk to an AI Architect</Button>
                <Button variant="outline" href="#pillars" className="text-lg px-8 py-4">Explore Our Capabilities</Button>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-square">
                {/* Central Cube */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <div className="w-48 h-48 border-2 border-[#6C5DD3] rounded-lg transform rotate-45 bg-gradient-to-br from-[#4F46E5]/20 to-[#8E3FF2]/20 backdrop-blur-sm"></div>
                </motion.div>

                {/* Network Nodes */}
                {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-4 h-4 bg-[#6C5DD3] rounded-full"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-120px)`,
                    }}
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  />
                ))}

                {/* Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full" style={{ filter: 'blur(1px)' }}>
                  {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                    const nextAngle = ((i + 1) * 60) % 360;
                    const x1 = 50 + 40 * Math.cos((angle * Math.PI) / 180);
                    const y1 = 50 + 40 * Math.sin((angle * Math.PI) / 180);
                    const x2 = 50 + 40 * Math.cos((nextAngle * Math.PI) / 180);
                    const y2 = 50 + 40 * Math.sin((nextAngle * Math.PI) / 180);
                    return (
                      <line
                        key={i}
                        x1={`${x1}%`}
                        y1={`${y1}%`}
                        x2={`${x2}%`}
                        y2={`${y2}%`}
                        stroke="#6C5DD3"
                        strokeWidth="2"
                        opacity="0.3"
                      />
                    );
                  })}
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 lg:py-32 bg-background relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-foreground mb-4">The AI Problem Nobody Talks About</h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
              Most enterprises struggle not with AI models, but with the infrastructure, cost control, and operational discipline needed to run AI at scale.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
              hidden: { opacity: 0 }
            }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: <Wallet size={40} />,
                title: "GPU costs explode without visibility",
                description: "AI workloads burn through cloud budgets with no tracking or forecasting."
              },
              {
                icon: <ServerCrash size={40} />,
                title: "AI models fail under production load",
                description: "What works in notebooks crashes in production without proper infrastructure."
              },
              {
                icon: <ShieldAlert size={40} />,
                title: "Lack of governance & compliance",
                description: "No security, access control, or audit trails for AI systems."
              },
              {
                icon: <EyeOff size={40} />,
                title: "No real-time AI cost tracking",
                description: "Finance teams discover overspend weeks after it happens."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                }}
              >
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3 Pillars Section */}
      <section id="pillars" className="py-24 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-foreground mb-4">Our Approach</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
              hidden: { opacity: 0 }
            }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Cpu size={48} />,
                title: "BUILD",
                subtitle: "AI Platform Engineering",
                description: "Cloud-native AI infrastructure, Kubernetes orchestration, GPU optimization, and MLOps pipelines that scale."
              },
              {
                icon: <Bot size={48} />,
                title: "SCALE",
                subtitle: "AI Automation Systems",
                description: "Voice AI agents, workflow automation, and intelligent systems that handle real-world tasks at enterprise scale."
              },
              {
                icon: <ChartLine size={48} />,
                title: "GOVERN",
                subtitle: "AstraFin AI",
                description: "Real-time AI cost intelligence, GPU burn rate tracking, and predictive anomaly detection."
              }
            ].map((pillar, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
                className="group"
              >
                <PillarCard
                  icon={pillar.icon}
                  title={pillar.title}
                  subtitle={pillar.subtitle}
                  description={pillar.description}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* AI Platform Engineering Detail */}
      <section id="platform" className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">BUILD</div>
              <h2 className="text-foreground mb-6">AI Platform Engineering</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                We build production-grade AI infrastructure that handles real workloads, not proof-of-concepts.
              </p>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Cloud className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">AI-ready cloud architecture (AWS, Azure, GCP)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Database className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">Kubernetes for AI workloads & GPU orchestration</span>
                </li>
                <li className="flex items-start gap-3">
                  <Cpu className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">GPU optimization & cost efficiency</span>
                </li>
                <li className="flex items-start gap-3">
                  <GitBranch className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">MLOps pipelines & model versioning</span>
                </li>
                <li className="flex items-start gap-3">
                  <Shield className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">Security, monitoring & observability layers</span>
                </li>
              </ul>
            </motion.div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-card border border-border rounded-xl p-8">
                <div className="space-y-6">
                  {/* Architecture Layers */}
                  <div className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border">
                    <Shield className="text-primary" size={32} />
                    <div>
                      <div className="text-foreground font-semibold">Security Layer</div>
                      <div className="text-muted-foreground text-sm">IAM, Encryption, Compliance</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border">
                    <Activity className="text-[#4F46E5]" size={32} />
                    <div>
                      <div className="text-foreground font-semibold">Monitoring Layer</div>
                      <div className="text-muted-foreground text-sm">Metrics, Logs, Alerts</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border">
                    <Cpu className="text-[#8E3FF2]" size={32} />
                    <div>
                      <div className="text-foreground font-semibold">GPU Layer</div>
                      <div className="text-muted-foreground text-sm">Compute, Training, Inference</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border">
                    <Database className="text-[#22C55E]" size={32} />
                    <div>
                      <div className="text-foreground font-semibold">Kubernetes Cluster</div>
                      <div className="text-muted-foreground text-sm">Orchestration, Scaling, Management</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-background rounded-lg border border-border">
                    <Cloud className="text-primary" size={32} />
                    <div>
                      <div className="text-foreground font-semibold">Cloud Infrastructure</div>
                      <div className="text-muted-foreground text-sm">Multi-cloud, Hybrid deployments</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Automation Systems Detail */}
      <section id="automation" className="py-24 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Visual */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-2 lg:order-1"
            >
              <div className="bg-card border border-border rounded-xl p-8">
                {/* Workflow Diagram */}
                <div className="space-y-4">
                  <div className="text-foreground font-semibold mb-6">AI Agent Workflow</div>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg bg-background border border-primary flex items-center justify-center">
                      <Phone className="text-primary" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="text-foreground">Inbound Trigger</div>
                      <div className="text-muted-foreground text-sm">Call, Email, Webhook</div>
                    </div>
                  </div>

                  <div className="ml-8 border-l-2 border-border h-8"></div>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg bg-background border border-[#4F46E5] flex items-center justify-center">
                      <Zap className="text-[#4F46E5]" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="text-foreground">AI Agent</div>
                      <div className="text-muted-foreground text-sm">LLM Processing, Context Understanding</div>
                    </div>
                  </div>

                  <div className="ml-8 border-l-2 border-border h-8"></div>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg bg-background border border-[#8E3FF2] flex items-center justify-center">
                      <GitBranch className="text-[#8E3FF2]" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="text-foreground">Decision Engine</div>
                      <div className="text-muted-foreground text-sm">Logic, Rules, Routing</div>
                    </div>
                  </div>

                  <div className="ml-8 border-l-2 border-border h-8"></div>

                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg bg-background border border-[#22C55E] flex items-center justify-center">
                      <Database className="text-[#22C55E]" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="text-foreground">System Integration</div>
                      <div className="text-muted-foreground text-sm">CRM, Calendar, Database</div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-border">
                  <div className="text-muted-foreground text-sm mb-3">Example Use Cases:</div>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-background border border-border rounded-full text-primary text-sm">AI Care Coordinator</span>
                    <span className="px-3 py-1 bg-background border border-border rounded-full text-primary text-sm">AI Talent Screening</span>
                    <span className="px-3 py-1 bg-background border border-border rounded-full text-primary text-sm">Lead Qualification</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Text */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">SCALE</div>
              <h2 className="text-foreground mb-6">AI Automation Systems</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                We build AI agents and workflow automation that handle complex business processes autonomously.
              </p>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">Voice AI agents for inbound & outbound calls</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">Multi-step workflow automation & orchestration</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">CRM and calendar system integrations</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">Intelligent routing and decision engines</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">Healthcare, hiring, and enterprise use cases</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AstraFin AI Detail */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-primary font-semibold tracking-wider uppercase text-sm mb-4">GOVERN</div>
              <h2 className="text-foreground mb-6">AstraFin AI</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Real-time AI cost intelligence platform that gives you complete visibility and control over AI spending.
              </p>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <TrendingUp className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">GPU burn rate tracking & alerts</span>
                </li>
                <li className="flex items-start gap-3">
                  <BarChart3 className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">Model-level cost attribution</span>
                </li>
                <li className="flex items-start gap-3">
                  <Database className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">Kubernetes namespace spend breakdown</span>
                </li>
                <li className="flex items-start gap-3">
                  <Activity className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">Predictive anomaly detection</span>
                </li>
                <li className="flex items-start gap-3">
                  <DollarSign className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-muted-foreground">AI cost forecasting & budgeting</span>
                </li>
              </ul>

              <Button href="/astrafin">Learn More About AstraFin AI</Button>
            </motion.div>

            {/* Right: Mock Dashboard */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-card border border-border rounded-xl p-6 space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="text-foreground font-semibold">AI Workload Dashboard</div>
                  <div className="px-3 py-1 bg-[#22C55E]/20 border border-[#22C55E] rounded-full text-[#22C55E] text-sm">Live</div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-background border border-border rounded-lg">
                    <div className="text-muted-foreground text-sm">GPU Burn Rate</div>
                    <div className="text-[#FF5B5B] text-2xl font-bold mt-1">$2,847/hr</div>
                    <div className="text-[#FF5B5B] text-sm">↑ 23% today</div>
                  </div>
                  <div className="p-4 bg-background border border-border rounded-lg">
                    <div className="text-muted-foreground text-sm">Cost per Model</div>
                    <div className="text-primary text-2xl font-bold mt-1">$0.42</div>
                    <div className="text-[#22C55E] text-sm">↓ 8% optimal</div>
                  </div>
                </div>

                {/* Chart */}
                <div className="h-48 bg-background border border-border rounded-lg p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[
                      { time: '00:00', cost: 1200 },
                      { time: '04:00', cost: 1800 },
                      { time: '08:00', cost: 2400 },
                      { time: '12:00', cost: 2100 },
                      { time: '16:00', cost: 2847 },
                    ]}>
                      <defs>
                        <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={chartColors.primary} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={chartColors.primary} stopOpacity={0} />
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
                        dataKey="cost"
                        stroke={chartColors.primary}
                        fill="url(#costGradient)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Alert */}
                <div className="p-4 bg-[#FF5B5B]/10 border border-[#FF5B5B]/30 rounded-lg flex items-start gap-3">
                  <Activity className="text-[#FF5B5B] flex-shrink-0" size={20} />
                  <div>
                    <div className="text-[#FF5B5B] font-semibold text-sm">Anomaly Detected</div>
                    <div className="text-muted-foreground text-sm">GPU-3A cluster exceeded budget threshold by 23%</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Ragnild Section */}
      <section className="py-24 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-foreground mb-4">Why Ragnild</h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
              We're not AI consultants. We're infrastructure engineers who build production systems.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 bg-card border border-border rounded-xl"
            >
              <CheckCircle2 className="text-primary mb-4" size={32} />
              <h3 className="text-foreground mb-3">Cloud-native engineering DNA</h3>
              <p className="text-muted-foreground">
                Deep expertise in AWS, Azure, GCP, and multi-cloud architectures built for scale.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 bg-card border border-border rounded-xl"
            >
              <CheckCircle2 className="text-primary mb-4" size={32} />
              <h3 className="text-foreground mb-3">Kubernetes depth</h3>
              <p className="text-muted-foreground">
                We orchestrate complex AI workloads at scale with container-native expertise.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-8 bg-card border border-border rounded-xl"
            >
              <CheckCircle2 className="text-primary mb-4" size={32} />
              <h3 className="text-foreground mb-3">Embedded FinOps mindset</h3>
              <p className="text-muted-foreground">
                Cost optimization isn't an afterthought - it's engineered into every system we build.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="p-8 bg-card border border-border rounded-xl"
            >
              <CheckCircle2 className="text-primary mb-4" size={32} />
              <h3 className="text-foreground mb-3">Production-first AI approach</h3>
              <p className="text-muted-foreground">
                We build systems that run 24/7 under load, not demos that work in perfect conditions.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 lg:py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#4F46E5]/20 to-[#8E3FF2]/20 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-foreground mb-6">Ready to Build, Scale, and Govern AI?</h2>
            <p className="text-muted-foreground text-xl mb-10 max-w-3xl mx-auto">
              Let's discuss how we can engineer production-grade AI infrastructure for your enterprise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button>Schedule Strategy Session</Button>
              <Button variant="outline">Request AI Assessment</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}