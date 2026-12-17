// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-",
    title: "",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-",
          title: "",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/";
          },
        },{id: "nav-pi",
          title: "PI",
          description: "Jaehyung Kim, Assistant Professor at Yonsei University and PI of the Machine and Language Learning Lab.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/pi/";
          },
        },{id: "nav-members",
          title: "members",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/members/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-gallery",
          title: "gallery",
          description: "Group photos and shared moments from life at Yonsei ML3.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/gallery/";
          },
        },{id: "nav-apply",
          title: "apply",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/apply/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather.html";
            },},{id: "news-jaehyung-joined-yonsei-university-as-an-assistant-professor-in-ai",
          title: 'Jaehyung joined Yonsei University as an assistant professor in AI!',
          description: "",
          section: "News",},{id: "news-cobb-is-accepted-to-emnlp-2024",
          title: 'CoBB is accepted to EMNLP 2024!',
          description: "",
          section: "News",},{id: "news-spa-is-accepted-to-iclr-2025-as-oral-presentation-213-11672-1-82",
          title: 'SPA is accepted to ICLR 2025 as Oral Presentation (213/11672=1.82%)!',
          description: "",
          section: "News",},{id: "news-fermi-is-accepted-to-naacl-2025",
          title: 'Fermi is accepted to NAACL 2025!',
          description: "",
          section: "News",},{id: "news-revise-is-accepted-to-icml-2025",
          title: 'ReVise is accepted to ICML 2025!',
          description: "",
          section: "News",},{id: "news-two-papers-msr-and-pfp-are-accepted-to-acl-2025",
          title: 'Two papers (MSR and PFP) are accepted to ACL 2025!',
          description: "",
          section: "News",},{id: "news-jaehyung-will-serve-as-an-area-chair-for-neurips-iclr-arr",
          title: 'Jaehyung will serve as an Area Chair for NeurIPS, ICLR, ARR!',
          description: "",
          section: "News",},{id: "news-the-homepage-of-ml3-yonsei-is-now-live",
          title: 'The homepage of ML3 @ Yonsei is now live!',
          description: "",
          section: "News",},{id: "news-three-papers-cope-prime-and-cleanmol-are-accepted-to-emnlp-2025-including-oral-presentation-325-8174-3-98",
          title: 'Three papers (CoPe, PriME and CLEANMOL) are accepted to EMNLP 2025, including Oral...',
          description: "",
          section: "News",},{id: "news-two-papers-robot-r1-and-dllm-conv-are-accepted-to-neurips-2025-including-spotlight-presentation-688-21575-3-19",
          title: 'Two papers (Robot-R1 and DLLM-Conv) are accepted to NeurIPS 2025, including Spotlight Presentation...',
          description: "",
          section: "News",},{id: "news-lfu-is-accepted-to-aaai-2026-as-oral-presentation",
          title: 'LfU is accepted to AAAI 2026 as Oral Presentation!',
          description: "",
          section: "News",},{id: "news-six-papers-amis-directer-titok-prior-filtering-rpm-and-hex-are-accepted-to-iclr-2026",
          title: 'Six papers (AMIS, DIRECTER, TITOK, Prior Filtering, RPM, and HEX) are accepted to...',
          description: "",
          section: "News",},{id: "news-five-papers-revisit-emcee-critical-dimension-gap-k-and-reasoning-uid-are-accepted-to-acl-2026-including-2-oral-presentations-558-12148-4-61",
          title: 'Five papers (ReVisiT, EMCee, Critical Dimension, Gap-K, and Reasoning UID) are accepted to...',
          description: "",
          section: "News",},{id: "news-rd-clustering-for-llm-interpretability-is-accepted-to-icml-2026-as-spotlight-presentation-536-23918-2-24",
          title: 'RD Clustering for LLM interpretability is accepted to ICML 2026 as Spotlight Presentation...',
          description: "",
          section: "News",},{id: "news-a11yn-is-accepted-to-colm-2026",
          title: 'A11yn is accepted to COLM 2026!',
          description: "",
          section: "News",},{id: "news-seven-papers-referi-cpr-syrup-spring-interpol-lookback-and-lara-are-accepted-to-emnlp-2026-including-3-oral-presentations-516-17669-2-92",
          title: 'Seven papers (ReFeri, CPR, SyRuP, SPRInG, InterPol, LookBack, and LaRA) are accepted to...',
          description: "",
          section: "News",},{id: "news-hamin-begins-her-visiting-at-uci-hosted-by-sameer-singh-and-chanjoo-begins-her-internship-at-msra-hosted-by-fangzhao-wu",
          title: 'Hamin begins her visiting at UCI (hosted by Sameer Singh) and Chanjoo begins...',
          description: "",
          section: "News",},{id: "news-two-papers-hub-j-and-recon-are-accepted-to-neurips-2026",
          title: 'Two papers (HuB-J and ReCon) are accepted to NeurIPS 2026!',
          description: "",
          section: "News",},{id: "news-interpol-has-received-the-sac-highlight-award-at-emnlp-2026-50-17669-0-28",
          title: 'InterPol has received the SAC Highlight Award at EMNLP 2026 (50/17669=0.28%)!',
          description: "",
          section: "News",},{id: "news-three-papers-cossy-rab-restate-are-accepted-to-iclr-2027",
          title: 'Three papers (CoSSy, RAB, RESTATE) are accepted to ICLR 2027!',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project.html";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project.html";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project.html";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project.html";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project.html";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project.html";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project.html";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project.html";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project.html";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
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
