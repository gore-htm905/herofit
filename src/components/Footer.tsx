'use client'

import Logo from './Logo'

const footerLinks = {
  Zones: ['Weights', 'Cardio', 'Aqua', 'Recovery', 'Combat'],
  Company: ['About', 'Careers', 'Blog', 'Press', 'Contact'],
  'Get the App': ['iOS App', 'Android App', 'Member Portal', 'FAQ', 'Support'],
}

export default function Footer() {
  return (
    <footer className="w-full bg-surface border-t border-ghost">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <Logo size={36} />
            <p className="font-body text-sm text-muted mt-4 max-w-xs leading-relaxed">
              WHERE CHAMPIONS START AND LEGENDS FINISH
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-xs text-muted uppercase tracking-[0.12em] mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-sm text-muted hover:text-lime transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-ghost py-4">
        <p className="font-body text-[10px] text-muted text-center tracking-[0.05em]">
          © {new Date().getFullYear()} HEROFIT — ELITE PERFORMANCE CLUB. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  )
}
