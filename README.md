<div align="center">
  <br />
  <h1>Talif Pathan's Portfolio</h1>
  <br />

  <div>
    <img src="https://img.shields.io/badge/-Next_JS-black?style=for-the-badge&logoColor=white&logo=nextdotjs&color=000000" alt="nextdotjs" />
    <img src="https://img.shields.io/badge/-React_JS-black?style=for-the-badge&logoColor=white&logo=react&color=61DAFB" alt="react" />
    <img src="https://img.shields.io/badge/-Tailwind_CSS-black?style=for-the-badge&logoColor=white&logo=tailwindcss&color=06B6D4" alt="tailwindcss" />
    <img src="https://img.shields.io/badge/-TypeScript-black?style=for-the-badge&logoColor=white&logo=typescript&color=3178C6" alt="typescript" />
    <img src="https://img.shields.io/badge/-Three_JS-black?style=for-the-badge&logoColor=white&logo=threedotjs&color=000000" alt="three.js" />
    <img src="https://img.shields.io/badge/-Framer-black?style=for-the-badge&logoColor=white&logo=framer&color=0055FF" alt="framer" />
  </div>

  <h3 align="center">Full-Stack Software Engineer Portfolio</h3>

   <div align="center">
     Showcasing real-time systems, AWS cloud solutions, and scalable distributed applications
    </div>
</div>

## 📋 <a name="table">Table of Contents</a>

