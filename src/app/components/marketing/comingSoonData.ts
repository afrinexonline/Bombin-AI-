/*
 * The Resources pages that are coming soon (Step 5D-1): title, icon and one-line promise.
 * Plain data (no "use client") so the server routes can read it too.
 */
import { BookOpen, Building2, LifeBuoy, Lightbulb, Newspaper, Trophy, Users } from "lucide-react";

export const COMING_SOON = {
  "how-to-guides": { icon: BookOpen, title: "How To Guides", promise: "Simple step-by-step guides to set up your AI assistant, write replies that sell and grow on every app." },
  "help-center": { icon: LifeBuoy, title: "Help Center", promise: "Quick answers about setup, plans and your AI assistant, all in one place." },
  "get-inspired": { icon: Lightbulb, title: "Get Inspired", promise: "Ideas, chat scripts and real-world examples to turn more conversations into sales." },
  blog: { icon: Newspaper, title: "Blog", promise: "News, tips and stories about AI selling, social commerce and growing an online business." },
  community: { icon: Users, title: "Community", promise: "A place to meet other vendors and creators, swap ideas and grow together with AI." },
  "success-stories": { icon: Trophy, title: "Success Stories", promise: "Real results from real businesses using Bombin, shared as soon as our early-access users are ready to tell their stories." },
  company: { icon: Building2, title: "Company", promise: "Our team, our story and how we work, all in one place. Until then, read our About page and Manifesto." },
} as const;

export type ComingSoonSlug = keyof typeof COMING_SOON;
