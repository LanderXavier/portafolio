---
name: Portafolio 2.0 · The Receiving File
description: Single-page portfolio read as a commissioning dossier of sealed delivery records (Background, Systems, Record, Signature).
colors:
  seal: "#b3352b"
  seal-ink: "#8e2a22"
  seal-tint: "#f7e8e4"
  paper: "#f6f2e9"
  card: "#fffdf7"
  ink: "#1c1710"
  muted: "#5c5546"
  faint: "#6e675a"
  line: "#e2dccb"
  line-dark: "#c9c2ac"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 6vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.0
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "normal"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  small:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    letterSpacing: "0.12em"
  caption:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: "0.625rem"
    fontWeight: 400
    letterSpacing: "0.04em"
rounded:
  sm: "3px"
  md: "6px"
  focus: "2px"
spacing:
  section: "5rem"
  rule-gap: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.seal}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.seal-ink}"
  button-outline:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  seal-stamp:
    backgroundColor: "{colors.seal-tint}"
    textColor: "{colors.seal-ink}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  acta-record:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "0px"
    padding: "20px 24px"
---

# Design System: Portafolio 2.0 · The Receiving File

## Overview

**Creative North Star: "The Receiving File"**

The page is the commissioning dossier of one engineer: background, eight delivery
records (six sealed, two filed), work history with credentials, and a signature block. The material is warm
paper ground, record-card sheets, ink text, hairline rules, and a single utilitarian red
that appears only where something was received, stamped, or must be signed. Roman
clause numerals (I–IV) are the only structure because the sequence is the file's
order, not decoration. The masthead is the folder cover sheet and each acta sits in
its own tabbed folder; the tab carries the folio and lifts 2px on hover. Motion is
brief and functional: the seal press, the clause rule drawing, accordion rows, and
control feedback. Nothing loops, glows, or floats in. Every image carries a source
line because a record without provenance is hearsay.

**Key Characteristics:**
- Warm paper ground, record-card sheets with folder tabs, ink text, one stamp-red accent; warm ledger grays for the rest.
- Ruled rows, 2px ink rules opening each clause, sharp acta corners, 30px tabs overlapping the sheet border by 1px.
- Grotesk headlines with a point of view; mono reserved for form data (folios, dates, stacks, exhibits).
- One authored signature moment (the seal press) plus short functional feedback (rule draw, tab lift, accordion, exhibit crossfade).

## Colors

Desk-of-records palette: warm paper, neutral-warm ink, one red that always means "received".