1. 🤖 [Introduction](#introduction)
2. ⚙️ [Tech Stack](#tech-stack)
3. 🔋 [Features](#features)
4. 🤸 [Quick Start](#quick-start)
5. 🕸️ [Snippets](#snippets)
6. 🚀 [Projects](#projects)

## <a name="introduction">🤖 Introduction</a>

A modern, interactive portfolio built with Next.js, Three.js, and Framer Motion, showcasing my journey as a full-stack software engineer. This portfolio demonstrates expertise in building production-ready applications with a focus on performance, scalability, and user experience.

Currently pursuing MS in Computer Science at Northeastern University (GPA: 3.889) with nearly four years of professional experience at Capgemini, where I progressed from Software Engineer to Associate Consultant.

## <a name="tech-stack">⚙️ Tech Stack</a>

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **3D Graphics:** Three.js
- **Language:** TypeScript
- **UI Components:** Aceternity UI, Shadcn UI

## <a name="features">🔋 Features</a>

👉 **Hero Section**: Dynamic introduction with spotlight effects and animated background

👉 **Bento Grid Layout**: Modern grid showcasing professional information and skills using cutting-edge CSS techniques

👉 **Interactive 3D Elements**: GitHub-style globe and card hover effects adding depth and engagement

👉 **Featured Projects**: Showcase of real-time chat application (Discord Clone) and collaborative editor (Google Docs-style)

👉 **Professional Experience**: Timeline highlighting progression from Software Engineer to Associate Consultant at Capgemini

👉 **Testimonials**: Scrolling recommendations from industry leaders and professors

👉 **Tech Stack Display**: Interactive visualization of technologies and tools

👉 **Responsive Design**: Seamless experience across all devices and screen sizes

👉 **Contact Section**: Easy ways to connect and collaborate

and many more, including clean code architecture and reusability

## <a name="quick-start">🤸 Quick Start</a>

Follow these steps to set up the project locally on your machine.

**Prerequisites**

Make sure you have the following installed on your machine:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/en)
- [npm](https://www.npmjs.com/) (Node Package Manager)

**Cloning the Repository**

```bash
git clone https://github.com/Talif787/portfolio.git
cd portfolio
```

**Installation**

Install the project dependencies using npm:

```bash
npm install
```

**Running the Project**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the project.

## <a name="snippets">🕸️ Snippets</a>

<details>
<summary><code>data/index.ts</code></summary>

```typescript
export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title:
      "I build production-ready applications with a focus on performance and user experience",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly expand",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Currently diving deep into distributed systems and ML engineering",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to build something scalable together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Full-Stack Real-Time Chat Application (Discord Clone)",
    des: "Real-time chat platform supporting 100+ concurrent users with instant messaging, file uploads, 1:1 video calls, and role-based member management.",
    img: "/p1.svg",
    iconLists: [
      "/nextjs-icon.svg",
      "/reactjs-icon.svg",
      "/tailwindcss-icon.svg",
      "/socketio-icon.svg",
      "/prisma-icon.svg",
      "/mysql-icon.svg",
    ],
    link: "https://discord-clone-production-0af1.up.railway.app/sign-in",
  },
  {
    id: 2,
    title: "Google Docs–Style Real-Time Collaborative Editor",
    des: "Full-stack collaborative editor with sub-second synchronization, live cursor tracking, comments, mentions, and multi-format exports (PDF/HTML/TXT/JSON).",
    img: "/p2.svg",
    iconLists: [
      "/nextjs-icon.svg",
      "/reactjs-icon.svg",
      "/tailwindcss-icon.svg",
      "/ts-logo-128.svg",
      "/convex-logo.svg",
    ],
    link: "https://google-docs-clone-ivory.vercel.app/",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Associate Consultant - Capgemini",
    desc: "Automated end-to-end testing with Playwright and developed AI-powered tools using AWS Bedrock, reducing manual effort by 40% and accelerating information retrieval by 50%.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Senior Software Engineer - Capgemini",
    desc: "Integrated AWS IoT FleetWise for real-time CAN bus data collection and engineered scalable OTA update pipelines, reducing deployment downtime by 30%.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
  {
    id: 3,
    title: "Software Engineer - Capgemini",
    desc: "Developed interactive React.js modules and implemented real-time notification systems using AWS Lambda and Kinesis, enhancing monitoring efficiency by 20%.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 4,
    title: "Teaching Assistant - Northeastern University",
    desc: "Supporting CS 3200 Introduction to Databases, helping students with database concepts, SQL queries, and MySQL Workbench troubleshooting.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
];

export const testimonials = [
  {
    quote:
      "Talif's commitment to excellence, rapid learning, and unwavering pursuit of knowledge set him apart as an outstanding professional. His swift adaptation and integration of IoT FleetWise into our project garnered enthusiastic responses from the AWS team, who expressed interest in hiring him based on his exceptional work.",
    name: "Rahul Khandelwal",
    title: "Director at Capgemini India, Mumbai",
    linkedin: "https://www.linkedin.com/in/rkhandelwal1/",
  },
  {
    quote:
      "Talif consistently sets himself apart as an exceptionally self-motivated individual, demonstrating an exceptional acumen for problem-solving. He possesses an extraordinary aptitude for coding, as evidenced by his optimization of a very complex encryption technique.",
    name: "Prof. Bhavesh Panchal",
    title: "Assistant Professor at Rajiv Gandhi Institute of Technology",
    linkedin: "https://www.linkedin.com/in/bhavesh-panchal/",
  },
  {
    quote:
      "Talif's journey has been a testament to his relentless pursuit of excellence and unwavering innovation. His work on the MongoDB integration was pivotal, and the MongoDB team praised his coding during the demo call. His exceptional contributions were recognized with the Xtra Mile and The Super Team Awards.",
    name: "Abhra Prakash Deb",
    title: "Senior Manager at Capgemini India, Bangalore",
    linkedin: "https://www.linkedin.com/in/abhra-deb/",
  },
  {
    quote:
      "Talif's pivotal role in developing our Blockchain Technology-based E-voting System demonstrated his uncanny ability to navigate complex challenges. Our research paper based on this project was published and presented at the First International Conference on Automation, Computing, and Communication.",
    name: "Prof. Priya Parate",
    title: "Assistant Professor at Rajiv Gandhi Institute of Technology",
    linkedin: "https://www.linkedin.com/in/priya-parate/",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/Talif787",
  },
  {
    id: 2,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/talif-pathan",
  },
];
```

</details>

<details>
<summary><code>tailwind.config.ts</code></summary>

```typescript
import type { Config } from "tailwindcss";

const svgToDataUri = require("mini-svg-data-uri");

const colors = require("tailwindcss/colors");
const {
  default: flattenColorPalette,
} = require("tailwindcss/lib/util/flattenColorPalette");

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        black: {
          DEFAULT: "#000",
          100: "#000319",
          200: "rgba(17, 25, 40, 0.75)",
          300: "rgba(255, 255, 255, 0.125)",
        },
        white: {
          DEFAULT: "#FFF",
          100: "#BEC1DD",
          200: "#C1C2D3",
        },
        blue: {
          "100": "#E4ECFF",
        },
        purple: "#CBACF9",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        spotlight: {
          "0%": {
            opacity: "0",
            transform: "translate(-72%, -62%) scale(0.5)",
          },
          "100%": {
            opacity: "1",
            transform: "translate(-50%,-40%) scale(1)",
          },
        },
        shimmer: {
          from: {
            backgroundPosition: "0 0",
          },
          to: {
            backgroundPosition: "-200% 0",
          },
        },
        moveHorizontal: {
          "0%": {
            transform: "translateX(-50%) translateY(-10%)",
          },
          "50%": {
            transform: "translateX(50%) translateY(10%)",
          },
          "100%": {
            transform: "translateX(-50%) translateY(-10%)",
          },
        },
        moveInCircle: {
          "0%": {
            transform: "rotate(0deg)",
          },
          "50%": {
            transform: "rotate(180deg)",
          },
          "100%": {
            transform: "rotate(360deg)",
          },
        },
        moveVertical: {
          "0%": {
            transform: "translateY(-50%)",
          },
          "50%": {
            transform: "translateY(50%)",
          },
          "100%": {
            transform: "translateY(-50%)",
          },
        },
        scroll: {
          to: {
            transform: "translate(calc(-50% - 0.5rem))",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        spotlight: "spotlight 2s ease .75s 1 forwards",
        shimmer: "shimmer 2s linear infinite",
        first: "moveVertical 30s ease infinite",
        second: "moveInCircle 20s reverse infinite",
        third: "moveInCircle 40s linear infinite",
        fourth: "moveHorizontal 40s ease infinite",
        fifth: "moveInCircle 20s ease infinite",
        scroll:
          "scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    addVariablesForColors,
    function ({ matchUtilities, theme }: any) {
      matchUtilities(
        {
          "bg-grid": (value: any) => ({
            backgroundImage: `url("${svgToDataUri(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="100" height="100" fill="none" stroke="${value}"><path d="M0 .5H31.5V32"/></svg>`
            )}")`,
          }),
          "bg-grid-small": (value: any) => ({
            backgroundImage: `url("${svgToDataUri(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="8" height="8" fill="none" stroke="${value}"><path d="M0 .5H31.5V32"/></svg>`
            )}")`,
          }),
          "bg-dot": (value: any) => ({
            backgroundImage: `url("${svgToDataUri(
              `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="16" height="16" fill="none"><circle fill="${value}" id="pattern-circle" cx="10" cy="10" r="1.6257413380501518"></circle></svg>`
            )}")`,
          }),
        },
        { values: flattenColorPalette(theme("backgroundColor")), type: "color" }
      );
    },
  ],
} satisfies Config;

