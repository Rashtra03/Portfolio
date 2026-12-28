export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-6 lg:px-12 border-t border-charcoal/5 bg-off-white text-center sm:text-left">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-gray">
        <p>© {currentYear} Rashtra Bhushan. Crafted with React, Vite & Tailwind CSS.</p>
        <p className="font-mono">SPNREC • Araria, Bihar, India</p>
      </div>
    </footer>
  )
}
