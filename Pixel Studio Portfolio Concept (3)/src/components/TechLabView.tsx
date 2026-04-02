import { motion } from 'motion/react';
import { ArrowLeft, Figma, Palette, Users, Layers, Terminal, ExternalLink, Github, Code, Database, Cpu } from 'lucide-react';
import { useState } from 'react';

interface TechLabViewProps {
  onBack: () => void;
}

type TechCategory = 'all' | 'frontend' | 'backend' | 'ai' | 'design' | 'tools';

export function TechLabView({ onBack }: TechLabViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>('all');

  // All projects - tech AND design
  const projects = [
    {
      id: 1,
      title: 'Aditi\'s Protocol Portfolio',
      description: 'A retro-futuristic portfolio website with pixel art aesthetics, interactive animations, and seamless navigation. Full UI/UX design and development.',
      tech: ['UI/UX Design', 'React', 'TypeScript', 'TailwindCSS', 'Motion Design', 'Figma'],
      category: 'design',
      github: 'https://github.com/yourusername/portfolio',
      demo: 'https://your-portfolio.com',
      figma: 'https://figma.com/your-portfolio-design',
      color: '#7b5cfb',
    },
    {
      id: 2,
      title: 'Full-Stack Web App',
      description: 'Complete web application with user authentication, database integration, and RESTful API',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
      category: 'backend',
      github: 'https://github.com/yourusername/fullstack-app',
      demo: 'https://demo-link.com',
      figma: null,
      color: '#00ffd1',
    },
    {
      id: 3,
      title: 'E-Commerce App Redesign',
      description: 'Complete UX overhaul of a shopping app with focus on user journey, accessibility, and conversion optimization',
      tech: ['User Research', 'Wireframing', 'Prototyping', 'Figma', 'Usability Testing'],
      category: 'design',
      github: null,
      demo: null,
      figma: 'https://figma.com/ecommerce-redesign',
      color: '#ff6ec7',
    },
    {
      id: 4,
      title: 'AI-Powered Content Generator',
      description: 'Content generation tool using Claude, GPT, and Gemini APIs with smart prompt engineering',
      tech: ['Claude API', 'GPT-4', 'Gemini', 'React', 'TypeScript'],
      category: 'ai',
      github: 'https://github.com/yourusername/ai-content',
      demo: 'https://demo-link.com',
      figma: null,
      color: '#ff6b9d',
    },
    {
      id: 5,
      title: 'Design System Library',
      description: 'Comprehensive design system with reusable components, typography, color palettes, and interaction patterns',
      tech: ['Design Systems', 'Component Library', 'Figma', 'Style Guide', 'Documentation'],
      category: 'design',
      github: 'https://github.com/yourusername/design-system',
      demo: null,
      figma: 'https://figma.com/design-system',
      color: '#7b5cfb',
    },
    {
      id: 6,
      title: 'Interactive Dashboard',
      description: 'Data visualization dashboard with real-time updates, charts, and user analytics',
      tech: ['React', 'TypeScript', 'Recharts', 'TailwindCSS', 'API Integration'],
      category: 'frontend',
      github: 'https://github.com/yourusername/dashboard',
      demo: 'https://dashboard-demo.com',
      figma: null,
      color: '#00ffd1',
    },
    {
      id: 7,
      title: 'Research Analysis Dashboard',
      description: 'Data analysis and visualization tool using NotebookLM for research synthesis',
      tech: ['NotebookLM', 'React', 'Recharts', 'Data Analysis'],
      category: 'ai',
      github: 'https://github.com/yourusername/research-tool',
      demo: null,
      figma: null,
      color: '#ff6b9d',
    },
    {
      id: 8,
      title: 'Mobile App Interface Design',
      description: 'Mobile-first design for event management with intuitive user flows and micro-interactions',
      tech: ['Mobile UI', 'User Flows', 'Prototyping', 'Figma', 'Interaction Design'],
      category: 'design',
      github: null,
      demo: null,
      figma: 'https://figma.com/event-app',
      color: '#ffd700',
    },
    {
      id: 9,
      title: 'Project Management System',
      description: 'Complete project workflow using Jira for tracking and Notion for documentation',
      tech: ['Jira', 'Notion', 'Figma', 'Workflow Automation'],
      category: 'tools',
      github: null,
      demo: null,
      figma: null,
      color: '#ffd700',
    },
  ];

  const techStack = {
    frontend: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'TailwindCSS', 'HTML/CSS', 'Responsive Design'],
    backend: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs', 'Supabase', 'Authentication'],
    ai: ['Claude', 'GPT-4', 'Gemini', 'NotebookLLM', 'Prompt Engineering', 'AI Integration'],
    design: ['Figma', 'UI/UX Design', 'Wireframing', 'Prototyping', 'User Research', 'Design Systems', 'Visual Design'],
    tools: ['Git/GitHub', 'Jira', 'Notion', 'VS Code', 'Excel', 'PowerPoint', 'DaVinci Resolve'],
  };

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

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
      <div className="relative z-10 max-w-6xl mx-auto p-8 pb-20">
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
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <Terminal className="w-10 h-10 text-[#7b5cfb]" />
            <h1
              className="text-[#7b5cfb]"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '32px',
                textShadow: '0 0 20px rgba(123, 92, 251, 0.6)',
              }}
            >
              TECH LAB
            </h1>
          </div>
          <p
            className="text-[#00ffd1]"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '22px',
            }}
          >
            Don't just claim it. Prove it with code AND design.
          </p>
        </motion.div>

        {/* Tech Stack Overview */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2
            className="text-[#00ffd1] mb-8 text-center"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '20px',
            }}
          >
            TECH STACK
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <TechSkillsCard
              title="Frontend"
              icon={<Code className="w-8 h-8" />}
              skills={techStack.frontend}
              color="#7b5cfb"
            />
            <TechSkillsCard
              title="Backend"
              icon={<Database className="w-8 h-8" />}
              skills={techStack.backend}
              color="#00ffd1"
            />
            <TechSkillsCard
              title="AI"
              icon={<Cpu className="w-8 h-8" />}
              skills={techStack.ai}
              color="#ff6b9d"
            />
            <TechSkillsCard
              title="Design"
              icon={<Palette className="w-8 h-8" />}
              skills={techStack.design}
              color="#ffd700"
            />
            <TechSkillsCard
              title="Tools"
              icon={<Layers className="w-8 h-8" />}
              skills={techStack.tools}
              color="#7b5cfb"
            />
          </div>
        </motion.div>

        {/* Projects Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2
            className="text-[#7b5cfb] mb-6 text-center"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '20px',
            }}
          >
            PROOF OF WORK
          </h2>

          <p
            className="text-[#9999bb] text-center mb-8"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '20px',
              lineHeight: '1.6',
            }}
          >
            Here's where I show that I actually know how to use these tech skills.
            Each project is a working implementation, not just a list of buzzwords.
          </p>

          {/* Coming Soon Section */}
          <motion.div
            className="relative border-4 border-[#7b5cfb] p-12 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] overflow-hidden"
            style={{
              boxShadow: '0 0 40px rgba(123, 92, 251, 0.4)',
              imageRendering: 'pixelated',
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            {/* Animated scanlines */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(123, 92, 251, 0.03) 2px, rgba(123, 92, 251, 0.03) 4px)',
              }}
              animate={{
                y: [0, 8],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* Glowing corners */}
            <div className="absolute top-0 left-0 w-4 h-4 bg-[#00ffd1]" style={{ boxShadow: '0 0 20px rgba(0, 255, 209, 0.8)' }} />
            <div className="absolute top-0 right-0 w-4 h-4 bg-[#00ffd1]" style={{ boxShadow: '0 0 20px rgba(0, 255, 209, 0.8)' }} />
            <div className="absolute bottom-0 left-0 w-4 h-4 bg-[#00ffd1]" style={{ boxShadow: '0 0 20px rgba(0, 255, 209, 0.8)' }} />
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#00ffd1]" style={{ boxShadow: '0 0 20px rgba(0, 255, 209, 0.8)' }} />

            <div className="relative text-center space-y-6">
              {/* Main title */}
              <motion.h3
                className="text-[#00ffd1]"
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: '28px',
                  textShadow: '0 0 20px rgba(0, 255, 209, 0.8)',
                }}
                animate={{
                  textShadow: [
                    '0 0 20px rgba(0, 255, 209, 0.8)',
                    '0 0 30px rgba(0, 255, 209, 1)',
                    '0 0 20px rgba(0, 255, 209, 0.8)',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                PROJECTS LOADING...
              </motion.h3>

              {/* Loading bar */}
              <div className="max-w-md mx-auto">
                <div className="border-2 border-[#7b5cfb] p-2 bg-[#0d0d1a]">
                  <motion.div
                    className="h-4 bg-gradient-to-r from-[#7b5cfb] via-[#00ffd1] to-[#7b5cfb]"
                    style={{
                      boxShadow: '0 0 15px rgba(123, 92, 251, 0.6)',
                    }}
                    animate={{
                      width: ['20%', '80%', '20%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>
              </div>

              {/* Quirky messages */}
              <div className="space-y-3">
                <motion.p
                  className="text-[#c0c0d0]"
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: '24px',
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  Currently debugging reality and compiling dreams...
                </motion.p>
                <motion.p
                  className="text-[#a0a0c0]"
                  style={{
                    fontFamily: "'VT323', monospace",
                    fontSize: '20px',
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  (Translation: I'm building cool stuff. It'll be worth the wait.)
                </motion.p>
              </div>

              {/* Terminal-style status messages */}
              <div className="max-w-2xl mx-auto bg-[#0d0d1a] border-2 border-[#00ffd1] p-6 text-left">
                <div className="space-y-2">
                  <motion.p
                    className="text-[#00ffd1]"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    {'>'} STATUS: Caffeinated & Creating ☕
                  </motion.p>
                  <motion.p
                    className="text-[#7b5cfb]"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.4 }}
                  >
                    {'>'} VIBE: Chaotic but with a design system 🎨
                  </motion.p>
                  <motion.p
                    className="text-[#ff6ec7]"
                    style={{
                      fontFamily: "'VT323', monospace",
                      fontSize: '18px',
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.6 }}
                  >
                    {'>'} ETA: Soon™ (But like, actually soon) ⚡
                  </motion.p>
                </div>
              </div>

              {/* Blinking cursor */}
              <motion.div
                className="inline-block w-3 h-6 bg-[#00ffd1]"
                animate={{
                  opacity: [1, 0, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

interface TechSkillsCardProps {
  title: string;
  icon: React.ReactNode;
  skills: string[];
  color: string;
}

function TechSkillsCard({ title, icon, skills, color }: TechSkillsCardProps) {
  return (
    <motion.div
      className="border-2 p-6 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a]"
      style={{
        borderColor: color,
      }}
      whileHover={{
        scale: 1.03,
        boxShadow: `0 0 30px ${color}40`,
      }}
    >
      <div className="flex items-center gap-3 mb-4">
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
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-2 py-1 text-sm border"
            style={{
              borderColor: color,
              color: '#9999bb',
              fontFamily: "'VT323', monospace",
              fontSize: '16px',
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

interface CategoryButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
  color: string;
}

function CategoryButton({ label, active, onClick, color }: CategoryButtonProps) {
  return (
    <motion.button
      className="px-4 py-2 border-2"
      style={{
        borderColor: active ? color : '#2a2a4a',
        backgroundColor: active ? `${color}20` : 'transparent',
        color: active ? color : '#7b5cfb',
        fontFamily: "'VT323', monospace",
        fontSize: '18px',
      }}
      onClick={onClick}
      whileHover={{
        scale: 1.05,
        borderColor: color,
      }}
      whileTap={{ scale: 0.95 }}
    >
      {label}
    </motion.button>
  );
}

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  category: string;
  github: string | null;
  demo: string | null;
  figma: string | null;
  color: string;
}

interface ProjectCardProps {
  project: Project;
  delay: number;
}

function ProjectCard({ project, delay }: ProjectCardProps) {
  return (
    <motion.div
      className="border-2 p-6 bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] relative overflow-hidden"
      style={{
        borderColor: project.color,
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{
        scale: 1.02,
        boxShadow: `0 0 30px ${project.color}40`,
      }}
    >
      {/* Decorative corner accent */}
      <div 
        className="absolute top-0 right-0 w-16 h-16 opacity-10"
        style={{
          background: `linear-gradient(135deg, ${project.color} 0%, transparent 100%)`,
        }}
      />

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div className="flex-1">
          <h3
            className="mb-3"
            style={{
              color: project.color,
              fontFamily: "'VT323', monospace",
              fontSize: '26px',
            }}
          >
            {project.title}
          </h3>
          <p
            className="text-[#9999bb] mb-4"
            style={{
              fontFamily: "'VT323', monospace",
              fontSize: '18px',
              lineHeight: '1.6',
            }}
          >
            {project.description}
          </p>

          {/* Skills Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.map((skill) => (
              <motion.span
                key={skill}
                className="px-3 py-1 border"
                style={{
                  borderColor: project.color,
                  color: project.color,
                  fontFamily: "'VT323', monospace",
                  fontSize: '16px',
                  backgroundColor: `${project.color}10`,
                }}
                whileHover={{
                  backgroundColor: `${project.color}20`,
                  scale: 1.05,
                }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          {project.github && (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border-2"
              style={{
                borderColor: '#00ffd1',
                color: '#00ffd1',
                fontFamily: "'VT323', monospace",
                fontSize: '18px',
              }}
              whileHover={{
                backgroundColor: '#00ffd120',
                scale: 1.05,
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-5 h-5" />
              Code
            </motion.a>
          )}

          {project.demo && (
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border-2"
              style={{
                borderColor: project.color,
                color: project.color,
                fontFamily: "'VT323', monospace",
                fontSize: '18px',
              }}
              whileHover={{
                backgroundColor: `${project.color}20`,
                scale: 1.05,
              }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLink className="w-5 h-5" />
              Demo
            </motion.a>
          )}

          {project.figma && (
            <motion.a
              href={project.figma}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border-2"
              style={{
                borderColor: '#00ffd1',
                color: '#00ffd1',
                fontFamily: "'VT323', monospace",
                fontSize: '18px',
              }}
              whileHover={{
                backgroundColor: '#00ffd120',
                scale: 1.05,
              }}
              whileTap={{ scale: 0.95 }}
            >
              <Figma className="w-5 h-5" />
              Design
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
}