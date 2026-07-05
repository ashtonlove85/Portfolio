// ============================================================================
//  NIGHT MARKET CONTENT CONFIG
//  ----------------------------------------------------------------------------
//  This is the ONLY file you need to touch to update your portfolio.
//  Each object in `stalls` becomes one market stall. Add, remove, or reorder
//  freely — the scene lays them out automatically.
//
//  Fields:
//    id        unique string
//    title     shown on the stall sign (keep it short — bitmap font is wide)
//    tagline   the hover tooltip ("Click to view my YouTube")
//    icon      an emoji shown as the "wares" on the stall counter
//    accent    tailwind color token used for the stall's glow/awning stripes
//                one of: ember | rose | teal | violet | lime
//    type      controls how the popup renders its content:
//                'videos' | 'social' | 'timeline' | 'projects' | 'about'
//    content   the data for that type (see shapes below)
// ============================================================================

export const stalls = [
  {
    id: 'youtube',
    title: 'YouTube',
    tagline: "Videos I've worked on",
    icon: '📺',
    accent: 'rose',
    type: 'videos',
    content: {
      intro: "A selection of videos I've produced, edited, and worked on.",
      // Each video's `channel` shows under its title. Add a `role` (e.g. 'Editor',
      // 'Producer') to a video if you want to call out what you did on it.
      videos: [
        {
          title: 'Epic Golf Showdown: Intense Match With A Local Legend!',
          url: 'https://www.youtube.com/watch?v=yockEWHu7OU',
          videoId: 'yockEWHu7OU',
          channel: 'Zac Radford',
        },
        {
          title: "South Korea's Majestic Mountain Golf Course: Dream Courses Every Golfer Needs To Experience",
          url: 'https://www.youtube.com/watch?v=-01YuJVK4O8',
          videoId: '-01YuJVK4O8',
          channel: 'Zac Radford',
        },
        {
          title: 'Experience Night Golf In Korea: A 7,000 Mile Journey',
          url: 'https://www.youtube.com/watch?v=dyF2uL1UbOI',
          videoId: 'dyF2uL1UbOI',
          channel: 'Zac Radford',
        },
        {
          title: 'I Traveled 9,000 Miles To Australia For This Golf Match',
          url: 'https://www.youtube.com/watch?v=sLqpyL-NaBc',
          videoId: 'sLqpyL-NaBc',
          channel: 'Zac Radford',
        },
      ],
    },
  },

  {
    id: 'social',
    title: 'Socials',
    tagline: 'Find me online',
    icon: '📱',
    accent: 'teal',
    type: 'social',
    content: {
      intro: "Let's connect — you can find me across the web.",
      links: [
        {
          platform: 'LinkedIn',
          handle: 'in/ashtondlove',
          url: 'https://www.linkedin.com/in/ashtondlove/',
          stat: 'Let’s connect',
          emoji: '💼',
        },
        {
          platform: 'Instagram',
          handle: '@ashton.lovee',
          url: 'https://www.instagram.com/ashton.lovee',
          stat: 'Photos & stories',
          emoji: '📸',
        },
        {
          platform: 'Twitch',
          handle: '@fflo',
          url: 'https://www.twitch.tv/fflo',
          stat: 'Live most nights',
          emoji: '🎮',
        },
        {
          platform: 'TikTok',
          handle: '@ashton.lovee',
          url: 'https://www.tiktok.com/@ashton.lovee',
          stat: 'Short-form videos',
          emoji: '🎵',
        },
      ],
    },
  },

  {
    id: 'education',
    title: 'Education',
    tagline: 'See my education',
    icon: '📚',
    accent: 'violet',
    type: 'timeline',
    content: {
      intro: 'Coursework, credentials, and the things that shaped how I build.',
      items: [
        {
          title: 'Bachelor of Business Administration (B.B.A), Marketing',
          place: 'Baylor University',
          period: '2022 — 2026',
          description:
            'GPA: 3.7. Focus on marketing strategy, consumer behavior, digital analytics, and integrated communications. Coursework emphasizes data-driven decision-making and brand development.',
        },
        {
          title: 'Minor: Film & Digital Media',
          place: 'Baylor University',
          period: '2022 — 2026',
          description:
            'Coursework centered on film production, media storytelling, and digital content creation with an emphasis on video editing and narrative development for modern platforms.',
        },
        {
          title: 'Relevant Coursework',
          place: 'Baylor University',
          period: 'Completed',
          description:
            'Marketing Research · Consumer Behavior · Data Analytics · Business Strategy · Advertising & Promotion · International Marketing.',
        },
      ],
    },
  },

  {
    id: 'experience',
    title: 'Experience',
    tagline: 'See my work history',
    icon: '💼',
    accent: 'ember',
    type: 'timeline',
    content: {
      // Work experience. Each item: title = role, place = company, period, description.
      intro: 'Where I have worked and what I got up to there.',
      items: [
        {
          title: 'TikTok Shop Affiliate Marketer',
          place: 'Affiliate Creator',
          period: 'Summer 2024 – 2025',
          bullets: [
            'Own end-to-end customer marketing and campaign strategy for product-discovery content, generating $75,000+ in net retail sales through conversion-focused short-form video across digital channels.',
            'Monitor and report on campaign KPIs and digital metrics—including click-through rate, conversion rate, engagement rate, and full-funnel analyses—to inform strategy and continuously increase net sales.',
            'Optimize content funnels from discovery to purchase, applying A/B testing and digital optimization to improve conversion efficiency and audience retention.',
            'Collaborate with brand partners on product positioning, promotional timing, and messaging strategy, gaining alignment to exceed shared performance goals.',
          ],
        },
        {
          title: 'Social Media & Communications Intern',
          place: 'Texas Lifestyle Magazine',
          note: 'Digital magazine and marketing company',
          period: 'Summer 2025',
          bullets: [
            'Led customer-facing content and communications across digital and social channels, supporting campaigns designed to grow audience engagement and brand reach.',
            'Developed creative briefs and visual assets using Adobe and Canva tools, delivering campaign goals and brand guidance to align creative output with strategic objectives.',
            'Covered live events on-site and produced recap communications, supporting experiential engagement and consistent brand storytelling across written, visual, and video formats.',
            'Partnered with editors and designers to coordinate content scheduling, maintain brand presentation, and support editorial planning.',
          ],
        },
        {
          title: 'Assistant Producer & Director',
          place: 'Hero Kids Network',
          note: "Faith-based children's TV network",
          period: 'Summer 2025',
          bullets: [
            'Directed and produced video content for a faith-based children\'s television network, managing projects from concept through final delivery.',
            'Collaborated with on-set and post-production teams to maintain consistent brand voice and age-appropriate messaging across episodes.',
            'Gained hands-on experience with video production workflows including shoot coordination, editing, and talent direction.',
            'Applied storytelling and content strategy skills to develop programming for a niche demographic, ensuring tone and messaging resonated with target viewers.',
          ],
        },
        {
          title: 'Event Planning & Operations Manager',
          place: 'Cru',
          period: 'Summer 2020 – Summer 2024',
          bullets: [
            'Planned and executed large-scale experiential events (50–200+ attendees), overseeing logistics, third-party coordination, setup, and breakdown to deliver positive on-site customer experiences.',
            'Managed on-site operations and event communications, resolving real-time issues to maintain seamless event flow and attendee engagement.',
            'Built relationships across teams to align schedules, roles, and responsibilities, inspiring collaboration toward shared event goals.',
          ],
        },
        {
          title: 'Video Producer & Editor',
          place: 'YouTube Channel',
          period: 'Summer 2024',
          bullets: [
            'Produced and edited long- and short-form video content reaching 100,000+ views, improving average viewer duration 18% through data-informed content optimization.',
            'Wrote scripts and structured narratives, then managed publishing schedules to maintain quality and brand consistency.',
          ],
        },
      ],
    },
  },

  {
    id: 'about',
    title: 'About',
    tagline: 'Say hello',
    icon: '🏮',
    accent: 'lime',
    type: 'about',
    content: {
      portrait: 'https://picsum.photos/seed/portrait/240/240',
      name: 'Ashton Love',
      role: 'Marketer · Content Creator',
      bio: [
        "Hey, I'm Ashton — a marketer and content creator who loves telling stories that connect. This little night market is my portfolio: wander the stalls and poke around.",
        "When I'm not working on a campaign or editing a video, you'll find me traveling somewhere new, deep in a video game, or dreaming up the next piece of content to make.",
      ],
      contacts: [
        { label: 'Email', value: 'ashtondlove@hotmail.com', url: 'mailto:ashtondlove@hotmail.com', emoji: '✉️' },
        { label: 'Phone', value: '(210) 739-8585', url: 'tel:+12107398585', emoji: '📱' },
        { label: 'Resume', value: 'Download PDF', url: '/ashton-love-resume.pdf', emoji: '📄' },
      ],
    },
  },
]
