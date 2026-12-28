/**
 * Product / solution page content, taken from the original Infinium website
 * (infinium-digital-signage.html, smart-meeting-room-booking-app.html,
 * hiring-recruitment-solutions.html). Text is unchanged except that the
 * original "Our Solutions" label is now "Our Projects".
 */

export type ProductItem = { title: string; text: string };

export type ProductPage = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  hero: {
    title: string;
    tagline: string;
    sub: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: string[];
  };
  overview: {
    eyebrow: string;
    title: string;
    text: string;
    focus: ProductItem;
    plan: { title: string; text: string; note: string; linkLabel: string };
  };
  capabilities: { eyebrow: string; title: string; intro: string; items: ProductItem[] };
  applications: { eyebrow: string; title: string; intro: string; items: ProductItem[] };
  process: { eyebrow: string; title: string; intro: string; items: ProductItem[] };
  faqs: { eyebrow: string; title: string; intro: string; items: { q: string; a: string }[] };
};

export const productPages = {
  "infinium-digital-signage": {
    "slug": "infinium-digital-signage",
    "name": "Infinium Digital Signage",
    "metaTitle": "Digital Signage Solutions",
    "metaDescription": "Explore Infinium Digital Signage for workplace, retail and shared-space screens. Discuss content scheduling, display compatibility and a pilot rollout.",
    "hero": {
      "title": "Digital Signage Solutions",
      "tagline": "Manage screen content around your audience.",
      "sub": "Infinium Digital Signage helps organisations plan content for screens across stores, offices and shared spaces. Discuss your screens, locations and publishing workflow to define a suitable rollout.",
      "primaryCta": "Request a Demo ↗",
      "secondaryCta": "Explore Capabilities ↓",
      "highlights": [
        "Screen management",
        "Content scheduling",
        "Business displays",
        "Multi-location planning"
      ]
    },
    "overview": {
      "eyebrow": "The opportunity",
      "title": "Keep every screen on message.",
      "text": "Explore a centrally managed display experience for business communications, promotions and information screens.",
      "focus": {
        "title": "Retail & Hospitality",
        "text": "Plan promotional displays and digital menu content."
      },
      "plan": {
        "title": "Plan the first phase.",
        "text": "Plan displays by location, audience and content purpose.",
        "note": "We agree priorities, dependencies and acceptance criteria with your team before delivery begins.",
        "linkLabel": "Explore the delivery approach →"
      }
    },
    "capabilities": {
      "eyebrow": "What we deliver",
      "title": "Infinium Digital Signage: Capabilities",
      "intro": "",
      "items": [
        {
          "title": "Screen Organization",
          "text": "Organise displays by location and purpose so your team can plan what belongs on each screen."
        },
        {
          "title": "Content Management",
          "text": "Prepare content around the messages you need to communicate and confirm supported formats during the demo."
        },
        {
          "title": "Campaign Scheduling",
          "text": "Plan when messages should appear and how scheduled content will be reviewed and replaced."
        },
        {
          "title": "Business Displays",
          "text": "Use screens for product information, workplace updates or visitor messages, with layouts suited to the display."
        },
        {
          "title": "Publishing Workflow",
          "text": "Agree who prepares, approves and publishes content, and how urgent updates should be handled."
        },
        {
          "title": "Deployment Support",
          "text": "Review screen and player compatibility, networking and site requirements before starting a pilot."
        }
      ]
    },
    "applications": {
      "eyebrow": "Applications & approach",
      "title": "Where this solution can help.",
      "intro": "",
      "items": [
        {
          "title": "Retail & Hospitality",
          "text": "Plan promotional displays and digital menu content."
        },
        {
          "title": "Corporate Offices",
          "text": "Share announcements and visitor information."
        },
        {
          "title": "Education",
          "text": "Organize campus notices and event information."
        },
        {
          "title": "Multi-Location Teams",
          "text": "Coordinate messaging while allowing local relevance."
        }
      ]
    },
    "process": {
      "eyebrow": "How we work",
      "title": "From requirements to an agreed rollout.",
      "intro": "",
      "items": [
        {
          "title": "Discover",
          "text": "Review your screens, locations, audience and current content workflow."
        },
        {
          "title": "Define",
          "text": "Agree display requirements, content formats and publishing responsibilities."
        },
        {
          "title": "Deliver",
          "text": "Set up a pilot using representative screens and sample content."
        },
        {
          "title": "Validate",
          "text": "Check readability, scheduled playback and updates in the actual environment."
        },
        {
          "title": "Support",
          "text": "Document the setup and agree the rollout and ongoing support scope."
        }
      ]
    },
    "faqs": {
      "eyebrow": "Clear answers",
      "title": "Infinium Digital Signage FAQs",
      "intro": "",
      "items": [
        {
          "q": "Can we use our existing screens?",
          "a": "Screen and player compatibility, resolution and network requirements need to be checked during the demo."
        },
        {
          "q": "Can content be scheduled?",
          "a": "Content scheduling is a core use case; discuss the exact scheduling workflow and supported formats with us."
        },
        {
          "q": "What should we prepare for a demo?",
          "a": "Share your screen count, locations, sample content and how your team currently publishes updates."
        },
        {
          "q": "Can different locations show different content?",
          "a": "Share the locations and audiences you need to address. We can demonstrate the relevant screen grouping and publishing workflow for your setup."
        }
      ]
    }
  },
  "smart-meeting-room-booking-app": {
    "slug": "smart-meeting-room-booking-app",
    "name": "Smart Meeting Room Booking App",
    "metaTitle": "Smart Meeting Room Booking App",
    "metaDescription": "Explore Infinium Solution’s Smart Meeting Room Booking App for room availability and reservations. Discuss your workplace setup or view the Android app.",
    "hero": {
      "title": "Smart Meeting Room Booking App",
      "tagline": "Help your team find and book a meeting room.",
      "sub": "Infinium Solution’s meeting room booking product helps workplace teams find rooms, check availability and manage reservations. Share your locations and booking needs to discuss a suitable setup.",
      "primaryCta": "View Android App ↗",
      "secondaryCta": "Request a Demo ↗",
      "highlights": [
        "Room availability",
        "Ad-hoc booking",
        "Calendar views",
        "Workplace coordination"
      ]
    },
    "overview": {
      "eyebrow": "The opportunity",
      "title": "Make room for better meetings.",
      "text": "Explore an easier way to discover rooms, review availability and manage workplace reservations.",
      "focus": {
        "title": "Corporate Offices",
        "text": "Coordinate shared meeting spaces across teams."
      },
      "plan": {
        "title": "Plan the first phase.",
        "text": "Organize rooms and relevant details so staff can find a suitable space.",
        "note": "We agree priorities, dependencies and acceptance criteria with your team before delivery begins.",
        "linkLabel": "Explore the delivery approach →"
      }
    },
    "capabilities": {
      "eyebrow": "What we deliver",
      "title": "Smart Meeting Room Booking App: Capabilities",
      "intro": "",
      "items": [
        {
          "title": "Room Discovery",
          "text": "Organise rooms and their details so staff can identify a space suited to the meeting."
        },
        {
          "title": "Availability Views",
          "text": "Give users a way to review room availability and booking schedules before making a reservation."
        },
        {
          "title": "Ad-hoc Reservations",
          "text": "Support quick booking journeys when a team needs a space for an immediate meeting."
        },
        {
          "title": "Booking Management",
          "text": "Review how staff create, change and cancel reservations, including the information administrators need."
        },
        {
          "title": "Calendar Requirements",
          "text": "Assess your calendar provider and synchronization requirements before agreeing an integration scope."
        },
        {
          "title": "Setup & Customization",
          "text": "Review the devices, access requirements and room setup for a pilot at your workplace."
        }
      ]
    },
    "applications": {
      "eyebrow": "Applications & approach",
      "title": "Where this solution can help.",
      "intro": "",
      "items": [
        {
          "title": "Corporate Offices",
          "text": "Coordinate shared meeting spaces across teams."
        },
        {
          "title": "Shared Workspaces",
          "text": "Discuss room access and booking rules for different groups."
        },
        {
          "title": "Multi-Location Businesses",
          "text": "Organize room information by office and location."
        },
        {
          "title": "Administration Teams",
          "text": "Create a clearer view of room usage and reservations."
        }
      ]
    },
    "process": {
      "eyebrow": "How we work",
      "title": "From requirements to an agreed rollout.",
      "intro": "",
      "items": [
        {
          "title": "Discover",
          "text": "Review your locations, meeting spaces, devices and current booking process."
        },
        {
          "title": "Define",
          "text": "Agree room details, user access and the reservation journeys to demonstrate."
        },
        {
          "title": "Deliver",
          "text": "Configure a pilot with a small set of meeting spaces."
        },
        {
          "title": "Validate",
          "text": "Check booking, changes and availability with the people who will use the app."
        },
        {
          "title": "Support",
          "text": "Document the setup and agree the rollout and support responsibilities."
        }
      ]
    },
    "faqs": {
      "eyebrow": "Clear answers",
      "title": "Smart Meeting Room Booking App FAQs",
      "intro": "",
      "items": [
        {
          "q": "Does it require dedicated hardware?",
          "a": "The app is positioned for simple setup without dedicated external hardware; confirm your devices and deployment requirements during the demo."
        },
        {
          "q": "Does it connect to our calendar?",
          "a": "Calendar compatibility and synchronization requirements must be confirmed for your provider and environment."
        },
        {
          "q": "Can booking policies be customized?",
          "a": "Share your approval, access and reservation rules so we can confirm the suitable configuration and scope."
        },
        {
          "q": "Can we try the product before a wider rollout?",
          "a": "We can discuss a demo and a pilot scope based on your meeting rooms, devices and booking requirements."
        }
      ]
    }
  },
  "hiring-recruitment-solutions": {
    "slug": "hiring-recruitment-solutions",
    "name": "Hiring & Recruitment Solutions",
    "metaTitle": "Hiring & Recruitment Services",
    "metaDescription": "Find candidates for open roles with Infinium Solution. Explore role planning, talent sourcing, screening and interview coordination.",
    "hero": {
      "title": "Hiring & Recruitment Services",
      "tagline": "Find people with the skills your team needs.",
      "sub": "Infinium Solution helps businesses define hiring requirements, source candidates and coordinate selection. Start with your open roles, required skills and interview process.",
      "primaryCta": "Discuss Hiring ↗",
      "secondaryCta": "Explore Capabilities ↓",
      "highlights": [
        "Talent sourcing",
        "Technical recruitment",
        "Flexible staffing",
        "Hiring coordination"
      ]
    },
    "overview": {
      "eyebrow": "The opportunity",
      "title": "Find people who fit the work ahead.",
      "text": "Align candidate sourcing and hiring coordination with your role requirements, team structure and delivery priorities.",
      "focus": {
        "title": "Technology Teams",
        "text": "Specialist engineering and related digital roles."
      },
      "plan": {
        "title": "Plan the first phase.",
        "text": "Clarify skills, responsibilities, experience and engagement expectations.",
        "note": "We agree priorities, dependencies and acceptance criteria with your team before delivery begins.",
        "linkLabel": "Explore the delivery approach →"
      }
    },
    "capabilities": {
      "eyebrow": "What we deliver",
      "title": "Hiring & Recruitment Solutions: Capabilities",
      "intro": "",
      "items": [
        {
          "title": "Role Discovery",
          "text": "Agree responsibilities, required skills, seniority, location and working arrangements before sourcing begins."
        },
        {
          "title": "Talent Sourcing",
          "text": "Identify candidates against the role brief and keep your team informed as the shortlist develops."
        },
        {
          "title": "Initial Screening",
          "text": "Review experience, availability and interest against the agreed criteria before arranging interviews."
        },
        {
          "title": "Technical Hiring Coordination",
          "text": "Coordinate interview stages and feedback with your technical team so candidates understand the next step."
        },
        {
          "title": "Dedicated Resource Planning",
          "text": "Compare permanent hiring needs with a dedicated development engagement when the priority is project delivery capacity."
        },
        {
          "title": "Selection & Onboarding Support",
          "text": "Support interview scheduling, selection communication and an agreed handover to your onboarding team."
        }
      ]
    },
    "applications": {
      "eyebrow": "Applications & approach",
      "title": "Where this solution can help.",
      "intro": "",
      "items": [
        {
          "title": "Technology Teams",
          "text": "Specialist engineering and related digital roles."
        },
        {
          "title": "Project Delivery",
          "text": "Resource planning around a defined scope and timeline."
        },
        {
          "title": "Growing Businesses",
          "text": "Hiring support for changing team needs."
        },
        {
          "title": "Flexible Engagements",
          "text": "Discuss recruitment and dedicated-resource arrangements."
        }
      ]
    },
    "process": {
      "eyebrow": "How we work",
      "title": "From requirements to an agreed rollout.",
      "intro": "",
      "items": [
        {
          "title": "Discover",
          "text": "Define the role, hiring priorities and who will make selection decisions."
        },
        {
          "title": "Define",
          "text": "Agree sourcing criteria, screening stages and the feedback process."
        },
        {
          "title": "Deliver",
          "text": "Build a shortlist and coordinate interviews with your team."
        },
        {
          "title": "Validate",
          "text": "Review feedback and confirm availability and next steps with selected candidates."
        },
        {
          "title": "Support",
          "text": "Agree the joining plan and hand over the information your onboarding team needs."
        }
      ]
    },
    "faqs": {
      "eyebrow": "Clear answers",
      "title": "Hiring & Recruitment Solutions FAQs",
      "intro": "",
      "items": [
        {
          "q": "How is recruitment different from dedicated resources?",
          "a": "Recruitment helps fill roles in your organization; a dedicated-resource engagement provides agreed delivery capacity. Terms are scoped separately."
        },
        {
          "q": "Can we interview candidates?",
          "a": "Interview stages and selection responsibilities are agreed with your team before sourcing begins."
        },
        {
          "q": "How long does hiring take?",
          "a": "Timing depends on skills, seniority, availability and interview turnaround. We agree a realistic plan after reviewing the brief."
        },
        {
          "q": "Can we start with a single role?",
          "a": "Yes. Share the role, required skills, working arrangements and preferred joining timeline so we can agree the search scope."
        }
      ]
    }
  }
} satisfies Record<string, ProductPage>;

export type ProductSlug = keyof typeof productPages;
