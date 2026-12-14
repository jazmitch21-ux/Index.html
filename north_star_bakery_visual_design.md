# North Star Bakery — Visual Design Showcase

This document extracts and isolates the visual layout asset and responsive web design specifications for the **North Star Bakery** web project.

## Project Information
* **Course:** Introduction to Web Development
* **Assignment:** Touchstone 3: Visual Design and Responsive Layout

---

## Visual Design Reference Map

### 1. Wireframes & Responsive Mockups
The interface design spans four core pages optimized for desktop and mobile viewpoints:
* **index.html (Home):** Features a prominent hero banner titled *"Fresh Baked Goodness"*, an action button to *"Shop Our Favorites"*, a dedicated section highlighting the *"Our Signature Loaf"*, and bottom footer links showcasing high-value core offerings (*"Fresh Ingredients"*, *"Made with Love"*, *"Local Bakery"*).
* **products.html (Products):** Groups inventory intuitively into grid rows including *Fresh Breads*, *Pastries*, *Dog Treats*, and *Packaged Goods*, along with accessory items like *Leashes & Collars* and *Dog Toys*.
* **about.html (About Us):** Outlines the brand history (*"Our Story"*) and core commitments (*"Our Mission"*), supplemented by embedded video blocks showing *"Behind the Scenes"* baking operations.
* **contact.html (Contact Us):** Houses an actionable user registration and validation form (*"Send Us a Message"*) collecting names, email validation, request categories, allergy specifications, and date pickers alongside direct physical location coordinates.

### 2. Style Sheet System Specifications

| Element Category | Specification Value | Hex Code / System Font |
| :--- | :--- | :--- |
| **Primary Background** | Cream | `#FDF8F3` |
| **Secondary Background** | Brown | `#6B4F3B` |
| **Accent / Button Highlight** | Peach | `#EBB89C` |
| **Primary Typography Text** | Charcoal | `#3A3A3A` |
| **Headings (Display)** | Georgia | `serif` |
| **Body Content & Forms** | Arial | `sans-serif` |

### 3. Layout & Layout Media Queries
* **Flexbox Blueprint:** Native Flexbox properties power structural content wrap flows, modular product display columns, and global header/footer navigation grids.
* **Responsive Breakpoint (700px Media Query):** At screen sizes dropping below `700px`, layout mechanics shift automatically from structural dual-columns to stacked single-column orientations to safeguard small-device clarity.

---
*Document produced automatically based on user design source text and attached graphical assets.*
