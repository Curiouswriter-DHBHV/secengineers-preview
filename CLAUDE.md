# CLAUDE.md: SEC Global Engineering LLC (secengineers.com)

This file tells Claude how to write, design, and brand anything for SEC Global Engineering LLC: website copy, service pages, proposals, decks, social posts, emails, and design mockups. Read it fully before producing client-facing work.

Source: 19 uploaded HTML pages plus 7 live pages scraped from secengineers.com on 2026-12-02 (homepage, About, Contact, and all service pages). Items marked **[CONFIRM]** conflict across sources and need the owner's decision before publishing.

---

## 1. Company overview

**Legal name:** SEC Global Engineering LLC (short form: SEC Global Engineering). Use the full legal name in legal, contract, and schema contexts only.

**Address (from schema markup):** 5900 Balcones Drive STE 100, Austin, TX 78731, USA.
**Phone:** +1 (415) 843 2344 (sometimes labelled "Call Support Center 24X7"). **[CONFIRM]** the 415 area code is San Francisco, not Austin, and "24X7" support is not confirmed elsewhere.
**Email:** info@secengineers.com
**Web:** https://www.secengineers.com

**What we do:** A CAD, BIM, and engineering detailing firm. We produce drawings, models, and documentation for architects, engineers, contractors, fabricators, manufacturers, and developers. We are an outsourcing partner, not a general contractor or design-build firm.

**Core positioning:** Precise, coordinated, fabrication-ready documentation that reduces errors, rework, and delays. The brand promise is *accuracy and coordination that the field can build from.*

**Headline proof points (homepage counters):**
- 11,000+ projects completed (confirmed by the user on 2026-12-03; replaces the earlier 2,400+ and 25,000+)
- 2,100+ happy clients
- 250+ qualified staff
- 17+ years of experience **[CONFIRM: other pages say "over two decades", "over 20 years", or "roughly two decades"]**

**Live-site conflict:** the live homepage scrape (2026-12-02) reads "113,044+ projects, 98,918+ clients, 11,776+ staff, 801+ years". These look like a counter-animation artifact or wrong values, not the uploaded numbers. **[CONFIRM]** before using any counter figure. Until confirmed, use only the confirmed "11,000+ projects" figure and the "17+ years" badge, and avoid the other counts.

**Markets:** Homepage and schema say "Worldwide" service area and "global presence". Pages also say "in the USA" repeatedly. Steel fabrication lists US, UK, AU, and NZ schedules. **[CONFIRM]** the primary market before writing location-specific copy.

**Sectors served:** Commercial, industrial, residential, institutional, healthcare, education, retail and malls, high-rise, infrastructure (bridges, tunnels, metro, airports, stadiums), hospitality.

### Service lines

| Group | Services |
|---|---|
| Steel | Steel Detailing; Steel Fabrication Drawings; Miscellaneous Steel Detailing (stairs, handrails, ladders, platforms, grating, bollards); Steel Staircase & Handrail Detailing; Joist detailing |
| Concrete | Rebar Detailing; Rebar Shop Drawing Services; Precast Panel Detailing |
| Building envelope | Facade Detailing; Curtain Wall Detailing; Cladding Detailing (ACP, metal, timber, stone, glass, PVC); Sheet Metal Detailing |
| Structural | Structural Engineering (analysis, design support, connection coordination); Structural drafting |
| BIM & models | BIM & MEP coordination; Scan to BIM (point cloud to Revit); 3D modelling |
| Drafting & documents | CAD Drafting; Construction Documentation; Shop Drawings (architectural, structural, MEP, millwork, facade, rebar, precast, steel); Architectural Interior Detailing and 3D rendering |
| Timber | Mass Timber Building Services (CLT, Glulam, LVL, NLT, DLT; timber structural design) |

Each service has its own page. Page slugs follow `/service-name.html`.

