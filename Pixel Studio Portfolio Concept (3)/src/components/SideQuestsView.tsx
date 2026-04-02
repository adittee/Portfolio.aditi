import { motion } from 'motion/react';
import { ArrowLeft, GraduationCap, Heart, Sparkles, Star, BookOpen, Palette, Music, PenTool, ExternalLink, ChevronRight, Video, Trophy } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SideQuestsViewProps {
  onBack: () => void;
}

type HobbyView = 'main' | 'reading' | 'art' | 'music' | 'writing' | 'content';

export function SideQuestsView({ onBack }: SideQuestsViewProps) {
  const [currentView, setCurrentView] = useState<HobbyView>('main');
  const [lightboxImage, setLightboxImage] = useState<{ url: string; caption: string } | null>(null);

  if (currentView === 'reading') {
    return <ReadingView onBack={() => setCurrentView('main')} />;
  }

  if (currentView === 'art') {
    return <ArtView onBack={() => setCurrentView('main')} />;
  }

  if (currentView === 'music') {
    return <MusicView onBack={() => setCurrentView('main')} />;
  }

  if (currentView === 'writing') {
    return <WritingView onBack={() => setCurrentView('main')} />;
  }

  if (currentView === 'content') {
    return <ContentCreationView onBack={() => setCurrentView('main')} />;
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#0d0d1a] to-[#1a1a2e] overflow-y-auto">
      {/* Animated background stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              imageRendering: 'pixelated',
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto p-8">
        {/* Back button */}
        <motion.button
          className="flex items-center gap-2 mb-8 text-[#00ffd1] hover:text-[#7b5cfb] transition-colors"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: '20px',
          }}
          onClick={onBack}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
        >
          <ArrowLeft className="w-6 h-6" />
          BACK TO HUB
        </motion.button>

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1
            className="text-[#00ffd1] mb-4"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '32px',
              textShadow: '0 0 20px rgba(0, 255, 209, 0.6)',
            }}
          >
            SIDE QUESTS
          </h1>
          <p
            className="text-[#7b5cfb]"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '20px',
            }}
          >
            Hobbies & Learning • Leveling Up Skills
          </p>
        </motion.div>

        {/* Certifications Section */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Star className="w-8 h-8 text-[#7b5cfb]" />
            <h2
              className="text-[#7b5cfb]"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '20px',
              }}
            >
              EXPERIENCE & LEARNINGS
            </h2>
          </div>

          <CertificationsSection onOpenCertificate={(url, caption) => setLightboxImage({ url, caption })} />
        </motion.div>

        {/* Hobbies Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Heart className="w-8 h-8 text-[#00ffd1]" />
            <h2
              className="text-[#00ffd1]"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '20px',
              }}
            >
              HOBBIES & INTERESTS
            </h2>
          </div>

          {/* Hobbies Grid - placeholder for hobby content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ClickableHobbyCard
              title="Reading"
              description="Books > Humans. Forever and always."
              color="#00ffd1"
              icon={<BookOpen className="w-8 h-8" />}
              onClick={() => setCurrentView('reading')}
            />
            <ClickableHobbyCard
              title="Art & Craft"
              description="Drawing, doodling, and creating magic."
              color="#7b5cfb"
              icon={<Palette className="w-8 h-8" />}
              onClick={() => setCurrentView('art')}
            />
            <ClickableHobbyCard
              title="Music"
              description="My escape from this world."
              color="#ffd700"
              icon={<Music className="w-8 h-8" />}
              onClick={() => setCurrentView('music')}
            />
            <ClickableHobbyCard
              title="Creative Writing"
              description="From book lover to storyteller."
              color="#ff6b9d"
              icon={<PenTool className="w-8 h-8" />}
              onClick={() => setCurrentView('writing')}
            />
            <ClickableHobbyCard
              title="Content Creation"
              description="Documenting the journey from nowhere to somewhere."
              color="#00ffd1"
              icon={<Video className="w-8 h-8" />}
              onClick={() => setCurrentView('content')}
            />
          </div>
        </motion.div>

        {/* Lightbox for certificate images */}
        {lightboxImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              className="relative w-full h-full flex flex-col items-center justify-center"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 z-10 text-white bg-[#7b5cfb] px-6 py-3 hover:bg-[#00ffd1] transition-colors border-2 border-white"
                style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '14px' }}
                onClick={() => setLightboxImage(null)}
              >
                CLOSE [X]
              </button>
              <img
                src={lightboxImage.url}
                alt={lightboxImage.caption}
                className="max-w-full max-h-[85vh] w-auto h-auto object-contain"
                style={{ imageRendering: 'high-quality' }}
              />
              <p
                className="text-center text-[#00ffd1] mt-6 px-4"
                style={{ fontFamily: "'VT323', monospace", fontSize: '24px', textShadow: '0 0 10px rgba(0, 255, 209, 0.6)' }}
              >
                {lightboxImage.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function CertificationsSection({ onOpenCertificate }: { onOpenCertificate: (url: string, caption: string) => void }) {
  const certificates = [
    {
      id: 'mun',
      title: 'High Commendation',
      organization: 'Model United Nations',
      year: '2025',
      story: 'Represented my college at an inter college MUN, engaging in diplomatic simulations and crisis management. Led discussions on international policy and earned recognition for outstanding performance.',
      imageUrl: 'https://iili.io/BqQCYaR.png',
      color: '#00ffd1'
    },
    {
      id: 'softskills',
      title: 'Soft Skills Certification',
      organization: 'IIT Kanpur',
      year: '2024',
      story: 'Completed comprehensive training in communication, leadership, and personality development. Enhanced professional skills through workshops led by industry experts.',
      imageUrl: 'https://iili.io/BqQq7Va.png',
      color: '#7b5cfb'
    },
    {
      id: 'python',
      title: 'Python Internship',
      organization: 'Pinnacle Technologies',
      year: '2025',
      story: 'Hands-on internship working on real-world Python projects. Developed applications, learned industry best practices, and collaborated with professional developers in Kolkata.',
      imageUrl: 'https://iili.io/BqQ3kjs.png',
      color: '#ffd700'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {certificates.map((cert) => (
        <motion.div
          key={cert.id}
          className="border-2 p-5 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] relative flex flex-col"
          style={{
            borderColor: cert.color,
          }}
          whileHover={{
            scale: 1.03,
            boxShadow: `0 0 25px ${cert.color}60`,
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Trophy icon */}
          <div className="flex items-center gap-3 mb-3">
            <Trophy className="w-6 h-6" style={{ color: cert.color }} />
            <h3
              style={{
                color: cert.color,
                fontFamily: "'VT323', monospace",
                fontSize: '22px',
              }}
            >
              {cert.title}
            </h3>
          </div>

          {/* Organization and year */}
          <p
            className="text-[#9999bb] mb-2"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '16px',
            }}
          >
            {cert.organization} • {cert.year}
          </p>

          {/* Story - flex-1 makes this take up available space */}
          <p
            className="text-[#9999bb] mb-4 flex-1"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '16px',
              lineHeight: '1.5',
            }}
          >
            {cert.story}
          </p>

          {/* Glowing Certificate Button - will align at bottom */}
          <motion.button
            className="w-full px-4 py-3 border-2 pixel-interactive"
            style={{
              borderColor: cert.color,
              color: cert.color,
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '12px',
              background: `linear-gradient(135deg, ${cert.color}10, transparent)`,
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: `0 0 20px ${cert.color}`,
            }}
            animate={{
              boxShadow: [
                `0 0 5px ${cert.color}40`,
                `0 0 15px ${cert.color}80`,
                `0 0 5px ${cert.color}40`,
              ],
            }}
            transition={{
              boxShadow: {
                duration: 2,
                repeat: Infinity,
              },
            }}
            onClick={() => onOpenCertificate(cert.imageUrl, `${cert.title} - ${cert.organization} (${cert.year})`)}
          >
            VIEW CERTIFICATE
          </motion.button>
        </motion.div>
      ))}
    </div>
  );
}

