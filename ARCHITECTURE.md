# WARAQ — System Architecture

## Creative Direction

- Premium Envato-inspired experience.
- Cinematic storytelling.
- Luxury editorial design.
- Interactive digital museum.
- Modern Urdu typography.
- Minimal and elegant compositions.

## Color Palette

| Color | HEX Code |
|-------|----------|
| Warm Ivory | #F5F0E6 |
| Deep Maroon | #641F32 |
| Muted Gold | #B49A65 |
| Dark Ink | #1C1917 |
| Soft Sand | #D9CFC0 |

## Typography

- Urdu: Noto Nastaliq Urdu
- English Branding: Cormorant Garamond
- Direction: RTL
- Responsive typography using CSS clamp().

## Layout

- Desktop: 12-column grid.
- Tablet: 8-column grid.
- Mobile: 4-column grid.
- Maximum content width: 1440px.
- Generous whitespace.

## Animation System

- GSAP
- ScrollTrigger
- Lenis smooth scrolling
- Masked typography reveals
- Image reveal animations
- Parallax effects
- Interactive book covers
- Magnetic buttons
- Cinematic page transitions
- Reduced-motion support

## Design Principles

- Maintain visual hierarchy.
- Preserve Urdu readability.
- Avoid unnecessary decoration.
- Use consistent spacing.
- Prioritize smooth performance.
- Maintain premium visual quality.

---

## Final Technology Decisions

- Framework: Next.js App Router
- Language: JavaScript
- Styling: Custom CSS3
- Animation: GSAP and ScrollTrigger
- Smooth Scrolling: Lenis
- Icons: Lucide React
- Package Manager: npm
- Development Runtime: Node.js LTS
- Editor: Visual Studio Code
- Version Control: Git
- Repository: GitHub
- Hosting: Netlify

## Development Configuration

- JavaScript enabled.
- ESLint enabled.
- App Router enabled.
- src directory enabled.
- Default import alias.
- No Tailwind CSS.
- No TypeScript.
- No WordPress.
- No website builders.
## Future Architecture

### 1. Database Integration

- Introduce a catalog layer for books, poetry and authors.
- Migrate local data to PostgreSQL or a CMS.
- Preserve existing book IDs and public URLs.

### 2. Multiple Authors

- Support multiple author profiles.
- Associate books and poetry with authors.
- Add author-specific collection pages.

### 3. User Accounts

- Introduce optional authentication.
- Preserve guest reading functionality.
- Synchronize bookmarks and reading progress.
- Migrate local data with user consent.
- Prevent duplicate bookmarks and enforce data ownership.

### 4. Advanced Search

- Support Urdu and Roman Urdu queries.
- Add author, category and genre filters.
- Introduce indexed search for larger collections.

### 5. Content Management

- Create a protected administration dashboard.
- Support book and poetry management.
- Add secure PDF and cover uploads.

### 6. Scalability

- Use CDN-backed asset delivery.
- Introduce appropriate caching strategies.
- Monitor application performance and errors.

### 7. Migration Strategy

- Implement changes incrementally.
- Maintain existing routes and functionality.
- Test desktop and mobile experiences.
- Back up data before migrations.
- Maintain a rollback plan for production releases.