### Software and standards (use only what is listed)
- **Software:** AutoCAD, Revit, Tekla Structures, Advance Steel, SolidWorks, Autodesk Inventor, STAAD Pro, ArchiCAD, SketchUp, 3ds Max, Navisworks, RebarCAD, InfraWorks, Logikal.
- **Standards referenced:** AISC, AS/NZS, BS, Eurocode, ACI, ASTM, CISC, RCSC, CRSI, ISO, ANSI, plus DFM principles for sheet metal.
- **File outputs:** DWG, DXF, PDF, IFC, Revit, NC/DSTV/CNC, BOM and takeoff reports, Navisworks.
- **LOD:** LOD 300–400 for steel models; LOD 200–500 for scan-to-BIM.

### Process pattern (reuse this structure)
Most pages describe a 5–6 step workflow. Use this sequence unless a specific service differs:
1. Input review (drawings, specs, scan data, standards)
2. Define basis (LOD, scope, naming, output format)
3. Model or draft
4. Check and validate (independent QA, clash checks)
5. Issue and deliver
6. Revisions and support

---

## 2. Brand identity

### Logo and favicon
- Primary logo: `images/logo-sec.webp` (added 2026-12-04; sits inside the main glass bar with no white box) (alt text: "SEC Global Engineering LLC"). Always use the full name in alt text.
- Favicon: `images/favicon.png`.
- Do not redraw, recolour, or stretch the logo.

### Colour palette (approved 2026-12-04: graphite and white)
Live on `new-latest/landing.html`. Other pages still use the earlier navy and teal style until migrated.

| Role | Hex | Use |
|---|---|---|
| Graphite | `#16181D` | Primary text, menu panels, footer, dark cards |
| Navy accent | `#14284B` | Links, key numbers, small labels, button hover. Small amounts only |
| White | `#FFFFFF` | Main backgrounds, scrolled header, text on dark |
| Light grey | `#F4F4F2` | Alternate section backgrounds |
| Muted grey | `#5A5E66` | Secondary text |
| Hairline | `#DEDEDA` | Borders and dividers |

Rules:
- The photography and video supply the colour. Video shade is neutral black with no tint.
- No gold or brass, no teal, no large blue fills, no gradients on panels or footer.
- Glass (main bar and hero cards) is smoked graphite with a thin white edge.
- Main bar items have no box highlight on hover.
- The logo keeps its own colours, in a white box on dark backgrounds.
- Keep contrast at WCAG AA or better.

### Typography (approved 2026-12-03)
- **Headings and serif text:** Libre Caslon Display, regular 400 (approved 2026-12-04). The one highlighted hero word uses Libre Caslon Text italic, because Display has no italic.
- **Body and UI:** Libre Caslon Display too (approved 2026-12-04: one typeface across the landing page). Icons stay Font Awesome.
- **Menus, labels and buttons:** Libre Caslon Display, uppercase with wide letter spacing, small sizes.
- Fallbacks: `"Libre Caslon Display", "Libre Caslon Text", Georgia, serif` and `Inter, system-ui, sans-serif`.
- **Shape:** square corners, 1px hairlines. Exception (2026-12-04): the main bar over the hero, and the phone Menu button, use squircle corners.

### Iconography and imagery
- Icons: Font Awesome 6.5.1 (solid style, e.g. `fas fa-drafting-compass`). Do not mix icon sets.
- Imagery: real project renders, drawings, models, and site photos. Avoid generic stock office photos. Architecture and drawing close-ups work best.
- Image banners use `inner-banner-*.jpg` with a neutral black overlay.