function addVariablesForColors({ addBase, theme }: any) {
  let allColors = flattenColorPalette(theme("colors"));
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}

export default config;
```

</details>

</details>

<details>
<summary><code>globals.css</code></summary>

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 240 10% 3.9%;

    --card: 0 0% 100%;
    --card-foreground: 240 10% 3.9%;

    --popover: 0 0% 100%;
    --popover-foreground: 240 10% 3.9%;

    --primary: 240 5.9% 10%;
    --primary-foreground: 0 0% 98%;

    --secondary: 240 4.8% 95.9%;
    --secondary-foreground: 240 5.9% 10%;

    --muted: 240 4.8% 95.9%;
    --muted-foreground: 240 3.8% 46.1%;

    --accent: 240 4.8% 95.9%;
    --accent-foreground: 240 5.9% 10%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;

    --border: 240 5.9% 90%;
    --input: 240 5.9% 90%;
    --ring: 240 10% 3.9%;

    --radius: 0.5rem;
  }

  .dark {
    --background: 240 10% 3.9%;
    --foreground: 0 0% 98%;

    --card: 240 10% 3.9%;
    --card-foreground: 0 0% 98%;

    --popover: 240 10% 3.9%;
    --popover-foreground: 0 0% 98%;

    --primary: 0 0% 98%;
    --primary-foreground: 240 5.9% 10%;

    --secondary: 240 3.7% 15.9%;
    --secondary-foreground: 0 0% 98%;

    --muted: 240 3.7% 15.9%;
    --muted-foreground: 240 5% 64.9%;

    --accent: 240 3.7% 15.9%;
    --accent-foreground: 0 0% 98%;

    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;

    --border: 240 3.7% 15.9%;
    --input: 240 3.7% 15.9%;
    --ring: 240 4.9% 83.9%;
  }
}

@layer base {
  * {
    @apply border-border !scroll-smooth;
  }
  body {
    @apply bg-background text-foreground;
  }
  button {
    @apply active:outline-none;
  }
}

@layer utilities {
  .heading {
    @apply font-bold text-4xl md:text-5xl text-center;
  }

  .black-gradient {
    background: linear-gradient(90deg, #161a31 0%, #06091f 100%);
  }
}
```

</details>

<details>
<summary><code>Linear Gradient</code></summary>

```js
style={{
        //   add these two
        //   you can generate the color from here https://cssgradient.io/
        background: "rgb(4,7,29)",
        backgroundColor:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
```

</details>

## <a name="projects">🚀 Featured Projects</a>

### Discord Clone

A full-stack real-time chat platform built with Next.js 13, React, Socket.io, and MySQL, supporting 100+ concurrent users with instant messaging, file uploads, video calls, and role-based management.

**Live Demo:** [Discord Clone](https://discord-clone-production-0af1.up.railway.app/sign-in)

### Google Docs Collaborative Editor

Real-time collaborative editor built with Next.js 15 featuring sub-second synchronization, live cursor tracking, comments, mentions, and multi-format exports.

**Live Demo:** [Collaborative Editor](https://google-docs-clone-ivory.vercel.app/)

## 📫 Contact

- **Email:** talifpathan13@gmail.com | pathan.t@northeastern.edu
- **LinkedIn:** [linkedin.com/in/talif-pathan](https://linkedin.com/in/talif-pathan)
- **GitHub:** [github.com/Talif787](https://github.com/Talif787)

## 📄 Certifications

- AWS Certified Solutions Architect – Associate (2023–2026)
- AWS Certified Cloud Practitioner (2022–2026)

## 🏆 Awards

- XTRAMILE Award (2023) - Capgemini
- The SUPER TEAM Award (2023) - Capgemini

---

**Currently seeking Spring/Summer 2026 software engineering co-op opportunities!**
