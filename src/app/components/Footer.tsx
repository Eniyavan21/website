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
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-foreground font-bold text-xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600 w-fit">Ragnild</h3>
            <p className="text-muted-foreground text-sm">
              Build. Scale. Govern. AI.
            </p>
          </div>

          {/* AI Platform Engineering */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">Platform</h4>
            <ul className="space-y-3">
              <li>
                <a href="#platform" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  AI Infrastructure
                </a>
              </li>
              <li>
                <a href="#platform" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  Kubernetes
                </a>
              </li>
              <li>
                <a href="#platform" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  MLOps
                </a>
              </li>
            </ul>
          </div>

          {/* AI Automation */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">Automation</h4>
            <ul className="space-y-3">
              <li>
                <a href="#automation" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  Voice AI
                </a>
              </li>
              <li>
                <a href="#automation" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  Workflow Systems
                </a>
              </li>
              <li>
                <a href="#automation" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  AI Agents
                </a>
              </li>
            </ul>
          </div>

          {/* AstraFin AI */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">AstraFin AI</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/astrafin" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  Cost Intelligence
                </Link>
              </li>
              <li>
                <Link to="/astrafin" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  Early Access
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-foreground font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2026 Ragnild Technologies. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}