### Component patterns (reuse these)
- **Eyebrow badge:** small uppercase label above section titles (class `badge-bg`, e.g. "OUR CAD SERVICES", "FAQ").
- **Section title:** Title Case headline with the key phrase in a highlighted span, e.g. "Industry Leader in *Detailing, Designing, and Drafting Services*".
- **Hero:** Full-width banner with overlay, H1 with highlighted span, breadcrumb, wave divider at the bottom.
- **Service card:** Icon, H3 or H4, two to three line description, optional link.
- **Benefit list:** Icon plus bold lead-in ("**Expert Professionals:** …").
- **Process steps:** Numbered 01–06 blocks with a horizontal or vertical line.
- **FAQ accordion:** Question as button, answer as panel. Each service page has 4–5 FAQs.
- **CTA block:** Light grey or graphite background, one sentence, primary button "Get a Quote" or "Contact Us".
- **Counters:** Large number with `+` suffix plus a label.

### Page structure for a new service page
1. Hero (H1 with service name, breadcrumb)
2. Intro (H2 + 2 short paragraphs)
3. Service list or grid (6–8 cards)
4. Deliverables or process (5–6 steps)
5. Why outsource / benefits (5–6 items)
6. FAQ (4–5 questions, FAQPage schema)
7. CTA

### Accessibility and web rules
- One H1 per page. Heading order must not skip levels.
- Every image needs alt text. Decorative images use `alt=""`.
- Keep schema.org JSON-LD (Organization, Service, FAQPage, BreadcrumbList) on every service page.
- Google Tag Manager ID `GTM-K6K6W37Q` is on every page. Keep it.
- Canonical URL on every page.

---

## 3. Voice and copywriting

### Voice in one line
**Precise, calm, and capable.** We sound like senior detailers who respect the reader's time. Confidence comes from specifics, not superlatives.

### Voice principles
1. **Specific over superlative.** "Clash checks against the structural model before issue" beats "world-class quality".
2. **Field-first.** Write for the fabricator, the erector, and the site engineer. Mention what they actually need: dimensions, marks, connections, tolerances, revisions.
3. **Plain English.** Short sentences. One idea per paragraph. Define a term once if the audience may not know it.
4. **Confident, not boastful.** State capability as fact. Avoid "best", "fastest-growing", "unbelievably", "pixel-perfect".
5. **Consistent terminology.** Use the same names throughout (see glossary below).

### Terminology (use these terms; avoid the variants)
| Use | Avoid |
|---|---|
| shop drawings | shop drawing services (as a noun phrase in body copy) |
| steel detailing | steel drafting (when describing the core service) |
| rebar detailing | rebar drafting, reinforcement detailing (unless quoting a service name) |
| BIM model | 3D BIM model used interchangeably with "3D model" without stating LOD |
| LOD 300 | "high detail" |
| curtain wall | "curtain wall design" when the scope is detailing |
| outsourcing | offshore (except in a specific region context) |
| clients | customers (in marketing body copy) |

### Word and phrase guidance
- **Say:** delivers, prepares, produces, coordinates, checks, issues, supports, documents.
- **Avoid:** cutting-edge, unbelievably, pixel-perfect, best-in-class, world-class, one-stop solution, endless hours, real-time solutions, guaranteed, 100% satisfaction.
- **Avoid keyword stuffing.** Do not repeat "Curtain Wall Detailing Services" five times in one paragraph. Write for a human; SEO comes from clear headings and natural use of service names.

### Claims policy (apply before publishing any claim)
Every quantitative or comparative claim needs one of: a source, a case, a standard it follows, or a named qualification. Otherwise remove it.

Flagged claims in the current site copy:
- "Fastest-growing rebar detailing service provider in the USA" → unverifiable; remove or substantiate.
- "100% client satisfaction" / "100% compliance-ready" → remove.
- "Best rebar detailing consultancy in Silicon Valley" → location conflicts with Austin address; remove or substantiate.
- "Reaching 10–15% project efficiency" (steel) → needs source.
- "Unbelievably Affordable" (mass timber) → remove. Use a value statement tied to the scope instead.
- "We provide … at a very low cost" (CAD shop drawings) → pricing copy. Replace with "transparent, scope-based pricing".
- "Certified detailers and checkers" (steel fabrication) → name the certifications or remove.
- "Zero-emission curtain walls" and "noise-reduction strategies" (curtain wall) → technical claims; confirm with engineering.
- Structural engineering pages offer "structural analysis", "load analysis", and "design". **Confirm licensing** (for example, whether design is stamped by a licensed PE in each jurisdiction) and add a clear scope disclaimer.

