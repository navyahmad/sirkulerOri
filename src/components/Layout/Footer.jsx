import { motion } from "framer-motion";
import { 
  FaHome, 
  FaShoppingCart, 
  FaChartLine, 
  FaUser,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaRocket
} from "react-icons/fa";

// ✅ IMPORT LOGO (SAMA KAYAK NAVBAR & LOADING)
import logo from "../../assets/logoo.png";

const Footer = ({ onNavClick }) => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    platform: [
      { name: "Beranda", key: "home", icon: <FaHome /> },
      { name: "Marketplace", key: "marketplace", icon: <FaShoppingCart /> },
      { name: "AI Insights", key: "insights", icon: <FaChartLine /> },
      { name: "Dashboard", key: "dashboard", icon: <FaUser /> }
    ],
    company: [
      { name: "Tentang Kami", href: "#" },
      { name: "Karir", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Kontak", href: "#" }
    ],
    support: [
      { name: "Bantuan", href: "#" },
      { name: "FAQ", href: "#" },
      { name: "Kebijakan Privasi", href: "#" },
      { name: "Syarat & Ketentuan", href: "#" }
    ],
    resources: [
      { name: "Panduan Pengguna", href: "#" },
      { name: "API Documentation", href: "#" },
      { name: "Status Sistem", href: "#" },
      { name: "Changelog", href: "#" }
    ]
  };

  const socialLinks = [
    { icon: <FaFacebook />, href: "#", label: "Facebook" },
    { icon: <FaTwitter />, href: "#", label: "Twitter" },
    { icon: <FaInstagram />, href: "#", label: "Instagram" },
    { icon: <FaLinkedin />, href: "#", label: "LinkedIn" }
  ];

  const handleNavClick = (key) => {
    if (onNavClick) onNavClick(key);
  };

  return (
    <footer className="bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-emerald-50 overflow-hidden">
                  {/* ✅ LOGO AMAN */}
                  <img
                    src={logo}
                    alt="Sirkuler Logo"
                    className="w-full h-full object-contain p-1"
                  />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold">Sirkuler</h3>
                  <p className="text-xs text-emerald-200">
                    Economy Platform
                  </p>
                </div>
              </div>

              <p className="text-emerald-200 text-xs sm:text-sm mb-4">
                Platform ekonomi sirkular yang menghubungkan petani, industri,
                dan pembeli dalam ekosistem berkelanjutan.
              </p>

              <div className="flex space-x-3">
                {socialLinks.map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.href}
                    aria-label={social.label}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 bg-emerald-700 hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Platform */}
          <div>
            <motion.h4
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-bold text-lg mb-4 flex items-center"
            >
              <FaRocket className="mr-2 text-emerald-400" />
              Platform
            </motion.h4>
            <ul className="space-y-2">
              {footerLinks.platform.map((link, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <button
                    onClick={() => handleNavClick(link.key)}
                    className="flex items-center space-x-2 text-emerald-200 hover:text-white transition-colors text-sm"
                  >
                    <span>{link.icon}</span>
                    <span>{link.name}</span>
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <motion.h4
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-bold text-lg mb-4"
            >
              Perusahaan
            </motion.h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <a
                    href={link.href}
                    className="text-emerald-200 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Support & Resources */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {["support", "resources"].map((section) => (
                <div key={section}>
                  <motion.h4
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-bold text-lg mb-4"
                  >
                    {section === "support" ? "Dukungan" : "Sumber Daya"}
                  </motion.h4>
                  <ul className="space-y-2">
                    {footerLinks[section].map((link, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <a
                          href={link.href}
                          className="text-emerald-200 hover:text-white transition-colors text-sm"
                        >
                          {link.name}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="border-t border-emerald-700 pt-6 mb-6 text-sm text-emerald-200 space-y-3">
          <div className="flex items-center space-x-3">
            <FaMapMarkerAlt className="text-emerald-400" />
            <span>Jl. Sekolahan Sidokare No. 123, Sidoarjo, Indonesia</span>
          </div>
          <div className="flex items-center space-x-3">
            <FaPhone className="text-emerald-400" />
            <span>+62 88 2261 5678</span>
          </div>
          <div className="flex items-center space-x-3">
            <FaEnvelope className="text-emerald-400" />
            <span>info@sirkuler.id</span>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-emerald-700 pt-6 flex flex-col sm:flex-row justify-between items-center text-sm text-emerald-200 gap-4">
          <span>© {currentYear} Sirkuler. All rights reserved.</span>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white">Kebijakan Privasi</a>
            <a href="#" className="hover:text-white">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
