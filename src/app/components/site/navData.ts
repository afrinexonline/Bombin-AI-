/*
 * Everything the top bar menus and the footer list (Step 5D-1). One place to edit.
 * Page addresses under /services/... stay the same even though the menu says "Products".
 */
import type { ComponentType } from "react";
import {
  BookOpen,
  Building2,
  Flame,
  Globe,
  Info,
  LifeBuoy,
  Lightbulb,
  Mail,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Newspaper,
  Send,
  Share2,
  ShoppingBag,
  Sparkles,
  Trophy,
  UserPlus,
  Users,
} from "lucide-react";
import { Dove } from "../icons/DoveIcons";
import { InstagramIcon, MessengerIcon, TikTokIcon } from "./SocialIcons";
import type { WaitlistChoice } from "../../lib/waitlist";

export type NavIcon = ComponentType<{ className?: string }>;

export interface NavLink {
  label: string;
  description: string;
  icon: NavIcon;
  href?: string;
  soon?: boolean;
  /** Coming-soon products open the waitlist pop-up with this ticked. */
  waitlist?: WaitlistChoice;
}

export const PRODUCTS: NavLink[] = [
  { label: "WhatsApp AI Assistant", description: "Your 24/7 AI salesperson on WhatsApp.", icon: MessageCircle, href: "/services/whatsapp-ai-assistant" },
  { label: "Instagram DMs & Comments", description: "AI replies to DMs and comments.", icon: InstagramIcon, soon: true, waitlist: "instagram" },
  { label: "TikTok", description: "Turn TikTok interest into sales.", icon: TikTokIcon, soon: true, waitlist: "tiktok" },
  { label: "Messenger", description: "AI answers your Facebook Messenger chats.", icon: MessengerIcon, soon: true, waitlist: "messenger" },
  { label: "Website Development", description: "Fast, beautiful websites that sell.", icon: Globe, href: "/services/website-development" },
  { label: "AI Marketing", description: "Content, SEO and ads that bring buyers.", icon: Megaphone, href: "/services/ai-marketing" },
  { label: "AI Automation", description: "AI agents that do the busywork.", icon: Dove, href: "/services/ai-automation" },
];

export const SOLUTIONS_BY_TYPE: NavLink[] = [
  { label: "for Creators", description: "Turn followers into paying fans.", icon: Sparkles, href: "/solutions/creators" },
  { label: "for eCommerce", description: "Answer, persuade and close every order.", icon: ShoppingBag, href: "/solutions/ecommerce" },
  { label: "for SM marketers", description: "Run more pages with less typing.", icon: Share2, href: "/solutions/social-media-marketers" },
  { label: "for Agencies", description: "Deliver AI sales results to every client.", icon: Building2, href: "/solutions/agencies" },
];

export const SOLUTIONS_USE_CASES: NavLink[] = [
  { label: "Collect Emails", description: "Grow your list from every chat.", icon: Mail, href: "/solutions/collect-emails", soon: true },
  { label: "Request to Follow", description: "Turn chatters into followers.", icon: UserPlus, href: "/solutions/request-to-follow", soon: true },
  { label: "Respond to Comments", description: "Reply to every comment in seconds.", icon: MessagesSquare, href: "/solutions/respond-to-comments", soon: true },
  { label: "Follow to DM", description: "Welcome each new follower in DMs.", icon: Send, href: "/solutions/follow-to-dm", soon: true },
  { label: "Sale closer", description: "AI that closes deals on WhatsApp.", icon: Dove, href: "/solutions/sale-closer" },
];

export const RESOURCES: NavLink[] = [
  { label: "How To Guides", description: "Step-by-step guides to sell more.", icon: BookOpen, href: "/resources/how-to-guides" },
  { label: "Help Center", description: "Quick answers to common questions.", icon: LifeBuoy, href: "/resources/help-center" },
  { label: "Get Inspired", description: "Ideas for chats that convert.", icon: Lightbulb, href: "/resources/get-inspired" },
  { label: "Blog", description: "News and tips on AI selling.", icon: Newspaper, href: "/resources/blog" },
  { label: "Community", description: "Meet vendors growing with AI.", icon: Users, href: "/resources/community" },
  { label: "Success Stories", description: "Real wins from real businesses.", icon: Trophy, href: "/resources/success-stories" },
  { label: "Company", description: "The team and work behind Bombin.", icon: Building2, href: "/company" },
  { label: "About", description: "Who we are and why we build.", icon: Info, href: "/about" },
  { label: "Manifesto", description: "What we believe about selling.", icon: Flame, href: "/manifesto" },
];

export const WHATSAPP_CHAT_URL = "https://wa.me/2349064626982";
