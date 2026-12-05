// ============================================
// JPARAISO DIGITAL SOLUTIONS - CONFIGURATION
// ============================================
// Edit values here. Wag mag-edit sa HTML/CSS/JS directly.
// ============================================

const config = {
  
  // --- SITE INFO ---
  site: {
    name: "JP DIGITAL SOLUTIONS",
    title: "Full Stack Development & Digital Solutions",
    email: "jparaiso.digital@gmail.com",
    location: "Philippines",
    tagline: "Properly built. Easily used."
  },

      // --- ABOUT ---
  about: {
    image: {
      src: "assets/images/projects/station.jpg",
      alt: "JP's workstation setup",
      title: "the_station.jpg",
      tagline: "skater by day, dev by night",
      // x / y = position on the photo, in percent
      hotspots: [
        { x: 36, y: 9,    title: "daily rotation", text: "Cap collection" },
        { x: 59, y: 33.5, title: "champion",       text: "Vans Go Skate Day" },
        { x: 49, y: 42,   title: "work mode",      text: "Where the code happens" },
        { x: 8,  y: 77,   title: "break time",     text: "Quick reps" },
        { x: 88, y: 82.5, title: "champion 2017",  text: "Power slide, Go Skate Day" }
      ]
    },
    terminal: {
      title: "about_me.txt",
      state: "online",
      command: "cat about_me.txt",
      lines: [
        { key: "name",   value: "JP Digital Solutions" },
        { key: "role",   value: "Full Stack Developer" },
        { key: "based",  value: "Philippines" },
        { key: "stack",  value: "HTML, CSS, JS, React, Node" },
        { key: "status", value: "available for new projects", highlight: true }
      ]
    }
  },
  
  // --- NAVIGATION ---
  nav: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" }
  ],
  
  // --- FLOATING TOOLS ---
  tools: [
    {
      name: "React",
      src: "assets/images/tools/react.svg",
      color:"#61DAFB",
      position: { desktop: { x: 10, y: 22 }, tablet: { x: 15, y: 20 }, mobile: { x: 5, y: 18 } },
      size: { desktop: 56, tablet: 48, mobile: 36 },
      float: { duration: 6.3, delay: 0.2, amplitude: 18, driftX: 4 }
    },
    {
      name: "JavaScript",
      src: "assets/images/tools/javascript.svg",
      color:"#5FA04E",
      position: { desktop: { x: 82, y: 18 }, tablet: { x: 75, y: 15 }, mobile: { x: 80, y: 17 } },
      size: { desktop: 52, tablet: 44, mobile: 36 },
      float: { duration: 5.7, delay: 1.4, amplitude: 12, driftX: -2 }
    },
    {
      name: "Node.js",
      src: "assets/images/tools/nodedotjs.svg",
      color:"#5FA04E",
      position: { desktop: { x: 90, y: 76 }, tablet: { x: 85, y: 70 }, mobile: { x: 83, y: 70 } },
      size: { desktop: 64, tablet: 56, mobile: 36 },
      float: { duration: 7.1, delay: 0.8, amplitude: 24, driftX: 6 }
    },
    {
      name: "Git",
      src: "assets/images/tools/git.svg",
      color:"#F05032",
      position: { desktop: { x: 12, y: 82 }, tablet: { x: 10, y: 75 }, mobile: { x: 10, y: 65 } },
      size: { desktop: 48, tablet: 40, mobile: 36 },
      float: { duration: 5.2, delay: 2.0, amplitude: 10, driftX: -3 }
    },
    {
      name: "HTML5",
      src: "assets/images/tools/html5.svg",
      color:"#E34F26",
      position: { desktop: { x: 50, y: 15 }, tablet: { x: 50, y: 10 }, mobile: { x: 45, y: 15 } },
      size: { desktop: 52, tablet: 44, mobile: 36 },
      float: { duration: 6.8, delay: 1.1, amplitude: 20, driftX: 2 }
    },
    {
      name: "CSS3",
      src: "assets/images/tools/css.svg",
      color:"#1572B6",
      position: { desktop: { x: 14, y: 48 }, tablet: { x: 8, y: 50 }, mobile: { x: 10, y: 37 } },
      size: { desktop: 52, tablet: 44, mobile: 36 },
      float: { duration: 5.9, delay: 2.5, amplitude: 14, driftX: -5 }
    },
    
    {
      name: "VS Code",
      src: "assets/images/tools/vscode.svg",
      color:"#007ACC",
      position: { desktop: { x: 84, y: 48 }, tablet: { x: 80, y: 35 }, mobile: { x: 80, y: 40 } },
      size: { desktop: 50, tablet: 42, mobile: 36 },
      float: { duration: 6.0, delay: 1.8, amplitude: 16, driftX: -4 }
    },
    {
      name: "GitHub",
      src: "assets/images/tools/github.svg",
      color:"#181717",
      position: { desktop: { x: 65, y: 90 }, tablet: { x: 70, y: 85 }, mobile: { x: 70, y: 85 } },
      size: { desktop: 56, tablet: 48, mobile: 36 },
      float: { duration: 7.3, delay: 0.5, amplitude: 26, driftX: 5 }
    },
    {
      name: "Netlify",
      src: "assets/images/tools/netlify.svg",
      color:"#00C7B7",
      position: { desktop: { x: 30, y: 25 }, tablet: { x: 30, y: 85 }, mobile: { x: 25, y: 25 } },
      size: { desktop: 48, tablet: 40, mobile: 36 },
      float: { duration: 5.5, delay: 2.9, amplitude: 11, driftX: 3 }
    },
    {
      name: "Supabase",
      src: "assets/images/tools/supabase.svg",
      color:"#3ECF8E",
      position: { desktop: { x: 40, y: 84 }, tablet: { x: 45, y: 30 }, mobile: { x: 25, y: 85 } },
      size: { desktop: 54, tablet: 46, mobile: 36 },
      float: { duration: 6.7, delay: 1.0, amplitude: 22, driftX: -6 }
    },
    {
      name: "Tailwind CSS",
      src: "assets/images/tools/tailwindcss.svg",
      color: "#38BDF8",
      position: { desktop: { x: 70, y: 64 }, tablet: { x: 60, y: 55 }, mobile: { x: 45, y: 65 } },
      size: { desktop: 56, tablet: 46, mobile: 38 }, 
      float: { duration: 6.4, delay: 1.6, amplitude: 17, driftX: -3 }
    }
  ],
  
  // --- SERVICES ---
  services: [
    {
      title: "Web Development",
      desc: "Fast, responsive, and scalable web applications built with modern technologies."
    },
    {
      title: "UI/UX Design",
      desc: "Clean, intuitive interfaces designed for optimal user experience."
    },
    {
      title: "Backend Systems",
      desc: "Robust APIs, database architecture, and server-side solutions."
    },
    {
      title: "Full Stack Solutions",
      desc: "End-to-end development from concept to deployment."
    }
  ],
  
  // --- PROJECTS ---
  projects: [

    {
      title: "E-COMMERCE PLATFORM",
      category: "RIPARADISE Streetwear",
      year: "",
      image: "assets/images/projects/ecommerce.webp",
      imageHover: "assets/images/projects/back1.webp",
      description: "E-commerce with Supabase database, login/dashboard order tracking, GCash & Messenger integration, and Make.com AI chatbot.",
      link: "https://riparadise.netlify.app/",
      status: "live",
      badge: "",
      deck: "ecommerce"
    },

    {
      title: "E-COMMERCE PLATFORM",
      category: "LUXEIA ARCHIVE",
      year: "",
      image: "assets/images/projects/luxeia-archive.webp",
      imageHover: "assets/images/projects/luxeia-archive-hover.webp",
      description: "E-commerce store for designer handbags with shop-by-brand browsing, sold items archive, and order tracking.",
      link: "https://luxeiaarchive.com/",
      status: "live",
      badge: "",
      deck: "ecommerce"
    },

    {
      title: "E-COMMERCE PLATFORM",
      category: "ULTI REPS",
      year: "",
      image: "assets/images/projects/ultireps.png",
      imageHover: "assets/images/projects/back5.webp",
      description: "E-commerce with Google Sheets/Apps Script stock & reservation management, Cloudflare Captcha, and manual payment tracking.",
      link: "https://ultirepsph.com/",
      status: "live",
      badge: "",
      deck: "ecommerce"
    },

    {
      title: "E-COMMERCE PLATFORM",
      category: "BINDER FINDERS",
      year: "",
      image: "assets/images/projects/binder-finders.jpg",
      imageHover: "assets/images/projects/binder-finders-hover.jpg",
      description: "Rebuilt trading card store experience with payment integration, CMS-editable content, and extensive layout improvements.",
      // ibalik kapag na-off na ang Vercel Deployment Protection:
      // "https://www.binderfinders.com/"
      link: "",
      status: "live",
      badge: "",
      deck: "ecommerce"
    },

    {
      title: "E-COMMERCE PLATFORM",
      category: "DSR STREETWEAR",
      year: "",
      image: "assets/images/projects/dsr.webp",
      imageHover: "assets/images/projects/back2.webp",
      description: "Affordable static e‑commerce with same‑day delivery.",
      link: "https://dsr3000phworld.com/",
      status: "live",
      badge: "",
      deck: "ecommerce"
    },

    {
      title: "CMS INTEGRATION & DEVELOPMENT",
      category: "ALEXANDRA LYNNE",
      year: "",
      image: "assets/images/projects/alexandra-lynne.webp",
      imageHover: "assets/images/projects/alexandra-lynne-hover.webp",
      description: "Integrated a content management system into an existing website, enabling the client to manage and update website content through an admin dashboard without editing code.",
      link: "https://www.alexandralynne.co/",
      status: "live",
      badge: "",
      deck: "web"
    },

    {
      title: "WEBSITE ENHANCEMENTS & DEVELOPMENT",
      category: "AUGUSTO",
      year: "",
      image: "assets/images/projects/augusto.webp",
      imageHover: "assets/images/projects/augusto-hover.webp",
      description: "Implemented client-requested website amendments, including content updates, responsive layout refinements, product page improvements, and image presentation enhancements.",
      link: "https://www.drinkaugusto.com/",
      status: "live",
      badge: "",
      deck: "web"
    },

    {
      title: "WEBSITE LAYOUT ENHANCEMENTS",
      category: "COLLECTOR'S PARADISE",
      year: "",
      image: "assets/images/projects/collectors-paradise.webp",
      imageHover: "assets/images/projects/collectors-paradise-hover.webp",
      description: "Layout refinements for an Australian trading card events website.",
      link: "https://www.collectorsparadise.au/",
      status: "live",
      badge: "",
      deck: "web"
    },

    {
      title: "CORPORATE WEBSITE",
      category: "ETHYLOX EQUIPMENT CORPORATION",
      year: "",
      image: "assets/images/projects/ethylox.webp",
      imageHover: "assets/images/projects/back7.webp",
      description: "Corporate website for a medical supplies distributor featuring live inventory powered by Google Sheets/Apps Script, product quality & sourcing pages, FAQ, and sales inquiry flow. Focused on USA-sourced surgical sutures and hospital supplies.",
      link: "https://ethylox.com/",
      status: "live",
      badge: "",
      deck: "web"
    },

    {
      title: "RECRUITMENT AGENCY WEBSITE",
      category: "Archway International and Marketing Services Inc",
      year: "",
      image: "assets/images/projects/archway.webp",
      imageHover: "assets/images/projects/archway2.webp",
      description: "Recruitment agency website with dynamic job listings powered by Google Sheets/Apps Script. Features job openings, application flow, company credentials, and employer information for local and overseas Filipino workers.",
      link: "https://archwayintl.com.ph/",
      status: "live",
      badge: "",
      deck: "web"
    },

    {
      title: "FINANCE & EDUCATION WEBSITE",
      category: "ARMI L. LAVY",
      year: "",
      image: "assets/images/projects/armi-lavy-finance.webp",
      imageHover: "assets/images/projects/armi-lavy-hover.webp",
      description: "Personal finance and dividend investing education website featuring learning resources, financial tools, educational articles, and a responsive editorial design.",
      link: "https://armilavyfinance.com/",
      status: "live",
      badge: "",
      deck: "web"
    },

    {
      title: "MOBILE WEB APP",
      category: "SKATE APP PH",
      year: "",
      image: "assets/images/projects/skate-app.webp",
      imageHover: "assets/images/projects/skate-app-hover.webp",
      description: "Free app for Filipino skaters: Game of S.K.A.T.E., competition scoring, trick dice, spot hunting, and a pixel skating game.",
      link: "https://skate-app-ph.pages.dev/",
      status: "live",
      badge: "",
      deck: "demo"
    },

    {
      title: "INTERACTIVE 3D EXPERIENCE",
      category: "JAPANESE KONBINI DEMO",
      year: "",
      image: "assets/images/projects/konbini-interior.webp",
      imageHover: "assets/images/projects/konbini-cashier.webp",
      description: "Explorable Japanese convenience store demo with interactive products, add-to-cart flow, cashier checkout, and mobile-friendly controls built with React, Three.js, and React Three Fiber.",
      link: "https://konbini-3d-demo.pages.dev/",
      status: "live",
      badge: "",
      deck: "demo"
    },

    {
      title: "PICKLE BALL",
      category: "Web Application",
      year: "",
      image: "assets/images/projects/pickleball.webp",
      imageHover: "assets/images/projects/pickleback.webp",
      description: "Pickleball Custom Sytem with Open queue play",
      link: "https://jp-pickleball-demo.netlify.app/",
      status: "live",
      badge: "",
      deck: "demo"
    },

    {
      title: "Point of Sale (POS) System",
      category: "Web Application",
      year: "",
      image: "assets/images/projects/pos.webp",
      imageHover: "assets/images/projects/back3.webp",
      description: "Simple POS with sales, discounts, inventory tracking & database sync.",
      link: "https://pos-sample-jparaiso.netlify.app/",
      status: "live",
      badge: "demo",
      deck: "demo"
    },

    {
      title: "TATTOO SHOP",
      category: "Web Application",
      year: "",
      image: "assets/images/projects/tattoo.webp",
      imageHover: "assets/images/projects/back4.webp",
      description: "Tattoo shop demo with booking and client records.",
      link: "https://tattoo-livedemo.netlify.app/",
      status: "live",
      badge: "",
      deck: "demo"
    },

    {
      title: "SHOPIFY CUSTOM SITE",
      category: "MAGCHARGE SUPPLY",
      year: "",
      image: "assets/images/projects/magcharger.webp",
      imageHover: "assets/images/projects/back8.webp",
      description: "Custom Shopify storefront with tailored theme, checkout, and payment integration.",
      link: "https://magchargesupply.com/",
      status: "live",
      badge: "",
      platform: "shopify"
    },

    {
      title: "SHOPIFY STORE CUSTOMIZATION",
      category: "AUGUSTO TEQUILA",
      year: "",
      image: "assets/images/projects/augusto-shopify.webp",
      imageHover: "assets/images/projects/augusto-shopify-cart.webp",
      description: "Shopify storefront and checkout for Augusto Tequila (Hong Kong). Added an 18+ age policy, custom Liquid code, and layout updates.",
      link: "https://checkout.drinkaugusto.com/",
      status: "live",
      badge: "",
      platform: "shopify"
    },

    {
      title: "SHOPIFY CUSTOM SITE",
      category: "Web Application",
      year: "",
      image: "assets/images/projects/shopify.webp",
      imageHover: "assets/images/projects/back6.webp",
      description: "Custom Shopify storefront with tailored theme, checkout, and payment integration.",
      link: "",
      status: "pending",
      badge: "",
      platform: "shopify"
    }

  ],
  
  // --- DESIGN TOKENS ---
  design: {
    colors: {
      bg: "#F0EDE8",          
      bgDark: "#1A1916",      
      text: "#1A1916",        
      textMuted: "#6B6860",    
      border: "#D5D0C8",       
      accent: "#3D3D3D",      
      inverse: "#F0EDE8"       
    },
    fonts: {
      heading: "'Space Grotesk', monospace",
      body: "'Inter', sans-serif"
    },
    spacing: {
      sectionPadding: "100px",
      containerMax: "1200px",
      gridGap: "32px"
    }
  }
};