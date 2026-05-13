"use client";

import Image from "next/image";
import { useState } from "react";

interface Item {
  title: string;
  image: string;
  price?: string;
}

const skills = [
  "Next.js (Advanced Web Apps)",
  "React.js (Component Based UI)",
  "TypeScript (Type Safe Code)",
  "Tailwind CSS (Modern Styling)",
  "JavaScript (Core Programming)",
  "HTML5 (Structure Building)",
  "CSS3 (Design & Layout)",
  "AI Automation (Smart Workflows)",
  "Prompt Engineering (AI Communication)",
  "n8n (Automation Tool)",
  "Canva Designing (Creative Graphics)",
  "UI/UX Design (User Experience)",
  "Responsive Design (All Devices)",
  "Firebase (Backend Services)",
  "GitHub (Version Control)",
  "Web Development (Full Stack Basics)",
];

const projects = [
  { title: "Ecommerce Website", image: "/ec.jpg", price: "$120" },
  { title: "Blog Platform", image: "/blog.jpg", price: "$90" },
  { title: "Medical System", image: "/me.jpg", price: "$150" },
  { title: "Portfolio Website", image: "/po.jpg", price: "$80" },
  { title: "School Website", image: "/sc.jpg", price: "$130" },
  { title: "AI Dashboard", image: "/da.jpg", price: "$110" },
];

const blogs = [
  { title: "AI Learning Blog", image: "/ai1.jpg" },
  { title: "Web Tips Blog", image: "/b2.jpg" },
  { title: "Student Guide Blog", image: "/b3.jpg" },
];

const products: Item[] = [
  { title: "AI Tool", image: "/web1.jpg", price: "$25" },
  { title: "Web Template", image: "/web.jpg", price: "$30" },
  { title: "Dashboard UI", image: "/web4.jpg", price: "$35" },
  { title: "Mobile App UI", image: "/web5.jpg", price: "$40" },
  { title: "Admin Panel", image: "/web6.jpg", price: "$50" },
  { title: "Ecommerce UI", image: "/web7.jpg", price: "$45" },
];