### Primary
- **Stamp Red** (#B3352B): seals, primary actions, the active exhibit marker. Its rarity is the point.
- **Seal Ink** (#8E2A22): seal lettering and links on light grounds where red must hold 4.5:1; hover state of primary buttons.
- **Seal Tint** (#F7E8E4): grounds the seal stamps paired with Seal Ink text.

### Neutral
- **File Paper** (#F6F2E9): page ground, flooded edge to edge.
- **Record Card** (#FFFDF7): acta records, masthead-adjacent panels, signature block.
- **File Ink** (#1C1710): headings and body text.
- **Muted Umber** (#5C5546): secondary prose and descriptions.
- **Faint Ledger** (#6E675A): form data only (folios, dates, stacks, issuers, counts); floor is 4.5:1.
- **Hairline** (#E2DCCB): row rules and exhibit frames.
- **Ledger Edge** (#C9C2AC): record borders, control borders, scrollbars.

### Named Rules
**The One Red Rule.** Stamp red appears only on seals, primary actions, and proof of received work. Anything else wanting emphasis uses weight or size.
**The 4.5 Rule.** No text ships below 4.5:1 on its ground. Faint Ledger is the lightest ink allowed, and only for data.

## Typography

**Display Font:** Archivo (800) with system sans fallback
**Body Font:** Archivo (400/500/600) with system sans fallback
**Label/Mono Font:** JetBrains Mono (400/500/600), form data only

**Character:** A workhorse grotesk set tight and heavy for the masthead and clause
names against quiet, legible record prose; the mono speaks only what a clerk would
file: folios, dates, stacks, exhibit counts. Never decoration.

### Hierarchy
- **Display** (800, clamp(2.25rem, 6vw, 3.75rem), 1.0): the subject's name in the masthead. Once per page.
- **Headline** (700, 1.25rem–2.25rem, tight): clause names ("II. Systems delivered") and acta titles.
- **Title** (600, 1rem, 1.4): row names, experience roles.
- **Body** (400, 1rem/0.94rem, 1.625): prose and evidence; measure capped at 2xl widths.
- **Small** (400, 0.9375rem/15px, 1.6): secondary descriptions, row detail, acta one-liners.
- **Label** (mono 500, 0.69rem/11px, +0.12em, uppercase): folio lines, masthead meta, data lines.
- **Caption** (mono 400, 0.625rem/10px): provenance captions under figures only.

### Named Rules
**The Clause Speaks Rule.** Clause names are the headings themselves ("II. Systems delivered"). No eyebrow or kicker label sits above any heading, ever.
**The Mono Files Rule.** Mono appears on data a file would store. A heading set in mono is a costume change, not a style.

## Layout

One 3xl file column, centered, opening with a masthead (file title plus folio/date/place ledger) and closing with a 2px ink rule and a file-closed footer. Clauses open with a 2px ink rule and generous air above; inside, ruled rows stack edge to edge with 1px hairlines. Content measure never exceeds 2xl. No sidebar: a file is read top to bottom.

## Elevation & Depth

Flat by construction. Depth is conveyed by hairline rules, the 2px clause rules, and tonal layering (paper against record card), never by shadow.

### Named Rules
**The Flat File Rule.** No box shadows anywhere on the page. A surface that needs emphasis gets a darker rule or a tinted ground, not a lift.

## Shapes

Utilitarian document corners: acta records are sharp (0px) like filed forms; stamps, chips, and photos take a slight 3px cut; buttons and panels take a modest 6px rounding. Borders are 1px hairlines or ledger edges, 2px for ink clause rules and seal stamps. Photo frames are plain rectangles, never masks or blobs. Focus rings are 2px seal outlines at 2px offset.

## Motion

Shared tokens in `src/index.css`: `--ease-file: cubic-bezier(0.16, 1, 0.3, 1)` for arrivals and reveals, `--ease-press: cubic-bezier(0.34, 1.56, 0.64, 1)` for press feedback. Durations stay short: 150ms control feedback, 180ms hover/arrow, 220ms exhibit crossfade, 260ms seal press, 300ms accordion, 520ms clause rule.

- **Scroll reveal:** headings, rows, acta folders, credentials and the signature sheet rise 10px and fade in once as they enter view (480ms, staggered up to 250ms via `--reveal-delay`); the masthead enters on load (560ms). A single IntersectionObserver in `App.jsx` reveals all `[data-reveal]` elements.
- **Clause rule:** the 2px ink rule draws left-to-right once when the clause enters view.
- **Folder tab:** lifts 2px and darkens its border on hover/focus of its acta header.
- **Controls:** buttons and toggles scale to 0.97/0.90 on press; hover color changes use 150–200ms.
- **Accordion:** grid rows animate 0fr↔1fr with content opacity; collapsed panels are `inert`.
- **Exhibit crossfade:** a keyed image fades in at 0.992 scale; dots morph width/color.
- **Links:** the trailing arrow nudges 2px up-right on hover/focus.
- **Scroll cue widget:** a 44px circular bordered button with a downward arrow floats fixed at the bottom center of the viewport. The arrow breathes (opacity 0.4→1, nudging 5px, 1.6s loop) inside an ink ring that pulses outward (scale 1→1.45, fading, 2.2s loop). It anchors to `#clause-1` and stays visible the whole way down, fading out (200ms) only when the page reaches the bottom. Under reduced motion the arrow and ring are static.
- **Reduced motion:** all animation and transition durations collapse to 0.001ms; seals and clause rules render in their final state.

## Components

### Buttons
- **Shape:** modest rounding (6px).
- **Primary:** stamp-red ground, white text, semibold 0.875rem; padding 10px 20px.
- **Hover / Focus:** ground deepens to seal ink; focus ring is 2px seal outline; 150ms color transition and 0.97 press scale.
- **Outline:** record-card ground, ledger-edge border, ink text; border hardens to ink on hover.
- **Copy-email:** outline button with a copied state that swaps its label and icon for two seconds and pops at 240ms; label is announced via `aria-live`.

### Folder tabs
- **Style:** 30px tall, record-card ground, 1px ledger-edge border with no bottom edge, mono 11px uppercase folio, overlaps the sheet's top border by 1px.
- **Masthead:** a single "Candidate file" tab in Archivo extrabold sits on the cover sheet that holds the folio ledger, ID photo, name, signals, and actions.
- **Acta:** each record carries its own `ACTA-0N` tab; hovering the header lifts the tab 2px and hardens its border to ink.

### Seals
- **Style:** seal-tint ground, seal-ink uppercase mono lettering, 2px stamp-red border, 3px corners, rotated −8deg.
- **State:** seals press onto the page once when scrolled into view (260ms press, overshoot settle); under reduced motion they render statically. A seal marks only Deployed, Paper, and Award records; other statuses file as plain ledger text, never decoration.

### Acta records
- **Corner Style:** sharp (0px); record-card ground; ledger-edge border; tab above the top-left corner.
- **Header row:** a button (title, seal, one-liner, stack, 40px plus/minus marker) expanding the record in place, never a modal. Hover tints the row paper; press scales the marker.
- **Evidence:** captioned exhibits (up to 30rem tall) with a mono count-and-provenance line; 44px dot hit areas morph to a red bar on the live exhibit; clicking opens the full-screen visor.

### Navigation
- **None persistent.** The file reads top to bottom; the masthead folio and clause numerals are the wayfinding. A 2px ink reading rule fixed at the viewport top shows scroll progress. Mobile and desktop share the single column.

### Signature block
- **Style:** record-card ground, ledger-edge border; subject name set as display type, mono file line beneath, contact actions below. Sign-off happens by email.

## Do's and Don'ts

### Do:
- **Do** number clauses I–IV and acta folios as tabular data; the sequence is the file's order.
- **Do** expand acta and diploma detail in place with named show/hide controls.
- **Do** caption every shipping raster with its source line.
- **Do** theme browser surfaces from the palette: red text selection, seal focus rings, paper scrollbars, tabular numerals on counts.
- **Do** keep motion short, ease-out, and functional (feedback or state change), and honor `prefers-reduced-motion`.

### Don't:
- **Don't** put any kicker, eyebrow, or section index above a heading.
- **Don't** open modals for records, draw glow or gradients, or lift surfaces with shadow.
- **Don't** set headings or decoration in mono, or stand an emoji where an icon belongs.
- **Don't** add looping, parallax, scroll-jacking, or section entrance fades; motion is never decoration.
- **Don't** invent testimonials, clients, metrics, or any claim the evidence does not carry.