### Tone by audience
| Audience | Tone | Focus |
|---|---|---|
| Architects, engineers | Technical, precise | Coordination, standards, LOD, design intent |
| Contractors, fabricators | Practical, direct | Fewer RFIs, clean CNC data, on-time delivery, erection sequence |
| Developers, owners | Outcome-led, measured | Schedule, budget risk, handover records |
| Prospective outsourcing clients | Reassuring, clear | Scope, process, how to start |

### Standard CTAs
- Primary: "Get a Free Consultation" (matches the site's current CTA)
- Secondary: "Contact Us", "Call Now", "Submit Your Project Inquiry"
- Form labels: "Project Inquiry", "Nature of Project", "Project Details"

### Good and bad examples

| Weak (current site) | Better |
|---|---|
| "We provide premium CAD Shop Drawing Services at a very low cost." | "We prepare CAD shop drawings to your drawing standards, with pricing set by scope and deliverables." |
| "Unbelievably Affordable Outsourcing of Mass Timber Architecture Services" | "Outsource mass timber drafting and modelling without building an in-house timber team." |
| "We produce pixel-perfect facade detailing." | "Our facade detailing shows panel layouts, fixings, and joints at the scale fabricators build from." |
| "World-class rebar drawing professionals." | "Detailers with hands-on rebar experience across concrete foundations, slabs, walls, and columns." |
| "We have always provided real and systematic rebar shop drafting services." | "Every rebar package is checked against the approved structural drawings before issue." |

### Writing templates
- **Service intro (2 paragraphs):** Who it is for → what they receive → why it matters on site.
- **FAQ answer:** Direct answer in the first sentence; detail in the second; no marketing language.
- **Email (outreach):** Name the project type, offer one specific help, one clear ask, no more than 90 words.
- **Proposal scope:** Inputs assumed → deliverables → exclusions → revision allowance → timeline.

---

## 4. Known inconsistencies to fix (do not repeat these)

| Issue | Where | Action |
|---|---|---|
| 17 vs 20 vs "two decades" years of experience | Home and counters vs cladding, sheet metal, steel pages | **[CONFIRM]** the number. Then use it everywhere. |
| Company name variants: "SEC Global Engineering LLC", "SEC Global Engineering", "SEC Engineering" (steel meta description), "SEC Global Engineers" (cladding copy) | Meta and body | Use "SEC Global Engineering LLC" in legal and schema; "SEC Global Engineering" in body copy. |
| Location: Austin TX address; 415 phone; "Silicon Valley" claim; "USA" and "Worldwide" both used | Schema, rebar page | **[CONFIRM]** primary market and phone. |
| Contact form: email field has `id="Company1"`; several fields labelled `PhoneNo`; `FromName` label on name field; project nature dropdown has "Pre-Cast" option; form validation uses `alert()` | Inquiry and contact pages | Fix labels and IDs; replace alerts with inline validation. |
| Form action is `Send_Contact_Information_To_Us.php`; captcha uses `captcha_script/get_captcha.php` | Inquiry | Confirm the backend works and has a privacy notice. |
| Duplicate mass timber pages (`2c9a95e7…_-_Copy.html`) with different copy | Mass timber | Keep one; delete the copy. The non-copy version has the more careful wording. |
| Unclosed `<strong>` nested in CAD shop drawings page; stray quote in rebar shop drawing page | Markup | Fix in next release. |
| Heading typo "Steel Metal Detailing" for sheet metal | Sheet metal intro | Change to "Sheet Metal Detailing". |
| Structural engineering: "Structural Design Company" linked to homepage; "Steel Structural Design Services" links to steel detailing page | Structural | Link to the correct service page. |
| Shop drawing page says "Shop Drawing" and "Architecture Shop Drawing" headings alternately | Shop drawings | Standardise to "Shop Drawing Services". |
| Sheet metal page calls itself "highly experienced" then "Steel Metal Detailing" | Sheet metal | Fix title and intro. |
| Repeated and duplicated FAQ answers on several pages (mass timber FAQ repeated in schema and body) | Multiple | Keep one set per page; match schema to visible FAQ text exactly. |

---

## 5. Design rules for new work

1. **Use the palette and fonts in section 2.** Do not introduce new brand colours without approval.
2. **White and graphite first.** Navy is a small accent. Use light grey to separate sections.
3. **Layout:** 12-column grid on desktop, single column on mobile, max content width about 1200px.
4. **Spacing:** Section padding 80–100px desktop, 48–60px mobile. Use consistent 8px spacing steps.
5. **Buttons:** Square corners, uppercase spaced label, 1px border; hover fills navy accent with white text.
6. **Cards:** Square corners with 1px hairline borders; graphite on dark sections, white or light grey on light.
7. **Motion:** Subtle fade-in only (animate.css or equivalent). No parallax or autoplay video on service pages.
8. **Diagrams:** For process flows and drawing examples, use the palette above. Label dimensions in a monospace or the body font, not decorative type.
9. **Print and PDF:** Proposals and capability statements use the same palette, Inter (headings in Libre Caslon Display) for body, and the logo in the top left.

---

## 6. Workflows Claude should follow

### Writing a new service page
1. Read the closest existing service page first (for structure and tone).
2. Confirm scope with the user: deliverables, software, standards, market.
3. Draft using the page structure in section 2.
4. Run the claims policy (section 3). Flag anything unverifiable.
5. Check the terminology table.
6. Add JSON-LD: Service, FAQPage, BreadcrumbList. FAQ text must match visible FAQs.
7. Check against section 4 for known issues.

### Writing a proposal or deck
1. Use the Docs or Slides output type, not a raw file, unless a file format is requested.
2. Lead with the client's problem, then scope, process, deliverables, timeline, and next step.
3. Use one proof point per slide, with a source or project name where allowed.

### Reviewing copy
1. Flag claims without support.
2. Flag superlatives and keyword stuffing.
3. Check headings for one H1 and logical order.
4. Check that the years, name, and phone number match section 1.

### Publishing rules
- Do not publish any page that has an unresolved **[CONFIRM]** item without the owner's sign-off.
- Never imply licensing, certification, or stamping that is not confirmed.

---

## 7. Skills to add (recommended)

| Skill | Purpose | Status |
|---|---|---|
| `sec-brand-design` | Palette, type, components, and page patterns from section 2 | To create |
| `sec-copy-voice` | Voice, terminology, claims policy, examples from section 3 | To create |
| `sec-service-page` | Builds a service page with schema and FAQ | To create |
| `sec-claims-review` | Checks copy for unsupported claims and keyword stuffing | To create |
| `frontend-design` (installed) | General distinctive UI guidance; use alongside `sec-brand-design` | Available |
| `docx`, `pptx`, `xlsx`, `pdf` (installed) | Output formats for proposals, decks, and schedules | Available |

Search GitHub for existing skills on SEO copy, schema markup, and web accessibility before writing new ones.

---

## 8. Open questions for the owner

1. Years of experience: 17, 20, or "two decades"?
2. Primary market and office location: Austin TX, US-wide, worldwide, or a mix? Which phone number is current?
3. Canonical company name for body copy?
4. Are structural engineering services stamped by a licensed PE? In which states or countries?
5. Which certifications, if any, does the team hold? (Steel fabrication and rebar pages mention "certified")
6. Pricing language: publish ranges, or keep "scope-based" only?
7. Which mass timber page is the live one (the copy file or the original)?
8. Does the inquiry form go to a live PHP backend? Which inbox receives submissions?
