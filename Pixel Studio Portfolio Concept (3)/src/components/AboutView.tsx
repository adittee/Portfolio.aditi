import { motion } from 'motion/react';
import { ArrowLeft, Code, Sparkles, Zap, Users, GraduationCap, Heart, MessageSquare, Palette, BookOpen, Music, Pen, Wrench, Cpu, Film, Figma } from 'lucide-react';
import { useState } from 'react';

interface AboutViewProps {
  onBack: () => void;
}

export function AboutView({ onBack }: AboutViewProps) {
  const [mirrorRevealed, setMirrorRevealed] = useState(false);
  const [uiuxRevealed, setUiuxRevealed] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#1a1a2e] to-[#0d0d1a]">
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
          {/* Mirror frame */}
          <motion.div
            className="relative mx-auto mb-12 w-full max-w-3xl aspect-[16/9]"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Ornate pixel frame */}
            <div 
              className="absolute inset-0 border-8 border-[#7b5cfb]"
              style={{
                imageRendering: 'pixelated',
                boxShadow: '0 0 40px rgba(123, 92, 251, 0.5), inset 0 0 20px rgba(123, 92, 251, 0.3)',
              }}
            >
            </div>

            {/* Mirror surface with reflection effect */}
            <motion.div
              className="absolute inset-8 bg-gradient-to-br from-[#2a2a4a]/80 to-[#1a1a2e]/80 backdrop-blur-sm cursor-pointer overflow-hidden"
              onClick={() => setMirrorRevealed(true)}
              whileHover={{ scale: 1.02 }}
            >
              {/* Ripple effect */}
              {!mirrorRevealed && (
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

              {/* Revealed content */}
              <motion.div
                className="relative w-full h-full p-8 flex flex-col justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: mirrorRevealed ? 1 : 0.3 }}
                transition={{ duration: 1 }}
              >
                {!mirrorRevealed ? (
                  <div className="text-center">
                    <motion.p
                      className="text-[#7b5cfb]"
                      style={{
                        fontFamily: "'Press Start 2P', monospace",
                        fontSize: '16px',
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
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                  >
                    <h2
                      className="text-[#00ffd1] mb-4"
                      style={{
                        fontFamily: "'Press Start 2P', monospace",
                        fontSize: '20px',
                        textShadow: '0 0 20px rgba(0, 255, 209, 0.6)',
                      }}
                    >
                      ADITI SAXENA
                    </h2>
                    <p
                      className="text-[#c0c0d0] mb-4"
                      style={{
                        fontFamily: "'VT323', monospace",
                        fontSize: '20px',
                        lineHeight: '1.6',
                      }}
                    >
                      I'm that weird hybrid who can debug code, design pixel-perfect interfaces, 
                      and then jump on stage to hype up 300 people. 
                      I build tech, design experiences, but my heart? It's in the people, the stage, 
                      the beautiful chaos of bringing communities together. 
                      Give me a microphone and a crowd, and I'm home.
                    </p>
                    <p
                      className="text-[#a0a0c0] mb-3"
                      style={{
                        fontFamily: "'VT323', monospace",
                        fontSize: '18px',
                        lineHeight: '1.6',
                      }}
                    >
                      Been on stage for 15+ years—started at 4 (accidental debut, turned into my first love). 
                      I'm human-centric, leadership-driven, and honestly? I care more about building people than building products. 
                      Tech is the tool. Design is the bridge. People are the mission.
                    </p>
                    <p
                      className="text-[#7b5cfb] italic"
                      style={{
                        fontFamily: "'VT323', monospace",
                        fontSize: '18px',
                        lineHeight: '1.6',
                      }}
                    >
                      "Code builds applications. Design builds experiences. Communities build movements."
                    </p>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Education section */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] border-4 border-[#ffd700] p-8"
              style={{
                boxShadow: '0 0 30px rgba(255, 215, 0, 0.3)',
                imageRendering: 'pixelated',
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="w-10 h-10 text-[#ffd700]" />
                <h3
                  className="text-[#ffd700]"
                  style={{
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: '18px',
                    textShadow: '0 0 15px rgba(255, 215, 0, 0.6)',
                  }}
                >
                  EDUCATION
                </h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4
                    className="text-[#00ffd1] mb-2"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '22px',
                    }}
                  >
                    B.Tech in Computer Science
                  </h4>
                  <p
                    className="text-[#c0c0d0] mb-2"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                    }}
                  >
                    Specialization in Artificial Intelligence and Data Science
                  </p>
                  <div className="flex flex-wrap gap-4 items-center text-[#a0a0c0]"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                    }}
                  >
                    <span>Poornima University, Jaipur</span>
                    <span className="text-[#7b5cfb]">•</span>
                    <span>2024 - 2028</span>
                    <span className="text-[#7b5cfb]">•</span>
                    <span className="text-[#ffd700]">CGPA: 7.8</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* UI/UX Design Philosophy Section */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <motion.div
              className="relative w-full bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] border-4 border-[#00ffd1] p-8 cursor-pointer overflow-hidden"
              style={{
                boxShadow: '0 0 30px rgba(0, 255, 209, 0.3)',
                imageRendering: 'pixelated',
              }}
              onClick={() => setUiuxRevealed(!uiuxRevealed)}
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Figma className="w-10 h-10 text-[#00ffd1]" />
                  <h3
                    className="text-[#00ffd1]"
                    style={{
                      fontFamily: "'Press Start 2P', monospace",
                      fontSize: '18px',
                      textShadow: '0 0 15px rgba(0, 255, 209, 0.6)',
                    }}
                  >
                    UI/UX DESIGN
                  </h3>
                </div>
                <motion.p
                  className="text-[#00ffd1]"
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: '18px',
                  }}
                  animate={{
                    opacity: uiuxRevealed ? 0 : [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: uiuxRevealed ? 0 : Infinity,
                  }}
                >
                  {uiuxRevealed ? '▼' : '► CLICK TO REVEAL'}
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ 
                  opacity: uiuxRevealed ? 1 : 0,
                  height: uiuxRevealed ? 'auto' : 0,
                }}
                transition={{ duration: 0.5 }}
                style={{ overflow: 'hidden' }}
              >
                <div className="space-y-6">
                  <p
                    className="text-[#c0c0d0]"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '20px',
                      lineHeight: '1.6',
                    }}
                  >
                    Design isn't just about making things look pretty—it's about solving problems and creating experiences that feel natural, intuitive, and memorable.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <motion.div
                      className="p-4 bg-[#1a1a2e]/50 border-2 border-[#7b5cfb]"
                      whileHover={{ scale: 1.02, borderColor: '#00ffd1' }}
                    >
                      <h4
                        className="text-[#7b5cfb] mb-2"
                        style={{
                          fontFamily: "'VT323', monospace",
                          fontSize: '22px',
                        }}
                      >
                        My Design Process
                      </h4>
                      <ul className="space-y-2 text-[#a0a0c0]"
                        style={{
                          fontFamily: "'VT323', monospace",
                          fontSize: '18px',
                        }}
                      >
                        <li>• User Research & Empathy Mapping</li>
                        <li>• Wireframing & Prototyping</li>
                        <li>• Visual Design & Branding</li>
                        <li>• Usability Testing & Iteration</li>
                      </ul>
                    </motion.div>

                    <motion.div
                      className="p-4 bg-[#1a1a2e]/50 border-2 border-[#ff6ec7]"
                      whileHover={{ scale: 1.02, borderColor: '#00ffd1' }}
                    >
                      <h4
                        className="text-[#ff6ec7] mb-2"
                        style={{
                          fontFamily: "'VT323', monospace",
                          fontSize: '22px',
                        }}
                      >
                        Design Principles
                      </h4>
                      <ul className="space-y-2 text-[#a0a0c0]"
                        style={{
                          fontFamily: "'VT323', monospace",
                          fontSize: '18px',
                        }}
                      >
                        <li>• User-Centered Design First</li>
                        <li>• Accessibility & Inclusivity</li>
                        <li>• Consistency & Patterns</li>
                        <li>• Form Follows Function</li>
                      </ul>
                    </motion.div>
                  </div>

                  <div className="p-4 bg-[#1a1a2e]/50 border-2 border-[#ffd700]">
                    <h4
                      className="text-[#ffd700] mb-3"
                      style={{
                        fontFamily: "'VT323', monospace",
                        fontSize: '22px',
                      }}
                    >
                      Design Skills & Tools
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {[
                        'Figma Design',
                        'Prototyping',
                        'Wireframing',
                        'User Research',
                        'Information Architecture',
                        'Interaction Design',
                        'Visual Design',
                        'Design Systems',
                        'Responsive Design',
                      ].map((skill) => (
                        <motion.span
                          key={skill}
                          className="px-3 py-2 bg-[#0d0d1a] border border-[#00ffd1] text-[#00ffd1] text-center"
                          style={{
                            fontFamily: "'VT323', monospace",
                            fontSize: '16px',
                          }}
                          whileHover={{
                            backgroundColor: '#00ffd120',
                            scale: 1.05,
                          }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <p
                    className="text-[#7b5cfb] italic"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '20px',
                      lineHeight: '1.6',
                    }}
                  >
                    "Good design is invisible. Great design makes you feel something."
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Skills section */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <SkillCard
              icon={<Heart className="w-8 h-8" />}
              title="SOFT SKILLS"
              skills={['Emotional Intelligence', 'Conflict Resolution', 'Active Listening', 'Adaptability', 'Crisis Management', 'Mentorship']}
              color="#ff6ec7"
            />
            <SkillCard
              icon={<Code className="w-8 h-8" />}
              title="TECHNICAL SKILLS"
              skills={['React & TypeScript', 'HTML/CSS/JavaScript', 'UI/UX Design', 'Responsive Design', 'Tailwind CSS', 'Motion Design']}
              color="#7b5cfb"
            />
            <SkillCard
              icon={<Users className="w-8 h-8" />}
              title="LEADERSHIP"
              skills={['Community Building', 'Team Management', 'Public Speaking', 'Event Coordination', 'Strategic Planning', 'Stakeholder Management']}
              color="#00ffd1"
            />
          </motion.div>

          {/* Performance skills section */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <SkillCard
              icon={<Sparkles className="w-8 h-8" />}
              title="STAGE & PERFORMANCE"
              skills={['Debate & Rhetoric', 'Stage Presence', 'Emceeing & Hosting', 'Crowd Engagement', 'Improvisation', 'Storytelling']}
              color="#ffd700"
            />
          </motion.div>

          {/* Tools & Technologies section */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] border-4 border-[#00ffd1] p-8"
              style={{
                boxShadow: '0 0 30px rgba(0, 255, 209, 0.3)',
                imageRendering: 'pixelated',
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Wrench className="w-10 h-10 text-[#00ffd1]" />
                <h3
                  className="text-[#00ffd1]"
                  style={{
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: '18px',
                    textShadow: '0 0 15px rgba(0, 255, 209, 0.6)',
                  }}
                >
                  TOOLS & TECH
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ToolCategory
                  icon={<Cpu className="w-6 h-6" />}
                  title="AI & LLMs"
                  tools={['Claude', 'GPT-4', 'Gemini', 'NotebookLLM']}
                  color="#ff6b9d"
                />
                <ToolCategory
                  icon={<Code className="w-6 h-6" />}
                  title="Design & Dev"
                  tools={['Figma', 'VS Code', 'Git/GitHub']}
                  color="#7b5cfb"
                />
                <ToolCategory
                  icon={<Users className="w-6 h-6" />}
                  title="Project Mgmt"
                  tools={['Jira', 'Notion', 'Trello']}
                  color="#00ffd1"
                />
                <ToolCategory
                  icon={<Film className="w-6 h-6" />}
                  title="Video Editing"
                  tools={['DaVinci Resolve', 'InShot', 'CapCut']}
                  color="#ffd700"
                />
                <ToolCategory
                  icon={<Zap className="w-6 h-6" />}
                  title="Productivity"
                  tools={['Excel', 'PowerPoint', 'Google Suite']}
                  color="#ff6ec7"
                />
                <ToolCategory
                  icon={<Sparkles className="w-6 h-6" />}
                  title="Creative Suite"
                  tools={['Canva', 'Adobe Suite', 'Procreate']}
                  color="#00ffd1"
                />
              </div>
            </div>
          </motion.div>

          {/* Hobbies Overview section */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] border-4 border-[#ff6ec7] p-8"
              style={{
                boxShadow: '0 0 30px rgba(255, 110, 199, 0.3)',
                imageRendering: 'pixelated',
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Heart className="w-10 h-10 text-[#ff6ec7]" />
                <h3
                  className="text-[#ff6ec7]"
                  style={{
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: '18px',
                    textShadow: '0 0 15px rgba(255, 110, 199, 0.6)',
                  }}
                >
                  SIDE QUESTS
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HobbyCard
                  icon={<BookOpen className="w-8 h-8" />}
                  title="Reading"
                  description="Psychology, philosophy, and fiction that makes me think"
                  color="#7b5cfb"
                />
                <HobbyCard
                  icon={<Palette className="w-8 h-8" />}
                  title="Art & Craft"
                  description="Painting, sketching, and creating with my hands"
                  color="#00ffd1"
                />
                <HobbyCard
                  icon={<Pen className="w-8 h-8" />}
                  title="Writing"
                  description="Poetry, blogs, and thoughts that need words"
                  color="#ffd700"
                />
                <HobbyCard
                  icon={<Music className="w-8 h-8" />}
                  title="Music"
                  description="Classical training meets indie playlists"
                  color="#ff6b9d"
                />
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <StatBox label="YEARS ON STAGE" value="15+" color="#7b5cfb" />
            <StatBox label="COMMUNITY SIZE" value="2500+" color="#00ffd1" />
            <StatBox label="EVENTS HOSTED" value="50+" color="#ffd700" />
            <StatBox label="COFFEE" value="∞" color="#ff6ec7" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

interface SkillCardProps {
  icon: React.ReactNode;
  title: string;
  skills: string[];
  color: string;
}

function SkillCard({ icon, title, skills, color }: SkillCardProps) {
  return (
    <motion.div
      className="bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] border-2 p-6"
      style={{
        borderColor: color,
        boxShadow: `0 0 20px ${color}20`,
      }}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 30px ${color}40`,
      }}
    >
      <div className="flex items-center gap-3 mb-4" style={{ color }}>
        {icon}
        <h3
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '12px',
          }}
        >
          {title}
        </h3>
      </div>
      <ul className="space-y-2">
        {skills.map((skill) => (
          <motion.li
            key={skill}
            className="text-[#a0a0c0] flex items-center gap-2"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '18px',
            }}
            whileHover={{ x: 5, color }}
          >
            <span className="w-2 h-2" style={{ backgroundColor: color }} />
            {skill}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

interface StatBoxProps {
  label: string;
  value: string;
  color: string;
}

function StatBox({ label, value, color }: StatBoxProps) {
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
          fontSize: '24px',
          textShadow: `0 0 10px ${color}`,
        }}
      >
        {value}
      </div>
      <div
        className="text-[#8080a0]"
        style={{
          fontFamily: "'VT323', monospace",
          fontSize: '14px',
        }}
      >
        {label}
      </div>
    </motion.div>
  );
}

interface ToolCategoryProps {
  icon: React.ReactNode;
  title: string;
  tools: string[];
  color: string;
}

function ToolCategory({ icon, title, tools, color }: ToolCategoryProps) {
  return (
    <motion.div
      className="bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] border-2 p-4"
      style={{
        borderColor: color,
        boxShadow: `0 0 20px ${color}20`,
      }}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 30px ${color}40`,
      }}
    >
      <div className="flex items-center gap-3 mb-4" style={{ color }}>
        {icon}
        <h3
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '12px',
          }}
        >
          {title}
        </h3>
      </div>
      <ul className="space-y-2">
        {tools.map((tool) => (
          <motion.li
            key={tool}
            className="text-[#a0a0c0] flex items-center gap-2"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '18px',
            }}
            whileHover={{ x: 5, color }}
          >
            <span className="w-2 h-2" style={{ backgroundColor: color }} />
            {tool}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

interface HobbyCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

function HobbyCard({ icon, title, description, color }: HobbyCardProps) {
  return (
    <motion.div
      className="bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] border-2 p-4"
      style={{
        borderColor: color,
        boxShadow: `0 0 20px ${color}20`,
      }}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 30px ${color}40`,
      }}
    >
      <div className="flex items-center gap-3 mb-4" style={{ color }}>
        {icon}
        <h3
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '12px',
          }}
        >
          {title}
        </h3>
      </div>
      <p
        className="text-[#a0a0c0]"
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