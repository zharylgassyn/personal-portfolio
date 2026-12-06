# Design

## Sitemap
One page: About → Education → Experience → Projects → Skills → Languages → Interests → Career goals → Contact. Each has a stable anchor.

## Desktop wireframe
```text
+---------------------+------------------------------------------+
| Photo (4:5)         | Sticky navigation, single row            |
|                     | About                                    |
| Full name           | Education [card] [card]                  |
| Status              | Experience [card]                        |
| Language switcher   | Projects [card] [card]                   |
|                     | Skills / Languages / Interests          |
|                     | Career goals / Contact                   |
+---------------------+------------------------------------------+
```
## Mobile wireframe
```text
+--------------------------+
|    Large photo (4:5)     |
|        Full name         |
|          Status          |
|    Language switcher     |
+--------------------------+
| Sticky horizontal nav → |
| About                    |
| Education                |
| Experience               |
| Projects                 |
| Skills                   |
| Languages                |
| Interests                |
| Career goals             |
| Contact                  |
+--------------------------+
```

HTML supplies static English content and semantic structure. CSS controls the sticky sidebar, navigation, responsive cards and accessible focus styles. Classic scripts load the dictionary before behavior; data attributes associate text and metadata with keys. Language buttons update the document and localStorage in try/catch, without a network request or cookies. IntersectionObserver and scroll events identify the active section. A missing photo triggers an equal-size initials block.

| Decision | Benefit | Trade-off |
|---|---|---|
| Static HTML instead of framework | Portable deployment, no build | Manual DOM updates |
| Global JS dictionary instead of separate JSON | Works on file URLs without fetch | All translations loaded together |
| Sticky horizontal navigation | Quick access without wrapping | Long labels require scrolling in constrained widths |

```mermaid
sequenceDiagram
  actor Visitor
  participant Main as main.js
  participant Dict as translations.js
  participant DOM as HTML document
  participant Store as localStorage
  Visitor->>Main: Select language
  Main->>Dict: Read selected keys
  Main->>DOM: Update content and metadata
  Main->>Store: Attempt to save preference
  Main-->>Visitor: Localized page without reload
```

```mermaid
flowchart TD
  HTML[index.html] --> CSS[css/styles.css]
  HTML --> Dict[js/translations.js]
  HTML --> Main[js/main.js]
  HTML --> Assets[Portrait and favicon]
  Dict --> Main
  Main --> DOM[Text, metadata, navigation and fallback]
  Main --> Storage[Optional localStorage]
```
