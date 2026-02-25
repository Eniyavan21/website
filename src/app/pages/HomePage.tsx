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
  Gauge,
  AlertTriangle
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
      <section className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-0 overflow-hidden bg-background">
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

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center lg:text-left"
            >
              <h1 className="text-foreground text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
                Build. Scale. <br className="hidden lg:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Govern. AI.</span>
              </h1>
              <p className="text-muted-foreground mb-10 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0">
                We engineer AI infrastructure, automation systems, and cost intelligence platforms that turn AI ambition into production reality. Built for mid-market enterprises.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button href="#contact" className="text-lg px-8 py-4 shadow-xl shadow-primary/20 w-full sm:w-auto">Talk to an AI Architect</Button>
                <Button variant="outline" href="#pillars" className="text-lg px-8 py-4 w-full sm:w-auto">Explore Our Capabilities</Button>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative aspect-square max-w-[500px] mx-auto">
                {/* Central Cube */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <div className="w-48 h-48 border-2 border-primary/50 rounded-2xl transform rotate-45 bg-gradient-to-br from-primary/10 to-purple-600/10 backdrop-blur-sm shadow-2xl"></div>
                </motion.div>

                {/* Network Nodes */}
                {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-5 h-5 bg-primary rounded-full shadow-lg shadow-primary/50"
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-140px)`,
                    }}
                    animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                  />
                ))}

                {/* Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-30" style={{ filter: 'blur(0.5px)' }}>
                  {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                    const nextAngle = ((i + 1) * 60) % 360;
                    const x1 = 50 + 35 * Math.cos((angle * Math.PI) / 180);
                    const y1 = 50 + 35 * Math.sin((angle * Math.PI) / 180);
                    const x2 = 50 + 35 * Math.cos((nextAngle * Math.PI) / 180);
                    const y2 = 50 + 35 * Math.sin((nextAngle * Math.PI) / 180);
                    return (
                      <line
                        key={i}
                        x1={`${x1}%`}
                        y1={`${y1}%`}
                        x2={`${x2}%`}
                        y2={`${y2}%`}
                        stroke="currentColor"
                        className="text-primary"
                        strokeWidth="1.5"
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
      <section className="py-20 lg:py-32 bg-background relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">The AI Problem Nobody Talks About</h2>
            <p className="text-muted-foreground text-lg sm:text-xl max-w-3xl mx-auto">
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
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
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
      <section id="pillars" className="py-20 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">Our Approach</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
              hidden: { opacity: 0 }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Cpu size={48} />,
                title: "BUILD",
                subtitle: "AI Platform Engineering",
                description: "Cloud-native AI infrastructure, Kubernetes orchestration, GPU optimization, and MLOps pipelines."
              },
              {
                icon: <Bot size={48} />,
                title: "SCALE",
                subtitle: "AI Automation Systems",
                description: "Voice AI agents, workflow automation, and intelligent systems that handle real-world tasks."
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
                className={`group ${index === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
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
      <section id="platform" className="py-20 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-primary font-bold tracking-wider uppercase text-sm mb-4">BUILD</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">AI Platform Engineering</h2>
              <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                We build production-grade AI infrastructure that handles real workloads, not proof-of-concepts.
              </p>

              <ul className="space-y-4">
                {[
                  { icon: <Cloud />, text: "AI-ready cloud architecture (AWS, Azure, GCP)" },
                  { icon: <Database />, text: "Kubernetes for AI workloads & GPU orchestration" },
                  { icon: <Cpu />, text: "GPU optimization & cost efficiency" },
                  { icon: <GitBranch />, text: "MLOps pipelines & model versioning" },
                  { icon: <Shield />, text: "Security, monitoring & observability layers" },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="p-1 bg-primary/10 rounded-md text-primary mt-1">
                      {item.icon}
                    </div>
                    <span className="text-muted-foreground text-sm sm:text-base">{item.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-card to-background border border-border rounded-2xl p-6 sm:p-8 shadow-xl">
                <div className="space-y-6">
                  {[
                    { icon: <Shield />, title: "Security Layer", subtitle: "IAM, Encryption, Compliance", color: "text-primary" },
                    { icon: <Activity />, title: "Monitoring Layer", subtitle: "Metrics, Logs, Alerts", color: "text-blue-500" },
                    { icon: <Cpu />, title: "GPU Layer", subtitle: "Compute, Training, Inference", color: "text-purple-500" },
                    { icon: <Database />, title: "Kubernetes Cluster", subtitle: "Orchestration, Scaling", color: "text-green-500" },
                    { icon: <Cloud />, title: "Cloud Infrastructure", subtitle: "Multi-cloud deployments", color: "text-primary" },
                  ].map((layer, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-background border border-border rounded-xl hover:border-primary transition-colors cursor-default">
                      <div className={`${layer.color} p-2 bg-muted/50 rounded-lg`}>{layer.icon}</div>
                      <div>
                        <div className="text-foreground font-bold text-sm sm:text-base">{layer.title}</div>
                        <div className="text-muted-foreground text-xs">{layer.subtitle}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Automation Systems Detail */}
      <section id="automation" className="py-20 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Visual */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-2 lg:order-1"
            >
              <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-2xl">
                <div className="space-y-4">
                  <div className="text-foreground font-bold mb-6 flex items-center gap-2">
                    <Sparkles className="text-primary" size={20} />
                    AI Agent Workflow
                  </div>

                  <div className="space-y-0">
                    {[
                      { icon: <Phone />, title: "Inbound Trigger", color: "border-primary", text: "text-primary" },
                      { icon: <Zap />, title: "AI Agent", color: "border-blue-500", text: "text-blue-500" },
                      { icon: <GitBranch />, title: "Decision Engine", color: "border-purple-500", text: "text-purple-500" },
                      { icon: <Database />, title: "System Integration", color: "border-green-500", text: "text-green-500" },
                    ].map((step, idx) => (
                      <div key={idx}>
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-background border ${step.color} flex items-center justify-center shadow-lg`}>
                            <div className={step.text}>{step.icon}</div>
                          </div>
                          <div className="flex-1">
                            <div className="text-foreground font-bold text-sm sm:text-base">{step.title}</div>
                            <div className="text-muted-foreground text-xs">LLM Processing • Integration</div>
                          </div>
                        </div>
                        {idx < 3 && <div className="ml-6 sm:ml-8 border-l-2 border-border h-8 my-1"></div>}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-border">
                  <div className="text-muted-foreground text-xs font-bold uppercase tracking-wider mb-4">Example Use Cases:</div>
                  <div className="flex flex-wrap gap-2">
                    {["Patient Coordinator", "Talent Screening", "Lead Qualification"].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs font-medium">{tag}</span>
                    ))}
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
              <div className="text-primary font-bold tracking-wider uppercase text-sm mb-4">SCALE</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">AI Automation Systems</h2>
              <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                We build AI agents and workflow automation that handle complex business processes autonomously.
              </p>

              <ul className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {[
                  "Voice AI agents for calls",
                  "Multi-step workflows",
                  "CRM & Calendar integration",
                  "Intelligent routing",
                  "Real-world autonomy"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary flex-shrink-0" size={20} />
                    <span className="text-muted-foreground text-sm sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AstraFin AI Detail */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-primary font-bold tracking-wider uppercase text-sm mb-4">GOVERN</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">AstraFin AI</h2>
              <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                Real-time AI cost intelligence platform that gives you complete visibility and control over AI spending.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  { icon: <TrendingUp />, text: "GPU burn rate tracking & alerts" },
                  { icon: <BarChart3 />, text: "Model-level cost attribution" },
                  { icon: <Database />, text: "Kubernetes namespace breakdown" },
                  { icon: <Activity />, text: "Predictive anomaly detection" },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 group">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      {item.icon}
                    </div>
                    <span className="text-muted-foreground text-sm sm:text-base">{item.text}</span>
                  </li>
                ))}
              </ul>

              <Button href="/astrafin" className="w-full sm:w-auto">Learn More About AstraFin AI</Button>
            </motion.div>

            {/* Right: Mock Dashboard */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-card to-background border border-border rounded-2xl p-4 sm:p-6 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Gauge size={120} />
                </div>

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="text-foreground font-bold flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                    AI Cost Dashboard
                  </div>
                  <div className="px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full text-green-500 text-[10px] font-bold tracking-widest uppercase italic">Live Sync</div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-background border border-border rounded-xl">
                    <div className="text-muted-foreground text-[10px] font-bold uppercase tracking-wider mb-2">GPU Burn</div>
                    <div className="text-[#FF5B5B] text-xl sm:text-2xl font-black">$2.8K</div>
                    <div className="flex items-center gap-1 text-[#FF5B5B] text-[10px] mt-1">
                      <TrendingUp size={12} />
                      ↑ 23%
                    </div>
                  </div>
                  <div className="p-4 bg-background border border-border rounded-xl">
                    <div className="text-muted-foreground text-[10px] font-bold uppercase tracking-wider mb-2">Avg Request</div>
                    <div className="text-primary text-xl sm:text-2xl font-black">$0.42</div>
                    <div className="flex items-center gap-1 text-green-500 text-[10px] mt-1">
                      <CheckCircle2 size={12} />
                      8% saved
                    </div>
                  </div>
                </div>

                {/* Chart Overlay */}
                <div className="h-40 sm:h-48 bg-background border border-border rounded-xl p-4 mb-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[
                      { time: '00:00', cost: 1200 },
                      { time: '04:00', cost: 1800 },
                      { time: '08:00', cost: 2400 },
                      { time: '12:00', cost: 2100 },
                      { time: '16:00', cost: 2847 },
                    ]}>
                      <defs>
                        <linearGradient id="costGradient2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={chartColors.primary} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={chartColors.primary} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={chartColors.border} vertical={false} />
                      <XAxis dataKey="time" stroke={chartColors.text} style={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                      <YAxis stroke={chartColors.text} style={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: chartColors.background,
                          border: `1px solid ${chartColors.border}`,
                          borderRadius: '8px',
                          color: chartColors.foreground,
                          fontSize: '10px'
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="cost"
                        stroke={chartColors.primary}
                        fill="url(#costGradient2)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Alert Item */}
                <div className="p-4 bg-[#FF5B5B]/10 border border-[#FF5B5B]/20 rounded-xl flex items-center gap-4">
                  <div className="p-2 bg-[#FF5B5B]/20 rounded-lg">
                    <AlertTriangle className="text-[#FF5B5B]" size={20} />
                  </div>
                  <div>
                    <div className="text-[#FF5B5B] font-bold text-xs">Critical Overspend</div>
                    <div className="text-muted-foreground text-[10px]">GPU-3A cluster exceeded threshold</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Ragnild Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">Why Ragnild</h2>
            <p className="text-muted-foreground text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
              We're not AI consultants. We're infrastructure engineers who build production systems.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-8 lg:gap-12">
            {[
              { icon: <Cloud />, title: "Cloud-native engineering DNA", desc: "Deep expertise in AWS, Azure, GCP, and multi-cloud architectures built for scale." },
              { icon: <Database />, title: "Kubernetes depth", desc: "We orchestrate complex AI workloads at scale with container-native expertise." },
              { icon: <Wallet />, title: "Embedded FinOps mindset", desc: "Cost optimization isn't an afterthought - it's engineered into every system." },
              { icon: <Activity />, title: "Production-first AI approach", desc: "We build systems that run 24/7 under load, not demos that work in perfect conditions." },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-6 items-start"
              >
                <div className="p-3 bg-primary/10 rounded-xl text-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 lg:py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-purple-600/10 blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">Ready to Build, Scale, <br className="hidden sm:block" /> and Govern AI?</h2>
            <p className="text-muted-foreground text-lg sm:text-xl mb-12 max-w-2xl mx-auto">
              Let's discuss how we can engineer production-grade AI infrastructure for your enterprise.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button className="w-full sm:w-auto px-10 py-4 text-lg shadow-2xl shadow-primary/30">Schedule Strategy Session</Button>
              <Button variant="outline" className="w-full sm:w-auto px-10 py-4 text-lg border-2">Request AI Assessment</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}