import { Link } from 'react-router-dom';
import { Linkedin } from 'lucide-react';
import { motion } from 'motion/react';

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-background border-t border-border py-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-12 gap-x-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <h3 className="text-foreground font-bold text-2xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600 w-fit">Ragnild</h3>
            <p className="text-muted-foreground text-sm max-w-xs">
              Empowering enterprises with production-grade AI infrastructure, automation, and cost intelligence.
            </p>
          </div>

          {/* AI Platform Engineering */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a href="#platform" className="text-muted-foreground hover:text-primary transition-colors">
                  AI Infrastructure
                </a>
              </li>
              <li>
                <a href="#platform" className="text-muted-foreground hover:text-primary transition-colors">
                  Kubernetes
                </a>
              </li>
              <li>
                <a href="#platform" className="text-muted-foreground hover:text-primary transition-colors">
                  MLOps
                </a>
              </li>
            </ul>
          </div>

          {/* AI Automation */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">Automation</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a href="#automation" className="text-muted-foreground hover:text-primary transition-colors">
                  Voice AI
                </a>
              </li>
              <li>
                <a href="#automation" className="text-muted-foreground hover:text-primary transition-colors">
                  Workflow Systems
                </a>
              </li>
              <li>
                <a href="#automation" className="text-muted-foreground hover:text-primary transition-colors">
                  AI Agents
                </a>
              </li>
            </ul>
          </div>

          {/* AstraFin AI */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">AstraFin AI</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/astrafin" className="text-muted-foreground hover:text-primary transition-colors">
                  Cost Intelligence
                </Link>
              </li>
              <li>
                <Link to="/astrafin" className="text-muted-foreground hover:text-primary transition-colors">
                  Early Access
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-foreground font-semibold mb-6">Company</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-20 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-muted-foreground text-sm text-center sm:text-left">
            © 2026 Ragnild Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-full"
            >
              <Linkedin size={22} />
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}