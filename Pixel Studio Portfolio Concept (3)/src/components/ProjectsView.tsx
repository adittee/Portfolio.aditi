import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Trophy, Users, Calendar, Target, Play } from 'lucide-react';
import { useState } from 'react';

interface ProjectsViewProps {
  onBack: () => void;
}

interface Experience {
  id: number;
  title: string;
  role: string;
  description: string[];
  story: string;
  impact: string[];
  stats?: { label: string; value: string }[];
  media?: { type: 'image' | 'certificate' | 'video'; url: string; caption: string; thumbnail?: string }[];
  color: string;
}

const experiences: Experience[] = [
  {
    id: 1,
    title: 'VOICE OF THE FLOOR',
    role: '• Debate Society Lead\n• MUN delegate\n• Public speaking',
    story: "Picture this: a room full of people waiting to tear your argument apart, and you've got exactly 7 minutes to make them believe the impossible. That's debate. Leading the school debate society wasn't just about winning trophies (though we definitely collected a few along the way). It was about teaching people that the best weapon in any room is a well-constructed argument delivered with the confidence of someone who's done their research at 2 AM. Watching quiet kids find their voice and learning to stand their ground in front of a tough crowd—that's what made it worth it.",
    description: [
      'Won multiple MUNs and debate competitions across inter-school and inter-college levels',
      'Led the debate society and coached teammates on research, rhetoric, and argument construction',
      'Represented the school in competitive debate circuits and parliamentary formats',
      'Developed public speaking programs that transformed nervous beginners into confident speakers',
      'Organized weekly practice sessions focused on critical thinking and persuasive communication',
    ],
    impact: [
      'Multiple debate victories',
      'Leadership role',
      'Public speaking mastery',
      'Critical thinking champion',
    ],
    media: [
      { type: 'image', url: 'https://iili.io/qqN9nN2.md.jpg', caption: 'Stage moment at inter-college debate finals' },
      { type: 'image', url: 'https://iili.io/qqNqQzG.md.jpg', caption: 'Team photo after championship win' },
      { type: 'image', url: 'https://iili.io/qqNFfSe.md.jpg', caption: 'MUN plaque card' },
      { type: 'image', url: 'https://iili.io/qqNIP6J.md.jpg', caption: 'Youth Parliament - representing and leading discussions' },
    ],
    color: '#7b5cfb',
  },
  {
    id: 2,
    title: 'COMMUNITY ARCHITECT',
    role: 'Community Coordinator – Google Developer Groups On Campus , Poornima University\n{ 2025 - 2026 }',
    description: [
      'Built and scaled a tech community from ground zero to 2500+ active members',
      'Hosted large-scale events with 300+ attendees, featuring industry speakers and hands-on workshops',
      'Managed end-to-end event operations: logistics, speaker coordination, sponsor relations, and stage production',
      'Created engaging technical content and workshops that bridged the gap between beginners and experts',
      'Developed sustainable community programs that fostered collaboration and continuous learning',
      'Established a welcoming ecosystem where students could network, learn, and grow together',
    ],
    story: "You know what's harder than coding? Building a community. Started with a handful of curious students and scaled it to 2500+ members who actually showed up—not because they had to, but because they wanted to be there. Hosted events where 300+ people packed auditoriums to learn, network, and connect over tech (and occasionally fight over the last samosa). I was the person running around with a mic, fixing projectors, calming nervous speakers, and then jumping on stage like I hadn't just prevented three simultaneous disasters backstage. Community building is organized chaos. And honestly? I lived for it.",
    impact: [
      '2500+ community members',
      '300+ event attendees',
      'Leadership + public speaking',
      'Event operations expert',
      'Built lasting tech ecosystem',
    ],
    stats: [
      { label: 'Members', value: '2500+' },
      { label: 'Attendees', value: '300+' },
      { label: 'Events', value: '15+' },
      { label: 'Speakers', value: '40+' },
    ],
    media: [
      { type: 'video', url: 'https://drive.google.com/file/d/14Lu_oFTO0INZAZ8AefziwrdSyMBN3VtC/preview', caption: 'Speaking at GDSC DevFest with 300+ attendees', thumbnail: 'https://iili.io/qqwel1a.md.jpg' },
      { type: 'image', url: 'https://iili.io/qqwsE2S.md.jpg', caption: 'Community team behind GDG on campus Poornima University' },
      { type: 'image', url: 'https://iili.io/qqwkhyQ.md.jpg', caption: 'Workshop session with packed audience' },
      { type: 'image', url: 'https://iili.io/qqwUj0F.md.png', caption: 'Official GDG community announcement' },
    ],
    color: '#00ffd1',
  },
  {
    id: 3,
    title: 'FEST DOMINANCE',
    role: 'Co-Leader - Team Redbull\nLakshya Annual College Fest , Poornima University\n{ 2026 }',
    description: [
      'Co-led a competitive team of 700+ members across a 5-day annual college fest',
      'Coordinated 16 specialized teams competing in sports, cultural, academic, and esports categories',
      'Managed 314 participations across 250+ events with strategic team deployments',
      'Oversaw operations, logistics, and real-time strategy adjustments during high-pressure competition',
      'Led the team to championship victory through effective coordination and morale management',
      'Built lasting bonds and a highly active community that continues beyond the event',
    ],
    story: "Managing 700+ people, 16 teams, 250+ events, and 5 days of pure adrenaline-fueled competition. That was Lakshya 2026. This wasn't just a fest—it was beautiful, exhausting chaos. We competed in everything: sports, cultural performances, academics, esports. If there was a competition, we were in it. Sleep became optional. Strategy sessions ran till 3 AM. But we showed up every single day, gave it everything we had, and walked away as champions. Made friends, made memories, and created group chats that are still active today. Totally worth it.",
    impact: [
      '700+ team members',
      '5 days of intensity',
      '250+ events conquered',
      'Championship win',
      'Leadership under pressure',
      'Peak teamwork achieved',
    ],
    stats: [
      { label: 'Team Size', value: '700+' },
      { label: 'Events', value: '250+' },
      { label: 'Duration', value: '5 Days' },
      { label: 'Result', value: 'Champions' },
    ],
    media: [
      { type: 'image', url: 'https://iili.io/qqNlDg9.md.jpg', caption: 'Victory celebration' },
      { type: 'image', url: 'https://iili.io/qqNWtQs.md.jpg', caption: 'Silver in sports' },
      { type: 'image', url: 'https://iili.io/qqNMMue.md.jpg', caption: 'Championship trophy moment' },
      { type: 'image', url: 'https://iili.io/qqN0mEN.md.jpg', caption: 'The winners of Lakshaya 2026 - Team RedBull' },
    ],
    color: '#ff6ec7',
  },
];

