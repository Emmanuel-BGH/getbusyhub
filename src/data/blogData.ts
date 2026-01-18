export interface BlogPost {
  id: number;
  slug: string;
  image: string;
  categories: string[];
  title: string;
  excerpt: string;
  author: string;
  date: string;
  categoryId: string;
  featured?: boolean;
}

export const blogCategories = [
  { id: "all", name: "All Posts" },
  { id: "content-creation", name: "Content Creation" },
  { id: "machine-intelligence", name: "Machine Intelligence" },
  { id: "web-development", name: "Web Development" },
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "revolution-in-content-creation",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
    categories: ["Content Creation", "AI"],
    title: "Revolution in Content Creation and Communication",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
    author: "Alex Demo",
    date: "25 Mar, 2025",
    categoryId: "content-creation",
    featured: true,
  },
  {
    id: 2,
    slug: "ai-coding-tools-empower-coders",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
    categories: ["Machine Intelligence", "Development"],
    title: "How AI Coding Tools Empower Coders",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
    author: "Hendary Jonson",
    date: "12 Feb, 2025",
    categoryId: "machine-intelligence",
    featured: true,
  },
  {
    id: 3,
    slug: "future-of-software-development",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80",
    categories: ["Web Development"],
    title: "The Future of Software Development",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
    author: "Piter Mecraow",
    date: "10 Jan, 2025",
    categoryId: "web-development",
    featured: false,
  },
  {
    id: 4,
    slug: "revolution-in-content-creation",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
    categories: ["Content Creation"],
    title: "Revolution in Content Creation and Communication",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipisc elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
    author: "Alex Demo",
    date: "25 Mar, 2025",
    categoryId: "content-creation",
    featured: false,
  },
  {
    id: 5,
    slug: "ai-coding-tools-empower-coders",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
    categories: ["Machine Intelligence", "Development"],
    title: "How AI Coding Tools Empower Developers",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipisc elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
    author: "Hendary Jonson",
    date: "12 Feb, 2025",
    categoryId: "machine-intelligence",
    featured: false,
  },
  {
    id: 6,
    slug: "future-of-software-development",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80",
    categories: ["Web Development"],
    title: "The Future of Software Development",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipisc elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
    author: "Piter Mecraow",
    date: "10 Jan, 2025",
    categoryId: "web-development",
    featured: false,
  },
];
