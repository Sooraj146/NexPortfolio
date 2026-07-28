import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import SocialIcon from '../ui/SocialIcon';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-dark-bg/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          className="flex flex-col md:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex-1 text-center md:text-left">
            <p className="text-sm text-white/40 font-medium">
              © {new Date().getFullYear()} <span className="text-white/60">Sooraj V.</span> Crafted with precision & passion.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <SocialIcon
              href="https://github.com/Sooraj146"
              icon={FaGithub}
              label="GitHub"
              color="#fff"
            />
            <SocialIcon
              href="https://www.linkedin.com/in/sooraj-2004-profile/"
              icon={FaLinkedin}
              label="LinkedIn"
              color="#0077b5"
            />
            <SocialIcon
              href="https://wa.me/918547869146"
              icon={FaWhatsapp}
              label="WhatsApp"
              color="#25D366"
            />
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