export default function Home() {

  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (item: Item) => {
    setCart((prev) => [...prev, item]);
    alert(`${item.title} added to cart 🛒`);
  };

  return (
    <main className="bg-pink-50 text-gray-800 overflow-x-hidden">

      {/* NAVBAR */}
      <header className="fixed top-0 w-full bg-white shadow z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold text-purple-700">
            Samra ji Portfolio
          </h1>

          <nav className="hidden md:flex gap-6 font-semibold text-gray-700">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#blogs">Blogs</a>
            <a href="#products">Products</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>
      {/* HOME (UPGRADED & UNIQUE HERO SECTION) */}
<section
  id="home"
  className="min-h-screen flex items-center pt-28 px-6 bg-gradient-to-br from-purple-200 via-pink-100 to-orange-100 relative overflow-hidden"
>

  {/* floating background shapes */}
  <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full blur-3xl opacity-40"></div>
  <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-400 rounded-full blur-3xl opacity-30"></div>

  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center z-10">

    {/* LEFT TEXT */}
    <div className="space-y-6">

      <p className="text-pink-700 font-bold text-lg tracking-wide animate-pulse">
        🌸 Welcome to my Creative Universe
      </p>

      <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-purple-900">
        Hi, I’m <span className="text-pink-600">Samra ji</span> 👩‍💻
      </h1>

      <p className="text-gray-700 text-lg leading-8">
        I build modern websites using <b>Next.js</b>, <b>Tailwind CSS</b> and AI tools.
        I love creating beautiful UI, smart systems and digital experiences ✨
      </p>

      <div className="flex gap-4 flex-wrap">

        <a
          href="#projects"
          className="bg-purple-700 text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
        >
          🚀 Explore Work
        </a>

        <a
          href="#contact"
          className="border-2 border-purple-700 text-purple-800 px-6 py-3 rounded-full hover:bg-purple-700 hover:text-white transition"
        >
          📩 Contact Me
        </a>

      </div>

    </div>

    {/* RIGHT PROFILE CARD */}
    <div className="flex justify-center">

      <div className="relative bg-white p-10 rounded-[40px] shadow-2xl text-center border-4 border-pink-200">

        {/* decorative icons */}
        <div className="absolute top-3 left-4 text-3xl">✨</div>
        <div className="absolute bottom-3 right-4 text-3xl">🦋</div>

        {/* image */}
        <Image
          src="/i.jpg"
          alt="profile"
          width={350}
          height={350}
          className="rounded-full border-4 border-purple-400 shadow-lg object-cover w-[300px] h-[300px] mx-auto"
        />

        <h2 className="text-3xl font-bold text-purple-700 mt-4">
          Samra ji
        </h2>

        <p className="text-gray-600 mt-1">
          Web Developer • AI Learner • UI Creator ✨
        </p>

        {/* small badge */}
        <div className="mt-4 inline-block bg-pink-100 text-pink-700 px-4 py-1 rounded-full text-sm font-semibold">
          Available for Freelance 💼
        </div>

      </div>

    </div>

  </div>
</section>

      {/* ABOUT (IMAGES RESTORED) */}
      <section id="about" className="py-24 px-6 bg-white text-center">
        <h2 className="text-5xl font-bold text-purple-700 mb-6">
          About Me
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600 mb-12">
          I am Samra ji — learning Web Development & AI ✨
          :

💡 I love transforming ideas into real digital experiences that people can use, learn from, and enjoy.
🚀 My vision is to grow as an AI Developer and build smart, future-ready solutions that make life easier and more creative ✨
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

          <div className="bg-pink-50 rounded-2xl shadow-xl overflow-hidden">
            <Image
              src="/e.jpg"
              alt="education"
              width={600}
              height={300}
              className="w-full h-72 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-purple-700">Education</h3>
              <p>FSc Pre-Medical student with teaching experience.</p>
            </div>
          </div>

          <div className="bg-purple-50 rounded-2xl shadow-xl overflow-hidden">
            <Image
              src="/d.jpg"
              alt="development"
              width={600}
              height={300}
              className="w-full h-72 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-pink-600">Development</h3>
              <p>Learning Next.js, Tailwind CSS and AI tools.</p>
            </div>
          </div>

        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 px-6 bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100">
        <h2 className="text-5xl font-bold text-center text-purple-700 mb-12">
          My Skills ✨
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {skills.map((s, i) => (
            <div key={i} className="p-6 rounded-3xl text-white bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700">
              {s}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 bg-white text-center">
        <h2 className="text-5xl font-bold text-purple-700 mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((p, i) => (
            <div key={i} className="bg-pink-50 p-6 rounded-2xl shadow-xl">

              <Image src={p.image} width={500} height={300} alt={p.title} className="w-full h-64 object-cover rounded-xl" />

              <h3 className="font-bold mt-3">{p.title}</h3>
              <p className="text-pink-600 font-bold">{p.price}</p>

              <button
                onClick={() => addToCart(p)}
                className="mt-4 bg-purple-700 text-white px-4 py-2 rounded-full"
              >
                Add To Cart
              </button>

            </div>
          ))}
        </div>
      </section>

      {/* BLOGS */}
      <section id="blogs" className="py-24 px-6 text-center bg-gradient-to-br from-pink-100 via-purple-100 to-yellow-100">
        <h2 className="text-5xl font-bold text-pink-600 mb-12">
          Blogs
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {blogs.map((b, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-xl">

              <Image src={b.image} width={500} height={300} alt={b.title} className="w-full h-64 object-cover rounded-xl" />

              <h3 className="mt-3 font-bold">{b.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="py-24 px-6 text-center bg-gradient-to-r from-purple-200 via-pink-200 to-orange-100">
        <h2 className="text-5xl font-bold text-purple-700 mb-12">
          Products
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((p, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-xl">

              <Image src={p.image} width={500} height={300} alt={p.title} className="w-full h-64 object-cover rounded-xl" />

              <h3 className="font-bold mt-3">{p.title}</h3>
              <p className="text-purple-700 font-bold">{p.price}</p>

              <button
                onClick={() => addToCart(p)}
                className="mt-4 bg-pink-600 text-white px-4 py-2 rounded-full"
              >
                Add To Cart
              </button>

            </div>
          ))}
        </div>
      </section>

      {/* CART */}
      <div className="fixed bottom-0 left-0 w-full bg-black text-white text-center p-4">
        🛒 Cart Items: {cart.length}
      </div>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-r from-purple-700 via-pink-600 to-orange-500 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

          <div>
            <h2 className="text-4xl font-bold mb-4">Contact Me</h2>
            <p>Name: Samra ji</p>
            <p>Email: samramanak52@gmail.com</p>
            <p>Skills: Web Dev, AI, UI/UX next.js , tailwind css , typescript etc </p>
          </div>

          <div className="bg-white text-black p-8 rounded-2xl">
            <input placeholder="Name" className="w-full p-3 border mb-3 rounded-xl" />
            <input placeholder="Email" className="w-full p-3 border mb-3 rounded-xl" />
            <textarea placeholder="Message" className="w-full p-3 border mb-3 rounded-xl h-32"></textarea>
            <button className="w-full bg-purple-700 text-white py-3 rounded-xl">
              Send
            </button>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-5">
        © 2026 Samra Portfolio
      </footer>

    </main>
  );
}