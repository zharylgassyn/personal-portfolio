# Testing plan

Actual results and status are intentionally blank until manual execution. The table maps each test to its acceptance criterion (requirements.md).

| Test | Acceptance | Procedure | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| TC-01 | AC-01 | Open index.html with default settings | All nine approved English sections readable | | |
| TC-02 | AC-02 | Click every nav link and scroll through sections | Matching heading reachable; current link indicated | | |
| TC-03 | AC-03 | Switch English → Russian → Kazakh → English | All content, metadata, HTML lang and labels change without reload | | |
| TC-04 | AC-04 | Select Russian and reload | Russian restored if storage is available | | |
| TC-05 | AC-07 | Inspect names and university in each language | Exact approved spellings and correct cases; Cursor is employment | | |
| TC-06 | AC-07 | Inspect sidebar on desktop | Only portrait, name, status and switcher, in order | | |
| TC-07 | AC-06 | Inspect portrait at desktop and mobile widths | Large 4:5 portrait; face visible | | |
| TC-08 | AC-06 | Temporarily remove portrait and reload; restore afterward | NZ fallback replaces image | | |
| TC-09 | AC-05 | Set viewport to 320 and 375px | No page overflow; navigation alone scrolls horizontally | | |
| TC-10 | AC-05 | Set viewport to 768px and 1024px or wider | Single column below breakpoint; two columns on desktop | | |
| TC-11 | AC-08 | Inspect and activate all contact links | Correct mailto targets and GitHub in new tab | | |
| TC-12 | AC-09 | Tab through controls; activate skip link and buttons | Visible focus and keyboard operation | | |
| TC-13 | AC-09 | Enable reduced motion and inspect contrast | Transitions disabled; text meets AA target | | |
| TC-14 | AC-10 | Open page in Chrome, Firefox, Edge and Safari if available | Equivalent readable layout and features | | |
| TC-15 | AC-04 | Block localStorage, reload and switch language | No uncaught storage error; switching works | | |
| TC-16 | AC-10 | Disable JS and reload | Full English content and anchor navigation remain | | |
| TC-17 | AC-10 | Upload static files to htdocs; visit HTTPS URL | Assets and languages work; secure connection and no mixed content | | |
| TC-18 | AC-03 | Switch while viewing Projects or Contact | No reload; current scroll position retained as far as layout permits | | |

## Manual checklist
- [ ] Review all three languages and exact facts.
- [ ] Test widths and keyboard navigation.
- [ ] Verify portrait and fallback.
- [ ] Test blocked storage and disabled JavaScript.
- [ ] Inspect developer console and HTTPS deployment.

## Independent tester feedback
| Tester / date | Environment | Feedback | Follow-up |
|---|---|---|---|
| | | | |
