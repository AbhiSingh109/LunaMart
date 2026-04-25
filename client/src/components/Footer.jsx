import { Link } from 'react-router-dom';
import { TbMoon } from 'react-icons/tb';
import { FiGithub, FiTwitter, FiInstagram } from 'react-icons/fi';

const columns = [
  { title:'Shop', links:[
    { label:'Electronics', to:'/shop?category=Electronics' },
    { label:'Clothing',    to:'/shop?category=Clothing' },
    { label:'Accessories', to:'/shop?category=Accessories' },
    { label:'Make Up',     to:'/shop?category=Make Up' },
    { label:'Books',       to:'/shop?category=Books' },
    { label:'Dog Foods',   to:'/shop?category=Dog Foods' },
  ]},
  { title:'Support', links:[
    { label:'FAQ',             to:'#' },
    { label:'Shipping Policy', to:'#' },
    { label:'Returns',         to:'#' },
    { label:'Contact Us',      to:'#' },
  ]},
  { title:'Company', links:[
    { label:'About',          to:'#' },
    { label:'Blog',           to:'#' },
    { label:'Careers',        to:'#' },
    { label:'Privacy Policy', to:'#' },
  ]},
];

export default function Footer() {
  return (
    <footer className="border-t border-purple-500/10 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <TbMoon className="w-6 h-6 text-purple-500" />
              <span className="text-lg font-bold gradient-text">LunaMart</span>
            </Link>
            <p className="text-sm text-muted leading-relaxed mb-6">
              Discover premium products curated for the modern explorer. Shop the cosmos.
            </p>
            <div className="flex gap-3">
              {[FiGithub, FiTwitter, FiInstagram].map((Icon, i) => (
                <a key={i} href="#"
                  className="p-2 rounded-lg glass hover:border-purple-500/30 text-foreground/50 hover:text-purple-500 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map(col => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-4">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-muted hover:text-purple-500 transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-purple-500/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-subtle">© 2025 LunaMart. All rights reserved.</p>
          <p className="text-xs text-subtle">Made with 🌙 for the modern explorer</p>
        </div>
      </div>
    </footer>
  );
}
