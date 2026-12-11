/*
 * Content for the 9 Solutions pages (Step 5D-1). One entry per page.
 * Honest by design: WhatsApp AI Assistant = live in early access; Instagram, TikTok and
 * Messenger = "Coming soon"; Website Development, AI Marketing, AI Automation = services
 * you can price and order today. No testimonials, client names or invented numbers.
 * Sample figures inside the little flow pictures are illustrations (see CLAUDE.md rule 8).
 */
import type { ComponentType, ReactNode } from "react";
import {
  BellRing,
  BookOpenCheck,
  Building2,
  Clock,
  Flame,
  Gift,
  Hand,
  Handshake,
  Inbox,
  Layers,
  ListChecks,
  Mail,
  MessageCircleQuestion,
  MessagesSquare,
  MousePointerClick,
  PartyPopper,
  Repeat,
  Send,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Target,
  TrendingUp,
  UserPlus,
  UserX,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { Dove } from "../icons/DoveIcons";
import { FlowBubble, FlowNote, type FlowStep } from "./FlowDemo";

type Icon = ComponentType<{ className?: string }>;
export type ProductKey = "whatsapp" | "instagram" | "tiktok" | "messenger" | "website" | "marketing" | "automation";

export interface Solution {
  slug: string;
  group: "type" | "usecase";
  icon: Icon;
  eyebrow: string;
  /** Headline: plain text before the glowing words, the glowing words, then the rest. */
  title: [string, string, string];
  sub: string;
  /** "live": WhatsApp sale closing works in early access. "soon": Instagram-based, waitlist. "mixed": business pages. */
  status: "live" | "soon" | "mixed";
  problemKicker: string;
  problemTitle: string;
  problems: { icon: Icon; title: string; text: string }[];
  stepsTitle: string;
  stepsSub: string;
  steps: { icon: Icon; title: string; text: string }[];
  flowLabel: string;
  flowSoon?: boolean;
  flow: FlowStep[];
  products: { key: ProductKey; why: string }[];
  /** Sale closer shows the live chat demo. */
  simulator?: boolean;
  ctaTitle: string;
  ctaText: string;
  meta: string;
}

const ai = (t: ReactNode) => <FlowBubble ai>{t}</FlowBubble>;
const them = (t: ReactNode) => <FlowBubble>{t}</FlowBubble>;
const note = (t: ReactNode) => <FlowNote>{t}</FlowNote>;

export const SOLUTIONS: Solution[] = [
  // ─────────────────────────── BY BUSINESS TYPE ───────────────────────────
  {
    slug: "creators",
    group: "type",
    icon: Sparkles,
    eyebrow: "For Creators",
    title: ["Your fans are talking. Let AI turn the talk into ", "income", "."],
    sub: "Bombin answers your DMs, shares your links and sells your products, courses and bookings in English or Pidgin, while you focus on creating.",
    status: "mixed",
    problemKicker: "The creator's inbox",
    problemTitle: "Fame is lovely. Unanswered DMs are not.",
    problems: [
      { icon: Repeat, title: "The same questions, all day", text: "“How much?”, “Where can I buy?”, “Do you do collabs?” You answer them again and again, every single day." },
      { icon: Clock, title: "Hot fans go cold", text: "Someone is ready to buy your merch or book you, but by the time you reply, the moment has passed." },
      { icon: Flame, title: "No time left to create", text: "Every hour spent typing replies is an hour you don't spend on the content that grows you." },
    ],
    stepsTitle: "Earn while you create",
    stepsSub: "Your AI sales assistant learns your offers and your voice, then works your inbox around the clock.",
    steps: [
      { icon: BookOpenCheck, title: "Teach it your offers", text: "Add your products, prices, links and booking rules, and pick your tone. Bombin learns to sound like you." },
      { icon: Zap, title: "It answers every fan", text: "On WhatsApp today, and on Instagram, TikTok and Messenger soon, it replies in seconds with the right price and link." },
      { icon: Wallet, title: "It sells and books", text: "It answers questions, holds your price and follows up until the fan pays or books a slot." },
      { icon: Hand, title: "You step in when it matters", text: "Big deals and special requests are passed straight to you, with the whole chat ready to read." },
    ],
    flowLabel: "A fan buys your e-book on WhatsApp",
    flow: [
      { app: "whatsapp", name: "Fan messages you", body: them("Hi! How much is your e-book? 📘") },
      { app: "bombin", name: "Bombin replies", body: ai("It's ₦7,500 😊 Here's your secure link to pay and download instantly.") },
      { app: "orders", name: "Sale recorded", body: note("E-book × 1, paid") },
    ],
    products: [
      { key: "whatsapp", why: "Your 24/7 sales rep for every fan who messages you." },
      { key: "instagram", why: "Replies to comments and DMs on your posts." },
      { key: "tiktok", why: "Turns TikTok interest into paying fans." },
      { key: "website", why: "A premium link-in-bio site or store that sells for you." },
      { key: "marketing", why: "Content ideas, captions and ads that bring new fans." },
    ],
    ctaTitle: "Let your DMs pay you",
    ctaText: "Join early access and set up your AI sales assistant on WhatsApp. We'll help you get started.",
    meta: "Bombin AI for creators: an AI sales assistant that answers fans, shares your links and sells your products 24/7 in English and Pidgin.",
  },
  {
    slug: "ecommerce",
    group: "type",
    icon: ShoppingBag,
    eyebrow: "For eCommerce",
    title: ["Every “How much?” answered. Every order ", "closed", "."],
    sub: "Customer go ask, Bombin go answer. It replies to buyers in seconds, handles “last price” with your rules and follows up until they pay.",
    status: "mixed",
    problemKicker: "Why online shops lose sales",
    problemTitle: "Customers no dey wait",
    problems: [
      { icon: Clock, title: "Slow replies lose sales", text: "Buyers message three shops at once. The first shop to reply clearly usually wins the order." },
      { icon: Tag, title: "“Last price” all day long", text: "Haggling eats your time, and when you're tired it eats your profit too." },
      { icon: UserX, title: "Quiet buyers forget", text: "Many buyers ask, go quiet and never come back, unless someone follows up at the right time." },
    ],
    stepsTitle: "Your AI salesperson, step by step",
    stepsSub: "Set it up once. It sells for you every hour of every day.",
    steps: [
      { icon: ListChecks, title: "Add your catalogue", text: "Products, prices, sizes, colours, delivery areas and fees: everything a buyer asks about." },
      { icon: Zap, title: "It replies in seconds", text: "Price, stock, delivery time and payment details, in clear English or easy Pidgin." },
      { icon: ShieldCheck, title: "It closes the deal", text: "It handles “last price” within the limits you set, confirms the order and shares your payment details." },
      { icon: BellRing, title: "It follows up", text: "It gently checks back on quiet buyers, and passes hot chats to you the moment they need a human." },
    ],
    flowLabel: "A buyer orders sneakers on WhatsApp",
    flow: [
      { app: "whatsapp", name: "Buyer asks", body: them("Do you have it in size 42? Last price?") },
      { app: "bombin", name: "Bombin closes", body: ai("Yes! Size 42 is ₦18,500, our best price 🙌 Lagos delivery tomorrow. Shall I book it?") },
      { app: "orders", name: "Order created", body: note("Sneakers, size 42") },
      { app: "googlesheets", name: "Stock updated", body: note("Size 42: 1 left") },
    ],
    products: [
      { key: "whatsapp", why: "Replies, persuades and follows up with every buyer, 24/7." },
      { key: "website", why: "A fast online store that looks as good as your products." },
      { key: "marketing", why: "Ads and content that bring ready-to-buy customers." },
      { key: "automation", why: "Orders, stock sheets and reminders updated for you." },
      { key: "instagram", why: "Sell from your Instagram DMs and comments." },
      { key: "messenger", why: "Answer Facebook shoppers on Messenger." },
    ],
    ctaTitle: "Close more orders this month",
    ctaText: "Join early access and let Bombin answer your buyers on WhatsApp while you pack and deliver.",
    meta: "Bombin AI for online stores: an AI salesperson that answers buyers, handles “last price” and follows up until payment.",
  },
  {
    slug: "social-media-marketers",
    group: "type",
    icon: Share2,
    eyebrow: "For social media marketers",
    title: ["Run more pages. Reply to every lead. ", "Skip the burnout", "."],
    sub: "Give every brand you manage an AI assistant that turns comments and DMs into sales, so your content finally gets the credit it deserves.",
    status: "mixed",
    problemKicker: "The social manager's squeeze",
    problemTitle: "Great content, lost leads",
    problems: [
      { icon: Inbox, title: "Too many inboxes", text: "Every page you manage brings DMs and comments that clients expect answered fast." },
      { icon: MousePointerClick, title: "Interest fades after the post", text: "Your content sparks interest, but slow replies let the sale slip to a competitor." },
      { icon: TrendingUp, title: "Clients want sales, not likes", text: "It's hard to prove your work brings money when nobody follows up the leads." },
    ],
    stepsTitle: "How Bombin works across your pages",
    stepsSub: "One assistant per brand, each with its own voice, offers and rules.",
    steps: [
      { icon: Layers, title: "Set up each brand", text: "Give every client their own tone, products, prices and answers." },
      { icon: MessagesSquare, title: "AI handles the replies", text: "On WhatsApp today. Instagram, TikTok and Messenger DMs and comments are coming soon." },
      { icon: Flame, title: "Hot leads come to you", text: "Ready buyers and tricky questions are handed to you or your client straight away." },
      { icon: TrendingUp, title: "Show the results", text: "Bombin's dashboard is built to track chats and sales, so you can show clients what your content earned." },
    ],
    flowLabel: "A comment becomes a lead",
    flowSoon: true,
    flow: [
      { app: "instagram", name: "Comment on a post", body: them("Price pls? 😍") },
      { app: "bombin", name: "Bombin sends a DM", body: ai("Hi! It's ₦12,000 and we deliver nationwide. Want me to reserve one for you?") },
      { app: "crm", name: "Lead saved", body: note("New lead: ready to buy") },
    ],
    products: [
      { key: "whatsapp", why: "Close the leads your content creates, 24/7." },
      { key: "instagram", why: "AI replies to comments and DMs on every page." },
      { key: "tiktok", why: "Turn TikTok comments into conversations." },
      { key: "messenger", why: "Answer Facebook page chats automatically." },
      { key: "marketing", why: "Extra content, SEO and ads power when you need it." },
      { key: "automation", why: "Reports and lead lists built for you." },
    ],
    ctaTitle: "Give your clients the sales they want",
    ctaText: "Join early access and add an AI sales assistant to the pages you manage.",
    meta: "Bombin AI for social media marketers: AI that replies to leads across WhatsApp, with Instagram, TikTok and Messenger coming soon.",
  },
  {
    slug: "agencies",
    group: "type",
    icon: Building2,
    eyebrow: "For Agencies",
    title: ["Add AI sales to ", "every client", " you serve."],
    sub: "Offer your clients an AI assistant that replies, sells and follows up, plus websites, marketing and automations, all built with Bombin.",
    status: "mixed",
    problemKicker: "What holds agencies back",
    problemTitle: "More clients shouldn't mean more chaos",
    problems: [
      { icon: Target, title: "Clients want sales, not just traffic", text: "You bring the visitors. If nobody answers them well, the client blames the campaign." },
      { icon: Users, title: "More accounts, more staff", text: "Answering messages for every client usually means hiring more people." },
      { icon: Layers, title: "Too many tools", text: "Separate tools for chat, websites and automation slow your team down and cost more." },
    ],
    stepsTitle: "Deliver more with one partner",
    stepsSub: "Mix and match what each client needs. We build it with you.",
    steps: [
      { icon: ListChecks, title: "Pick what each client needs", text: "An AI sales assistant, a website, AI marketing, automations, or all four." },
      { icon: Handshake, title: "We set it up together", text: "During early access, our team works with you on setup and training for each client." },
      { icon: Dove, title: "AI works every account", text: "Replies 24/7 in English and Pidgin, in each brand's own voice." },
      { icon: TrendingUp, title: "Keep clients longer", text: "Show real conversations and sales, and turn one-off projects into ongoing work." },
    ],
    flowLabel: "From client brief to live AI assistant",
    flow: [
      { app: "form", name: "New client brief", body: them("Fashion store, Lagos. Wants faster replies.") },
      { app: "bombin", name: "Bombin is trained", body: ai("Learned 40 products, prices and delivery rules ✓") },
      { app: "whatsapp", name: "Live on WhatsApp", body: note("Replying to buyers 24/7") },
      { app: "googlesheets", name: "Weekly report", body: note("Chats and orders in one sheet") },
    ],
    products: [
      { key: "whatsapp", why: "An AI sales rep you can offer every client." },
      { key: "website", why: "Websites and stores for clients who need them." },
      { key: "marketing", why: "Content, SEO and ads, delivered with AI speed." },
      { key: "automation", why: "Custom automations and reports for each account." },
      { key: "instagram", why: "Instagram DM and comment replies for client pages." },
      { key: "messenger", why: "Messenger replies for Facebook-first brands." },
    ],
    ctaTitle: "Let's grow your agency together",
    ctaText: "Join early access, or message us on WhatsApp to talk about your clients.",
    meta: "Bombin AI for agencies: offer AI sales assistants, websites, AI marketing and automations to every client.",
  },

  // ─────────────────────────────── USE CASES ───────────────────────────────
  {
    slug: "collect-emails",
    group: "usecase",
    icon: Mail,
    eyebrow: "Use case · Instagram",
    title: ["Turn every DM into a new ", "email subscriber", "."],
    sub: "When someone comments or sends a DM, Bombin replies, offers something valuable and politely collects their email, so you can reach them again anytime.",
    status: "soon",
    problemKicker: "Why it matters",
    problemTitle: "Your followers are rented. Your list is yours.",
    problems: [
      { icon: UserX, title: "Social reach can vanish", text: "If the app changes or your account has issues, you can lose your audience overnight. An email list stays yours." },
      { icon: Hand, title: "Asking by hand is awkward", text: "Typing “drop your email” to every person is slow, and easy to forget on busy days." },
      { icon: Inbox, title: "Emails get lost in chats", text: "Addresses scattered across DMs are hard to use for a newsletter or a new offer." },
    ],
    stepsTitle: "How Collect Emails will work",
    stepsSub: "Coming soon to the Instagram assistant. Here's the plan.",
    steps: [
      { icon: MousePointerClick, title: "Choose a trigger", text: "A keyword in a comment or DM, like “GUIDE” or “PRICE”." },
      { icon: Gift, title: "AI starts a friendly chat", text: "It replies in DMs and offers your free guide, discount or early-access list." },
      { icon: Mail, title: "It asks for the email", text: "It checks the address looks right, then confirms and sends what you promised." },
      { icon: TrendingUp, title: "Your list grows itself", text: "New emails are saved to Google Sheets or your email tool, ready for your next campaign." },
    ],
    flowLabel: "A comment turns into a subscriber",
    flowSoon: true,
    flow: [
      { app: "instagram", name: "Comment", body: them("GUIDE 🙋🏾‍♀️") },
      { app: "bombin", name: "Bombin DMs", body: ai("Here's your free guide! What email should I send it to?") },
      { app: "googlesheets", name: "Subscriber saved", body: note("New email added to your list") },
      { app: "gmail", name: "Guide sent", body: note("Free guide delivered") },
    ],
    products: [
      { key: "instagram", why: "Where Collect Emails will live: DMs and comments." },
      { key: "automation", why: "Send new emails to your sheet or email tool today." },
      { key: "marketing", why: "Lead magnets and newsletters that people want." },
    ],
    ctaTitle: "Be first to try Collect Emails",
    ctaText: "Join the waitlist and we'll message you on WhatsApp as soon as it's ready.",
    meta: "Collect Emails with Bombin AI (coming soon): AI replies to Instagram comments and DMs and collects emails automatically.",
  },
  {
    slug: "request-to-follow",
    group: "usecase",
    icon: UserPlus,
    eyebrow: "Use case · Instagram",
    title: ["Turn people who chat with you into ", "followers", "."],
    sub: "When someone comments or sends a DM but doesn't follow you yet, Bombin kindly invites them to follow, and can send a reward once they do.",
    status: "soon",
    problemKicker: "Why it matters",
    problemTitle: "They chatted, then they disappeared",
    problems: [
      { icon: UserX, title: "Chatters who never follow", text: "People ask a question, get an answer and leave, and you never see them again." },
      { icon: MessageCircleQuestion, title: "Your next post misses them", text: "If they don't follow, your next drop or offer never shows up for them." },
      { icon: TrendingUp, title: "Growth feels random", text: "Without a simple ask at the right moment, followers come and go by chance." },
    ],
    stepsTitle: "How Request to Follow will work",
    stepsSub: "Coming soon to the Instagram assistant. Here's the plan.",
    steps: [
      { icon: MousePointerClick, title: "Pick the moment", text: "After a helpful reply, a giveaway entry or a freebie request." },
      { icon: UserPlus, title: "AI asks nicely", text: "“Follow us so you don't miss the next drop” in your brand's voice, never pushy." },
      { icon: Gift, title: "Reward the follow", text: "When they confirm they've followed, it sends the reward you set: a discount, a guide or a giveaway entry." },
      { icon: PartyPopper, title: "Watch your audience grow", text: "Every conversation becomes a chance to win a follower." },
    ],
    flowLabel: "A giveaway question becomes a new follower",
    flowSoon: true,
    flow: [
      { app: "instagram", name: "DM", body: them("Is the giveaway still on?") },
      { app: "bombin", name: "Bombin invites", body: ai("Yes! 🎉 Follow us and reply DONE to enter.") },
      { app: "instagram", name: "They follow", body: them("DONE ✅") },
      { app: "bombin", name: "Bombin confirms", body: ai("You're in! Winners are announced on Friday.") },
    ],
    products: [
      { key: "instagram", why: "Where Request to Follow will live." },
      { key: "marketing", why: "Giveaways and content that make people want to follow." },
      { key: "tiktok", why: "Grow your TikTok the same way, coming soon." },
    ],
    ctaTitle: "Be first to try Request to Follow",
    ctaText: "Join the waitlist and we'll message you on WhatsApp as soon as it's ready.",
    meta: "Request to Follow with Bombin AI (coming soon): turn Instagram chats into followers with a friendly AI invite and rewards.",
  },
  {
    slug: "respond-to-comments",
    group: "usecase",
    icon: MessagesSquare,
    eyebrow: "Use case · Instagram",
    title: ["Reply to every comment in seconds, ", "even at 2 a.m.", ""],
    sub: "Bombin answers questions in your comments, moves buyers into DMs and keeps your page friendly and active, while you sleep.",
    status: "soon",
    problemKicker: "Why it matters",
    problemTitle: "Unanswered comments cost you sales",
    problems: [
      { icon: MessageCircleQuestion, title: "“Price?” under every post", text: "Buyers ask in public. When nobody answers, they scroll to the next seller." },
      { icon: Flame, title: "Comment storms", text: "A post takes off and hundreds of comments arrive at once. Nobody can keep up by hand." },
      { icon: ShieldCheck, title: "Silence looks bad", text: "A page full of unanswered questions makes new visitors trust you less." },
    ],
    stepsTitle: "How Respond to Comments will work",
    stepsSub: "Coming soon to the Instagram assistant. Here's the plan.",
    steps: [
      { icon: ListChecks, title: "Set your rules", text: "Choose which questions get a public answer and which move to DMs." },
      { icon: Zap, title: "AI replies publicly", text: "Quick, friendly answers that keep your comments section warm and active." },
      { icon: Send, title: "Buyers move to DMs", text: "Price, sizes and payment details go privately, where the sale is closed." },
      { icon: Hand, title: "You stay in control", text: "Review conversations, step in anytime, and switch it off with one tap." },
    ],
    flowLabel: "A comment becomes an order",
    flowSoon: true,
    flow: [
      { app: "instagram", name: "Comment", body: them("How much? 😍") },
      { app: "bombin", name: "Public reply", body: ai("Sent you the details in DM! 💌") },
      { app: "instagram", name: "DM", body: ai("It's ₦15,000 with free delivery in Lagos. Want me to reserve one?") },
      { app: "orders", name: "Order started", body: note("Reserved for the buyer") },
    ],
    products: [
      { key: "instagram", why: "Where Respond to Comments will live." },
      { key: "tiktok", why: "Comment replies for TikTok, coming soon." },
      { key: "whatsapp", why: "Close the sale when buyers move to WhatsApp, available now." },
    ],
    ctaTitle: "Be first to try Respond to Comments",
    ctaText: "Join the waitlist and we'll message you on WhatsApp as soon as it's ready.",
    meta: "Respond to Comments with Bombin AI (coming soon): AI replies to Instagram comments in seconds and moves buyers to DMs.",
  },
  {
    slug: "follow-to-dm",
    group: "usecase",
    icon: Send,
    eyebrow: "Use case · Instagram",
    title: ["Turn new followers into ", "conversations", "."],
    sub: "Bombin welcomes new followers in DMs with your best offer, a freebie or a simple question, so a follow becomes the start of a sale.",
    status: "soon",
    problemKicker: "Why it matters",
    problemTitle: "A new follower is a warm lead",
    problems: [
      { icon: Clock, title: "New followers go cold", text: "They followed for a reason today. A week later, they've forgotten why." },
      { icon: Hand, title: "Welcoming by hand doesn't scale", text: "Saying hello to every new follower yourself is impossible on a busy page." },
      { icon: ShoppingBag, title: "No first step to buy", text: "Without a friendly hello and a clear offer, most followers never become customers." },
    ],
    stepsTitle: "How Follow to DM will work",
    stepsSub: "Coming soon to the Instagram assistant. Here's the plan.",
    steps: [
      { icon: Sparkles, title: "Write your welcome", text: "A warm hello, your best offer, a freebie, or a question about what they need." },
      { icon: Send, title: "AI sends it at the right time", text: "When a new follower first interacts with you, for example by reacting to a story or sending a message, Bombin welcomes them in DMs." },
      { icon: MessagesSquare, title: "It starts a real chat", text: "It answers their questions and recommends the right products." },
      { icon: Wallet, title: "It closes the sale", text: "It shares prices and payment details, or moves the chat to WhatsApp to finish." },
    ],
    flowLabel: "A new follower becomes a buyer",
    flowSoon: true,
    flow: [
      { app: "instagram", name: "New follower", body: them("Hi 👋") },
      { app: "bombin", name: "Bombin welcomes", body: ai("Welcome! 🎁 Here's 10% off your first order. What are you shopping for?") },
      { app: "instagram", name: "They reply", body: them("Bags!") },
      { app: "bombin", name: "Bombin recommends", body: ai("Great choice! Here are our 3 best-selling bags 👜") },
    ],
    products: [
      { key: "instagram", why: "Where Follow to DM will live." },
      { key: "messenger", why: "Welcome new Facebook fans the same way, coming soon." },
      { key: "whatsapp", why: "Finish the sale on WhatsApp, available now." },
    ],
    ctaTitle: "Be first to try Follow to DM",
    ctaText: "Join the waitlist and we'll message you on WhatsApp as soon as it's ready.",
    meta: "Follow to DM with Bombin AI (coming soon): welcome new Instagram followers in DMs and turn them into buyers.",
  },
  {
    slug: "sale-closer",
    group: "usecase",
    icon: Dove,
    eyebrow: "Use case · WhatsApp",
    title: ["The AI ", "sale closer", " that never sleeps."],
    sub: "Bombin replies to buyers on WhatsApp in English and Pidgin, handles “last price” and follows up until payment, so more chats turn into paid orders.",
    status: "live",
    problemKicker: "Why chats don't become sales",
    problemTitle: "Interest is easy. Closing is hard.",
    problems: [
      { icon: Clock, title: "Buyers don't wait", text: "A slow reply at 11 p.m. is a sale for someone else by midnight." },
      { icon: Tag, title: "Haggling drains you", text: "“Last price?” from ten buyers at once is exhausting, and it eats into your profit." },
      { icon: BellRing, title: "Follow-ups slip", text: "“I'll get back to you” often means never, unless someone checks back." },
    ],
    stepsTitle: "How the sale closer works",
    stepsSub: "Available now in early access on WhatsApp.",
    steps: [
      { icon: Handshake, title: "Join early access", text: "Sign up and we'll help you connect your WhatsApp number and set things up." },
      { icon: BookOpenCheck, title: "Train it on your business", text: "Your products, prices, delivery rules, payment details and tone." },
      { icon: Dove, title: "It replies and persuades", text: "In seconds, in English or Pidgin. It handles “last price” within the limits you set." },
      { icon: BellRing, title: "It follows up until payment", text: "It checks back on quiet buyers and hands hot chats to you when they need a human." },
    ],
    flowLabel: "From “How much?” to paid",
    flow: [
      { app: "whatsapp", name: "Buyer asks", body: them("How much for the blue bag? Last price?") },
      { app: "bombin", name: "Bombin replies", body: ai("₦25,000 sis 😊 That's our best price. Black or blue?") },
      { app: "whatsapp", name: "Buyer decides", body: them("Blue. I don pay!") },
      { app: "orders", name: "Order confirmed", body: note("Blue bag, payment received") },
    ],
    products: [
      { key: "whatsapp", why: "The sale closer itself: live in early access." },
      { key: "automation", why: "Orders and records updated automatically after each sale." },
      { key: "website", why: "A store page to share with buyers who want to browse." },
    ],
    simulator: true,
    ctaTitle: "Let AI close your next sale",
    ctaText: "Join early access today. We'll help you set up your AI sale closer on WhatsApp.",
    meta: "Bombin AI sale closer: AI that replies on WhatsApp in English and Pidgin, handles “last price” and follows up until payment.",
  },
];

export const solutionBySlug = (slug: string) => SOLUTIONS.find((s) => s.slug === slug);
