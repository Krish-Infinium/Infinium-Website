/** Generated from the original Infinium website (contact.html). Text is unchanged. */

export type ContactPage = {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; text: string; actions: { label: string; href: string }[] };
  intro: { eyebrow: string; title: string; text: string };
  form: {
    fields: { name: string; label: string; placeholder: string; required: boolean; type: string }[];
    select: {
      name: string; label: string;
      options: ({ type: "option"; label: string; value: string } | { type: "group"; label: string; options: string[] })[];
    };
    textarea: { name: string; label: string; placeholder: string };
    submitLabel: string;
    note: string;
  };
};

export const generalInquirySection = {
  id: "general-inquiry",
  eyebrow: "Quick Questions",
  title: "General Inquiry",
  text: "Have a general question, partnership idea, media enquiry, or quick message that does not need a full project brief? Send us a message directly here.",
  note: "Looking to scope a website, app, AI solution, or retainer instead?",
  noteCta: "Use the Project Discussion form above ↑",
  submitLabel: "Send General Inquiry →",
} as const;

export const contactPage: ContactPage = {
  "meta": {
    "title": "Contact Infinium Solution | Project Enquiries",
    "description": "Contact Infinium Solution about web development, e-commerce, mobile apps or other digital projects. Reach our team by email or phone."
  },
  "hero": {
    "eyebrow": "GET IN TOUCH",
    "title": "Contact Infinium Solution",
    "text": "Planning a new website, app or digital project? Tell us what you need and we can discuss the right next step.",
    "actions": [
      {
        "label": "Start a Project Enquiry ↓",
        "href": "#contact"
      },
      {
        "label": "View Our Offices ↓",
        "href": "#offices"
      }
    ]
  },
  "intro": {
    "eyebrow": "Let's Build",
    "title": "Tell us about your project.",
    "text": "Share what you want to build or improve, the service you need, and any budget or timing details you already have."
  },
  "form": {
    "fields": [
      {
        "name": "name",
        "label": "Full name",
        "placeholder": "Full Name *",
        "required": true,
        "type": "text"
      },
      {
        "name": "email",
        "label": "Work email",
        "placeholder": "Work Email *",
        "required": true,
        "type": "email"
      },
      {
        "name": "company",
        "label": "Company",
        "placeholder": "Company",
        "required": false,
        "type": "text"
      },
      {
        "name": "phone",
        "label": "Phone number",
        "placeholder": "Phone Number",
        "required": false,
        "type": "text"
      },
      {
        "name": "budget",
        "label": "Project budget",
        "placeholder": "Project Budget",
        "required": false,
        "type": "text"
      }
    ],
    "select": {
      "name": "service",
      "label": "Select Service",
      "options": [
        {
          "type": "option",
          "label": "Select Service",
          "value": ""
        },
        {
          "type": "group",
          "label": "Services",
          "options": [
            "AI Development & Automation",
            "Web Development",
            "E-commerce Development",
            "Mobile App Development",
            "360° Digital Marketing",
            "QA & Testing",
            "Dedicated Resources",
            "UI/UX & Product Design",
            "AWS Cloud & DevOps Services",
            "Magento Development",
            "Shopify Development",
            "Internet of Things (IoT)"
          ]
        },
        {
          "type": "group",
          "label": "Solutions",
          "options": [
            "Hiring & Recruitment Solutions",
            "Smart Meeting Room Booking App",
            "Infinium Digital Signage"
          ]
        },
        {
          "type": "option",
          "label": "Other / Not Sure",
          "value": "Other / Not Sure"
        },
        {
          "type": "group",
          "label": "AI Development",
          "options": [
            "Generative AI Development",
            "Generative AI Consulting",
            "Generative AI Integration",
            "Multimodal AI Development",
            "Prompt Engineering",
            "AI Chatbot Development",
            "Large Language Model Integration",
            "AI Workflow Automation",
            "AI Agent Development",
            "Agentic AI Development",
            "AIOps Development",
            "AI Development",
            "AI Deployment",
            "ChatGPT Integration"
          ]
        },
        {
          "type": "group",
          "label": "Marketplace & Store Management",
          "options": [
            "Amazon Seller Account Management",
            "Flipkart Account Management",
            "Meesho Account Management",
            "Shopify Store Management",
            "Amazon Product Listing & Catalogue",
            "Etsy Account Management",
            "E-commerce Product Listing",
            "E-commerce Account Management",
            "Marketplace Management Packages"
          ]
        }
      ]
    },
    "textarea": {
      "name": "brief",
      "label": "Project brief",
      "placeholder": "Project Brief"
    },
    "submitLabel": "Send Project Enquiry →",
    "note": "Your enquiry is submitted securely to our team. We use your email only to reply to your request."
  }
};