interface ClickableHobbyCardProps {
  title: string;
  description: string;
  color: string;
  icon: React.ReactNode;
  onClick: () => void;
}

function ClickableHobbyCard({ title, description, color, icon, onClick }: ClickableHobbyCardProps) {
  return (
    <motion.div
      className="border-2 p-6 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] relative overflow-hidden cursor-pointer group"
      style={{
        borderColor: color,
        imageRendering: 'pixelated',
      }}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 30px ${color}60`,
        borderColor: color,
      }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
    >
      {/* Decorative sparkle */}
      <motion.div
        className="absolute top-2 right-2"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <Sparkles className="w-5 h-5 text-[#7b5cfb]" />
      </motion.div>

      {/* Click indicator on hover */}
      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronRight style={{ color }} className="w-6 h-6" />
      </div>

      <div className="flex items-center gap-4 mb-3">
        <div style={{ color }}>
          {icon}
        </div>
        <h3
          style={{
            color,
            fontFamily: "'VT323', monospace",
            fontSize: '22px',
          }}
        >
          {title}
        </h3>
      </div>
      <p
        className="text-[#9999bb]"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: '18px',
          lineHeight: '1.6',
        }}
      >
        {description}
      </p>
    </motion.div>
  );
}

interface ReadingViewProps {
  onBack: () => void;
}

function ReadingView({ onBack }: ReadingViewProps) {
  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#0d0d1a] to-[#1a1a2e] overflow-y-auto">
      {/* Animated background stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              imageRendering: 'pixelated',
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto p-8 pb-20">
        {/* Back button */}
        <motion.button
          className="flex items-center gap-2 mb-8 text-[#00ffd1] hover:text-[#7b5cfb] transition-colors"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: '20px',
          }}
          onClick={onBack}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
        >
          <ArrowLeft className="w-6 h-6" />
          BACK TO SIDE QUESTS
        </motion.button>

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <BookOpen className="w-10 h-10 text-[#00ffd1]" />
            <h1
              className="text-[#00ffd1]"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '32px',
                textShadow: '0 0 20px rgba(0, 255, 209, 0.6)',
              }}
            >
              READING
            </h1>
          </div>
          <p
            className="text-[#7b5cfb] text-xl"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '22px',
            }}
          >
            Books {'>'} Humans • Forever and Always
          </p>
        </motion.div>

        {/* My Reading Journey */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2
            className="text-[#00ffd1] mb-6"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '20px',
            }}
          >
            MY READING JOURNEY
          </h2>
          <div className="border-2 border-[#00ffd1] p-6 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a]">
            <p
              className="text-[#9999bb] mb-4"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              I love books more than anything else in this world. More than humans. 
              There's something magical about getting lost in different worlds, living 
              countless lives through characters, and experiencing emotions that words 
              on pages can create.
            </p>
            <p
              className="text-[#9999bb]"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              Every book is a portal, and every page turn is an adventure. Reading isn't 
              just a hobby for me—it's my escape, my comfort, and my constant companion.
            </p>
          </div>
        </motion.div>

        {/* First Read */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2
            className="text-[#7b5cfb] mb-6"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '20px',
            }}
          >
            WHERE IT ALL BEGAN
          </h2>
          <div className="border-2 border-[#7b5cfb] p-6 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a]">
            <h3
              className="text-[#7b5cfb] mb-3"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '24px',
              }}
            >
              Harry Potter and the Sorcerer's Stone
            </h3>
            <p
              className="text-[#9999bb]"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              &gt; SYSTEM LOG: Age 7. Location: Day boarding library.
              <br />
              &gt; Status: Most pampered junior in the facility.
              <br /><br />
              Spotted seniors reading something called "Harry Potter" - Part 3, Prisoner of Azkaban. Asked what he was reading. He downloaded the lore. Said I could start too. Got me Part 1: The Sorcerer's Stone.
              <br /><br />
              &gt; ERROR: English proficiency level insufficient
              <br />
              &gt; SOLUTION: Deployed 3 dictionaries
              <br />
              &nbsp;&nbsp;- English → Hindi
              <br />
              &nbsp;&nbsp;- English → English  
              <br />
              &nbsp;&nbsp;- Hindi → English
              <br /><br />
              &gt; CRITICAL SUPPORT: Patient seniors explained the entire book. Page by page. Line by line.
              <br /><br />
              &gt; OUTCOME: Started reading.
              <br />
              &gt; STATUS: Never looked back.
              <br />
              &gt; ADDICTION LEVEL: Maximum.
            </p>
          </div>
        </motion.div>

        {/* Recent Reads */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2
            className="text-[#ff6b9d] mb-6"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '20px',
            }}
          >
            RECENT READS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <BookCard
              title="Then There Were None"
              author="Agatha Christie"
              thoughts="A masterclass in mystery writing. Ten strangers, one island, and a killer among them. Christie weaves suspense like no one else—every page had me questioning everything."
              color="#ff6b9d"
            />
            <BookCard
              title="The Maid"
              author="Nita Prose"
              thoughts="Molly's innocence and unique perspective made this mystery unforgettable. A murder mystery wrapped in heart and hope—proof that different doesn't mean less."
              color="#ff6b9d"
            />
            <BookCard
              title="The Forest of Enchantments"
              author="Chitra Banerjee Divakaruni"
              thoughts="Sita's story retold through her eyes. Mythology meets feminism, and it's beautiful. This book reminded me that every story has multiple truths."
              color="#ff6b9d"
            />
            <BookCard
              title="Rock Paper Scissors"
              author="Alice Feeney"
              thoughts="A twisted psychological thriller that kept me up all night. Marriage, secrets, and a weekend getaway gone wrong. The ending? Chef's kiss."
              color="#ff6b9d"
            />
          </div>
        </motion.div>

        {/* Forever Favorites */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2
            className="text-[#ffd700] mb-6"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '20px',
            }}
          >
            FOREVER FAVORITES
          </h2>
          <div className="space-y-6">
            <FavoriteBookCard
              title="Harry Potter (Entire Series)"
              author="J.K. Rowling"
              whySpecial="This is where it all began. My first love in literature. I've read the entire series more times than I can count. Hogwarts isn't just a school—it's home. These books taught me about friendship, bravery, love, and that even in the darkest times, there's always light. Every re-read feels like coming home."
              color="#ffd700"
            />
            <FavoriteBookCard
              title="The Silent Patient"
              author="Alex Michaelides"
              whySpecial="A psychological thriller that left me speechless (pun intended). Alicia's silence speaks volumes, and that plot twist? I had to immediately flip back and re-read everything. This book taught me that silence can be the loudest confession."
              color="#ffd700"
            />
            <FavoriteBookCard
              title="Terms and Conditions (Dreamland Billionaires, Book 2)"
              author="Lauren Asher"
              whySpecial="Romance done right. Declan and Iris gave me butterflies, made me laugh, and reminded me that vulnerability is strength. This isn't just a billionaire romance—it's about healing, growth, and finding someone who sees you. The banter alone is worth every page."
              color="#ffd700"
            />
            <FavoriteBookCard
              title="The Song of Achilles"
              author="Madeline Miller"
              whySpecial="This book destroyed me in the best way possible. A love story that transcends time, war, and fate. Miller's writing is poetry. Patroclus and Achilles' story is tragic, beautiful, and achingly real. I ugly-cried and immediately wanted to read it again. Some books change you—this is one of them."
              color="#ffd700"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

interface BookCardProps {
  title: string;
  author: string;
  thoughts: string;
  color: string;
}

function BookCard({ title, author, thoughts, color }: BookCardProps) {
  return (
    <motion.div
      className="border-2 p-4 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a]"
      style={{
        borderColor: color,
      }}
      whileHover={{
        scale: 1.03,
        boxShadow: `0 0 20px ${color}40`,
      }}
    >
      <h3
        className="mb-1"
        style={{
          color,
          fontFamily: "'VT323', monospace",
          fontSize: '22px',
        }}
      >
        {title}
      </h3>
      <p
        className="text-[#7b5cfb] mb-3"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: '18px',
        }}
      >
        by {author}
      </p>
      <p
        className="text-[#9999bb]"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: '18px',
          lineHeight: '1.6',
        }}
      >
        {thoughts}
      </p>
    </motion.div>
  );
}

interface FavoriteBookCardProps {
  title: string;
  author: string;
  whySpecial: string;
  color: string;
}

function FavoriteBookCard({ title, author, whySpecial, color }: FavoriteBookCardProps) {
  return (
    <motion.div
      className="border-2 p-6 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] relative overflow-hidden"
      style={{
        borderColor: color,
      }}
      whileHover={{
        scale: 1.02,
        boxShadow: `0 0 30px ${color}60`,
      }}
    >
      {/* Star decoration */}
      <motion.div
        className="absolute top-4 right-4"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      >
        <Star style={{ color }} className="w-6 h-6 fill-current" />
      </motion.div>

      <h3
        className="mb-2"
        style={{
          color,
          fontFamily: "'VT323', monospace",
          fontSize: '26px',
        }}
      >
        {title}
      </h3>
      <p
        className="text-[#7b5cfb] mb-4"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: '20px',
        }}
      >
        by {author}
      </p>
      <p
        className="text-[#9999bb]"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: '20px',
          lineHeight: '1.8',
        }}
      >
        {whySpecial}
      </p>
    </motion.div>
  );
}

interface ArtViewProps {
  onBack: () => void;
}

function ArtView({ onBack }: ArtViewProps) {
  const [lightboxImage, setLightboxImage] = useState<{ url: string; caption: string } | null>(null);

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#0d0d1a] to-[#1a1a2e] overflow-y-auto">
      {/* Animated background stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              imageRendering: 'pixelated',
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto p-8 pb-20">
        {/* Back button */}
        <motion.button
          className="flex items-center gap-2 mb-8 text-[#7b5cfb] hover:text-[#00ffd1] transition-colors"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: '20px',
          }}
          onClick={onBack}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
        >
          <ArrowLeft className="w-6 h-6" />
          BACK TO SIDE QUESTS
        </motion.button>

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <Palette className="w-10 h-10 text-[#7b5cfb]" />
            <h1
              className="text-[#7b5cfb]"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '32px',
                textShadow: '0 0 20px rgba(123, 92, 251, 0.6)',
              }}
            >
              ART & SKETCHES
            </h1>
          </div>
          <p
            className="text-[#00ffd1]"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '22px',
            }}
          >
            Drawing • Doodling • Creating Magic
          </p>
        </motion.div>

        {/* About My Art */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2
            className="text-[#7b5cfb] mb-6"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '20px',
            }}
          >
            MY CREATIVE SPACE
          </h2>
          <div className="border-2 border-[#7b5cfb] p-6 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a]">
            <p
              className="text-[#9999bb] mb-4"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              Art is where my imagination comes to life. Whether it's drawing portraits, 
              random doodling during meetings, or experimenting with continuous line art, 
              there's pure joy in making something from nothing.
            </p>
            <p
              className="text-[#9999bb]"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              Every sketch tells a story, every doodle captures a moment. Some turn out 
              exactly as planned, others... well, let's just say the journey is more fun 
              than the destination. Click any image to view it full-size!
            </p>
          </div>
        </motion.div>

        {/* Sketches & Drawings Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2
            className="text-[#00ffd1] mb-6"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '20px',
            }}
          >
            MY SKETCHES & DOODLES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ArtworkCard
              imageUrl="https://iili.io/BBbCMkN.jpg"
              caption="Billie Eilish Portrait"
              description="Tried to capture Billie's vibe. Drawing celebrities is hard, but it's all about the practice, right? Her style is so unique—those eyes, that energy. This was my attempt at bringing that to paper."
              color="#7b5cfb"
              onClick={() => setLightboxImage({ 
                url: 'https://iili.io/BBbCMkN.jpg', 
                caption: 'Billie Eilish Portrait - Tried to capture her unique vibe and energy' 
              })}
            />
            
            <ArtworkCard
              imageUrl="https://iili.io/BBbA05G.jpg"
              caption="Marshmello"
              description="The famous Marshmello man before the face reveal, of course! That helmet is iconic. Drawing geometric shapes mixed with character is oddly satisfying. Plus, who doesn't love a mystery masked DJ?"
              color="#00ffd1"
              onClick={() => setLightboxImage({ 
                url: 'https://iili.io/BBbA05G.jpg', 
                caption: 'Marshmello - The famous masked DJ before the face reveal' 
              })}
            />
            
            <ArtworkCard
              imageUrl="https://iili.io/BBb1CgV.jpg"
              caption="The Poison Maiden"
              description="This was supposed to be my version of the poison maiden. Too many TV serials with mumma that time, lol. All those dramatic storylines seeped into my art. She's mysterious, dangerous, and beautifully tragic."
              color="#ff6b9d"
              onClick={() => setLightboxImage({ 
                url: 'https://iili.io/BBb1CgV.jpg', 
                caption: 'The Poison Maiden - Inspired by too many dramatic TV serials with mumma' 
              })}
            />
            
            <ArtworkCard
              imageUrl="https://iili.io/BBbhjtI.jpg"
              caption="Continuous Line Drawing #1"
              description="Continuous line drawing challenge—pen never leaves the paper. It's harder than it looks! Your brain has to map the entire path before you start. One smooth, unbroken flow creating something whole."
              color="#ffd700"
              onClick={() => setLightboxImage({ 
                url: 'https://iili.io/BBbhjtI.jpg', 
                caption: 'Continuous Line Drawing #1 - Pen never leaves the paper challenge' 
              })}
            />
            
            <ArtworkCard
              imageUrl="https://iili.io/BBbeSTv.jpg"
              caption="Continuous Line Drawing #2"
              description="Another continuous line experiment. There's something meditative about this technique. You can't overthink it—just trust your hand and let the line guide you. Imperfections become part of the art."
              color="#7b5cfb"
              onClick={() => setLightboxImage({ 
                url: 'https://iili.io/BBbeSTv.jpg', 
                caption: 'Continuous Line Drawing #2 - Meditative flow, trusting the process' 
              })}
            />
            
            <ArtworkCard
              imageUrl="https://iili.io/BBb8ea9.jpg"
              caption="Disney Princess (Attempt)"
              description="It was supposed to be a Disney princess. Key word: supposed to be. The hair came out nice though! Drawing Disney style is an art form on its own—those big eyes, delicate features, and magical aura."
              color="#00ffd1"
              onClick={() => setLightboxImage({ 
                url: 'https://iili.io/BBb8ea9.jpg', 
                caption: 'Disney Princess Attempt - The hair came out nice at least!' 
              })}
            />
            
            <ArtworkCard
              imageUrl="https://iili.io/BBbr8lV.jpg"
              caption="Digital Art Experiment"
              description="Some digital art because why not? Switching from paper to screen is a whole different game. Different tools, different textures, but the same creative chaos. Digital opens up a world of colors and effects."
              color="#ff6b9d"
              onClick={() => setLightboxImage({ 
                url: 'https://iili.io/BBbr8lV.jpg', 
                caption: 'Digital Art Experiment - Exploring new creative tools and techniques' 
              })}
            />
            
            <ArtworkCard
              imageUrl="https://iili.io/BBbLXRV.jpg"
              caption="Random Doodling"
              description="And of course, some random doodling. This is where the magic happens—no plan, no pressure, just pen on paper. Doodles during calls, meetings, or when my brain needs to wander. Pure, unfiltered creativity."
              color="#ffd700"
              onClick={() => setLightboxImage({ 
                url: 'https://iili.io/BBbLXRV.jpg', 
                caption: 'Random Doodling - No plan, no pressure, just pure creativity' 
              })}
            />
          </div>
        </motion.div>
      </div>

      {/* Lightbox for full-size images */}
      {lightboxImage && (
        <motion.div
          className="fixed inset-0 z-[45] flex items-center justify-center bg-black bg-opacity-95 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setLightboxImage(null)}
        >
          <motion.div
            className="relative max-w-6xl max-h-[90vh] overflow-hidden"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 z-10 text-white bg-[#7b5cfb] px-6 py-3 hover:bg-[#00ffd1] transition-colors border-2 border-white pixel-interactive"
              style={{ fontFamily: "'VT323', monospace", fontSize: '22px' }}
              onClick={() => setLightboxImage(null)}
            >
              ✕ CLOSE
            </button>
            <img
              src={lightboxImage.url}
              alt={lightboxImage.caption}
              className="max-w-full max-h-[85vh] object-contain"
              style={{ imageRendering: 'auto' }}
            />
            <div className="bg-[#0d0d1a] border-2 border-[#00ffd1] p-4 mt-4">
              <p
                className="text-center text-[#00ffd1]"
                style={{ fontFamily: "'VT323', monospace", fontSize: '22px', lineHeight: '1.6' }}
              >
                {lightboxImage.caption}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

interface ArtworkCardProps {
  imageUrl: string;
  caption: string;
  description: string;
  color: string;
  onClick: () => void;
}

function ArtworkCard({ imageUrl, caption, description, color, onClick }: ArtworkCardProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <motion.div
      className="border-2 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] overflow-hidden"
      style={{
        borderColor: color,
      }}
      whileHover={{
        scale: 1.03,
        borderColor: color,
        boxShadow: `0 0 30px ${color}60`,
      }}
    >
      {/* Image with reveal effect */}
      <div 
        className="relative overflow-hidden bg-gradient-to-br from-[#2a2a4a]/80 to-[#1a1a2e]/80 aspect-square flex items-center justify-center cursor-pointer"
        onClick={() => setRevealed(true)}
      >
        {/* Ripple effect when not revealed */}
        {!revealed && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-transparent via-[#7b5cfb]/20 to-transparent"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          />
        )}

        {/* Content */}
        <motion.div
          className="relative w-full h-full flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: revealed ? 1 : 0.3 }}
          transition={{ duration: 1 }}
        >
          {!revealed ? (
            <div className="text-center">
              <motion.p
                className="text-[#7b5cfb]"
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: '14px',
                }}
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                CLICK TO REVEAL
              </motion.p>
            </div>
          ) : (
            <motion.div
              className="w-full h-full p-4 flex items-center justify-center cursor-pointer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
              whileHover={{ scale: 1.05 }}
            >
              <ImageWithFallback
                src={imageUrl}
                alt={caption}
                className="max-w-full max-h-full object-contain"
              />
              {/* Hover overlay for fullsize */}
              <motion.div 
                className="absolute inset-0 bg-black flex items-center justify-center"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.6 }}
                transition={{ duration: 0.3 }}
              >
                <p
                  className="text-white text-center px-4"
                  style={{ fontFamily: "'VT323', monospace", fontSize: '20px' }}
                >
                  🔍 Click to View Full Size
                </p>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Caption and description */}
      <div className="p-4">
        <h3
          className="mb-2"
          style={{
            color,
            fontFamily: "'VT323', monospace",
            fontSize: '22px',
          }}
        >
          {caption}
        </h3>
        <p
          className="text-[#9999bb]"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: '18px',
            lineHeight: '1.6',
          }}
        >
          {description}
        </p>
      </div>
    </motion.div>
  );
}

function ArtPlaceholder({ text }: { text: string }) {
  return (
    <motion.div
      className="border-2 border-[#7b5cfb] bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] aspect-square flex items-center justify-center relative overflow-hidden group"
      whileHover={{
        scale: 1.03,
        borderColor: '#00ffd1',
        boxShadow: '0 0 30px rgba(0, 255, 209, 0.3)',
      }}
    >
      {/* Grid pattern for artistic feel */}
      <div className="absolute inset-0 opacity-10" style={{ 
        backgroundImage: 'linear-gradient(#7b5cfb 1px, transparent 1px), linear-gradient(90deg, #7b5cfb 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}/>
      
      <p
        className="text-[#7b5cfb] text-center p-6 relative z-10"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: '20px',
        }}
      >
        {text}
      </p>
    </motion.div>
  );
}

interface MusicViewProps {
  onBack: () => void;
}

function MusicView({ onBack }: MusicViewProps) {
  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#0d0d1a] to-[#1a1a2e] overflow-y-auto">
      {/* Animated background stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              imageRendering: 'pixelated',
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto p-8 pb-20">
        {/* Back button */}
        <motion.button
          className="flex items-center gap-2 mb-8 text-[#ffd700] hover:text-[#00ffd1] transition-colors"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: '20px',
          }}
          onClick={onBack}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
        >
          <ArrowLeft className="w-6 h-6" />
          BACK TO SIDE QUESTS
        </motion.button>

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <Music className="w-10 h-10 text-[#ffd700]" />
            <h1
              className="text-[#ffd700]"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '32px',
                textShadow: '0 0 20px rgba(255, 215, 0, 0.6)',
              }}
            >
              MUSIC
            </h1>
          </div>
          <p
            className="text-[#7b5cfb]"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '22px',
            }}
          >
            My Escape From This World
          </p>
        </motion.div>

        {/* About Music */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="border-2 border-[#ffd700] p-6 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a]">
            <p
              className="text-[#9999bb] mb-4"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              Music is my escape. When the world gets too loud, I put on my headphones 
              and drift away to somewhere better. Every song is a journey, every melody 
              is a memory, and every beat is a heartbeat synced with my soul.
            </p>
            <p
              className="text-[#9999bb]"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              Whether I'm coding, creating, or just existing, music is always there—
              my constant companion in this chaotic world.
            </p>
          </div>
        </motion.div>

        {/* Spotify Playlist */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2
            className="text-[#ffd700] mb-6"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '20px',
            }}
          >
            MY SPOTIFY PLAYLIST
          </h2>
          
          <div className="border-2 border-[#ffd700] p-8 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] text-center">
            <Music className="w-16 h-16 text-[#ffd700] mx-auto mb-6" />
            <p
              className="text-[#9999bb] mb-6"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              Add your Spotify playlist embed code here! Just paste the iframe or 
              share your playlist link. Let others experience the soundtrack of your life.
            </p>
            
            {/* Placeholder for Spotify embed */}
            <div className="bg-[#0d0d1a] p-6 rounded border border-[#7b5cfb]">
              <p
                className="text-[#7b5cfb]"
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: '18px',
                }}
              >
                [Spotify Playlist Embed]
              </p>
              <p
                className="text-[#9999bb] mt-2"
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: '16px',
                }}
              >
                Replace this with your Spotify iframe embed
              </p>
            </div>

            <motion.a
              href="https://spotify.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 text-[#00ffd1] hover:text-[#ffd700] transition-colors"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
              }}
              whileHover={{ scale: 1.05 }}
            >
              Open in Spotify
              <ExternalLink className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

interface WritingViewProps {
  onBack: () => void;
}

function WritingView({ onBack }: WritingViewProps) {
  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#0d0d1a] to-[#1a1a2e] overflow-y-auto">
      {/* Animated background stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              imageRendering: 'pixelated',
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto p-8 pb-20">
        {/* Back button */}
        <motion.button
          className="flex items-center gap-2 mb-8 text-[#ff6b9d] hover:text-[#00ffd1] transition-colors"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: '20px',
          }}
          onClick={onBack}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
        >
          <ArrowLeft className="w-6 h-6" />
          BACK TO SIDE QUESTS
        </motion.button>

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <PenTool className="w-10 h-10 text-[#ff6b9d]" />
            <h1
              className="text-[#ff6b9d]"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '32px',
                textShadow: '0 0 20px rgba(255, 107, 157, 0.6)',
              }}
            >
              CREATIVE WRITING
            </h1>
          </div>
          <p
            className="text-[#7b5cfb]"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '22px',
            }}
          >
            From Book Lover to Storyteller
          </p>
        </motion.div>

        {/* About Writing */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="border-2 border-[#ff6b9d] p-6 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a]">
            <p
              className="text-[#9999bb] mb-4"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              My love for books naturally led me to writing. If reading is experiencing 
              countless lives, then writing is creating them. Every word I write is 
              inspired by the thousands of pages I've read.
            </p>
            <p
              className="text-[#9999bb]"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              On Medium, I share my thoughts, stories, and the lessons books have 
              taught me. Writing is where my passion for literature transforms into 
              something I can give back to the world.
            </p>
          </div>
        </motion.div>

        {/* Medium Blog Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2
            className="text-[#ff6b9d] mb-6"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '20px',
            }}
          >
            READ MY STORIES
          </h2>
          
          <motion.div
            className="border-2 border-[#ff6b9d] p-8 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] text-center relative overflow-hidden"
            whileHover={{
              boxShadow: '0 0 40px rgba(255, 107, 157, 0.4)',
            }}
          >
            {/* Decorative elements */}
            <motion.div
              className="absolute top-4 left-4"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            >
              <BookOpen className="w-8 h-8 text-[#7b5cfb] opacity-20" />
            </motion.div>
            <motion.div
              className="absolute bottom-4 right-4"
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            >
              <PenTool className="w-8 h-8 text-[#00ffd1] opacity-20" />
            </motion.div>

            <PenTool className="w-16 h-16 text-[#ff6b9d] mx-auto mb-6" />
            <h3
              className="text-[#ff6b9d] mb-4"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '24px',
              }}
            >
              Visit My Medium Blog
            </h3>
            <p
              className="text-[#9999bb] mb-6"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              Dive into my thoughts on books, life, technology, and everything 
              in between. Every post is a piece of my journey as a reader and writer.
            </p>
            
            <motion.a
              href="https://medium.com/@iaditisaxena11"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#00ffd1] text-[#00ffd1] hover:bg-[#00ffd1] hover:text-[#0d0d1a] transition-all"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Read on Medium
              <ExternalLink className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

interface ContentCreationViewProps {
  onBack: () => void;
}

function ContentCreationView({ onBack }: ContentCreationViewProps) {
  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#0d0d1a] to-[#1a1a2e] overflow-y-auto">
      {/* Animated background stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              imageRendering: 'pixelated',
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto p-8 pb-20">
        {/* Back button */}
        <motion.button
          className="flex items-center gap-2 mb-8 text-[#00ffd1] hover:text-[#7b5cfb] transition-colors"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: '20px',
          }}
          onClick={onBack}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -5 }}
        >
          <ArrowLeft className="w-6 h-6" />
          BACK TO SIDE QUESTS
        </motion.button>

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <Video className="w-10 h-10 text-[#00ffd1]" />
            <h1
              className="text-[#00ffd1]"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '32px',
                textShadow: '0 0 20px rgba(0, 255, 209, 0.6)',
              }}
            >
              CONTENT CREATION
            </h1>
          </div>
          <p
            className="text-[#7b5cfb]"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '22px',
            }}
          >
            Documenting the Journey • From Nowhere to Somewhere
          </p>
        </motion.div>

        {/* About Content Creation */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="border-2 border-[#00ffd1] p-6 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a]">
            <p
              className="text-[#9999bb] mb-4"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              You know when you see people and wonder, "How did they do it? Where's 
              the starting point?" This is it. This is the starting point. From nowhere 
              to somewhere—even I don't know where "somewhere" is yet.
            </p>
            <p
              className="text-[#9999bb]"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              My YouTube is about documenting my life—the raw, unfiltered journey of 
              building, learning, and creating. Every video is a timestamp of growth, 
              a proof that everyone starts from zero. No highlight reel, just real progress.
            </p>
          </div>
        </motion.div>

        {/* YouTube Channel Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2
            className="text-[#00ffd1] mb-6"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '20px',
            }}
          >
            THE STARTING POINT
          </h2>
          
          <motion.div
            className="border-2 border-[#00ffd1] p-8 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] text-center relative overflow-hidden"
            whileHover={{
              boxShadow: '0 0 40px rgba(0, 255, 209, 0.4)',
            }}
          >
            {/* Decorative elements */}
            <motion.div
              className="absolute top-4 left-4"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-8 h-8 text-[#7b5cfb] opacity-20" />
            </motion.div>
            <motion.div
              className="absolute bottom-4 right-4"
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            >
              <Star className="w-8 h-8 text-[#00ffd1] opacity-20 fill-current" />
            </motion.div>

            <Video className="w-16 h-16 text-[#00ffd1] mx-auto mb-6" />
            <h3
              className="text-[#00ffd1] mb-4"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '24px',
              }}
            >
              Watch the Journey Unfold
            </h3>
            <p
              className="text-[#9999bb] mb-6"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                lineHeight: '1.8',
              }}
            >
              This is where it begins. No fancy equipment, no perfect setup—just me, 
              documenting every step from zero. Come along for the ride and see how 
              "nowhere" transforms into "somewhere."
            </p>
            
            <motion.a
              href="https://www.youtube.com/@iaditisaxena11"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#00ffd1] text-[#00ffd1] hover:bg-[#00ffd1] hover:text-[#0d0d1a] transition-all"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Watch on YouTube
              <ExternalLink className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

interface CertificationCardProps {
  tag: string;
  tagColor: string;
  date?: string;
  title: string;
  description: string;
  skills: string[];
  imageUrl: string;
  altText: string;
  onImageClick: (img: string) => void;
}

function CertificationCard({ tag, tagColor, date, title, description, skills, imageUrl, altText, onImageClick }: CertificationCardProps) {
  return (
    <motion.div
      className="border-2 p-6 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] relative overflow-hidden cursor-pointer group"
      style={{
        borderColor: tagColor,
        imageRendering: 'pixelated',
      }}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 30px ${tagColor}60`,
        borderColor: tagColor,
      }}
      transition={{ duration: 0.3 }}
      onClick={() => onImageClick(imageUrl)}
    >
      {/* Decorative sparkle */}
      <motion.div
        className="absolute top-2 right-2"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <Sparkles className="w-5 h-5 text-[#7b5cfb]" />
      </motion.div>

      {/* Click indicator on hover */}
      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronRight style={{ color: tagColor }} className="w-6 h-6" />
      </div>

      <div className="flex items-center gap-4 mb-3">
        <div style={{ color: tagColor }}>
          <Star className="w-8 h-8" />
        </div>
        <h3
          style={{
            color: tagColor,
            fontFamily: "'VT323', monospace",
            fontSize: '22px',
          }}
        >
          {title}
        </h3>
      </div>
      <p
        className="text-[#9999bb]"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: '18px',
          lineHeight: '1.6',
        }}
      >
        {description}
      </p>

      {/* Skills List */}
      <div className="mt-4">
        <h4
          className="text-[#7b5cfb] mb-2"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: '20px',
          }}
        >
          Skills Acquired:
        </h4>
        <ul className="list-disc list-inside">
          {skills.map((skill, index) => (
            <li
              key={index}
              className="text-[#9999bb]"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '18px',
                lineHeight: '1.6',
              }}
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      {/* Date */}
      {date && (
        <p
          className="text-[#7b5cfb] mt-4"
          style={{
            fontFamily: "'VT323', monospace",
            fontSize: '18px',
          }}
        >
          {date}
        </p>
      )}

      {/* Tag */}
      <div
        className="absolute top-2 left-2 px-2 py-1 bg-[#0d0d1a] border-2 border-[#7b5cfb] text-[#7b5cfb] font-bold"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: '16px',
        }}
      >
        {tag}
      </div>

      {/* Image */}
      <ImageWithFallback
        src={imageUrl}
        alt={altText}
        className="w-full h-auto mt-4"
      />
    </motion.div>
  );
}