import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import GlassCard from '../ui/GlassCard';
import AnimatedInput from '../ui/AnimatedInput';
import MagneticButton from '../ui/MagneticButton';
import FadeInOnScroll from '../animations/FadeInOnScroll';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: 'success', message: 'Opening your email client...' });

    const { name, email, subject, message } = formData;
    
    // Constructing the mailto URL
    const mailtoSubject = encodeURIComponent(subject || `Inquiry from Portfolio - ${name}`);
    const mailtoBody = encodeURIComponent(
      `Full Name: ${name}\n` +
      `Reply-To: ${email}\n\n` +
      `Message:\n${message}`
    );

    // Redirect to default mail app
    window.location.href = `mailto:soorajvadakkumpuram@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    // Reset status after a brief delay
    setTimeout(() => {
      setIsSubmitting(false);
      setStatus({ type: '', message: '' });
      // Optionally clear form
      // setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2500);
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          title="Get In Touch" 
          subtitle="Let's Create Something Epic" 
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <FadeInOnScroll className="space-y-8" direction="right">
            <div className="text-lg text-white/70 leading-relaxed">
              I'm always open to discussing new projects, creative ideas or 
              opportunities to be part of your visions. Whether you have a 
              fully fleshed out project or just a rough idea, my inbox is always open.
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-neon-cyan transition-all duration-300 group-hover:scale-110 group-hover:border-neon-cyan/50">
                  <FaEnvelope className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-white/40">Email</p>
                  <p className="text-white font-medium">soorajvadakkumpuram@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-neon-cyan transition-all duration-300 group-hover:scale-110 group-hover:border-neon-cyan/50">
                  <FaGithub className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-white/40">GitHub</p>
                  <p className="text-white font-medium">github.com/Sooraj146</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-neon-pink transition-all duration-300 group-hover:scale-110 group-hover:border-neon-pink/50">
                  <FaLinkedin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-white/40">LinkedIn</p>
                  <p className="text-white font-medium">linkedin.com/in/sooraj-v-948426352</p>
                </div>
              </div>
            </div>
          </FadeInOnScroll>

          {/* Contact Form */}
          <FadeInOnScroll direction="left" delay={0.2}>
            <GlassCard className="p-6 md:p-12" hoverGlow interactive>
              <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <AnimatedInput 
                    label="Full Name" 
                    name="name" 
                    placeholder="John Doe" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                  <AnimatedInput 
                    label="Email Address" 
                    type="email" 
                    name="email" 
                    placeholder="john@example.com" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <AnimatedInput 
                  label="Subject" 
                  name="subject" 
                  placeholder="Project Inquiry" 
                  value={formData.subject}
                  onChange={handleChange}
                />
                <AnimatedInput 
                  label="Message" 
                  name="message" 
                  placeholder="Tell me about your project..." 
                  textarea 
                  value={formData.message}
                  onChange={handleChange}
                  required 
                />
                
                {status.message && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-lg text-sm font-medium ${
                      status.type === 'success' 
                        ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}
                  >
                    {status.message}
                  </motion.div>
                )}

                <div className="pt-4">
                  <MagneticButton 
                    type="submit"
                    variant="primary" 
                    className="w-full py-4 text-base"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Opening Mail App...' : 'Send Message'}
                  </MagneticButton>
                </div>
              </form>
            </GlassCard>
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  );
}
