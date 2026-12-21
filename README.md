<h1 align="center">
  <samp>
    &gt; Hi! I'm 
      <b><a target="_blank" href="https://github.com/MarcosAntonio15243">Marcos Antonio</a></b>
    &lt;
  </samp>
</h1>

<p align="center"> 
  <samp>
    <br>
    「 Welcome to my personal web portfolio as Full-Stack Developer 」
    <br>
    <br>
  </samp>
</p>

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-000?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=000" />
  <img src="https://img.shields.io/badge/Shadcn%2FUI-000?style=for-the-badge&logo=shadcnui&logoColor=white" />
  <img src="https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub%20Pages-181717?style=for-the-badge&logo=github&logoColor=white" />
  <img src="https://img.shields.io/badge/React%20Icons-E91E63?style=for-the-badge&logo=react&logoColor=white" />
</div>

## About

This portfolio showcases some of the projects I've built as a **Full-Stack Developer**, using technologies like **React**, **Next.js**, **Vite**, **Tailwind CSS**, **NestJS**, **Java**, **Spring Boot**, and more.

It reflects my commitment to building applications that focus on **performance**, **accessibility**, and **responsive design**, while demonstrating my ability to design clean interfaces and implement scalable backend architectures.

🔗 [**View the live portfolio here**](https://marcos-antonio-portfolio.vercel.app/)

## Technologies

- [Next.js (App Router)](https://nextjs.org/) – A React framework that enables server-side rendering and static site generation.
- [shadcn/ui](https://ui.shadcn.com/) – A collection of reusable UI components built with Tailwind CSS.
- [React](https://react.dev/) – A JavaScript library for building dynamic and interactive user interfaces.
- [Tailwind CSS](https://tailwindcss.com/) – A utility-first CSS framework for building responsive and modern interfaces.
- [TypeScript](https://www.typescriptlang.org/) – A typed superset of JavaScript that improves code safety and maintainability.
- [GitHub Pages](https://pages.github.com/) – Free hosting for static websites directly from GitHub repositories.

## Project Content

This project was structured with three core objectives:

- Present my professional and personal development work in an organized and visually appealing way
- Demonstrate my technical skills, problem-solving approach, and full-stack knowledge
- Offer an intuitive and accessible space for recruiters, collaborators, and visitors to explore my work

## Prototyping

This project was fully prototyped in [Figma](https://www.figma.com/), where the visual structure, layout, and interaction flow were designed before development.  
The current version showcased here represents the **second iteration (V2)** of the design.

You can view both **V1** and **V2** of the prototype through the link below:

[**Click here to view the Figma prototype**](https://www.figma.com/design/QIBvUltNYJF4wyk3jvCjio/Portf%C3%B3lio?node-id=2026-2&t=l6vVjuBrQzyESSbK-1)

## Running the Project

Want to run the project locally? Follow the steps below:

```bash
# Clone the repository (example using SSH)
git clone git@github.com:MarcosAntonio15243/Portfolio.git

# Navigate to the folder
cd Portfolio

# Install dependencies
npm install

# Create .env.local with the variables listed in "Content Management"

# Start the development server
npm run dev
```

## Content Management

Projects, experiences and site texts live in [Sanity](https://www.sanity.io/) and are edited at `/studio` (login required, restricted to the project members). Published changes reach the site within seconds, without a new deploy.

Environment variables (`.env.local` locally, Project Settings on Vercel):

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=<project id>
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_REVALIDATE_SECRET=<random string shared with the webhook>
```

Setup checklist:

- Sanity manage -> API -> CORS origins: add the production domain and `http://localhost:3000` (allow credentials)
- Sanity manage -> API -> Webhooks: URL `https://<domain>/api/revalidate`, trigger on create, update and delete, filter `_type in ["project", "experience", "technology", "siteSettings"]`, projection `{_type}`, same secret as `SANITY_REVALIDATE_SECRET`
- GitHub -> Settings -> Secrets and variables -> Actions -> Variables: `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`, used by the CI build
- A project can have several GitHub repositories (for example Front-end and Back-end); they appear as tabs on the project page and the first one is the main repository

## Project Landings

A project can have its own landing page, deployed separately (for example `https://padstatus.vercel.app`) and served on this site at `/<slug>`. Fill the project's **Landing URL** in the Studio: `src/proxy.ts` reads it from Sanity (cached for a minute) and rewrites `/<slug>` and `/<slug>/*` to that deployment, so a new landing goes live without a new deploy. The project page then shows a "Landing page" link. A slug without a landing shows a "no landing yet" page with suggestions of other projects.

The landing must answer its home page at its root and keep its assets under a folder named after the slug (`/<slug>/...`), so the same paths work on its own domain and through this site.

## Discoverability

The site exposes metadata, share images, a sitemap, `robots.txt`, structured data (JSON-LD) and plain text files for AI assistants (`/llms.txt` and `/llms-full.txt`). Everything is generated from the Sanity content, so a new project appears in the sitemap and in the text files without code changes.

Optional environment variables:

- `NEXT_PUBLIC_SITE_URL`: canonical address of the site (default `https://marcos-antonio-portfolio.vercel.app`). Change it on Vercel when the site moves to a custom domain.
- `GOOGLE_SITE_VERIFICATION`: verification token for Google Search Console.

In the Studio, the "SEO description" field in Site settings controls the description shown by search engines and in link previews for the home page. Each project uses its summary (or its GitHub description when the summary is empty).

## Contributing

Contributions, suggestions, and discussions are always welcome!

If you’d like to propose an improvement, report an issue, or open a pull request, feel free to do so. Any form of feedback that helps enhance this project is greatly appreciated.

## Author

Developed by [Marcos Antonio](https://github.com/MarcosAntonio15243).

- 💻 Full-stack developer dedicated to building complete solutions that combine modern, functional user interfaces with robust backend architectures.
- 📚 Passionate about continuous learning, clean architecture, and delivering high-quality software.
- 🚀 Always open to feedback, collaborations, and new opportunities.
- 📫 Feel free to connect with me on [LinkedIn](https://www.linkedin.com/in/marcos-antonio-18059b234) or check out more of my projects here on GitHub.