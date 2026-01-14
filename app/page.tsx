import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  ShieldCheck, Globe, Zap, Users, ArrowRight, CheckCircle2,
  Layers, Lock, Monitor, MessageSquare, BarChart3, Cloud
} from 'lucide-react';

export const metadata = {
  title: 'MultiCMS - Enterprise Multi-Tenant Platform',
  description: 'The definitive solution for scaling multi-tenant applications. Built for security, speed, and seamless management.',
};

export default function RootLandingPage() {
  return (
    <div className="relative min-h-screen bg-white dark:bg-zinc-950 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200/50 dark:bg-indigo-900/20 rounded-full blur-[120px] animate-blob" />
        <div className="absolute top-[20%] right-[-10%] w-[35%] h-[35%] bg-purple-200/50 dark:bg-purple-900/20 rounded-full blur-[120px] animate-blob animation-delay-2000" />
        <div className="absolute bottom-[-10%] left-[20%] w-[45%] h-[45%] bg-violet-200/50 dark:bg-violet-900/20 rounded-full blur-[120px] animate-blob animation-delay-4000" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full glass border-b px-6 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-white tracking-widest text-xl transition-transform group-hover:scale-110 duration-300 shadow-indigo-500/20 shadow-lg">M</div>
            <span className="text-2xl font-black tracking-tighter text-zinc-900 dark:text-zinc-50">MultiCMS</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#solutions">Solutions</NavLink>
            <NavLink href="#pricing">Pricing</NavLink>
            <NavLink href="/admin" className="text-zinc-500 hover:text-indigo-600 font-medium transition-colors">Admin Portal</NavLink>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden sm:block text-sm font-bold text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 px-4 py-2 transition-colors">Login</Link>
            <Link href="/create-tenant">
              <Button className="font-bold shadow-indigo-500/25 shadow-lg h-11 px-6 rounded-xl hover:scale-105 transition-transform bg-indigo-600 hover:bg-indigo-700">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest">
              <Zap className="h-4 w-4 fill-current" /> Next-Gen CMS Platform
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-neutral-900 dark:text-neutral-50 leading-[1.1]">
              Architect Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600">SaaS Empire</span>
            </h1>
            <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed">
              The ultimate multi-tenant engine for ambitious teams. Deploy isolated, high-performance CMS instances in seconds with zero infrastructure overhead.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/create-tenant">
                <Button className="h-14 px-10 text-lg font-black shadow-indigo-500/30 shadow-2xl rounded-2xl group overflow-hidden bg-indigo-600 hover:bg-indigo-700">
                  Deploy Instance <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Button variant="outline" className="h-14 px-10 text-lg font-bold border-2 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all">
                Book Demo
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-8 text-zinc-400">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-white dark:border-zinc-950 bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                    <Users className="h-4 w-4" />
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium"><span className="text-zinc-900 dark:text-zinc-50 font-bold">2,500+</span> teams growing with us</p>
            </div>
          </div>

          <div className="relative animate-in fade-in slide-in-from-right-8 duration-1000 delay-200">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/20 shadow-indigo-500/10 float-animation">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200" alt="Dashboard Preview" className="w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 via-transparent to-transparent pointer-events-none" />
            </div>
            {/* Floating Cards */}
            <div className="absolute -top-6 -right-6 lg:-right-12 glass p-4 rounded-2xl shadow-xl z-20 animate-float">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-emerald-500 rounded-lg flex items-center justify-center text-white"><CheckCircle2 className="h-6 w-6" /></div>
                <div>
                  <div className="text-xs font-bold text-zinc-400">STATUS</div>
                  <div className="text-sm font-bold">Deployment Successful</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 px-6 border-y bg-zinc-50/50 dark:bg-zinc-900/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          <span className="text-2xl font-black italic tracking-tighter">VERCEL</span>
          <span className="text-2xl font-black italic tracking-tighter">MONGODB</span>
          <span className="text-2xl font-black italic tracking-tighter">STRIPE</span>
          <span className="text-2xl font-black italic tracking-tighter">TAILWIND</span>
          <span className="text-2xl font-black italic tracking-tighter">GITHUB</span>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-4 mb-20">
          <Badge className="px-4 py-1 bg-violet-50 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400 border-none">Feature Ecosystem</Badge>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight">Everything to Scale.</h2>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto font-medium">Built with enterprise-grade modularity at its core.</p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            icon={<ShieldCheck className="h-8 w-8" />}
            title="Ironclad Isolation"
            description="Complete data partitioning at the database and routing levels. Your tenants stay private."
          />
          <FeatureCard
            icon={<Layers className="h-8 w-8" />}
            title="Multi-Tier RBAC"
            description="Granular roles from Super Admin to Tenant Editor. Manage access with surgical precision."
          />
          <FeatureCard
            icon={<Monitor className="h-8 w-8" />}
            title="Dynamic Branding"
            description="Custom colors, logos, and subdomains for every instance. White-labeling made easy."
          />
          <FeatureCard
            icon={<Globe className="h-8 w-8" />}
            title="Custom Domains"
            description="Map your own domains seamlessly with SSL automatically provisioned for every tenant."
          />
          <FeatureCard
            icon={<BarChart3 className="h-8 w-8" />}
            title="Unified Analytics"
            description="Global insights across all instances or deep-dives into single tenant performance."
          />
          <FeatureCard
            icon={<Cloud className="h-8 w-8" />}
            title="Scalable Media"
            description="Enterprise asset management with instant previews and global CDN delivery."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto rounded-[3rem] bg-indigo-600 p-12 md:p-24 text-center text-white relative overflow-hidden shadow-[0_40px_100px_-20px_rgba(79,70,229,0.5)]">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-600 to-violet-700 opacity-90" />
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-7xl font-black tracking-tight leading-tight">Ready to build the <br /> future of SaaS?</h2>
            <p className="text-indigo-100 text-xl max-w-2xl mx-auto font-medium opacity-90">
              Join 2,500+ enterprises scaling their multi-tenant platforms with MultiCMS today.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <Link href="/create-tenant">
                <Button className="h-16 px-12 text-lg font-black bg-white text-indigo-600 hover:bg-indigo-50 rounded-2xl shadow-2xl">Create Instance Now</Button>
              </Link>
              <Button variant="link" className="text-white text-lg font-bold hover:text-indigo-200 decoration-2 underline-offset-8">Talk with Sales &rarr;</Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-24 px-6 border-t bg-zinc-50 dark:bg-zinc-950 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
          <div className="col-span-2 lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white tracking-widest">M</div>
              <span className="text-xl font-bold tracking-tight">MultiCMS</span>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-xs leading-relaxed">
              The ultimate infrastructure for multi-tenant applications. Secure, scalable, and developer-obsessed.
            </p>
          </div>
          <FooterColumn title="Product" links={['Features', 'Integrations', 'Pricing', 'Changelog']} />
          <FooterColumn title="Company" links={['About', 'Careers', 'Contact', 'Blog']} />
          <FooterColumn title="Legal" links={['Privacy', 'Terms', 'Security', 'SLA']} />
        </div>
        <div className="max-w-7xl mx-auto pt-16 mt-16 border-t flex flex-col md:flex-row justify-between items-center text-zinc-500 text-sm font-medium gap-4">
          <div>&copy; {new Date().getFullYear()} MultiCMS Platform. All rights reserved.</div>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-indigo-600 transition-colors">Twitter</Link>
            <Link href="#" className="hover:text-indigo-600 transition-colors">LinkedIn</Link>
            <Link href="#" className="hover:text-indigo-600 transition-colors">GitHub</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all ${className}`}>
      {children}
    </Link>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card className="group p-8 border-none shadow-md hover:shadow-premium transition-all duration-500 bg-white dark:bg-zinc-900 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700" />
      <CardContent className="p-0 space-y-6 relative z-10">
        <div className="h-16 w-16 rounded-2xl bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm">
          {icon}
        </div>
        <h3 className="text-2xl font-black tracking-tight">{title}</h3>
        <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div className="space-y-6">
      <h4 className="font-black text-zinc-900 dark:text-zinc-50 uppercase tracking-widest text-xs">{title}</h4>
      <ul className="space-y-4">
        {links.map(link => (
          <li key={link}>
            <Link href="#" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-indigo-600 transition-colors font-medium">{link}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
