// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Publications in reverse chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "post-published-posts-on-lg-ai-research-blog-introducing-aaai-2026-papers",
        
          title: "Published Posts on LG AI Research Blog Introducing AAAI 2026 Papers",
        
        description: "RAPID and RL-Studio — industrial automation and RL experimentation platforms",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/aaai2026-rapid-rlstudio/";
          
        },
      },{id: "post-invited-to-w-amp-b-fully-connected-tokyo-2025-longest-tracking-hour-in-commercial-use",
        
          title: "Invited to W&amp;B Fully Connected Tokyo 2025 — Longest Tracking Hour in Commercial...",
        
        description: "Recognized by Weights &amp; Biases for the longest experiment tracking usage in commercial deployment",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/wandb-fully-connected-tokyo-2025/";
          
        },
      },{id: "post-won-lg-awards-2025-customer-satisfaction-award",
        
          title: "Won LG Awards 2025 Customer Satisfaction Award",
        
        description: "NCC operations optimization AI scheduler — from research to the factory floor",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/lg-awards-2025/";
          
        },
      },{id: "post-published-a-post-on-lg-ai-research-blog-introducing-aamas-2024-papers",
        
          title: "Published a Post on LG AI Research Blog Introducing AAMAS 2024 Papers",
        
        description: "From industrial project to AAMAS workshop paper — the story of Asynchronous MARL research",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/aamas2024-marl/";
          
        },
      },{id: "post-published-a-post-on-lg-ai-research-blog-introducing-iclr-2022-paper",
        
          title: "Published a Post on LG AI Research Blog Introducing ICLR 2022 Paper",
        
        description: "SWAT: Structure-Aware Transformer Policy for Inhomogeneous Multi-Task Reinforcement Learning",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/iclr2022-swat/";
          
        },
      },{id: "post-attended-iclr-2022-social-ml-in-korea",
        
          title: "Attended ICLR 2022 Social: ML in Korea",
        
        description: "An ICLR 2022 social event with Korean ML researchers",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/iclr2022-ml-in-korea/";
          
        },
      },{id: "post-1st-place-at-l2rpn-challenge-2020-wcci",
        
          title: "1st Place at L2RPN Challenge 2020 WCCI",
        
        description: "Controlling power grids with GNN-based reinforcement learning",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/l2rpn2020-1st-place/";
          
        },
      },{id: "news-earned-a-bachelor-s-degree-in-computer-science-from-yonsei-university",
          title: 'Earned a Bachelor’s degree in Computer Science from Yonsei University.',
          description: "",
          section: "News",},{id: "news-admitted-to-kaist-graduate-school-of-ai-and-joined-aipr-lab-advisor-kee-eung-kim",
          title: 'Admitted to KAIST Graduate School of AI and joined AIPR Lab (Advisor: Kee-Eung...',
          description: "",
          section: "News",},{id: "news-won-1st-place-in-the-learning-to-run-a-power-network-l2rpn-wcci-2020-challenge-with-the-kaist-team",
          title: 'Won 1st place in the Learning to Run a Power Network (L2RPN) WCCI...',
          description: "",
          section: "News",},{id: "news-first-paper-accepted-as-co-first-author-at-iclr-2021-spotlight",
          title: 'First paper accepted as co-first author at ICLR 2021 (Spotlight)',
          description: "",
          section: "News",},{id: "news-first-paper-accepted-as-sole-first-author-at-iclr-2022",
          title: 'First paper accepted as sole first author at ICLR 2022',
          description: "",
          section: "News",},{id: "news-earned-a-master-s-degree-from-kaist-graduate-school-of-ai",
          title: 'Earned a Master’s degree from KAIST Graduate School of AI',
          description: "",
          section: "News",},{id: "news-joined-lg-ai-research-as-a-research-scientist",
          title: 'Joined LG AI Research as a Research Scientist',
          description: "",
          section: "News",},{id: "news-presented-at-aamas-2024-in-auckland-new-zealand",
          title: 'Presented at AAMAS 2024 in Auckland, New Zealand',
          description: "",
          section: "News",},{id: "news-received-the-2025-lg-awards-for-petrochemical-plant-scheduling-optimization",
          title: 'Received the 2025 LG Awards for petrochemical plant scheduling optimization',
          description: "",
          section: "News",},{id: "news-presented-at-ijcai-2025-in-montreal-canada",
          title: 'Presented at IJCAI 2025 in Montreal, Canada',
          description: "",
          section: "News",},{id: "news-paper-accepted-at-icml-2026-designing-observation-and-action-models-for-efficient-reinforcement-learning-with-llms",
          title: 'Paper accepted at ICML 2026 — Designing Observation and Action Models for Efficient...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%67%68%64%74%6A%64%67%6E%73%30%31@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/sunghoonhong", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/sunghoon-hong-032255193", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=C5Vy-ZAAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
