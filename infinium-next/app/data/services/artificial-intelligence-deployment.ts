/* Generated from the original Infinium website (existing-website/artificial-intelligence-deployment.html). Text is unchanged. */
import type { ServicePage } from "./types";

export const page: ServicePage = {
  "slug": "artificial-intelligence-deployment",
  "name": "AI Deployment",
  "parent": {
    "label": "AI Development",
    "href": "/ai-development"
  },
  "metaTitle": "AI Deployment Services",
  "metaDescription": "AI Deployment services by Infinium Solution. Move from a working prototype to a controlled release.",
  "hero": {
    "eyebrow": "INFINIUM AI SERVICES",
    "title": "AI Deployment Services",
    "subtitle": "Prepare your AI feature for day to day operation.",
    "description": "Move from a working prototype to a controlled release. We plan infrastructure, application configuration, access and observability so your team can support the feature after launch.",
    "actions": [
      {
        "label": "Discuss Your AI Project",
        "href": "#contact",
        "primary": true
      },
      {
        "label": "Explore Services",
        "href": "#capabilities",
        "primary": false
      }
    ],
    "pills": []
  },
  "sections": [
    {
      "id": "overview",
      "tone": "light",
      "eyebrow": "A FOCUSED FIRST RELEASE",
      "title": "Prepare your AI feature for day to day operation.",
      "intro": "Start with representative inputs and a task your team can evaluate.",
      "blocks": [
        {
          "t": "split",
          "feature": {
            "icon": "",
            "title": "Deployment Readiness",
            "text": "Review dependencies, model access, evaluation results and operating responsibilities before release."
          },
          "copy": {
            "title": "Agree the scope before development.",
            "paras": [
              "Move from a working prototype to a controlled release. We plan infrastructure, application configuration, access and observability so your team can support the feature after launch.",
              "We review the people, data and integrations involved, then define acceptance criteria for a pilot. Your team can assess the output before committing to a wider rollout."
            ],
            "link": {
              "label": "Our delivery approach",
              "href": "#process"
            }
          }
        }
      ]
    },
    {
      "id": "capabilities",
      "tone": "dark",
      "eyebrow": "WHAT WE DELIVER",
      "title": "AI Deployment capabilities",
      "intro": "Select the work your project needs, from planning and integration to testing and operational handover.",
      "blocks": [
        {
          "t": "cards",
          "v": "labelled",
          "items": [
            {
              "label": "",
              "title": "Deployment Readiness",
              "text": "Review dependencies, model access, evaluation results and operating responsibilities before release."
            },
            {
              "label": "",
              "title": "Environment Configuration",
              "text": "Separate development and production settings, manage secrets and document required services and permissions."
            },
            {
              "label": "",
              "title": "API Serving & Integration",
              "text": "Expose the agreed model or provider integration through authenticated application endpoints with validated requests."
            },
            {
              "label": "",
              "title": "Release Pipelines",
              "text": "Prepare repeatable builds and configuration changes with a tested rollback route."
            },
            {
              "label": "",
              "title": "Performance & Capacity",
              "text": "Evaluate representative load, response time, rate limits and expected consumption before wider access."
            },
            {
              "label": "",
              "title": "Monitoring & Handover",
              "text": "Track failures and usage, define alert owners and document recovery steps for the support team."
            }
          ]
        }
      ]
    },
    {
      "id": "planning",
      "tone": "light",
      "eyebrow": "PLAN THE IMPLEMENTATION",
      "title": "Data, integration and operation in one plan.",
      "intro": "A useful AI feature needs more than a model response. Agree the information it can use and how the application will handle the result.",
      "blocks": [
        {
          "t": "cards",
          "v": "labelled",
          "items": [
            {
              "label": "",
              "title": "Approved Sources",
              "text": "Identify the files and systems the feature needs. Agree ownership, permissions, refresh frequency and retention before connecting data."
            },
            {
              "label": "",
              "title": "Application Architecture",
              "text": "Choose model APIs, retrieval and backend services to fit the task. Review dependencies against your existing web, mobile or internal application."
            },
            {
              "label": "",
              "title": "Evaluation Examples",
              "text": "Use realistic inputs, incomplete information and expected failures. Agree which outputs pass, need review or should be rejected."
            },
            {
              "label": "",
              "title": "Operational Ownership",
              "text": "Assign responsibility for support, usage and updates. Document configuration and a clear route for reporting incorrect results."
            }
          ]
        }
      ]
    },
    {
      "id": "process",
      "tone": "dark",
      "eyebrow": "HOW WE WORK",
      "title": "From a scoped idea to a supported release.",
      "intro": "Work in reviewable phases with clear decisions at each stage.",
      "blocks": [
        {
          "t": "steps",
          "items": [
            {
              "num": "",
              "title": "Discover",
              "text": "Review your workflow and sample inputs. Agree the first task, users and expected outcome."
            },
            {
              "num": "",
              "title": "Design",
              "text": "Define data access, interfaces, integrations and the review or approval steps."
            },
            {
              "num": "",
              "title": "Build",
              "text": "Implement a focused pilot with the required model connections and application logic."
            },
            {
              "num": "",
              "title": "Evaluate",
              "text": "Test agreed examples, exceptions and failure states with the people who will use the feature."
            },
            {
              "num": "",
              "title": "Release & Support",
              "text": "Prepare deployment, document operation and agree how feedback and future changes are reviewed."
            }
          ]
        }
      ]
    },
    {
      "id": "faqs",
      "tone": "light",
      "eyebrow": "YOUR QUESTIONS",
      "title": "AI Deployment FAQs",
      "intro": "Practical answers to help prepare your project brief.",
      "blocks": [
        {
          "t": "faqs",
          "items": [
            {
              "q": "Can you deploy an existing prototype?",
              "a": "Yes, after reviewing its source, dependencies and evaluation results. Production readiness work may be needed first."
            },
            {
              "q": "Should we host the model ourselves?",
              "a": "That depends on model licensing, infrastructure, privacy requirements and operating cost. A managed API may also be suitable."
            },
            {
              "q": "What happens when the model changes?",
              "a": "Model or provider changes should pass the agreed evaluation set and release checks, with rollback available where practical."
            }
          ]
        },
        {
          "t": "related",
          "title": "Related AI services",
          "items": [
            {
              "label": "AIOps Development",
              "href": "/aiops-development"
            },
            {
              "label": "AI Development",
              "href": "/ai-development"
            },
            {
              "label": "ChatGPT Integration",
              "href": "/chatgpt-integration"
            }
          ]
        }
      ]
    }
  ],
  "contact": {
    "kind": "consultation",
    "eyebrow": "Let's Build",
    "title": "Let’s Discuss Your AI Project.",
    "text": "Tell us what you want the AI feature to do, who will use it and which data or systems it needs."
  }
};
