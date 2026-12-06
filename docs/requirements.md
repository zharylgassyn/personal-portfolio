# Requirements

Audience: university assessors, peers and visitors reviewing Nurali Zharylgassyn's portfolio. Goals: understand his education, employment, projects and skills; choose a language; contact him. Scope: one static page, three languages, supplied portrait and approved content. Constraints: no build, backend, invented facts or private contact details. Risks: image format mismatch, blocked storage, missing fonts, translation drift and hosting errors. Exclusions: forms, authentication, analytics, project URLs and database.

| ID | Functional requirement | Priority |
|---|---|---|
| FR-01 | Display all nine sections with static English content | Must |
| FR-02 | Provide anchor navigation and current-section highlighting | Must |
| FR-03 | Switch among English, Russian and Kazakh without reload | Must |
| FR-04 | Restore language when storage is available | Must |
| FR-05 | Update page metadata, language and accessible labels | Must |
| FR-06 | Display supplied portrait or NZ fallback | Must |
| FR-07 | Provide both email links and GitHub profile link | Must |
| FR-08 | Display approved education, employment and project information | Must |
| FR-09 | Preserve readable English if JavaScript fails | Must |

| ID | Non-functional requirement |
|---|---|
| NFR-01 | Responsive at 320, 375, 768 and desktop widths without page overflow |
| NFR-02 | Clear navigation, 44px language controls and readable typography |
| NFR-03 | WCAG AA contrast target, semantic headings, keyboard focus and reduced motion |
| NFR-04 | Privacy: only approved public details; no tracking or cookies |
| NFR-05 | Security: no secrets; external GitHub link uses noopener noreferrer |
| NFR-06 | Performance: no framework runtime or build; system font fallback |
| NFR-07 | Maintainability: separate HTML, CSS and classic JS, matching translation keys |

| Story | Acceptance criterion (Given / When / Then) |
|---|---|
| US-01 As a visitor I want to read the portfolio | AC-01 Given the page, when opened, then all nine sections show approved English text. |
| US-02 As a visitor I want to navigate | AC-02 Given navigation, when a section link is selected, then its heading is reachable and the current section is indicated. |
| US-03 As a multilingual visitor I want my language | AC-03 Given any language button, when selected, then content, metadata and labels switch without reload. |
| US-04 As a returning visitor I want my preference remembered | AC-04 Given available storage, when revisiting, then the chosen language is restored; blocked storage does not prevent switching. |
| US-05 As a mobile visitor I want a usable layout | AC-05 Given a narrow viewport, when browsing, then content fits and only navigation scrolls horizontally. |
| US-06 As a visitor I want to see the portrait | AC-06 Given a missing image, when loading, then the NZ fallback appears; a valid image fills the portrait area. |
| US-07 As a reviewer I want accurate facts | AC-07 Given each language, when reading, then the approved name, university and Cursor employment wording are retained. |
| US-08 As a visitor I want to contact the owner | AC-08 Given Contact, when selecting links, then the correct email handler or GitHub profile opens. |
| US-09 As a keyboard user I want accessible navigation | AC-09 Given keyboard input, when tabbing and activating controls, then focus is visible and controls work. |
| US-10 As a maintainer I want portable hosting | AC-10 Given static files, when opened directly or deployed, then relative resources work; English remains when JS is disabled. |

## Prioritized backlog
| Iteration | Priority | Items |
|---|---|---|
| 1 | Must | FR-01, FR-02, FR-06–09; responsive structure and content |
| 2 | Must | FR-03–05; accessibility, privacy, documentation and deployment checks |

## Assumptions
- Career goals are neutral wording derived from supplied facts; the owner may edit them.
- English is the default; language preference is stored only locally.
- The owner authorizes publication of supplied public contact details and portrait.
- Hosting and manual acceptance testing are performed by the owner.
