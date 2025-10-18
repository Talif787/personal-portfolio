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
    img: "/p1.svg", // Update with your actual image path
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

export const testimonials = [
  {
    quote:
      "Talif's commitment to excellence, rapid learning, and unwavering pursuit of knowledge set him apart as an outstanding professional. His swift adaptation and integration of IoT FleetWise into our project garnered enthusiastic responses from the AWS team, who expressed interest in hiring him based on his exceptional work. His architecture for the Generative AI for Software Engineering project showcased high competence and garnered significant praise.",
    name: "Rahul Khandelwal",
    title: "Director at Capgemini India, Mumbai",
    linkedin: "https://www.linkedin.com/in/rkhandelwal1/",
  },
  {
    quote:
      "Talif consistently sets himself apart as an exceptionally self-motivated individual, demonstrating an exceptional acumen for problem-solving. He possesses an extraordinary aptitude for coding, as evidenced by his optimization of a very complex encryption technique. His meticulous attention to assignments, consistently punctual submissions, and achievement of superlative grades are a testament to his profound comprehension and steadfast dedication to excellence.",
    name: "Prof. Bhavesh Panchal",
    title: "Assistant Professor at Rajiv Gandhi Institute of Technology",
    linkedin: "https://www.linkedin.com/in/bhavesh-panchal/",
  },
  {
    quote:
      "Talif's journey has been a testament to his relentless pursuit of excellence and unwavering innovation. His remarkable adaptability was evident when he rapidly absorbed Python fundamentals and built numerous backend services. His work on the MongoDB integration was pivotal, and the MongoDB team praised his coding during the demo call. His exceptional contributions were recognized with the Xtra Mile and The Super Team Awards.",
    name: "Abhra Prakash Deb",
    title: "Senior Manager at Capgemini India, Bangalore",
    linkedin: "https://www.linkedin.com/in/abhra-deb/",
  },
  {
    quote:
      "Talif's pivotal role in developing our Blockchain Technology-based E-voting System demonstrated his uncanny ability to navigate complex challenges. Our research paper based on this project was published and presented at the First International Conference on Automation, Computing, and Communication. His coding practices were efficient and well-structured, reflecting a profound understanding of software engineering principles while displaying remarkable teamwork skills.",
    name: "Prof. Priya Parate",
    title: "Assistant Professor at Rajiv Gandhi Institute of Technology",
    linkedin: "https://www.linkedin.com/in/priya-parate/",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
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
