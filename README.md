# TalentFlow – Website

The **TalentFlow website** is the public-facing marketing and information site for TalentFlow. It showcases the company's services, the AstraFin product, an about page, and a blog powered by Sanity CMS.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | React 18 |
| **Build Tool** | Vite 6 |
| **Styling** | Tailwind CSS 4 + custom CSS variables |
| **Animations** | Framer Motion (`motion`) |
| **Routing** | React Router DOM v7 |
| **UI Components** | Radix UI primitives + shadcn/ui |
| **CMS** | Sanity (headless CMS for blog content) |
| **Icons** | Lucide React |

---

## Folder Structure

```
website/
├── guidelines/           # AI / design-system guidelines
├── sanity/               # Sanity Studio project (CMS)
│   ├── schemaTypes/      # Content schemas (blog, author, category, etc.)
│   ├── sanity.config.ts  # Sanity configuration
│   └── sanity.cli.ts     # Sanity CLI configuration
├── src/
│   ├── app/
│   │   ├── components/   # Shared React components
│   │   │   ├── ui/       # shadcn/ui base components
│   │   │   ├── figma/    # Figma-generated component(s)
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── context/      # React context providers (ThemeContext)
│   │   ├── pages/        # Route-level page components
│   │   │   ├── HomePage.tsx
│   │   │   ├── AboutPage.tsx
│   │   │   ├── AstraFinPage.tsx
│   │   │   ├── BlogPage.tsx
│   │   │   └── BlogPostPage.tsx
│   │   └── App.tsx       # Root component with routing setup
│   ├── lib/
│   │   └── sanity.ts     # Sanity client & GROQ queries
│   ├── styles/
│   │   ├── index.css     # Global styles entry
│   │   ├── tailwind.css  # Tailwind directives
│   │   ├── theme.css     # Light / dark theme CSS variables
│   │   └── fonts.css     # Font-face declarations
│   └── main.tsx          # Application entry point
├── index.html            # Vite HTML entry
├── vite.config.ts        # Vite configuration (React + Tailwind plugins, @ alias)
├── postcss.config.mjs    # PostCSS configuration
├── package.json
└── ATTRIBUTIONS.md       # Third-party license attributions
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** (comes with Node.js)

### Installation

```bash
# Navigate to the website directory
cd website

# Install dependencies
npm install
```

### Running the Dev Server

```bash
npm run dev
```

The site will be available at **http://localhost:5173** (default Vite port).

### Building for Production

```bash
npm run build
```

The production-ready output is placed in the `dist/` directory.

---

## Routes

| Path | Page | Description |
| --- | --- | --- |
| `/` | `HomePage` | Landing page with hero, services, integrations, testimonials |
| `/about` | `AboutPage` | Company information and team |
| `/astrafin` | `AstraFinPage` | AstraFin product showcase |
| `/blogs` | `BlogPage` | Blog listing (content from Sanity) |
| `/blogs/:slug` | `BlogPostPage` | Individual blog post |

---

## Theming

The site supports **light and dark modes** via the `ThemeProvider` context. Theme variables are defined in `src/styles/theme.css` and toggled through the `ThemeToggle` component in the navigation bar.

---

## Sanity CMS (Blog)

Blog content is managed through a separate **Sanity Studio** project located in the `sanity/` directory. The main website fetches content via the Sanity client configured in `src/lib/sanity.ts`.

### Content Schemas

- **blog** – Blog posts with title, slug, description, cover image, and publish date
- **author** – Post authors
- **category** – Blog categories
- **post** – Generic post type
- **blockContent** – Portable Text rich content

### Running Sanity Studio

```bash
cd sanity
npm install
npm run dev
```

---

## Key Dependencies

- **`motion`** – Framer Motion for page transitions and micro-animations
- **`react-router-dom`** – Client-side routing
- **`@sanity/client`** / **`@sanity/image-url`** – Sanity CMS integration
- **`@portabletext/react`** – Rendering Sanity Portable Text
- **`lucide-react`** – Icon library
- **`@radix-ui/*`** – Accessible, unstyled UI primitives (used via shadcn/ui)
- **`class-variance-authority`** + **`clsx`** + **`tailwind-merge`** – Utility-first class composition

---

## Attributions

This project includes components from [shadcn/ui](https://ui.shadcn.com/) (MIT license) and photos from [Unsplash](https://unsplash.com).

---

## Contributing

1. Create a feature branch from `main`.
2. Follow the existing component and styling patterns.
3. Test both light and dark themes before submitting a PR.
4. Ensure the production build (`npm run build`) completes without errors.