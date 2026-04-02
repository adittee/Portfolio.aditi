import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Calendar, Clock, ExternalLink } from 'lucide-react';

interface BlogViewProps {
  onBack: () => void;
}

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  color: string;
  tags: string[];
  content?: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'How Showing Up Matters (Even When You Feel Like a Failure)',
    excerpt: 'From debate delegate to almost-captain to first female GDG lead. The story of 7 rigorous interviews, devastating rejection, and the 11 PM email that changed everything.',
    date: '2024.09.05',
    readTime: '9 min',
    color: '#ff6ec7',
    tags: ['Resilience', 'Growth'],
    content: `First semester of college: I joined the debate society and MUN society. Started as a delegate. Did everything. Represented my college. Fell in love with it.

By second year, I was running for Debates Captain. I gave 7 interviews including 1 group discussion, 3 group interviews, 1 interview by co-chairs, 1 by chair of the student council, and 1 by the dean. Went through every round. Made it to the very last selection.

I was selected as the Debate Captain.

And then, before the official public announcement, I was replaced.

The reasons? We won't discuss those. Because of course, everyone knows.

I was devastated. I cried. I convinced myself I was a complete failure. That I couldn't do anything right. That I wasn't good enough for anything.

Around the same time, interviews for Google Developer Groups on Campus started. I got a call for a group discussion.

Here's the thing: I had filled out that form months ago and completely forgotten about it. When the call came, I didn't feel excited. I felt defeated.

I decided I wasn't going to show up.

My logic was simple and brutal: if I couldn't even pass a college-level interview, how could I possibly succeed with a global organization? I was no good. There was no point.

But then my mentors stepped in. My seniors pushed me. Hard. They told me to just go. Just try.

So I went. Half-heartedly. Gave the group discussion without really believing in myself.

The next day, I got a call.

I had made it to the personal interview round.

I showed up again. Gave the interview. And then I waited.

Three days passed. Three days of thinking I'd already lost all my hopes. Three days of being convinced I was a loser.

And then, at 11 PM one night, I got an email from GDG on Campus:

"Welcome aboard. You have been selected."

I cried. Literally in tears.

Because to me, I was a loser. I had just been replaced. I had just been told—indirectly but clearly—that I wasn't good enough.

And yet, here I was: selected as one of the leads for Google Developer Groups on Campus. Not just any lead. The only female lead alongside 12 male leads. And the first female lead of GDG on Campus, Poornima University.

Making it even more special.

Here's what I learned from this:

Showing up matters. Even when—especially when—you feel like a failure. Even when every part of you is screaming that there's no point. Even when you're half-hearted and broken and convinced you'll fail anyway.

You show up.

Because you don't know what's on the other side of that door. You don't know which interview will change everything. You don't know when your 11 PM email is coming.

But it won't come if you don't show up.

And sometimes, the people who push you to show up—those mentors, those seniors who see something in you that you can't see in yourself—those are the people who save you from giving up too soon.

I could have skipped that group discussion. I could have let the rejection define me. I could have decided that one "no" meant I wasn't good enough for anything.

But I showed up. And that made all the difference.

So if you're reading this and you're in that place—where you feel like a failure, where you've been replaced or rejected or told you're not enough—I need you to hear this:

Show up anyway.

Not because it's easy. Not because you feel confident. But because you owe it to yourself to see what happens when you don't give up.

Your 11 PM email is coming. You just have to be there to receive it.`,
  },
  {
    id: 2,
    title: 'Managing 700 People and My Sanity',
    excerpt: 'Behind the scenes of leading a 700+ competitive team through a 5-day fest. Organized chaos, crisis management, and why I\'d do it all over again.',
    date: '2024.09.18',
    readTime: '10 min',
    color: '#7b5cfb',
    tags: ['Leadership', 'Events'],
    content: `Imagine managing 700+ people, 16 teams, 250+ events, and 5 days of pure adrenaline-fueled competition. Now imagine doing it while trying to maintain your sanity (jury's still out on that one).

This wasn't just a fest—this was beautiful, exhausting chaos.

We competed in everything: sports, cultural events, academics, esports. If there was a competition, we threw our hat in the ring. And every single one of those competitions needed coordination, logistics, people management, and the kind of crisis resolution that no amount of planning can fully prepare you for.

Here's what they don't tell you about managing 700 people: the spreadsheet is a lie.

You can plan every detail. You can have backup plans for your backup plans. You can color-code your schedules and run through contingencies until you're dreaming in Gantt charts. And then Day 1 hits, and someone gets sick, three people have exam conflicts, the venue changes last minute, and your star player just sprained their ankle.

Welcome to leadership at scale.

The first 24 hours were the hardest. Not because things went wrong—I expected that. But because I had to learn, very quickly, that I couldn't be everywhere. I couldn't solve every problem. I had to trust the 16 team leads I'd spent months building relationships with. I had to let go.

And that's the paradox of large-scale leadership: the more people you manage, the less you actually manage them directly.

Instead, you build systems. You empower people. You create a culture where team leads know they can make decisions without waiting for your approval. Where someone three levels down from you feels ownership over their event because you've made it clear: this is theirs to run.

But here's the part that surprised me: it worked.

Day 3, I watched one of our teams handle a scheduling conflict I didn't even know about until after they'd resolved it. Day 4, a team lead stepped up to cover for another lead who was burned out, without me asking. By Day 5, I wasn't managing 700 people—I was managing a machine that had learned to run itself.

Oh, and somewhere in the middle of all this? I hit my head and was bleeding for almost an hour before I finally got it dressed. Because apparently, when you're running a 700-person operation, you don't really notice these things until someone points out there's blood. Priorities, right?

We ended the fest as champions. Completely exhausted. Riding that high of pulling off something massive.

And then came the moment that made everything worth it: lifting that trophy on stage while my entire team ran up to me. All the sleepless nights, the crisis calls at 2 a.m., the anxiety attacks, the bleeding head—all of it. Worth it.

The group chats are still active to this day. The team leads became lifelong friends. And yeah, I still get the occasional message. We'll handle those, don't worry.

That's the thing about managing at this scale—you're not just coordinating events. You're building people.

Would I do it again? Absolutely.

Would I recommend it to someone who values sleep, sanity, and a predictable schedule? Absolutely not.

But if you want to learn how to lead under pressure, how to build trust at scale, how to create something bigger than yourself—there's no classroom that teaches this. You just have to jump in.

Bring coffee. Lots of coffee. And maybe a first aid kit.`,
  },
  {
    id: 3,
    title: 'Stage Fright Is a Myth (Kind Of)',
    excerpt: 'Started at 4 by accident, turned it into a 15-year love affair with the spotlight. What I learned about confidence, improvisation, and why your nerves are actually your friends.',
    date: '2024.09.30',
    readTime: '7 min',
    color: '#ffd700',
    tags: ['Public Speaking', 'Growth'],
    content: `Let me tell you a secret: I still get nervous before going on stage.

After 15+ years. After hundreds of performances. After speaking to audiences that ranged from 50 to 5,000 people. The nerves? They're still there.

But here's what changed: I stopped trying to kill them.

I started performing at 4 years old. It was an accident, really—someone put me on stage for a school thing, and apparently I didn't cry or freeze, which in the world of 4-year-olds is basically an Oscar-worthy performance. That snowballed into 15+ years of theatre, public speaking, hosting events, and basically living for that moment when the lights come up.

People assume that if you've been doing something for that long, you've conquered the fear. You haven't. You've just learned what to do with it.

Here's the thing about stage fright: it's not a bug. It's a feature.

Those nerves? That's your body saying "this matters to you." That adrenaline rush? That's energy you can channel. The shaky hands, the racing heart, the voice that wobbles on the first sentence—all of that means you care enough to be present.

The worst performances I've ever given weren't the ones where I was nervous. They were the ones where I was overconfident. Where I thought I could coast. Where I stopped respecting the audience enough to be a little bit scared.

Confidence isn't about not being nervous. It's about being nervous and doing it anyway. And here's the part they don't tell you: improvisation helps.

When you've bombed a joke in front of 500 people and had to think on your feet, when you've forgotten your lines and ad-libbed your way through a scene, when you've had technical difficulties mid-presentation and just... kept going—you build this muscle. Not the "never mess up" muscle. The "mess up and recover" muscle.

That's the real skill.

So no, stage fright isn't a myth. It's real. It's uncomfortable. And it never fully goes away.

But it's also proof that you haven't gotten complacent. That you still care. That you're about to do something that matters.

And honestly? I wouldn't want to perform without it.`,
  },
  {
    id: 4,
    title: 'Leading Without Losing Yourself',
    excerpt: 'What 15+ years on stage taught me about authentic leadership. Spoiler: It\'s not about being the loudest person in the room, it\'s about making everyone else feel heard.',
    date: '2024.11.15',
    readTime: '6 min',
    color: '#7b5cfb',
    tags: ['Leadership', 'Growth'],
    content: `What do 15+ years on stage teach you about leadership?

First: the mic is a liar. It makes you think power comes from being louder. It doesn't. It just amplifies whatever you already are.

I've performed for packed auditoriums and half-empty halls. I've felt the rush of applause that shakes your ribs and the awkward silence that feels like it lasts a century. And here's the thing—neither moment was about me. The best shows? They were the ones where the audience leaned in. Where the cast trusted each other enough to take risks. Where everyone felt part of something bigger than one person holding a spotlight.

Leadership works the same way.

You can dominate a room. Fill every silence. Have the last word. Congrats—you're the main character in a story no one else feels included in.

Or you can build space. Ask the extra question. Notice who hasn't spoken yet. Let someone else take the bow.

Authentic leadership isn't about stage presence. It's about stage awareness. And that shift? That's where the real power lives.`,
  },
  {
    id: 5,
    title: 'Building Communities That Actually Show Up',
    excerpt: 'Scaling from 0 to 2500+ members taught me that community isn\'t about numbers—it\'s about creating a space people genuinely want to be part of. Here\'s how we did it.',
    date: '2024.10.28',
    readTime: '8 min',
    color: '#00ffd1',
    tags: ['Community', 'Leadership'],
    content: `Anyone can make a WhatsApp group. Anyone can post a sign-up form. Anyone can say "we should build a community."

But will people show up at 7 a.m. on a Sunday? Will they stay back after a 12-hour day? Will they bring their friends next time?

That's the real test.

I've learned this the hard way—community isn't built on hype. It's built on ownership. When people feel like participants, they attend. When they feel like co-creators, they commit.

The strongest communities I've seen weren't perfectly organized. They were messy, loud, occasionally chaotic. But they had one thing in common: people felt seen. They weren't just names on a spreadsheet; they were voices in the room.

You can't manufacture that with branding. You earn it with consistency. With follow-through. With remembering someone's name. With asking for feedback and actually using it.

If you want people to show up, stop trying to impress them. Start involving them.

Community isn't about gathering a crowd. It's about building something people don't want to miss.`,
  },
  {
    id: 6,
    title: 'The Tech Leader Who Chose People',
    excerpt: 'I can code. I built this website. But here\'s why I chose management and leadership over pure engineering—and why that\'s not settling, it\'s leveling up.',
    date: '2024.10.12',
    readTime: '5 min',
    color: '#ff6ec7',
    tags: ['Career', 'Perspective'],
    content: `I can code. I built this website. I've debugged at 3 a.m., celebrated when tests finally passed, felt that specific kind of satisfaction when everything compiles on the first try.

So when I tell people I'm pursuing leadership and management over pure engineering, the question comes up: "Why would you give that up?"

Here's the thing—I'm not giving it up. I'm choosing what scales.

Code is powerful. You write something once, and it works a million times. But people? People are exponential. When you invest in someone, they invest in someone else. When you build the right culture, it compounds. The impact isn't linear—it's geometric.

I could spend the next decade becoming an exceptional engineer. And that matters. We need those people.

But I know myself. I don't just want to build products. I want to build the teams that build the products. I want to create environments where people do their best work—not because they're managed into it, but because they feel trusted, challenged, and seen.

That's harder than any algorithm I've encountered.

You can learn system design. You can master frameworks. But learning how to give feedback that lands? How to recognize burnout before someone quits? How to balance ruthless prioritization with genuine empathy?

That's the hard problem I want to solve.

Because here's what I've learned leading communities of 2500+, managing events with 700+ people, and spending 15+ years on stages in front of crowds: the tech will change. The languages will evolve. The frameworks will come and go.

But the people skills? Those stay with you. And they make everything else better.

So yes, I'm choosing people over products. Not because I can't do the technical work—because I can see what happens when someone does both. And that's the leader I want to become.`,
  },
];