export function ProjectsView({ onBack }: ProjectsViewProps) {
  const [selectedProject, setSelectedProject] = useState<Experience | null>(null);
  const [playingVideos, setPlayingVideos] = useState<Set<number>>(new Set());
  const [lightboxImage, setLightboxImage] = useState<{ url: string; caption: string } | null>(null);

  const handlePlayVideo = (index: number) => {
    setPlayingVideos(prev => new Set(prev).add(index));
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0d0d1a]">
      {/* CRT scanline effect */}
      <div 
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: 'repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.15) 1px, transparent 1px, transparent 2px)',
          animation: 'scanline 8s linear infinite',
        }}
      />

      {/* Computer screen frame */}
      <motion.div
        className="absolute inset-0 border-8 border-[#2a2a4a] shadow-[inset_0_0_50px_rgba(0,0,0,0.5)]"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={{ imageRendering: 'pixelated' }}
      />

      <div className="relative z-20 w-full h-full overflow-y-auto p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <motion.button
            className="pixel-interactive flex items-center gap-2 px-4 py-2 bg-[#1a1a2e] border-2 border-[#7b5cfb] text-[#7b5cfb] hover:bg-[#7b5cfb] hover:text-white transition-colors"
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

          <motion.h1
            className="text-[#7b5cfb]"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '24px',
              textShadow: '0 0 20px rgba(123, 92, 251, 0.6)',
            }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            EXPERIENCES.DIR
          </motion.h1>

          <div className="w-40" />
        </div>

        {/* Projects grid - Floppy disk style */}
        {!selectedProject ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
              {experiences.map((experience, index) => (
                <motion.div
                  key={experience.id}
                  className="pixel-interactive relative group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedProject(experience)}
                >
                  {/* Floppy disk shape */}
                  <div 
                    className="relative bg-gradient-to-b from-[#2a2a4a] to-[#1a1a2e] border-2 border-[#3a3a5a] p-6 aspect-[3/4]"
                    style={{ imageRendering: 'pixelated' }}
                  >
                    {/* Disk label area */}
                    <div 
                      className="absolute top-4 left-4 right-4 h-16 border-2 transition-colors group-hover:border-opacity-100"
                      style={{ 
                        borderColor: experience.color,
                        borderOpacity: 0.5,
                      }}
                    >
                      <motion.div
                        className="w-full h-full"
                        style={{ backgroundColor: `${experience.color}20` }}
                        whileHover={{ backgroundColor: `${experience.color}40` }}
                      />
                    </div>

                    {/* Disk shutter */}
                    <div className="absolute bottom-4 left-4 right-4 h-2 bg-[#1a1a1a]" />
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-12 h-8 bg-[#0d0d1a] border-2 border-[#2a2a2a]" />

                    {/* Content */}
                    <div className="relative z-10 flex flex-col h-full justify-between pt-24">
                      <div>
                        <h3
                          className="mb-2"
                          style={{
                            color: experience.color,
                            fontFamily: "'Press Start 2P', monospace",
                            fontSize: '14px',
                            lineHeight: '1.6',
                          }}
                        >
                          {experience.title}
                        </h3>
                        <p
                          className="text-[#a0a0c0] text-sm"
                          style={{
                            fontFamily: "'VT323', monospace",
                            fontSize: '16px',
                            lineHeight: '1.4',
                          }}
                        >
                          {experience.role}
                        </p>
                      </div>

                      {/* Impact badges */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {experience.impact.slice(0, 2).map((item, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 text-xs border"
                            style={{
                              borderColor: experience.color,
                              color: experience.color,
                              fontFamily: "'VT323', monospace",
                            }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      {/* Click to explore indicator - At the bottom */}
                      <motion.div 
                        className="mt-4 px-3 py-2 border bg-[#0d0d1a] text-center"
                        style={{
                          borderColor: experience.color,
                          fontFamily: "'VT323', monospace",
                          fontSize: '16px',
                          color: experience.color,
                        }}
                        animate={{
                          opacity: [0.7, 1, 0.7],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        → CLICK TO EXPLORE ←
                      </motion.div>
                    </div>

                    {/* Hover glow effect */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{
                        boxShadow: `inset 0 0 30px ${experience.color}40`,
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          /* Project detail view */
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <button
              className="mb-6 px-4 py-2 bg-[#1a1a2e] border-2 border-[#00ffd1] text-[#00ffd1]"
              onClick={() => setSelectedProject(null)}
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '18px',
              }}
            >
              ← BACK TO LIST
            </button>

            <div 
              className="bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] border-2 p-8"
              style={{ 
                borderColor: selectedProject.color,
                boxShadow: `0 0 30px ${selectedProject.color}40`,
              }}
            >
              <h2
                className="mb-2"
                style={{
                  color: selectedProject.color,
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: '20px',
                  textShadow: `0 0 20px ${selectedProject.color}`,
                  lineHeight: '1.6',
                }}
              >
                {selectedProject.title}
              </h2>

              <p
                className="text-[#a0a0c0] mb-6"
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: '20px',
                }}
              >
                {selectedProject.role}
              </p>

              {/* Stats Grid */}
              {selectedProject.stats && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {selectedProject.stats.map((stat, idx) => (
                    <motion.div
                      key={idx}
                      className="bg-[#0d0d1a] border-2 p-4 text-center"
                      style={{ borderColor: selectedProject.color }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <div
                        className="mb-1"
                        style={{
                          color: selectedProject.color,
                          fontFamily: "'Press Start 2P', monospace",
                          fontSize: '16px',
                          textShadow: `0 0 10px ${selectedProject.color}`,
                        }}
                      >
                        {stat.value}
                      </div>
                      <div
                        className="text-[#7a7a9a]"
                        style={{
                          fontFamily: "'VT323', monospace",
                          fontSize: '14px',
                        }}
                      >
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Story/Narrative */}
              <div className="mb-8">
                <h3
                  className="mb-3 flex items-center gap-2"
                  style={{
                    color: selectedProject.color,
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: '14px',
                  }}
                >
                  THE STORY:
                </h3>
                <motion.p
                  className="text-[#c0c0d0] leading-relaxed"
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: '20px',
                    lineHeight: '1.8',
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {selectedProject.story}
                </motion.p>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3
                  className="text-[#7b5cfb] mb-3"
                  style={{
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: '14px',
                  }}
                >
                  MISSION LOG:
                </h3>
                <ul className="space-y-2">
                  {selectedProject.description.map((item, idx) => (
                    <motion.li
                      key={idx}
                      className="text-[#c0c0d0] flex items-start gap-3"
                      style={{
                        fontFamily: "'VT323', monospace",
                        fontSize: '18px',
                        lineHeight: '1.6',
                      }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + idx * 0.05 }}
                    >
                      <span style={{ color: selectedProject.color }}>▸</span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Impact */}
              <div className="mb-8">
                <h3
                  className="text-[#00ffd1] mb-3 flex items-center gap-2"
                  style={{
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: '14px',
                  }}
                >
                  <Trophy className="w-4 h-4" />
                  IMPACT:
                </h3>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.impact.map((item, idx) => (
                    <motion.span
                      key={idx}
                      className="px-3 py-2 border-2"
                      style={{
                        borderColor: selectedProject.color,
                        color: selectedProject.color,
                        fontFamily: "'VT323', monospace",
                        fontSize: '18px',
                        boxShadow: `0 0 10px ${selectedProject.color}40`,
                      }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + idx * 0.05 }}
                      whileHover={{
                        scale: 1.05,
                        boxShadow: `0 0 20px ${selectedProject.color}60`,
                      }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Media Gallery */}
              {selectedProject.media && selectedProject.media.length > 0 && (
                <div className="mb-6">
                  <h3
                    className="mb-4 flex items-center gap-2"
                    style={{
                      color: selectedProject.color,
                      fontFamily: "'Press Start 2P', monospace",
                      fontSize: '14px',
                    }}
                  >
                    MEDIA VAULT:
                  </h3>
                  
                  {/* Click to zoom hint */}
                  <motion.p
                    className="mb-4 px-3 py-2 border text-center"
                    style={{
                      borderColor: selectedProject.color,
                      color: selectedProject.color,
                      fontFamily: "'VT323', monospace",
                      fontSize: '16px',
                      backgroundColor: '#0d0d1a',
                      opacity: 0.8,
                    }}
                    animate={{
                      opacity: [0.6, 0.9, 0.6],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    💡 CLICK ON IMAGES TO ZOOM IN
                  </motion.p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedProject.media.map((mediaItem, idx) => (
                      <motion.div
                        key={idx}
                        className="relative bg-[#0d0d1a] border-2 p-2 group cursor-pointer"
                        style={{ 
                          borderColor: selectedProject.color,
                          imageRendering: 'pixelated',
                        }}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        whileHover={{
                          scale: 1.02,
                          boxShadow: `0 0 20px ${selectedProject.color}60`,
                        }}
                      >
                        {/* Media content */}
                        {mediaItem.url && mediaItem.type === 'video' ? (
                          <div className="aspect-video mb-2 relative">
                            {!playingVideos.has(idx) && mediaItem.thumbnail ? (
                              /* Thumbnail with play button */
                              <div 
                                className="absolute inset-0 cursor-pointer group/video"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handlePlayVideo(idx);
                                }}
                              >
                                <img
                                  src={mediaItem.thumbnail}
                                  alt={mediaItem.caption}
                                  className="w-full h-full object-cover"
                                  style={{
                                    border: `2px solid ${selectedProject.color}40`,
                                  }}
                                />
                                {/* Play button overlay */}
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover/video:bg-black/60 transition-colors">
                                  <motion.div
                                    className="w-20 h-20 rounded-full flex items-center justify-center"
                                    style={{
                                      backgroundColor: `${selectedProject.color}40`,
                                      border: `3px solid ${selectedProject.color}`,
                                    }}
                                    whileHover={{
                                      scale: 1.1,
                                      backgroundColor: `${selectedProject.color}60`,
                                    }}
                                  >
                                    <Play 
                                      className="w-10 h-10 ml-1" 
                                      style={{ color: selectedProject.color }}
                                      fill={selectedProject.color}
                                    />
                                  </motion.div>
                                </div>
                              </div>
                            ) : (
                              /* Video iframe */
                              <iframe
                                src={mediaItem.url}
                                className="w-full h-full"
                                allow="autoplay"
                                allowFullScreen
                                style={{
                                  border: `2px solid ${selectedProject.color}40`,
                                }}
                              />
                            )}
                          </div>
                        ) : mediaItem.url && mediaItem.type === 'image' ? (
                          /* Image display */
                          <div className="aspect-video mb-2">
                            <img
                              src={mediaItem.url}
                              alt={mediaItem.caption}
                              className="w-full h-full object-cover"
                              style={{
                                border: `2px solid ${selectedProject.color}40`,
                                objectPosition: mediaItem.caption === 'Stage moment at inter-college debate finals' 
                                  ? 'center 30%' 
                                  : mediaItem.caption === 'Silver in sports'
                                  ? 'center 35%'
                                  : 'center 60%',
                              }}
                              onClick={() => setLightboxImage({ url: mediaItem.url, caption: mediaItem.caption })}
                            />
                          </div>
                        ) : (
                          /* Placeholder for empty media */
                          <div 
                            className="aspect-video bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] flex items-center justify-center mb-2"
                            style={{
                              border: `2px dashed ${selectedProject.color}40`,
                            }}
                          >
                            <div className="text-center">
                              <div
                                className="mb-2"
                                style={{
                                  color: selectedProject.color,
                                  fontFamily: "'Press Start 2P', monospace",
                                  fontSize: '12px',
                                  opacity: 0.5,
                                }}
                              >
                                {mediaItem.type === 'certificate' ? '📜' : mediaItem.type === 'video' ? '🎬' : '📸'}
                              </div>
                              <p
                                className="text-[#4a4a6a]"
                                style={{
                                  fontFamily: "'VT323', monospace",
                                  fontSize: '14px',
                                }}
                              >
                                [Upload {mediaItem.type}]
                              </p>
                            </div>
                          </div>
                        )}
                        
                        {/* Caption */}
                        <p
                          className="text-[#a0a0c0] text-center px-2"
                          style={{
                            fontFamily: "'VT323', monospace",
                            fontSize: '16px',
                            lineHeight: '1.4',
                          }}
                        >
                          {mediaItem.caption}
                        </p>

                        {/* Hover glow effect */}
                        <motion.div
                          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{
                            boxShadow: `inset 0 0 30px ${selectedProject.color}20`,
                          }}
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Lightbox for images */}
      {lightboxImage && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setLightboxImage(null)}
        >
          {/* Close hint */}
          <motion.p
            className="absolute top-8 right-8 text-[#7b5cfb]"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '14px',
              textShadow: '0 0 10px rgba(123, 92, 251, 0.8)',
            }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            [CLICK TO CLOSE]
          </motion.p>

          <div className="flex flex-col items-center max-w-[90vw] max-h-[90vh]">
            {/* Image */}
            <motion.img
              src={lightboxImage.url}
              alt={lightboxImage.caption}
              className="max-w-full max-h-[80vh] object-contain border-4"
              style={{
                borderColor: selectedProject?.color || '#00ffd1',
                boxShadow: `0 0 40px ${selectedProject?.color || '#00ffd1'}60`,
              }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 20 }}
            />

            {/* Caption */}
            <motion.p
              className="text-[#c0c0d0] text-center mt-6 px-6 py-3 border-2"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '20px',
                borderColor: selectedProject?.color || '#00ffd1',
                backgroundColor: '#0d0d1a',
                boxShadow: `0 0 20px ${selectedProject?.color || '#00ffd1'}40`,
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {lightboxImage.caption}
            </motion.p>
          </div>
        </motion.div>
      )}

      <style>{`
        @keyframes scanline {
          0% { transform: translateY(0); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </div>
  );
}

// Certification Card Component
interface CertificationCardProps {
  tag: string;
  tagColor: string;
  date?: string;
  title: string;
  description: string;
  skills: string[];
  imageUrl: string;
  altText: string;
  onImageClick: (url: string) => void;
}

function CertificationCard({ 
  tag, 
  tagColor, 
  date, 
  title, 
  description, 
  skills, 
  imageUrl, 
  altText, 
  onImageClick 
}: CertificationCardProps) {
  return (
    <motion.div
      className="bg-[#0d0d1a] border-2 p-6 relative overflow-hidden group"
      style={{ borderColor: tagColor }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: `0 0 30px ${tagColor}40`,
      }}
    >
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <div 
              className="px-3 py-1 text-[#0d0d1a]"
              style={{
                backgroundColor: tagColor,
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '10px',
              }}
            >
              {tag}
            </div>
            {date && (
              <span 
                className="text-[#a0a0c0]" 
                style={{ fontFamily: "'VT323', monospace", fontSize: '18px' }}
              >
                {date}
              </span>
            )}
          </div>
          <h4
            className="mb-2"
            style={{
              color: tagColor,
              fontFamily: "'VT323', monospace",
              fontSize: '24px',
            }}
          >
            {title}
          </h4>
          <p
            className="text-[#c0c0d0] mb-3"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '19px',
              lineHeight: '1.6',
            }}
          >
            {description}
          </p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-1 border"
                style={{
                  borderColor: tagColor,
                  color: tagColor,
                  fontFamily: "'VT323', monospace",
                  fontSize: '16px',
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <motion.div
          onClick={() => onImageClick(imageUrl)}
          className="w-full md:w-48 h-32 border-2 overflow-hidden relative group cursor-pointer"
          style={{ borderColor: tagColor }}
          whileHover={{ scale: 1.05 }}
        >
          <img
            src={imageUrl}
            alt={altText}
            className="w-full h-full object-cover"
          />
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity" 
            style={{ backgroundColor: tagColor }}
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.p
              className="text-white px-3 py-1"
              style={{
                backgroundColor: tagColor,
                fontFamily: "'VT323', monospace",
                fontSize: '16px',
              }}
            >
              CLICK TO ZOOM
            </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}