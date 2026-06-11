import { ChefHat } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-neutral-dark border-t border-neutral-border py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <ChefHat className="h-5 w-5 text-accent" />
          <span className="font-heading text-lg font-bold bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
            The Local Table
          </span>
        </div>
        <p className="text-xs sm:text-sm text-neutral-light/40 font-body text-center md:text-right">
          © {new Date().getFullYear()} The Local Table. Created with exceptional culinary passion. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
