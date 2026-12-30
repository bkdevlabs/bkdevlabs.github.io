---
title: "flowchart.dev"
seo_title: "flowchart.dev: free flowchart maker with Mermaid import"
seo_description: "Free online flowchart maker. Turn Mermaid or draw.io files into diagrams you can edit by hand, then export PNG or SVG. No account, runs in your browser."
date: 2025-06-08T10:00:00-05:00
draft: false
weight: 1
live: true
description: "Paste some Mermaid or drag a few shapes around, then export the result or send someone the link. No account, and your diagram never leaves the browser."
status: "Live"
pricing: "Free"
github_link: "https://github.com/bkdevlabs/flowchart.dev"
product_link: "https://flowchart.dev/"
documentation_link: "https://github.com/bkdevlabs/flowchart.dev/blob/main/README.md"
icon: "flowchartdev"
screenshot:
  src: "assets/images/products/flowchartdev.webp"
  alt: "flowchart.dev with Mermaid code on the left and the matching API request flowchart on the right"
---

## Why another diagram tool?

We've been fans of [draw.io](https://www.drawio.com/) and [Excalidraw](https://excalidraw.com/) for years, and we still are. draw.io can draw almost anything. Excalidraw makes a rough idea look like it was meant to be rough. If you haven't tried them, you should.

But we kept writing our diagrams as [Mermaid](https://mermaid.js.org/), because it's text. It sits next to the code, and a change shows up in a pull request as a line you can read. The trouble starts when the layout is almost right and you'd like to move one box.

We wanted to write a diagram like code and then fix it by hand, without giving up either one. That's why we built flowchart.dev.

## Code on one side, canvas on the other

Edit the Mermaid and the canvas follows. Drag a shape and the code follows. The colours and positions you've already set stay where you put them, and so do the comments and formatting in your code.

The rest is mostly canvas. The controls float on top of it, and everything else is behind <kbd>⌘K</kbd>.

## What it does

- **Shapes:** about 90 of them, covering flowcharts, UML, networks and swimlanes.
- **Auto-layout:** for when you've made a mess and would like someone else to tidy it.
- **Import:** Mermaid, draw.io files, JSON, or an image you exported earlier.
- **Export:** PNG, JPG and SVG, plus embed code for HTML, Markdown and CSS.
- **Share links:** the whole diagram is packed into the URL, so there's no server holding a copy.

PNG and SVG exports can carry the editable diagram inside them. Drop one back onto the canvas a year later and carry on from where you stopped.

## Shortcuts worth learning

| Action | Shortcut |
|---|---|
| Find any command | <kbd>Ctrl/⌘ K</kbd> |
| Open the code drawer | <kbd>Ctrl/⌘ J</kbd> |
| Browse shapes | <kbd>/</kbd> |
| Undo | <kbd>Ctrl/⌘ Z</kbd> |
| Export | <kbd>Ctrl/⌘ E</kbd> |
| Fit to screen | <kbd>Shift 1</kbd> |

## Quick answers

**Is flowchart.dev free?** Yes, and you don't need an account.

**Does it upload my diagrams?** No. They're saved in your browser, and share links carry the diagram inside the URL.

**Can it open draw.io files?** Yes, `.drawio` and `.xml` files open as editable shapes. Only the first page is imported. If you just need the code, use the [draw.io to Mermaid converter](https://flowchart.dev/drawio-to-mermaid/).

**Does it work with Mermaid?** Yes, for `flowchart` and `graph` diagrams. Paste the code in and edit the result by hand, or go straight from [Mermaid to PNG or SVG](https://flowchart.dev/mermaid-to-png/).

## Under the hood

It's a static site written in plain JavaScript, with no framework, no build step and no third-party code. Diagrams save to your own browser as you work. It's open source under the MIT license, and the code is on GitHub if you'd like to see how it's put together.
