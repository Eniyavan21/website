import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}

export function FeatureCard({ icon, title, description, className = '' }: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`h-full p-8 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-colors duration-300 hover:shadow-lg hover:shadow-primary/10 flex flex-col group relative overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="text-primary mb-6 p-3 bg-primary/10 rounded-lg w-fit group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      <h3 className="text-foreground text-xl font-semibold mb-3 relative z-10">{title}</h3>
      <p className="text-muted-foreground leading-relaxed flex-grow relative z-10">{description}</p>
    </motion.div>
  );
}

interface PillarCardProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  description: string;
  className?: string;
}

export function PillarCard({ icon, title, subtitle, description, className = '' }: PillarCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className={`h-full p-10 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors duration-300 hover:shadow-xl hover:shadow-primary/20 relative overflow-hidden flex flex-col group ${className}`}
    >
      {/* Gradient accent at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-purple-500 to-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

      <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity duration-300 transform group-hover:scale-125 group-hover:rotate-12 origin-top-right">
        {icon}
      </div>

      <div className="text-primary mb-6 transform group-hover:scale-110 transition-transform duration-300 w-fit">
        {icon}
      </div>

      <div className="flex flex-col gap-1 mb-4 relative z-10">
        <span className="text-primary font-bold tracking-widest uppercase text-xs">{title}</span>
        <h3 className="text-foreground text-2xl font-bold">{subtitle}</h3>
      </div>

      <p className="text-muted-foreground leading-relaxed flex-grow relative z-10">{description}</p>
    </motion.div>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  trend?: string;
  color?: string;
}

export function StatCard({ label, value, trend, color = 'var(--primary)' }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      className="p-6 rounded-xl bg-card/80 backdrop-blur border border-border shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="text-muted-foreground text-sm font-medium mb-2">{label}</div>
      <div className="text-foreground text-3xl font-bold mb-1" style={{ color }}>
        {value}
      </div>
      {trend && (
        <div className="flex items-center gap-1 text-emerald-500 text-sm font-medium">
          <span>{trend}</span>
        </div>
      )}
    </motion.div>
  );
}