export function BlogView({ onBack }: BlogViewProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Replace with your Medium profile URL
  const MEDIUM_URL = 'https://medium.com/@your-username';

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-b from-[#1a1a2e] to-[#0d0d1a]">
      {/* Floating particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#00ffd1]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            imageRendering: 'pixelated',
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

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

        {!selectedPost ? (
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <motion.h1
                className="text-[#7b5cfb] mb-4"
                style={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: '28px',
                  textShadow: '0 0 20px rgba(123, 92, 251, 0.6)',
                }}
              >
                THOUGHT.LOG
              </motion.h1>
              <p
                className="text-[#00ffd1]"
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: '20px',
                }}
              >
                Lessons on leadership, community, and choosing people over products
              </p>
            </motion.div>

            {/* Blog posts list */}
            <div className="space-y-6">
              {blogPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  className="pixel-interactive relative group cursor-pointer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedPost(post)}
                  onMouseEnter={() => setHoveredId(post.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div 
                    className="bg-gradient-to-r from-[#1a1a2e] to-[#0d0d1a] border-2 p-6 transition-all"
                    style={{
                      borderColor: hoveredId === post.id ? post.color : '#2a2a4a',
                      boxShadow: hoveredId === post.id ? `0 0 30px ${post.color}40` : 'none',
                      imageRendering: 'pixelated',
                    }}
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        {/* Title */}
                        <h3
                          className="mb-3"
                          style={{
                            color: post.color,
                            fontFamily: "'Press Start 2P', monospace",
                            fontSize: '16px',
                            lineHeight: '1.6',
                          }}
                        >
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p
                          className="text-[#a0a0c0] mb-4"
                          style={{
                            fontFamily: "'VT323', monospace",
                            fontSize: '18px',
                            lineHeight: '1.5',
                          }}
                        >
                          {post.excerpt}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 border"
                              style={{
                                borderColor: post.color,
                                color: post.color,
                                fontFamily: "'VT323', monospace",
                                fontSize: '14px',
                              }}
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Meta info */}
                      <div className="flex md:flex-col gap-4 md:gap-2 items-start md:items-end">
                        <div className="flex items-center gap-2 text-[#7b5cfb]">
                          <Calendar className="w-4 h-4" />
                          <span
                            style={{
                              fontFamily: "'VT323', monospace",
                              fontSize: '16px',
                            }}
                          >
                            {post.date}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[#00ffd1]">
                          <Clock className="w-4 h-4" />
                          <span
                            style={{
                              fontFamily: "'VT323', monospace",
                              fontSize: '16px',
                            }}
                          >
                            {post.readTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Arrow indicator */}
                    <motion.div
                      className="absolute right-4 top-1/2 -translate-y-1/2"
                      initial={{ x: 0 }}
                      animate={{ x: hoveredId === post.id ? 5 : 0 }}
                      style={{ color: post.color }}
                    >
                      <ArrowRight className="w-6 h-6" />
                    </motion.div>

                    {/* Scan line effect on hover */}
                    {hoveredId === post.id && (
                      <motion.div
                        className="absolute inset-0 pointer-events-none"
                        initial={{ y: 0 }}
                        animate={{ y: '100%' }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        style={{
                          background: `linear-gradient(to bottom, transparent, ${post.color}20, transparent)`,
                          height: '30%',
                        }}
                      />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          /* Blog post detail view */
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <button
              className="mb-6 px-4 py-2 bg-[#1a1a2e] border-2 border-[#00ffd1] text-[#00ffd1]"
              onClick={() => setSelectedPost(null)}
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '18px',
              }}
            >
              ← BACK TO POSTS
            </button>

            <div 
              className="bg-gradient-to-br from-[#1a1a2e] to-[#0d0d1a] border-4 p-8"
              style={{ 
                borderColor: selectedPost.color,
                boxShadow: `0 0 40px ${selectedPost.color}40`,
              }}
            >
              {/* Post header */}
              <div className="mb-8 pb-6 border-b-2 border-[#2a2a4a]">
                <h1
                  className="mb-4"
                  style={{
                    color: selectedPost.color,
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: '20px',
                    lineHeight: '1.8',
                    textShadow: `0 0 20px ${selectedPost.color}`,
                  }}
                >
                  {selectedPost.title}
                </h1>

                <div className="flex flex-wrap gap-4 items-center text-[#8080a0]">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span
                      style={{
                        fontFamily: "'VT323', monospace",
                        fontSize: '16px',
                      }}
                    >
                      {selectedPost.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span
                      style={{
                        fontFamily: "'VT323', monospace",
                        fontSize: '16px',
                      }}
                    >
                      {selectedPost.readTime} read
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {selectedPost.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 border"
                        style={{
                          borderColor: selectedPost.color,
                          color: selectedPost.color,
                          fontFamily: "'VT323', monospace",
                          fontSize: '14px',
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Post content */}
              <div
                className="text-[#c0c0d0] space-y-6"
                style={{
                  fontFamily: "'VT323', monospace",
                  fontSize: '20px',
                  lineHeight: '1.8',
                }}
              >
                <p>{selectedPost.excerpt}</p>
                
                {selectedPost.content ? (
                  selectedPost.content.split('\n\n').map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))
                ) : (
                  <p>
                    This post is coming soon! Check back later for the full story.
                  </p>
                )}
              </div>

              {/* Media Vault - Only for first post */}
              {selectedPost.id === 1 && (
                <motion.div
                  className="mt-10 pt-8 border-t-2 border-[#2a2a4a]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h3
                    className="mb-4 text-[#00ffd1]"
                    style={{
                      fontFamily: "'Press Start 2P', monospace",
                      fontSize: '14px',
                    }}
                  >
                    MEDIA VAULT
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Stage photo */}
                    <motion.div
                      className="relative group cursor-pointer bg-[#0d0d1a] border-2 p-3"
                      style={{
                        borderColor: `${selectedPost.color}60`,
                      }}
                      whileHover={{
                        borderColor: selectedPost.color,
                        boxShadow: `0 0 20px ${selectedPost.color}40`,
                      }}
                      onClick={() => setLightboxImage("https://iili.io/qqwel1a.md.jpg")}
                    >
                      <img
                        src="https://iili.io/qqwel1a.md.jpg"
                        alt="On stage at tech event"
                        className="w-full h-auto"
                        style={{
                          imageRendering: 'crisp-edges',
                          maxHeight: '200px',
                          objectFit: 'cover',
                        }}
                      />
                      <p
                        className="text-center mt-2 text-[#a0a0c0]"
                        style={{
                          fontFamily: "'VT323', monospace",
                          fontSize: '16px',
                        }}
                      >
                        🎤 On stage doing what I love—debate captain dreams, but with global impact
                      </p>
                    </motion.div>

                    {/* Email screenshot */}
                    <motion.div
                      className="relative group cursor-pointer bg-[#0d0d1a] border-2 p-3"
                      style={{
                        borderColor: `${selectedPost.color}60`,
                      }}
                      whileHover={{
                        borderColor: selectedPost.color,
                        boxShadow: `0 0 20px ${selectedPost.color}40`,
                      }}
                      onClick={() => setLightboxImage("https://iili.io/qqwZxrQ.md.png")}
                    >
                      <img
                        src="https://iili.io/qqwZxrQ.md.png"
                        alt="The 11 PM email"
                        className="w-full h-auto"
                        style={{
                          imageRendering: 'crisp-edges',
                          maxHeight: '200px',
                          objectFit: 'contain',
                        }}
                      />
                      <p
                        className="text-center mt-2 text-[#a0a0c0]"
                        style={{
                          fontFamily: "'VT323', monospace",
                          fontSize: '16px',
                        }}
                      >
                        📧 The 11 PM email that changed everything
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* Post footer */}
              <div className="mt-12 pt-6 border-t-2 border-[#2a2a4a]">
                <motion.a
                  href={MEDIUM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-interactive inline-flex items-center gap-2 px-6 py-3 border-2"
                  style={{
                    borderColor: selectedPost.color,
                    color: selectedPost.color,
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: '12px',
                    textDecoration: 'none',
                  }}
                  whileHover={{
                    backgroundColor: selectedPost.color,
                    color: '#0d0d1a',
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  READ ON MEDIUM
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Lightbox for images */}
      {lightboxImage && (
        <motion.div
          className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={() => setLightboxImage(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative max-w-6xl max-h-full w-full"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <img
              src={lightboxImage}
              alt="Email screenshot"
              className="w-full h-auto max-h-[90vh] object-contain"
              style={{
                imageRendering: 'crisp-edges',
              }}
            />
            <p
              className="absolute top-4 right-4 text-white bg-black bg-opacity-60 px-3 py-1 border-2 border-[#00ffd1]"
              style={{
                fontFamily: "'VT323', monospace",
                fontSize: '18px',
              }}
            >
              Click anywhere to close
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}