/** Generated from the original Infinium website (clients.html). Text is unchanged. */

export type ClientsPage = {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; accent: string; text: string; pills: string[] };
  showcase: {
    eyebrow: string; title: string; text: string; logoLabel: string;
    logos: { index: string; name: string; href: string; file: string; alt: string; label: string }[];
    footLeft: string; footRight: string;
  };
  industries: { eyebrow: string; title: string; text: string; items: { num: string; title: string; text: string }[] };
  portfolio: {
    eyebrow: string; title: string; text: string; link: { label: string; href: string };
    cases: {
      index: string; brand: string[]; tag: string; title: string; text: string; tech: string[];
      expandLabel: string; detailTitle: string; details: { title: string; text: string }[];
      metaLeft: string; metaRight: { label: string; href: string };
    }[];
  };
  impact: { eyebrow: string; title: string; text: string; items: { value: string; label: string }[] };
  feedback: {
    id: string; eyebrow: string; title: string; text: string;
    items: { stars: string; quote: string; name: string; country: string }[];
  };
  faq: { id: string; eyebrow: string; title: string; text: string; items: { q: string; a: string }[] };
  cta: { eyebrow: string; title: string; text: string };
};

export const clientsPage: ClientsPage = {
  "meta": {
    "title": "Clients",
    "description": "Explore Infinium Solution clients, selected portfolio, industries, technologies and long-term digital partnerships."
  },
  "hero": {
    "eyebrow": "Our Clients",
    "title": "Built with businesses",
    "accent": "that move forward.",
    "text": "From digital products and e-commerce platforms to healthcare experiences and technology transformation, Infinium Solution partners with ambitious businesses to turn ideas into dependable digital outcomes.",
    "pills": [
      "12+ Years",
      "95% Client Retention",
      "10+ Countries",
      "23 Clients Showcased"
    ]
  },
  "showcase": {
    "eyebrow": "Trusted by Leading Global Brands",
    "title": "Built with brands that value ideas, execution and long-term partnership.",
    "text": "From growing businesses to established organizations, Infinium Solution works with teams across healthcare, e-commerce, technology, fintech, B2B and digital products.",
    "logoLabel": "Infinium Solution client logos",
    "logos": [
      {
        "index": "01",
        "name": "FEDER8",
        "href": "https://feder8.com/",
        "file": "feder8.png",
        "alt": "FEDER8 logo",
        "label": ""
      },
      {
        "index": "02",
        "name": "City London Centre of Music",
        "href": "",
        "file": "city-london-centre-of-music.png",
        "alt": "City London Centre of Music logo",
        "label": ""
      },
      {
        "index": "03",
        "name": "Bless Flowers Double Bay",
        "href": "https://www.blessflowers.com.au/",
        "file": "bless-flowers-double-bay.png",
        "alt": "Bless Flowers Double Bay logo",
        "label": ""
      },
      {
        "index": "04",
        "name": "Auto Design Online",
        "href": "https://www.auto-design-online.com/",
        "file": "auto-design-online.png",
        "alt": "Auto Design Online logo",
        "label": ""
      },
      {
        "index": "05",
        "name": "Data Nectar",
        "href": "https://data-nectar.com/",
        "file": "data-nectar.png",
        "alt": "Data Nectar logo",
        "label": ""
      },
      {
        "index": "06",
        "name": "GEN8",
        "href": "",
        "file": "gen8.png",
        "alt": "GEN8 logo",
        "label": ""
      },
      {
        "index": "07",
        "name": "Hariba",
        "href": "",
        "file": "hariba.avif",
        "alt": "Hariba logo",
        "label": ""
      },
      {
        "index": "08",
        "name": "Jomso",
        "href": "https://jomso.com/",
        "file": "jomso.avif",
        "alt": "Jomso logo",
        "label": ""
      },
      {
        "index": "09",
        "name": "Aqua King Enterprise",
        "href": "",
        "file": "aqua-king-enterprise.png",
        "alt": "Aqua King Enterprise logo",
        "label": ""
      },
      {
        "index": "10",
        "name": "Cloud Guard",
        "href": "",
        "file": "cloudguard.jpg",
        "alt": "Cloud Guard logo",
        "label": ""
      },
      {
        "index": "11",
        "name": "Enterprise Mentor",
        "href": "https://theenterprisementor.com/",
        "file": "the-enterprise-mentor.png",
        "alt": "Enterprise Mentor logo",
        "label": ""
      },
      {
        "index": "12",
        "name": "Navines",
        "href": "",
        "file": "navines.png",
        "alt": "Navines logo",
        "label": ""
      },
      {
        "index": "13",
        "name": "Jaguar",
        "href": "",
        "file": "jaguar.png",
        "alt": "Jaguar logo",
        "label": ""
      },
      {
        "index": "14",
        "name": "JRBN Info Media Pvt. Ltd.",
        "href": "",
        "file": "jrbn-info-media.png",
        "alt": "JRBN Info Media Pvt. Ltd. logo",
        "label": ""
      },
      {
        "index": "15",
        "name": "ChemHub",
        "href": "",
        "file": "chemhub.jpg",
        "alt": "ChemHub logo",
        "label": ""
      },
      {
        "index": "16",
        "name": "Premium Healthcare",
        "href": "https://www.premiumhcare.com/",
        "file": "premium-healthcare.png",
        "alt": "Premium Healthcare logo",
        "label": ""
      },
      {
        "index": "17",
        "name": "Privaan Health",
        "href": "",
        "file": "privaan-health.png",
        "alt": "Privaan Health logo",
        "label": ""
      },
      {
        "index": "18",
        "name": "EuroCollab",
        "href": "https://eurocollab.com/",
        "file": "eurocollab.jpg",
        "alt": "EuroCollab logo",
        "label": ""
      },
      {
        "index": "19",
        "name": "Tata",
        "href": "",
        "file": "tata.png",
        "alt": "Tata logo",
        "label": ""
      },
      {
        "index": "20",
        "name": "Satyam Enterprise",
        "href": "",
        "file": "satya-mhe.png",
        "alt": "Satyam Enterprise logo",
        "label": ""
      },
      {
        "index": "21",
        "name": "Vibrant Gujarat",
        "href": "",
        "file": "vibrant-gujarat.png",
        "alt": "Vibrant Gujarat logo",
        "label": ""
      },
      {
        "index": "22",
        "name": "Agapet Technologies",
        "href": "",
        "file": "agapet-technologies.png",
        "alt": "Agapet Technologies logo",
        "label": ""
      },
      {
        "index": "23",
        "name": "Gajgati Steel & Energy Pvt. Ltd.",
        "href": "",
        "file": "",
        "alt": "",
        "label": "Gajgati Steel & Energy Pvt. Ltd."
      }
    ],
    "footLeft": "Selected client relationships",
    "footRight": "23 clients showcased"
  },
  "industries": {
    "eyebrow": "Clients Across Industries",
    "title": "Different businesses. One practical delivery mindset.",
    "text": "Our client work spans industries and engagement models, from brand-led websites and e-commerce to custom applications, migrations and ongoing technology support.",
    "items": [
      {
        "num": "01",
        "title": "Healthcare & Pharma",
        "text": "Digital platforms · Websites · Brand 360"
      },
      {
        "num": "02",
        "title": "E-commerce & Fashion",
        "text": "Shopify · Magento · WooCommerce"
      },
      {
        "num": "03",
        "title": "Fintech & Digital Gold",
        "text": "Platforms · APIs · Infrastructure"
      },
      {
        "num": "04",
        "title": "Technology & B2B",
        "text": "Corporate websites · Product experiences"
      },
      {
        "num": "05",
        "title": "Data & IT",
        "text": "CMS migration · Digital transformation"
      },
      {
        "num": "06",
        "title": "Retail & Consumer",
        "text": "Commerce · Digital experiences · Support"
      }
    ]
  },
  "portfolio": {
    "eyebrow": "Selected Portfolio",
    "title": "Work That Moves Brands Forward.",
    "text": "Explore selected client projects in healthcare, fintech and e-commerce.",
    "link": {
      "label": "View all case studies →",
      "href": "/case-studies"
    },
    "cases": [
      {
        "index": "01",
        "brand": [
          "Sitorah",
          "Lifecare"
        ],
        "tag": "Pharma · B2B · Healthcare",
        "title": "Brand 360 & Digital Healthcare Experience",
        "text": "We built Sitorah Lifecare's digital and brand presence from the ground up — from logo and corporate identity design to website design, development, service management, and ongoing digital marketing and social media management.",
        "tech": [
          "Figma",
          "WordPress",
          "UI/UX",
          "Brand Identity",
          "Digital Marketing",
          "Social Media"
        ],
        "expandLabel": "Explore case study",
        "detailTitle": "Brand 360 & Digital Presence",
        "details": [
          {
            "title": "Brand Identity",
            "text": "Designed the Sitorah Lifecare logo, letterhead, visiting card and core visual identity."
          },
          {
            "title": "Website Design",
            "text": "Created the website experience and interface design in Figma with a healthcare-focused visual system."
          },
          {
            "title": "WordPress Development",
            "text": "Developed the responsive website in WordPress with a maintainable content structure."
          },
          {
            "title": "Service Management",
            "text": "Implemented and manage the website's service and content presentation."
          },
          {
            "title": "Digital Marketing",
            "text": "Ongoing website digital marketing support to strengthen the brand's online presence."
          },
          {
            "title": "Social Media Management",
            "text": "Ongoing social media management and digital presence support handled by Infinium Solution."
          }
        ],
        "metaLeft": "Brand 360 · Healthcare",
        "metaRight": {
          "label": "Portfolio 01 →",
          "href": ""
        }
      },
      {
        "index": "02",
        "brand": [
          "Premium",
          "Healthcare"
        ],
        "tag": "Pharma · B2B · Healthcare · Mauritius",
        "title": "Premium Healthcare Mauritius",
        "text": "Building Premium Healthcare LTD's digital presence from scratch with a modern Laravel platform and Brand 360 digital marketing services.",
        "tech": [
          "Laravel 12",
          "HTML",
          "Bootstrap",
          "MySQL"
        ],
        "expandLabel": "Explore case study",
        "detailTitle": "Digital Presence & Brand 360",
        "details": [
          {
            "title": "Website Development",
            "text": "Designed and developed the Premium Healthcare LTD website from scratch with a tailored digital experience."
          },
          {
            "title": "Laravel 12",
            "text": "Built on Laravel 12 with a structured and maintainable application architecture."
          },
          {
            "title": "Frontend Experience",
            "text": "Responsive HTML and Bootstrap implementation for a consistent experience across devices."
          },
          {
            "title": "MySQL Database",
            "text": "Implemented MySQL for reliable application data management and structured content."
          },
          {
            "title": "Brand 360 Services",
            "text": "Delivered end-to-end digital marketing services to support the brand beyond the website."
          },
          {
            "title": "Digital Growth Support",
            "text": "Ongoing digital support and optimization focused on strengthening the brand's online presence."
          }
        ],
        "metaLeft": "Brand 360 · Mauritius",
        "metaRight": {
          "label": "Visit Website ↗",
          "href": "https://www.premiumhcare.com/"
        }
      },
      {
        "index": "03",
        "brand": [
          "Plus",
          "Gold"
        ],
        "tag": "Bullion · B2B · Fintech · Digital Gold · EGold",
        "title": "Digital Gold Platform Engineering & Migration",
        "text": "Transforming a complex digital gold platform through seamless provider migration, payment modernization, intelligent gold ledger management, and AWS infrastructure transformation.",
        "tech": [
          "Python",
          "Next.js",
          "React",
          "Flutter",
          "REST API",
          "AWS",
          "CI/CD"
        ],
        "expandLabel": "Explore case study",
        "detailTitle": "Reviving & Scaling a Digital Gold Ecosystem",
        "details": [
          {
            "title": "Gold Rate Migration",
            "text": "Augmont to Amrapali Gujarat live-rate integration with provider-based conditional rendering."
          },
          {
            "title": "Dual Gold Ledger",
            "text": "Separate provider-wise holdings and purchase mapping for legacy and new users."
          },
          {
            "title": "Cashfree SIP Migration",
            "text": "Recurring mandate migration with user mapping, validation and payment reconciliation."
          },
          {
            "title": "Payment Modernization",
            "text": "Legacy gateway transition while maintaining transactional consistency."
          },
          {
            "title": "User Migration",
            "text": "Authentication, registration, session continuity and database integrity improvements."
          },
          {
            "title": "AWS & DevOps",
            "text": "Infrastructure migration, security improvements and CI/CD across staging and production."
          }
        ],
        "metaLeft": "Fintech · Digital Gold",
        "metaRight": {
          "label": "Visit Website ↗",
          "href": "https://www.plusgold.in/"
        }
      },
      {
        "index": "04",
        "brand": [
          "Jomso",
          "Shopify"
        ],
        "tag": "Fashion · B2C · E-commerce",
        "title": "Magento 2 → Shopify E-commerce Migration",
        "text": "Migrating Jomso's e-commerce platform from Magento 2 to Shopify, with comprehensive Shopify product migration, storefront customization, and a streamlined shopping experience for international fashion customers.",
        "tech": [
          "Magento 2",
          "Shopify",
          "Shopify Product Migration",
          "Liquid",
          "HTML5",
          "CSS3",
          "JavaScript"
        ],
        "expandLabel": "Explore case study",
        "detailTitle": "Magento 2 to Shopify Migration & Customization",
        "details": [
          {
            "title": "Magento 2 → Shopify Migration",
            "text": "Transitioned the e-commerce platform from Magento 2 to Shopify with a structured migration approach."
          },
          {
            "title": "Shopify Product Migration",
            "text": "Migrated product information and catalog structure into Shopify for a clean, manageable storefront."
          },
          {
            "title": "Product & Category Structuring",
            "text": "Organized products, collections and category presentation for a streamlined shopping journey."
          },
          {
            "title": "Shopify Customization",
            "text": "Customized the Shopify storefront and theme experience around Jomso's brand and e-commerce requirements."
          },
          {
            "title": "UI/UX Implementation",
            "text": "Implemented a responsive storefront experience focused on usability across desktop and mobile devices."
          },
          {
            "title": "SEO & Performance",
            "text": "Supported URL migration, search-friendly storefront structure and performance-focused implementation."
          }
        ],
        "metaLeft": "E-commerce · Shopify",
        "metaRight": {
          "label": "Visit Website ↗",
          "href": "https://jomso.com/"
        }
      },
      {
        "index": "05",
        "brand": [
          "Data",
          "Nectar"
        ],
        "tag": "Data & AI · Technology · Enterprise",
        "title": "Static HTML → Fully Managed WordPress Migration",
        "text": "Migrating Data Nectar's static HTML website to a fully structured WordPress platform, creating a flexible, scalable and easy-to-manage website while preserving the existing brand experience and content.",
        "tech": [
          "HTML",
          "WordPress",
          "Custom Development",
          "Migration",
          "Responsive UI",
          "CMS"
        ],
        "expandLabel": "Explore case study",
        "detailTitle": "HTML to WordPress Website Migration",
        "details": [
          {
            "title": "Static HTML Migration",
            "text": "Converted the existing static HTML website into a structured WordPress implementation."
          },
          {
            "title": "Custom WordPress Development",
            "text": "Built the WordPress experience around Data Nectar's existing content, brand and website requirements."
          },
          {
            "title": "Content Migration",
            "text": "Moved and structured the existing website content within the new WordPress CMS."
          },
          {
            "title": "Responsive Implementation",
            "text": "Implemented a responsive website experience across desktop, tablet and mobile devices."
          },
          {
            "title": "CMS Integration",
            "text": "Enabled a flexible WordPress content management workflow for ongoing website updates."
          },
          {
            "title": "Performance & SEO",
            "text": "Focused on maintainable implementation, performance and an SEO-friendly website structure."
          }
        ],
        "metaLeft": "WordPress · Website Migration",
        "metaRight": {
          "label": "Visit Website ↗",
          "href": "https://data-nectar.com/"
        }
      }
    ]
  },
  "impact": {
    "eyebrow": "Client Impact",
    "title": "Partnerships measured beyond launch day.",
    "text": "Our client relationships are built around practical execution, ongoing support and measurable business value.",
    "items": [
      {
        "value": "12+",
        "label": "Years of Leading the Digital Revolution"
      },
      {
        "value": "95%",
        "label": "Customer Retention"
      },
      {
        "value": "60%",
        "label": "Clients Referred Us"
      },
      {
        "value": "100%",
        "label": "Satisfied Clients"
      },
      {
        "value": "4+ yrs",
        "label": "Average Client Association"
      },
      {
        "value": "10+",
        "label": "Countries Reached"
      }
    ]
  },
  "feedback": {
    "id": "feedback",
    "eyebrow": "Client Feedback",
    "title": "Trusted relationships matter beyond the deliverable.",
    "text": "Real feedback from clients who have worked with Infinium across web development, e-commerce, healthcare and digital transformation.",
    "items": [
      {
        "stars": "★★★★★",
        "quote": "“Great customer service and very knowledgeable team. The entire Infinium Solution team is a genuine pleasure to work with. I have been working with them for a couple of years now across various projects — including standard informative websites and custom Shopify eCommerce stores. Most recently, they developed our brand website for Privaan Health from scratch and continue to manage it for us.”",
        "name": "Privaan Health",
        "country": "India"
      },
      {
        "stars": "★★★★★",
        "quote": "“Pure joy to work with Infinium Solution. From beginning to end, their team communication, technical knowledge, project management, attention to detail, and support are above expectations. We would not hesitate to use their skills.”",
        "name": "Orgad Haim Hayak",
        "country": "Israel"
      },
      {
        "stars": "★★★★★",
        "quote": "“I had a great experience working with Infinium. They provide a wide range of services, including website development, security, performance optimization, and server management. With their extensive experience in the field, Infinium's team is highly skilled and motivated, and their support is exceptional.”",
        "name": "Bless Flowers Double Bay",
        "country": "Australia"
      }
    ]
  },
  "faq": {
    "id": "answers",
    "eyebrow": "Clear Answers",
    "title": "Frequently Asked Questions",
    "text": "A few practical answers about working with Infinium Solution, from project scope to long-term support.",
    "items": [
      {
        "q": "What type of businesses does Infinium work with?",
        "a": "We work with businesses across healthcare, pharma, e-commerce, fashion, fintech, B2B and technology, supporting projects from websites and commerce platforms to custom digital products and ongoing technical support."
      },
      {
        "q": "Can Infinium work with our existing team?",
        "a": "Yes. Infinium can work as an extension of an internal team or take ownership of selected design, development, QA, digital marketing and technical support responsibilities."
      },
      {
        "q": "Do you work with international clients?",
        "a": "Yes. Infinium supports clients across multiple markets, with an international office presence in India, the United Kingdom and Germany."
      },
      {
        "q": "Can you migrate an existing website or e-commerce platform?",
        "a": "Yes. Our work includes migrations such as Magento 2 to Shopify and static HTML to WordPress, alongside platform customization, integrations and ongoing optimization."
      },
      {
        "q": "Do you provide post-launch support?",
        "a": "Yes. Depending on the engagement, support can include maintenance, security, performance optimization, AMC, technical support, content and digital marketing management."
      },
      {
        "q": "How do we start a project with Infinium?",
        "a": "Share your business goals, current platform, requirements and preferred timeline. Our team can then discuss the right engagement model and next steps."
      }
    ]
  },
  "cta": {
    "eyebrow": "Let's Build",
    "title": "Let’s Discuss Your Next Project.",
    "text": "Tell us about your project, the service you need and what you’d like to achieve."
  }
};

