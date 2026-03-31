import Link from "next/link";
import { TerminalAnimation } from "@/components/layout/TerminalAnimation";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-[#171D24] text-foreground">
      {/* Terminal Animation Section */}
      <div className="container-narrow section-padding !py-10 border-b border-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl font-semibold mb-2">See our workflow in action</h3>
            <p className="text-muted-foreground text-sm">
              Real engineering workflows: Git, CI/CD, and production deployments.
            </p>
          </div>
          <TerminalAnimation className="w-full" />
        </div>
      </div>

      <div className="container-narrow section-padding !py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src="/zenlabs-logo.png" alt="Zenlabs" className="h-8" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Industry-ready engineering training. Built by engineers, for engineers.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-muted-foreground">Programs</h4>
            <ul className="space-y-2.5">
              <li><Link href="/courses" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Courses</Link></li>
              <li><Link href="/internships" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Internships</Link></li>
              <li><Link href="/placements" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Placements</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-muted-foreground">Company</h4>
            <ul className="space-y-2.5">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider text-muted-foreground">Connect</h4>
            <ul className="space-y-2.5">
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">GitHub</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Twitter</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <p className="text-xs text-muted-foreground">© 2026 Zenlabs — A Division of ZenDev Software Technologies Pvt Ltd</p>
            <p className="text-xs text-muted-foreground mt-1">Sithayankottai, Dindigul | Regional HQ: Singapore | info@zenlabs.io</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
