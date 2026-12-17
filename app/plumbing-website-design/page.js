// Plumbing industry page
import dynamic from "next/dynamic";
const Footer = dynamic(() => import("@/components/Footer"));
import { PlumbingWebsiteDesignVisual } from "@/components/PlumbingWebsiteDesignVisual";
import { PlumbingFollowUpSequenceVisual } from "@/components/PlumbingFollowUpSequenceVisual";
import { ArrowRight, Home } from "lucide-react";

export const metadata = {
  title: "Plumbing Website Design That Books Jobs (2027) | SohailWorks",
  description:
    "Plumbing website design for US and UK plumbers, with missed-call text-back, fast follow-up and booking pages that turn enquiries into booked jobs.",
  alternates: {
    canonical: "https://www.sohailworks.com/plumbing-website-design",
  },
  openGraph: {
    title: "Plumbing Website Design That Books Jobs (2027) | SohailWorks",
    description:
      "Plumbing website design for US and UK plumbers, with missed-call text-back, fast follow-up and booking pages that turn enquiries into booked jobs.",
    url: "https://www.sohailworks.com/plumbing-website-design",
    siteName: "SohailWorks",
    type: "website",
    images: [
      {
        url: "https://www.sohailworks.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Plumbing website design with GoHighLevel lead follow-up by SohailWorks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plumbing Website Design That Books Jobs (2027) | SohailWorks",
    description:
      "Plumbing website design for US and UK plumbers, with missed-call text-back, fast follow-up and booking pages that turn enquiries into booked jobs.",
    images: ["https://www.sohailworks.com/og-image.jpg"],
  },
};

// ─── ─── FAQ ─── ───
const PLUMBING_FAQS = [
  {
    "q": "What pages should a plumbing website have?",
    "a": "Start with a homepage, emergency page, service pages, area pages, about page, reviews and contact page. Add financing or maintenance pages only where you offer them. Each page should answer one buyer question clearly."
  },
  {
    "q": "How much does a plumber website cost?",
    "a": "Plumbing website design cost depends on page count, content, photos and follow-up scope. A small site with text-back costs less than a full service and area page build. You get a fixed quote before work starts."
  },
  {
    "q": "Should plumbers show prices on their website?",
    "a": "Show a call-out fee, starting prices or price factors where you can do so honestly. Exact prices are hard when every job differs. Clear factors still reduce price-only calls and build trust."
  },
  {
    "q": "Do plumbers need a website if they have a Google Business Profile?",
    "a": "Yes, because the profile sends people to a website to check services, reviews and booking options. The website also ranks for service and town searches. Both should match on name, phone, hours and area."
  },
  {
    "q": "Should a plumbing website have online booking?",
    "a": "Online booking helps planned work, estimates and routine repairs. Emergency callers still need a tap-to-call number first. Offer both paths and label them clearly on mobile."
  },
  {
    "q": "What happens when a plumbing company misses an emergency call?",
    "a": "Without a system, the caller usually tries the next company. With missed-call text-back, they get an instant text and a booking or callback option. Your team sees the conversation and can respond with context."
  },
  {
    "q": "How long does a plumbing website take to build?",
    "a": "Timeline depends on pages, content readiness and automation scope. The plan and fixed quote state the timeline before work starts. Testing call paths and follow-up is included, not skipped to save a day."
  }
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Plumbing Website Design That Books Jobs (2027)",
    description:
      "Plumbing website design for US and UK plumbers, with missed-call text-back, fast follow-up and booking pages that turn enquiries into booked jobs.",
    url: "https://www.sohailworks.com/plumbing-website-design",
    serviceType: "Plumbing Website Design and GoHighLevel Lead Follow-Up",
    provider: {
      "@type": "Person",
      name: "Sohail Ashraf",
      url: "https://www.sohailworks.com",
    },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.sohailworks.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Plumbing Website Design",
        item: "https://www.sohailworks.com/plumbing-website-design",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PLUMBING_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  },
];

// ─── ─── Content sections ─── ───
const SECTIONS = [
  {
    "id": "plumbing-website-design",
    "h2": "Plumbing website design that turns emergency searches into booked calls",
    "blocks": [
      {
        "p": [
          {
            "t": "A good plumbing website does 2 jobs at once. It turns visitors into calls and bookings. It also ranks for the searches that bring those visitors in."
          }
        ]
      },
      {
        "p": [
          {
            "t": "Most plumbing visitors arrive in one of two states. Some have water on the floor and want a plumber now. Others are planning a bathroom, boiler, water heater or repipe. They compare quotes, reviews and credentials before they commit."
          }
        ]
      },
      {
        "p": [
          {
            "t": "Your homepage has to serve both people without making either one hunt. The phone number stays visible on every screen. Your hours and service area are stated in plain text. Emergency work and planned work each get a clear next step."
          }
        ]
      },
      {
        "p": [
          {
            "t": "Plumbing website design also has to be honest about availability. If you do not answer at night, say so plainly. If you take emergency calls, say which towns and which hours. A false promise of round-the-clock cover loses trust fast."
          }
        ]
      },
      {
        "ul": [
          [
            {
              "t": "Tap-to-call and text options on mobile"
            }
          ],
          [
            {
              "t": "One page for each profitable service"
            }
          ],
          [
            {
              "t": "Genuine service area pages with local detail"
            }
          ],
          [
            {
              "t": "Licence, insurance and review proof near buttons"
            }
          ],
          [
            {
              "t": "A short form that asks only what you need"
            }
          ],
          [
            {
              "t": "Call and form tracking by page"
            }
          ]
        ]
      },
      {
        "p": [
          {
            "t": "That is what makes a good plumbing website. It is not a prettier brochure. It is a booking path with proof at every step."
          }
        ]
      },
      {
        "visual": "call-flow"
      }
    ],
    "eyebrow": "WHAT RANKS AND BOOKS JOBS"
  },
  {
    "id": "emergency-and-planned",
    "h2": "Emergency calls and planned jobs need two different paths",
    "blocks": [
      {
        "p": [
          {
            "t": "Emergency and planned buyers need different pages, proof and buttons. One generic services page serves neither buyer well."
          }
        ]
      },
      {
        "table": {
          "head": [
            "Buyer",
            "What they need first",
            "Best next step"
          ],
          "rows": [
            [
              "Emergency caller",
              "Phone number, hours, towns covered",
              "Call now or text now"
            ],
            [
              "Planned job buyer",
              "Photos, reviews, process, price factors",
              "Request an estimate"
            ],
            [
              "Landlord or agent",
              "Response process and paperwork",
              "Book a call"
            ],
            [
              "Past customer",
              "A familiar name and easy rebooking",
              "Book again online"
            ]
          ]
        }
      },
      {
        "p": [
          {
            "t": "The emergency path should answer 3 questions in seconds. Do you fix this problem, and do you come to my town? How fast can someone talk to me? Put the answers above the fold on mobile."
          }
        ]
      },
      {
        "p": [
          {
            "t": "The planned path needs more depth. Show recent work, explain the process and name what changes the price. Bathroom, boiler and water heater buyers compare several companies. They need reasons to trust your quote, not just a button."
          }
        ]
      },
      {
        "p": [
          {
            "t": "Common mistakes start here. A hidden phone number costs emergency jobs, and a long form costs planned jobs. Stock photos and vague claims cost both. Separate the two paths and each page gets easier to write, rank and measure."
          }
        ]
      }
    ],
    "eyebrow": "TWO BUYERS, TWO PATHS"
  },
  {
    "id": "pages",
    "h2": "What pages a plumbing website needs",
    "blocks": [
      {
        "p": [
          {
            "t": "A plumbing website needs a homepage, service pages, area pages and proof pages. Each page should answer one clear search and one clear buyer question."
          }
        ]
      },
      {
        "table": {
          "head": [
            "Page",
            "Question it answers",
            "Must include"
          ],
          "rows": [
            [
              "Homepage",
              "Who are you and where do you work?",
              "Call button, services, area, reviews"
            ],
            [
              "Emergency page",
              "Can someone help now?",
              "Hours, dispatch process, shut-off steps"
            ],
            [
              "Service pages",
              "Can you fix my problem?",
              "Signs, options, price factors, FAQs"
            ],
            [
              "Area pages",
              "Do you come to my town?",
              "Local jobs, reviews, travel detail"
            ],
            [
              "About page",
              "Can I trust you in my home?",
              "Team, licence, insurance, history"
            ],
            [
              "Reviews page",
              "What do customers say?",
              "Real reviews with job and town"
            ],
            [
              "Contact page",
              "How do I book?",
              "Phone, text, short form, hours"
            ]
          ]
        }
      },
      {
        "p": [
          {
            "t": "Service pages should cover the jobs you actually want more of. Drains, leaks, water heaters, boilers, bathrooms, sewer lines and repiping are different searches. Gas work belongs on its own page only where you are licensed or registered for it."
          }
        ]
      },
      {
        "p": [
          {
            "t": "Service area pages need real local detail. Name neighbourhoods, common pipe problems, recent jobs and reviews from that town. Copying one page and swapping the place name is a doorway pattern. It rarely ranks and customers can spot it."
          }
        ]
      },
      {
        "p": [
          {
            "t": "This is where plumber website design and plumbing web design overlap. The design matters, but page structure decides whether Google can match you to a search. I build these pages on "
          },
          {
            "a": "WordPress development services",
            "href": "https://www.sohailworks.com/wordpress-development-services"
          },
          {
            "t": " foundations you own and can update."
          }
        ]
      }
    ],
    "eyebrow": "PAGE STRUCTURE"
  },
  {
    "id": "plumbing-lead-generation",
    "h2": "Plumbing lead generation: what happens after the click",
    "blocks": [
      {
        "p": [
          {
            "t": "Plumbing lead generation only works when every enquiry gets a fast, tracked reply. Traffic without follow-up is money leaking out of the bucket."
          }
        ]
      },
      {
        "p": [
          {
            "t": "I do not sell shared plumbing leads. Shared leads put you in a race against several companies for the same job. I build the system that captures your own calls, forms and Google enquiries instead."
          }
        ]
      },
      {
        "p": [
          {
            "t": "That system puts every enquiry into one pipeline, with emergency work separated from planned work. New enquiries get an instant reply. Estimates get polite follow-up until the customer answers. Completed jobs trigger a review request."
          }
        ]
      },
      {
        "ol": [
          [
            {
              "t": "A call, form or message arrives from your website."
            }
          ],
          [
            {
              "t": "The enquiry is saved with its source page."
            }
          ],
          [
            {
              "t": "An instant text and email reply goes out."
            }
          ],
          [
            {
              "t": "Your team gets notified with the job details."
            }
          ],
          [
            {
              "t": "Booking, estimate and review steps are tracked."
            }
          ]
        ]
      },
      {
        "p": [
          {
            "t": "Plumbing website design and plumbing marketing should be measured the same way. Count booked jobs by page and source, not just visits. Then you know which service pages earn money and which ones need work."
          }
        ]
      },
      {
        "p": [
          {
            "t": "Website design for plumbers is only half the job. The other half is what happens in the first minute after someone reaches out. That minute decides many plumbing jobs."
          }
        ]
      }
    ],
    "eyebrow": "AFTER THE CLICK"
  },
  {
    "id": "missed-call-text-back",
    "h2": "Missed-call text-back and GoHighLevel follow-up",
    "blocks": [
      {
        "p": [
          {
            "t": "Missed-call text-back starts a text conversation when your team cannot answer. It is the sharpest fix for jobs lost while plumbers are on tools."
          }
        ]
      },
      {
        "p": [
          {
            "t": "HighLevel confirms that "
          },
          {
            "a": "Missed Call Text Back",
            "href": "https://help.gohighlevel.com/support/solutions/articles/48001239140"
          },
          {
            "t": " automatically texts callers whose inbound call is missed, including after hours. The caller gets a reply instead of silence. Your team gets the conversation in one inbox."
          }
        ]
      },
      {
        "p": [
          {
            "t": "Here is an example sequence, labelled as an example and not a client result. A homeowner calls about a burst pipe at 9pm and nobody answers, so a text goes out within moments. It asks if water is still flowing and where the stopcock or shut-off valve is. It then offers a booking link or a callback window."
          }
        ]
      },
      {
        "p": [
          {
            "t": "The same example continues after the visit. The estimate is sent and follow-up messages check in until the customer replies. When the job is marked complete, a review request goes out while the experience is fresh. Every step is visible in the pipeline."
          }
        ]
      },
      {
        "ol": [
          [
            {
              "t": "Missed emergency call gets an instant text-back."
            }
          ],
          [
            {
              "t": "Form enquiry gets an instant reply and notification."
            }
          ],
          [
            {
              "t": "Estimate gets scheduled follow-up messages."
            }
          ],
          [
            {
              "t": "Completed job gets a review request."
            }
          ],
          [
            {
              "t": "Past customers get seasonal service reminders."
            }
          ]
        ]
      },
      {
        "p": [
          {
            "t": "As part of my "
          },
          {
            "a": "GoHighLevel expert services",
            "href": "https://www.sohailworks.com/gohighlevel-expert"
          },
          {
            "t": ", I set up the workflows, pipeline, calendar and inbox together. You own the account and the customer data. I am not a certified GoHighLevel partner, and I will not claim a badge I do not hold."
          }
        ]
      }
    ],
    "eyebrow": "THE FOLLOW-UP SYSTEM"
  },
  {
    "id": "plumbing-marketing-agency",
    "h2": "Plumbing marketing agency or website plus follow-up system",
    "blocks": [
      {
        "p": [
          {
            "t": "A plumbing marketing agency can help, but website and follow-up come first. Ads and SEO send people to a page that must convert and reply fast."
          }
        ]
      },
      {
        "table": {
          "head": [
            "Route",
            "Strength",
            "Watch out for"
          ],
          "rows": [
            [
              "Marketing agency retainer",
              "Ads, SEO and campaigns managed",
              "Lock-in, rented pages, unclear ownership"
            ],
            [
              "Lead marketplace",
              "Fast enquiry volume",
              "Shared leads and price races"
            ],
            [
              "Website plus follow-up system",
              "Assets and data you own",
              "Needs setup and team habits"
            ]
          ]
        }
      },
      {
        "p": [
          {
            "t": "Ask any agency 3 ownership questions before you sign. Who owns the domain, website, ad accounts and analytics? Can you export your customer list if you leave? Clear answers protect you later."
          }
        ]
      },
      {
        "p": [
          {
            "t": "Plumbing marketing works best in the right order. First fix the website, Google Business Profile, reviews and follow-up. Then add local SEO pages and campaigns for services with margin. Sending paid traffic to a slow site with no reply system wastes budget."
          }
        ]
      },
      {
        "p": [
          {
            "t": "Plumbing website design is the base layer of that order. It gives every campaign a page that loads fast, proves trust and captures the enquiry. My "
          },
          {
            "a": "roofing website design",
            "href": "https://www.sohailworks.com/roofing-website-design"
          },
          {
            "t": " page shows the same system for another trade."
          }
        ]
      },
      {
        "visual": "sequence"
      }
    ],
    "eyebrow": "AGENCY OR SYSTEM"
  },
  {
    "id": "trust-signals",
    "h2": "Trust signals for US and UK plumbers",
    "blocks": [
      {
        "p": [
          {
            "t": "Trust signals decide whether a homeowner lets your team into their home. Licence, insurance, reviews and real photos belong near every booking button."
          }
        ]
      },
      {
        "p": [
          {
            "t": "In the UK, gas work has a clear legal line. The "
          },
          {
            "a": "Gas Safe Register",
            "href": "https://www.gassaferegister.co.uk/"
          },
          {
            "t": " is the official gas registration body, and gas businesses must be on it by law. If you do gas work, show your registration details where customers can check them. If you do not, do not list gas services."
          }
        ]
      },
      {
        "p": [
          {
            "t": "In the US, licensing rules vary by state and sometimes by city. Show the licence name and number exactly as issued. Add insurance details, years in business and the areas your licence covers. Do not copy another company's credentials or badges."
          }
        ]
      },
      {
        "p": [
          {
            "t": "Reviews work harder when they name the job and town. A review about a water heater in one town helps that service page. A review about a boiler repair helps a different page. Match proof to the page where the decision happens."
          }
        ]
      },
      {
        "ul": [
          [
            {
              "t": "Licence or Gas Safe details in plain text"
            }
          ],
          [
            {
              "t": "Insurance stated beside the licence line"
            }
          ],
          [
            {
              "t": "Real team, van and job photos"
            }
          ],
          [
            {
              "t": "Reviews matched to service and town"
            }
          ],
          [
            {
              "t": "Warranty and guarantee terms you actually offer"
            }
          ],
          [
            {
              "t": "Google Business Profile details matching the website"
            }
          ]
        ]
      },
      {
        "p": [
          {
            "t": "Mobile speed and schema support that trust. Fast pages keep impatient callers on site. Plumber schema and clear service text help search engines and AI answers understand what you do, where you work and how to contact you."
          }
        ]
      }
    ],
    "eyebrow": "TRUST AND PROOF"
  },
  {
    "id": "cost",
    "h2": "What plumbing website design costs and what changes the price",
    "blocks": [
      {
        "p": [
          {
            "t": "The cost depends on pages, content, photos and follow-up scope. I do not publish a made-up price for a build I have not seen."
          }
        ]
      },
      {
        "table": {
          "head": [
            "Cost factor",
            "Why it changes the quote"
          ],
          "rows": [
            [
              "Service and area pages",
              "More pages need more writing and structure"
            ],
            [
              "Content and photos",
              "Existing material saves time, gaps need work"
            ],
            [
              "Follow-up scope",
              "Text-back only costs less than full automation"
            ],
            [
              "Redesign or new build",
              "Rankings to protect add migration work"
            ],
            [
              "Booking and payments",
              "Calendars and deposits add setup and testing"
            ]
          ]
        }
      },
      {
        "p": [
          {
            "t": "Pricing and financing on your own website need the same honesty. Publish a call-out or diagnostic fee if you charge one. Explain what changes the final price, such as access, parts, permits and time of day. Show financing terms only where you offer them, with the real lender details."
          }
        ]
      },
      {
        "p": [
          {
            "t": "A fixed quote should name the pages, automations, timeline and ownership. It should also name what is not included. That protects you from a cheap build that later charges for every form, page and workflow."
          }
        ]
      },
      {
        "p": [
          {
            "t": "Tell me about your company on a free call. I will give you a clear plan and fixed quote before work starts. No hourly billing and no surprise add-ons halfway through."
          }
        ]
      }
    ],
    "eyebrow": "COST, HONESTLY"
  },
  {
    "id": "process",
    "h2": "How the build works",
    "blocks": [
      {
        "p": [
          {
            "t": "The build runs in 5 steps from audit to launch. You review the page plan and quote before I build anything."
          }
        ]
      },
      {
        "ol": [
          [
            {
              "t": "Audit your current website, enquiries and follow-up gaps."
            }
          ],
          [
            {
              "t": "Plan service pages, area pages and GoHighLevel workflows."
            }
          ],
          [
            {
              "t": "Build the website and set up text-back, booking and pipelines."
            }
          ],
          [
            {
              "t": "Test every call path, form, automation and tracking event."
            }
          ],
          [
            {
              "t": "Launch with training, logins and ownership handed over."
            }
          ]
        ]
      },
      {
        "p": [
          {
            "t": "In my experience, testing is where many builds fail quietly. We test missed calls, form replies, booking reminders, estimate follow-up and review requests before launch. Each test uses real phone numbers and inboxes, not just a preview screen."
          }
        ]
      },
      {
        "p": [
          {
            "t": "After launch, tracking shows which pages produce calls and booked jobs. Then we improve the pages with weak conversion first. That is a better use of budget than rebuilding everything on a guess."
          }
        ]
      },
      {
        "p": [
          {
            "t": "You keep the domain, website, content, GoHighLevel account and customer data. If you ever move on, your assets move with you. That ownership rule is part of the build, not an extra."
          }
        ]
      }
    ],
    "eyebrow": "HOW WE WORK"
  }
];

const NEXT_STEPS = [
  {
    "p": [
      {
        "t": "Send me your current website and the services you want more of. I will reply with a page plan, follow-up map and fixed quote. If the plan does not fit, you keep the notes and decide later. Start through the contact form on this site or "
      },
      {
        "a": "book a free call",
        "href": "https://cal.com/sohail-qeijwg/book-a-call"
      },
      {
        "t": " above."
      }
    ]
  }
];

// ─── ─── Inline links ─── ───
function Segments({ parts }) {
  return parts.map((part, i) =>
    part.a ? (
      <a
        key={i}
        href={part.href}
        className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80"
      >
        {part.a}
      </a>
    ) : (
      <span key={i}>{part.t}</span>
    )
  );
}

// ─── ─── Section blocks ─── ───
function Block({ block }) {
  if (block.p) {
    return (
      <p className="mt-4 max-w-3xl leading-relaxed text-[var(--text-secondary)]">
        <Segments parts={block.p} />
      </p>
    );
  }
  if (block.ul) {
    return (
      <ul className="mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
        {block.ul.map((item, i) => (
          <li
            key={i}
            className="rounded-xl border border-black/10 bg-black/[0.04] px-4 py-3 text-sm text-[var(--text-secondary)] dark:border-white/10 dark:bg-white/[0.04]"
          >
            <Segments parts={item} />
          </li>
        ))}
      </ul>
    );
  }
  if (block.ol) {
    return (
      <ol className="mt-6 max-w-3xl space-y-3">
        {block.ol.map((item, i) => (
          <li key={i} className="flex gap-4 rounded-xl border border-black/10 bg-black/[0.04] px-4 py-3 dark:border-white/10 dark:bg-white/[0.04]">
            <span className="font-display text-xl font-bold text-[var(--primary)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-sm leading-relaxed text-[var(--text-secondary)]">
              <Segments parts={item} />
            </span>
          </li>
        ))}
      </ol>
    );
  }
  if (block.table) {
    return (
      <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="bg-black/[0.05] dark:bg-white/[0.06]">
              {block.table.head.map((cell) => (
                <th key={cell} className="px-4 py-3 font-display font-bold text-[var(--text-primary)]">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row, i) => (
              <tr key={i} className="border-t border-black/10 dark:border-white/10">
                {row.map((cell, j) => (
                  <td key={j} className="px-4 py-3 align-top text-[var(--text-secondary)]">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.visual) {
    return (
      <div className="mt-8 max-w-3xl">
        {block.visual === "call-flow" ? (
          <img
            src="/images/plumbing-emergency-call-flow.svg"
            alt="Emergency plumbing call flow from missed call to booked job"
            width="1200"
            height="630"
            loading="lazy"
            className="w-full rounded-2xl border border-[var(--border-subtle)]"
          />
        ) : (
          <PlumbingFollowUpSequenceVisual />
        )}
      </div>
    );
  }
  return null;
}

export default function PlumbingWebsiteDesignPage() {
  return (
    <>
      <main className="m-10 mx-auto w-full lg:max-w-7xl">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* ── Hero ── */}
        <section className="relative overflow-hidden">
          <div className="m-8 grid grid-cols-1 items-center gap-12 text-center md:mt-18 md:grid-cols-2 md:text-left 2xl:mt-32">
            <div className="space-y-6">
              <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-1.5 md:mx-0">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                </span>
                <span className="whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-normal text-[var(--primary)] md:text-xs md:tracking-widest">
                  Plumbing Website Design | GoHighLevel Follow-Up
                </span>
              </div>

              <h1 className="text-center font-display text-4xl font-semibold capitalize leading-snug md:text-left md:text-6xl md:font-normal md:leading-tight">
                Plumbing Website Design That Books Jobs (2027)
              </h1>

              <div className="mx-auto h-[3px] w-32 rounded-full bg-gradient-brand md:mx-0"></div>

              <p className="mx-auto max-w-[600px] text-base text-[var(--text-secondary)] md:mx-0 md:text-lg">
                Good plumbing website design gets a stressed homeowner to call,
                text or book in under 1 minute. It also gives Google a clear
                page for every service and town you want work from. I build
                that website with a GoHighLevel follow-up system behind it.
                The website wins the enquiry, and the follow-up stops it
                going cold.
              </p>

              <p className="font-mono text-xs tracking-wider text-[var(--text-muted)]">
                By Sohail Ashraf · Last updated 16 December 2026
              </p>

              <div className="flex justify-center gap-4 md:justify-start">
                <a
                  href="https://cal.com/sohail-qeijwg/book-a-call"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[var(--secondary)] px-5 py-4 text-xs font-medium text-white transition-all hover:-translate-y-1 hover:bg-[var(--secondary-hover)] active:-translate-y-1 active:bg-[var(--secondary-hover)] active:scale-95 md:px-6 md:py-3 md:text-base"
                >
                  Book a Free Call
                </a>
                <a
                  href="https://wa.me/447512281222"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-[var(--border-default)] px-5 py-4 text-xs font-medium text-[var(--text-primary)] transition-all hover:-translate-y-1 hover:border-[var(--primary)] hover:text-[var(--primary)] active:-translate-y-1 active:border-[var(--primary)] active:text-[var(--primary)] md:px-6 md:py-3 md:text-base"
                >
                  WhatsApp Me
                </a>
              </div>
            </div>

            <div className="svc-item relative flex items-center justify-center" data-state="active">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316] opacity-25 blur-3xl"
              />
              <PlumbingWebsiteDesignVisual />
            </div>
          </div>
        </section>

        {/* ── Contents ── */}
        <section aria-label="On this page" className="relative py-8">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              TABLE OF CONTENTS
            </p>
            <p className="mt-3 max-w-3xl text-[var(--text-secondary)]">
              9 sections, 7 frequently asked questions and a 5-step build
              process, covering 2 buyer paths and 3 ownership questions to
              ask any agency.
            </p>
            <ul className="mt-5 flex max-w-4xl flex-wrap gap-2">
              {SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                  >
                    {section.h2}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#next-steps" className="inline-block rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]">
                  Next steps
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* ── Content sections ── */}
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="relative py-16">
            <div className="mx-auto max-w-6xl px-6">
              <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                {section.eyebrow}
              </p>
              <h2 className="mt-4 max-w-4xl font-display text-4xl font-bold capitalize text-[var(--text-primary)] md:text-5xl">
                {section.h2}
              </h2>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
              {section.id === "pages" ? (
                <img
                  src="/images/plumbing-homepage-anatomy.svg"
                  alt="Plumbing homepage anatomy with call button services area and reviews"
                  width="1200"
                  height="630"
                  loading="lazy"
                  className="mt-8 w-full max-w-3xl rounded-2xl border border-[var(--border-subtle)]"
                />
              ) : null}
            </div>
          </section>
        ))}

        {/* ── Author ── */}
        <section className="relative py-8">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-3xl rounded-2xl border border-black/10 bg-black/[0.04] p-6 dark:border-white/10 dark:bg-white/[0.04]">
              <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
                ABOUT THE AUTHOR
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)]">
                Sohail Ashraf
              </h2>
              <p className="mt-2 leading-relaxed text-[var(--text-secondary)]">
                GoHighLevel, WordPress and React developer helping US and UK
                local service businesses book more clients. Last updated 16
                December 2026.
              </p>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="relative py-16">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-muted)]">
              FAQ
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-10 max-w-3xl space-y-4">
              {PLUMBING_FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-black/10 bg-black/[0.04] p-6 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {faq.q}
                  </h3>
                  <p className="mt-2 leading-relaxed text-[var(--text-secondary)]">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Next steps ── */}
        <section id="next-steps" className="relative pb-24 pt-8">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
              <Home className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold text-[var(--text-primary)] md:text-5xl">
              Next steps
            </h2>
            <div className="mx-auto max-w-xl text-left md:text-center [&>p]:mx-auto">
              {NEXT_STEPS.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-xl text-[var(--text-secondary)]">
              Also see my 
              <a href="https://www.sohailworks.com/hvac-website-design" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">
                HVAC website design page
              </a> 
              and the 
              <a href="https://www.sohailworks.com/industries" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">
                industries hub
              </a>
              , or use the 
              <a href="https://www.sohailworks.com/#contact" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">
                contact form
              </a>
              .
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <a
                href="https://cal.com/sohail-qeijwg/book-a-call"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--secondary)] px-6 py-3 font-medium text-white transition-all hover:-translate-y-1 hover:bg-[var(--secondary-hover)] active:scale-95"
              >
                Book a Free Call
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/447512281222"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[var(--border-default)] px-6 py-3 font-medium text-[var(--text-primary)] transition-all hover:-translate-y-1 hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                WhatsApp Me
              </a>
            </div>
          </div>
        </section>

        {/* ── Further reading ── */}
        <section className="pb-20">
          <div className="mx-auto max-w-6xl px-6">
            <p className="max-w-2xl text-[var(--text-secondary)]">Already using field service software? See <a href="/guides/gohighlevel-vs-jobber" className="text-[var(--primary)] underline underline-offset-2 hover:opacity-80">how follow-up tools compare with scheduling apps</a>.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
