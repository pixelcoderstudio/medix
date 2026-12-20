# Medix

Medix is a premium, responsive healthcare website template for PixelCoderStudio. It is a frontend-only React application with fictional sample content, local browser preferences and a demonstration appointment flow. It does not connect to a database, backend, authentication provider, payment system or email service.

All doctor names and profiles, availability labels, patient details, testimonials, ratings, package prices, statistics and organization details are fictional examples. No real appointment is created, no message is delivered and no medical records are stored. Article content is general educational information, not personal medical advice.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Technology

- React 19 and Vite
- TypeScript and Tailwind CSS v4
- React Router DOM
- Framer Motion
- Lucide React
- Recharts for the illustrative dashboard activity chart
- React Context API and browser `localStorage`

## Install and Run

```bash
npm install
npm run dev
```

Vite prints a local development URL in the terminal. Open it in a browser to explore the site.

## Production Build

```bash
npm run build
npm run preview
```

The optimized static site is emitted to `dist/`. The `preview` command serves that production output locally.

## Included Pages

- Home
- About us
- Medical department directory and dynamic department details
- Doctor directory with search, filters, sorting and pagination
- Dynamic doctor profiles with saved-doctor interactions
- Medical services directory and dynamic service details
- Multi-step appointment request demonstration
- Patient dashboard with overview, appointments, saved doctors, services, profile and settings
- Facilities and equipment gallery with an accessible details dialog
- Health packages and comparison table
- Health journal with category filters, search and pagination
- Dynamic article details with table of contents and share action
- Patient testimonials with pagination
- Contact and location page with validated local form
- Searchable FAQ and editable emergency information placeholder
- Login and registration demonstration
- Branded 404 page

## Editing Sample Content

Most website content is in plain JavaScript-compatible TypeScript data files. Edit these files to customize the template:

- `src/data/doctors.ts` - 20 fictional sample doctors, profile photos, specialties, qualifications, fees, availability labels and biographies.
- `src/data/departments.ts` - the 12 sample departments, focus areas, icons, descriptions and photography references.
- `src/data/services.ts` - the service directory, descriptions, example benefits and image references.
- `src/data/facilities.ts` - facility gallery names, descriptions and image references.
- `src/data/packages.ts` - package names, sample prices and example features.
- `src/data/articles.ts` - 15 general educational article examples, categories, bylines and copy.
- `src/data/testimonials.ts` - fictional testimonial examples and portrait references.
- `src/data/faqs.ts` - FAQ categories and answers, including the emergency placeholder guidance.

The department, doctor, service and journal detail pages are generated from the matching data file and slug. Keep slugs unique when adding entries.

## Appointment Demonstration

The full request wizard and the homepage quick form are in `src/pages/Pages.tsx`.

- Change the demonstration time options in the `timeOptions` array.
- Update the homepage quick-form options in `QuickBooking`.
- Update the request steps in `wizardSteps`.
- Date selection starts from tomorrow in the browser's current date context.
- The wizard validates the selected department, doctor, date, time, patient name and email before saving a local demo request.
- Requests are stored in browser `localStorage` and can be viewed in the demo dashboard. There is no server connection or notification delivery.
- Do not add sensitive health information or medical-record fields to the sample form.

## Theme and Typography

Theme variables, layout styling, responsive breakpoints and font declarations are in `src/index.css`.

- Update the `:root` color values to change the light theme palette.
- Update `:root[data-theme="dark"]` to customize dark mode.
- Plus Jakarta Sans is used for headings and Inter for body text.
- The theme switch stores the selected preference locally in `localStorage`.

## Brand, Navigation and Footer

- Update the Medix logo text, desktop links, mobile links and footer in `src/components/Layout.tsx`.
- Update the contact placeholders in `src/components/Layout.tsx` and `src/pages/Pages.tsx`.
- Update page headlines, sample organization story and other section copy in `src/pages/Pages.tsx`.
- Update page titles and descriptions in `src/App.tsx`.

## Frontend State

`src/context/AppContext.tsx` manages the color theme, saved doctors, recent doctor profiles, demo appointment requests, editable patient display name and toast notifications. These preferences use local browser storage only. Clearing the browser's site data removes them.

## Photography

The homepage uses a locally stored, AI-generated illustrative hero image at `public/images/medix-hero.jpg`. Other doctor, department and facility photos load from Unsplash image URLs. Review third-party image sources and their current license/creator attribution requirements for your use case before shipping a commercial site. Replace the image IDs in the data files and image references in `src/pages/Pages.tsx` with approved organization photography if preferred. Photos do not depict a verified Medix facility or medical team.

## Deployment

Build the site with `npm run build` and deploy the contents of `dist/` as a static site. Client-side routes require a fallback to `index.html` on hosting platforms.

### Vercel

1. Import the repository into Vercel.
2. Use `npm run build` as the build command and `dist` as the output directory.
3. The included `vercel.json` rewrites client-side page routes to the Vite entry document.

### Netlify

1. Import the repository into Netlify.
2. Use `npm run build` as the build command and `dist` as the publish directory.
3. The included `public/_redirects` file is copied into `dist/` and provides the SPA route fallback.

## Accessibility and Safety Notes

- Use keyboard navigation and visible focus styles throughout the site.
- The facility detail dialog closes with Escape and by selecting the backdrop.
- Respect the reduced-motion operating-system preference.
- Replace emergency contact instructions with verified local information; the template intentionally does not invent a local number.
- Have medical, legal, pricing, testimonial and privacy content reviewed by the appropriate people before using this template for a real organization.
- Do not represent the fictional sample profiles as real doctors, testimonials as actual patient endorsements or package prices as purchasable services.

## Editable License Placeholder

`LICENSE-PLACEHOLDER.md` is provided as a starting point only. It is not legal advice. Replace it with license terms appropriate to your product, marketplace and distribution model before sale or redistribution."# medix" 
