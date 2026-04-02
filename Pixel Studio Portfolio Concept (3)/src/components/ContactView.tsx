import { motion } from 'motion/react';
import { ArrowLeft, Mail, Youtube, Linkedin, BookOpen, Send } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface ContactViewProps {
  onBack: () => void;
}

export function ContactView({ onBack }: ContactViewProps) {
  const [terminalText, setTerminalText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const typeMessage = (message: string) => {
    setIsTyping(true);
    let index = 0;
    const interval = setInterval(() => {
      if (index < message.length) {
        setTerminalText(message.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 50);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      typeMessage('ERROR: All fields are required');
      return;
    }

    setIsSubmitting(true);
    typeMessage('Transmitting message...');

    try {
      // Use Web3Forms free service - no backend needed!
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'YOUR_WEB3FORMS_KEY', // User needs to sign up at web3forms.com to get their key
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New message from ${formData.name} via Aditi's Protocol`,
          from_name: "Aditi's Protocol Contact Form",
          to_email: 'officialaditisaxena@gmail.com',
        }),
      });

      const data = await response.json();

      if (data.success) {
        typeMessage('SUCCESS: Message transmitted! Aditi will respond within 24 hours.');
        setFormData({ name: '', email: '', message: '' });
        toast.success('Message transmitted! Aditi will respond within 24 hours.');
      } else {
        // Fallback to mailto if Web3Forms isn't configured
        const mailtoLink = `mailto:officialaditisaxena@gmail.com?subject=Message from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message + '\n\nReply to: ' + formData.email)}`;
        window.location.href = mailtoLink;
        typeMessage('Opening your email client...');
        toast.info('Opening your email client to send the message');
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
      // Fallback to mailto
      const mailtoLink = `mailto:officialaditisaxena@gmail.com?subject=Message from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message + '\n\nReply to: ' + formData.email)}`;
      window.location.href = mailtoLink;
      typeMessage('Opening your email client...');
      toast.info('Opening your email client to send the message');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0d0d1a]">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: 'linear-gradient(#7b5cfb 1px, transparent 1px), linear-gradient(90deg, #7b5cfb 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            imageRendering: 'pixelated',
          }}
        />
      </div>

      <div className="relative z-10 w-full h-full overflow-y-auto p-8">
        {/* Back button */}
        <motion.button
          className="pixel-interactive mb-8 flex items-center gap-2 px-4 py-2 bg-[#1a1a2e] border-2 border-[#7b5cfb] text-[#7b5cfb] hover:bg-[#7b5cfb] hover:text-white transition-colors"
          onClick={onBack}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: '20px',
          }}
        >
          <ArrowLeft className="w-5 h-5" />
          BACK TO PROTOCOL
        </motion.button>

        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1
              className="text-[#7b5cfb] mb-4"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '28px',
                textShadow: '0 0 20px rgba(123, 92, 251, 0.6)',
              }}
            >
              CONTACT.SYS
            </h1>
            <p
              className="text-[#00ffd1]"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
              }}
            >
              Let's connect and build something amazing
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Terminal-style contact info */}
            <motion.div
              className="bg-[#0a0a0a] border-4 border-[#2a2a4a] p-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              style={{
                imageRendering: 'pixelated',
                boxShadow: '0 0 30px rgba(123, 92, 251, 0.3)',
              }}
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-[#2a2a4a]">
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-[#ff6ec7]" />
                  <div className="w-3 h-3 bg-[#ffd700]" />
                  <div className="w-3 h-3 bg-[#00ffd1]" />
                </div>
                <span
                  className="text-[#7b5cfb] ml-2"
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: '16px',
                  }}
                >
                  contact_terminal.exe
                </span>
              </div>

              {/* Terminal content */}
              <div
                className="font-mono text-[#00ff00] space-y-2"
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: '18px',
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[#7b5cfb]">$</span>
                  <span>Loading contact information...</span>
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[#00ffd1]">{'>'}</span>
                      <span className="text-white">EMAIL:</span>
                      <span className="text-[#00ffd1]">officialaditisaxena@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#00ffd1]">{'>'}</span>
                      <span className="text-white">STATUS:</span>
                      <motion.span
                        className="text-[#00ff00]"
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        AVAILABLE FOR PROJECTS
                      </motion.span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#00ffd1]">{'>'}</span>
                      <span className="text-white">RESPONSE TIME:</span>
                      <span className="text-[#ffd700]">~24 HOURS</span>
                    </div>
                  </div>
                </motion.div>

                {/* Typing effect area */}
                {terminalText && (
                  <motion.div
                    className="mt-6 pt-4 border-t-2 border-[#2a2a4a]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-[#7b5cfb]">$</span>
                      <span className="text-[#00ffd1]">{terminalText}</span>
                      {isTyping && (
                        <motion.span
                          className="inline-block w-2 h-4 bg-[#00ffd1]"
                          animate={{ opacity: [1, 0] }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                        />
                      )}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Social links terminal style */}
              <div className="mt-6 pt-4 border-t-2 border-[#2a2a4a]">
                <div
                  className="text-[#7b5cfb] mb-3"
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: '16px',
                  }}
                >
                  $ ls social_links/
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Youtube, label: 'YOUTUBE', color: '#ff6ec7', link: 'https://www.youtube.com/@iaditisaxena11' },
                    { icon: Linkedin, label: 'LINKEDIN', color: '#00ffd1', link: 'https://www.linkedin.com/in/aditisaxena11/' },
                    { icon: BookOpen, label: 'MEDIUM', color: '#7b5cfb', link: 'https://medium.com/@iaditisaxena11' },
                    { icon: Mail, label: 'EMAIL', color: '#ffd700', link: 'mailto:officialaditisaxena@gmail.com' },
                  ].map((social) => (
                    <motion.button
                      key={social.label}
                      className="pixel-interactive flex items-center gap-2 px-3 py-2 bg-[#1a1a2e] border-2"
                      style={{
                        borderColor: social.color,
                        color: social.color,
                        fontFamily: "'VT323', monospace",
                        fontSize: '14px',
                      }}
                      whileHover={{
                        backgroundColor: social.color,
                        color: '#0a0a0a',
                        scale: 1.05,
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        if (social.link) {
                          window.open(social.link, '_blank');
                          typeMessage(`Opening ${social.label}...`);
                        } else {
                          typeMessage(`${social.label} link coming soon...`);
                        }
                      }}
                    >
                      <social.icon className="w-4 h-4" />
                      {social.label}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Message form - retro style */}
            <motion.div
              className="bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] border-4 border-[#2a2a4a] p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              style={{
                imageRendering: 'pixelated',
                boxShadow: '0 0 30px rgba(0, 255, 209, 0.3)',
              }}
            >
              <h3
                className="text-[#00ffd1] mb-6"
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: '16px',
                  textShadow: '0 0 10px rgba(0, 255, 209, 0.6)',
                }}
              >
                SEND MESSAGE
              </h3>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label
                    className="block text-[#7b5cfb] mb-2"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                    }}
                  >
                    {'> NAME:'}
                  </label>
                  <input
                    type="text"
                    className="w-full bg-[#0a0a0a] border-2 border-[#3a3a5a] px-4 py-2 text-[#00ffd1] focus:border-[#00ffd1] focus:outline-none transition-colors"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                    }}
                    placeholder="Enter your name..."
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label
                    className="block text-[#7b5cfb] mb-2"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                    }}
                  >
                    {'> EMAIL:'}
                  </label>
                  <input
                    type="email"
                    className="w-full bg-[#0a0a0a] border-2 border-[#3a3a5a] px-4 py-2 text-[#00ffd1] focus:border-[#00ffd1] focus:outline-none transition-colors"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                    }}
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div>
                  <label
                    className="block text-[#7b5cfb] mb-2"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                    }}
                  >
                    {'> MESSAGE:'}
                  </label>
                  <textarea
                    rows={6}
                    className="w-full bg-[#0a0a0a] border-2 border-[#3a3a5a] px-4 py-2 text-[#00ffd1] focus:border-[#00ffd1] focus:outline-none transition-colors resize-none"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                    }}
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <motion.button
                  type="submit"
                  className="pixel-interactive w-full flex items-center justify-center gap-3 px-6 py-3 bg-[#7b5cfb] border-2 border-[#7b5cfb] text-white"
                  whileHover={{
                    backgroundColor: '#00ffd1',
                    borderColor: '#00ffd1',
                    boxShadow: '0 0 20px rgba(0, 255, 209, 0.6)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isSubmitting}
                  style={{
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: '14px',
                  }}
                >
                  <Send className="w-5 h-5" />
                  TRANSMIT
                </motion.button>
              </form>

              {/* Decorative elements */}
              <div className="mt-6 pt-6 border-t-2 border-[#2a2a4a] flex justify-between items-center">
                <div className="flex gap-2">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-3 h-3 bg-[#00ffd1]"
                      animate={{
                        opacity: [0.3, 1, 0.3],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                      style={{ imageRendering: 'pixelated' }}
                    />
                  ))}
                </div>
                <span
                  className="text-[#5a5a7a]"
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: '14px',
                  }}
                >
                  ENCRYPTED CONNECTION
                </span>
              </div>
            </motion.div>
          </div>

          {/* Additional info cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <InfoCard 
              title="LOCATION" 
              value="Remote / Worldwide" 
              color="#7b5cfb"
            />
            <InfoCard 
              title="TIMEZONE" 
              value="UTC -5 (EST)" 
              color="#00ffd1"
            />
            <InfoCard 
              title="AVAILABILITY" 
              value="Open to Work" 
              color="#ff6ec7"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

interface InfoCardProps {
  title: string;
  value: string;
  color: string;
}

function InfoCard({ title, value, color }: InfoCardProps) {
  return (
    <motion.div
      className="bg-[#1a1a2e] border-2 p-4 text-center"
      style={{
        borderColor: color,
        imageRendering: 'pixelated',
      }}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 20px ${color}40`,
      }}
    >
      <div
        className="mb-2"
        style={{
          color,
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '12px',
        }}
      >
        {title}
      </div>
      <div
        className="text-[#c0c0d0]"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: '18px',
        }}
      >
        {value}
      </div>
    </motion.div>
  );
}