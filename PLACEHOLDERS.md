# Placeholders to fill before launch

Everything below shows on the site with a **yellow dashed highlight** or a **"To edit"** badge.
Most text lives in `src/lib/data.ts`. Search the code for `PLACEHOLDER`, `<Ph`, `PhBlock` or `PhBadge` to find each one.

## Links and contact details
| What | Where to change it |
|---|---|
| Booking calendar link (Book a Free Strategy Call) | `contact.calendarUrl` in `src/lib/data.ts` |
| WhatsApp number (Message Us on WhatsApp) | `contact.whatsappUrl` in `src/lib/data.ts` (format: `https://wa.me/15597128024`) |
| LinkedIn link | `socials` → LinkedIn in `src/lib/data.ts` |
| Snapchat link | `socials` → Snapchat in `src/lib/data.ts` |
| Privacy Policy and Terms pages | footer, `src/components/Footer.tsx` (pages not built yet) |
| Contact form sending | `src/components/ContactForm.tsx` (no backend yet; it opens the visitor's email app) |

## Content
| What | Page | Where to change it |
|---|---|---|
| Founding date "[May 2020]" | About | `src/app/about/page.tsx` |
| One line about each team member | About | `team` in `src/lib/data.ts` and `src/app/about/page.tsx` |
| Client logos row (greyscale) | Home | `src/app/page.tsx` |
| Testimonial (verified Google review) | Home | `src/app/page.tsx` |
| Hero video of campaign dashboards | Home | `src/components/home/Hero.tsx` |
| Minimum contract terms "[Confirm terms]" | FAQ (Services, Contact) | `faqs` in `src/lib/data.ts` |
| Blog articles (3 sample cards) | Insights | `insights` in `src/lib/data.ts` |
| Related insights on case studies | Each case study | `src/app/work/[slug]/page.tsx` |

## Case studies
| What | Where |
|---|---|
| California Clean Solar: photo (logo used for now), year, challenge, 2 actions, 3rd result | `projects` → `california-clean-solar` in `src/lib/data.ts` |
| Fourth featured case study (German Kitchen Studio used for now), its country and 2 results | `projects` → `german-kitchen-studio` in `src/lib/data.ts` |
| Images and services for Kemyt Gallery Dubai, C4 Fresno, St. George Private Security, Gor & Associates | `gallery` in `src/lib/data.ts` (add `image` and `categories`) |
| AI Automation case studies (filter shows none yet) | `projects` / `gallery` in `src/lib/data.ts` |
| AI Automation & Agents service image (reuses the media image for now) | `services` → `ai-automation-agents` → `image` in `src/lib/data.ts` |

## Numbers to confirm (used as written in the content doc)
98% client satisfaction · 120+ projects · True Care 3,200+ monthly visits and 157+ five-star reviews · California Clean Solar 3.5x ROAS in 12 months · MEFC +1,000% monthly website views.

## Later stages (not built yet)
- Regional pages `/ae`, `/sa`, `/eg` and the region selector (footer shows it, not linked yet)
- Arabic version with a language switch
- Insights article pages
