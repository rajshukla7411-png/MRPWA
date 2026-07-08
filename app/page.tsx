"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Train, 
  Users, 
  MessageSquare, 
  ShieldCheck, 
  Award, 
  MapPin, 
  Search, 
  Plus, 
  ThumbsUp, 
  MessageCircle, 
  ChevronRight, 
  QrCode, 
  Download, 
  LogOut, 
  Calendar, 
  Sparkles, 
  Clock, 
  Flame, 
  ArrowRight,
  Info,
  CheckCircle,
  AlertTriangle,
  Camera,
  Upload,
  Check,
  Printer,
  RefreshCw,
  ExternalLink,
  Globe,
  PenTool,
  AlertCircle,
  CreditCard,
  User
} from "lucide-react";

// --- Helpers for unique IDs (to ensure component purity under strict react-hooks rules) ---
function getUniqueId(prefix: string): string {
  if (typeof window !== "undefined") {
    const randomValue = Math.floor(1000 + Math.random() * 9000);
    const timeStamp = Date.now();
    return `${prefix}-${timeStamp}-${randomValue}`;
  }
  return `${prefix}-static-ssr`;
}

function generateMemberID(tier: "Standard" | "Patron") {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const prefix = tier === "Patron" ? "PATRON" : "MEMBER";
  return `MRPWA-2026-${prefix}-${randomNum}`;
}

// --- Dynamic Vector Avatars for Indian Railway Passengers ---
const PRESET_AVATARS = [
  {
    id: "commuter_male_1",
    label: "Daily Commuter (M)",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#0E203C" />
        <circle cx="50" cy="45" r="20" fill="#FBC194" />
        <path d="M30 40c0-10 10-15 20-15s20 5 20 15c0 2-2 2-4 0c-4-4-8-2-10-1-2 1-4 1-6 0c-4-2-8-2-10 1" fill="#2C2C2C" />
        <circle cx="43" cy="45" r="2" fill="#2C2C2C" />
        <circle cx="57" cy="45" r="2" fill="#2C2C2C" />
        <path d="M45 52q5 4 10 0" stroke="#2C2C2C" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M30 35c2-6 10-10 20-10s18 4 20 10z" fill="#D4AF37" />
        <path d="M30 35c5-2 15-3 20-3s15 1 20 3l5 3H25z" fill="#B38F27" />
        <path d="M25 80c5-15 15-20 25-20s20 5 25 20z" fill="#E2E8F0" />
        <path d="M40 60l10 10 10-10" stroke="#D4AF37" strokeWidth="2" fill="none" />
      </svg>
    )
  },
  {
    id: "commuter_female_1",
    label: "Daily Commuter (F)",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#001B3D" />
        <circle cx="50" cy="48" r="24" fill="#1C1917" />
        <circle cx="50" cy="45" r="19" fill="#FFDBB5" />
        <path d="M31 38c2-10 12-12 19-12s17 2 19 12c-2-4-8-5-11-2s-6 5-8 2" fill="#1C1917" />
        <circle cx="43" cy="45" r="2" fill="#2C2C2C" />
        <circle cx="57" cy="45" r="2" fill="#2C2C2C" />
        <path d="M46 53q4 3 8 0" stroke="#2C2C2C" strokeWidth="2" fill="none" strokeLinecap="round" />
        <rect x="38" y="42" width="10" height="6" rx="2" stroke="#D4AF37" strokeWidth="1.5" fill="none" />
        <rect x="52" y="42" width="10" height="6" rx="2" stroke="#D4AF37" strokeWidth="1.5" fill="none" />
        <line x1="48" y1="45" x2="52" y2="45" stroke="#D4AF37" strokeWidth="1.5" />
        <path d="M25 80c5-15 15-20 25-20s20 5 25 20z" fill="#F472B6" />
        <path d="M40 60l10 8 10-8" fill="#FBC194" />
      </svg>
    )
  },
  {
    id: "rail_patron_1",
    label: "Senior Rail Patron",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#122F5A" />
        <circle cx="50" cy="45" r="19" fill="#FFD2A8" />
        <path d="M31 43c-3-8 5-15 19-15s22 7 19 15c-3-4-8-5-10-3s-7 5-9 3" fill="#E2E8F0" />
        <circle cx="33" cy="43" r="5" fill="#E2E8F0" />
        <circle cx="67" cy="43" r="5" fill="#E2E8F0" />
        <circle cx="44" cy="45" r="1.5" fill="#2C2C2C" />
        <circle cx="56" cy="45" r="1.5" fill="#2C2C2C" />
        <path d="M45 52q5 4 10 0" stroke="#2C2C2C" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M40 50c3-2 7-2 10 0s7 2 10 0c-3 4-7 4-10 0s-7-4-10 0" fill="#E2E8F0" />
        <path d="M25 80c5-15 15-18 25-18s20 3 25 18z" fill="#F59E0B" />
        <path d="M48 62v18" stroke="#D4AF37" strokeWidth="2" />
        <circle cx="48" cy="67" r="1.5" fill="#FFF" />
        <circle cx="48" cy="73" r="1.5" fill="#FFF" />
      </svg>
    )
  },
  {
    id: "express_commuter_1",
    label: "Express Traveller",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#001F3F" />
        <circle cx="50" cy="45" r="19" fill="#E0A96D" />
        <path d="M31 38c2-10 12-12 19-12s17 2 19 12c2-1 3-3 3-5c0-10-8-15-22-15s-22 5-22 15c0 2 1 4 3 5" fill="#451A03" />
        <circle cx="43" cy="44" r="2" fill="#2C2C2C" />
        <circle cx="57" cy="44" r="2" fill="#2C2C2C" />
        <path d="M30 45a20 20 0 0 1 40 0" fill="none" stroke="#EF4444" strokeWidth="3" />
        <rect x="27" y="40" width="6" height="10" rx="3" fill="#EF4444" />
        <rect x="67" y="40" width="6" height="10" rx="3" fill="#EF4444" />
        <path d="M46 52q4 3 8 0" stroke="#2C2C2C" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M25 80c5-15 15-20 25-20s20 5 25 20z" fill="#10B981" />
      </svg>
    )
  },
  {
    id: "student_commuter_1",
    label: "Student Commuter",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#1E1E2E" />
        <circle cx="50" cy="46" r="18" fill="#FBC194" />
        <path d="M32 46c0-12 8-16 18-16s18 4 18 16" fill="#1C1917" />
        <path d="M30 38l12-8h16l12 8z" fill="#D4AF37" />
        <circle cx="43" cy="46" r="2" fill="#2C2C2C" />
        <circle cx="57" cy="46" r="2" fill="#2C2C2C" />
        <path d="M41 45q2-2 4 0" stroke="#2C2C2C" strokeWidth="1.5" fill="none" />
        <path d="M55 45q2-2 4 0" stroke="#2C2C2C" strokeWidth="1.5" fill="none" />
        <path d="M45 52a5 5 0 0 0 10 0z" fill="#EF4444" />
        <path d="M25 80c5-12 15-18 25-18s20 6 25 18z" fill="#6366F1" />
        <circle cx="47" cy="67" r="1.5" fill="#FFF" />
        <circle cx="53" cy="67" r="1.5" fill="#FFF" />
      </svg>
    )
  },
  {
    id: "rail_advocate_female_1",
    label: "Welfare Advocate",
    svg: (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <circle cx="50" cy="50" r="50" fill="#3B0764" />
        <path d="M28 45c0-14 10-22 22-22s22 8 22 22c0 10-4 15-4 22H32s-4-12-4-22" fill="#78350F" />
        <circle cx="50" cy="45" r="18" fill="#FFDBB5" />
        <circle cx="44" cy="45" r="1.5" fill="#2C2C2C" />
        <circle cx="56" cy="45" r="1.5" fill="#2C2C2C" />
        <circle cx="50" cy="38" r="1.5" fill="#EF4444" />
        <path d="M45 52q5 4 10 0" stroke="#2C2C2C" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M25 80c5-15 15-20 25-20s20 5 25 20z" fill="#0D9488" />
        <path d="M30 70s8-12 20-4" stroke="#D4AF37" strokeWidth="2.5" fill="none" />
      </svg>
    )
  }
];

// --- User Avatar Display Helper ---
const UserAvatar = ({ photo, className = "w-16 h-16" }: { photo?: string; className?: string }) => {
  if (!photo) {
    return (
      <div className={`${className} bg-slate-700/50 rounded-lg border border-[#D4AF37]/30 flex items-center justify-center text-slate-400 overflow-hidden`}>
        <svg viewBox="0 0 100 100" className="w-full h-full p-2" fill="currentColor">
          <circle cx="50" cy="35" r="18" />
          <path d="M15 82c0-18 15-25 35-25s35 7 35 25H15z" />
        </svg>
      </div>
    );
  }

  const preset = PRESET_AVATARS.find((av) => av.id === photo);
  if (preset) {
    return <div className={`${className} rounded-lg overflow-hidden border border-[#D4AF37]/30`}>{preset.svg}</div>;
  }

  return (
    <div className={`${className} rounded-lg overflow-hidden border border-[#D4AF37]/30 relative bg-slate-800`}>
      <img
        src={photo}
        alt="Passenger Photograph"
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

// --- SVG Smart Card Chip ---
const SmartChip = () => (
  <svg viewBox="0 0 100 100" className="w-10 h-8 rounded bg-gradient-to-br from-amber-300 via-[#D4AF37] to-yellow-600 p-1.5 opacity-90 border border-amber-400/30">
    <rect x="10" y="10" width="80" height="80" rx="10" fill="none" stroke="#2C2C2C" strokeWidth="2" />
    <path d="M10 30h30v40H10M90 30H60v40h30" stroke="#2C2C2C" strokeWidth="2" fill="none" />
    <line x1="40" y1="50" x2="60" y2="50" stroke="#2C2C2C" strokeWidth="2" />
    <line x1="50" y1="10" x2="50" y2="30" stroke="#2C2C2C" strokeWidth="2" />
    <line x1="50" y1="70" x2="50" y2="90" stroke="#2C2C2C" strokeWidth="2" />
  </svg>
);

// --- Types ---
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  route: string;
  station: string;
  joinDate: string;
  tier: "Standard" | "Patron";
  fatherOrHusbandName?: string;
  dateOfBirth?: string;
  gender?: string;
  occupation?: string;
  whatsAppNumber?: string;
  flatHouseNo?: string;
  buildingSociety?: string;
  areaLocality?: string;
  city?: string;
  state?: string;
  pinCode?: string;
  travelCategory?: string;
  travelCategoryOther?: string;
  volunteerInterests?: string[];
  acceptedDeclaration?: boolean;
  declarationPlace?: string;
  photo?: string;
  signature?: string;
}

interface ForumPost {
  id: string;
  title: string;
  content: string;
  authorName: string;
  authorId: string;
  category: string;
  route: string;
  createdAt: string;
  likes: number;
  likedBy: string[];
  commentsCount: number;
}

interface Comment {
  id: string;
  authorName: string;
  content: string;
  createdAt: string;
}

// --- Sample Discussions Data ---
const DEFAULT_DISCUSSIONS: ForumPost[] = [
  {
    id: "post-1",
    title: "Need more general coaches on Mahanagar Express 12905",
    content: "With peak hours returning, the general compartment is overcrowded beyond safety standards. We need to submit a collective draft to the divisional manager requesting at least 2 extra coaches.",
    authorName: "Aarav Sharma",
    authorId: "MRPWA-2025-0412",
    category: "Train Schedules & Capacity",
    route: "Central Line - Fast",
    createdAt: "2 hours ago",
    likes: 42,
    likedBy: [],
    commentsCount: 5
  },
  {
    id: "post-2",
    title: "Platform 4 escalator at central terminal is non-functional",
    content: "This is the third time this month that the main escalator has stopped working. Senior citizens and passengers with luggage are struggling heavily. Let's raise a unified complaint.",
    authorName: "Meera Patel",
    authorId: "MRPWA-2024-8812",
    category: "Station Amenities",
    route: "Western Suburban Corridor",
    createdAt: "5 hours ago",
    likes: 28,
    likedBy: [],
    commentsCount: 2
  },
  {
    id: "post-3",
    title: "Volunteer safety patrol initiative for late night local transits",
    content: "Starting next Monday, we are organizing local passenger companion teams to travel in the final evening local departures. Safety is paramount. Anyone willing to volunteer please register here.",
    authorName: "Vikram Malhotra",
    authorId: "MRPWA-2023-1022",
    category: "Safety & Security",
    route: "Harbour Line Line",
    createdAt: "1 day ago",
    likes: 67,
    likedBy: [],
    commentsCount: 11
  },
  {
    id: "post-4",
    title: "Restoration of senior citizen concession benefits in suburban routes",
    content: "Our delegation is traveling to New Delhi next month to submit the petition for reinstating travel fare discounts. We have 8,000 signatures but aim to hit 10,000. Keep spreading the word!",
    authorName: "Prof. S. N. Bannerjee",
    authorId: "MRPWA-2021-0004",
    category: "Ticket Concessions",
    route: "All Corridors",
    createdAt: "2 days ago",
    likes: 124,
    likedBy: [],
    commentsCount: 29
  },
  {
    id: "post-5",
    title: "Announcing clean station campaign at West Junction this Sunday",
    content: "Mahanagar Rail Passenger Welfare Association is hosting a volunteer cleaning and visual upgrade drive. Trash bin installations, guidance sticker replacement, and drinking water audit.",
    authorName: "Rohan Das",
    authorId: "MRPWA-2026-0081",
    category: "General Welfare",
    route: "Northern Express Corridor",
    createdAt: "3 days ago",
    likes: 35,
    likedBy: [],
    commentsCount: 3
  }
];

const DEFAULT_COMMENTS: Record<string, Comment[]> = {
  "post-1": [
    { id: "c1", authorName: "Siddharth Verma", content: "Absolutely true. I travel on this line daily and sometimes I have to skip two trains just to find footboard space.", createdAt: "1 hour ago" },
    { id: "c2", authorName: "Kalyani Nair", content: "We should start an online petition form too and link it here so passengers can sign digitally.", createdAt: "45 mins ago" }
  ],
  "post-2": [
    { id: "c3", authorName: "Anil Kulkarni", content: "I lodged an complaint on RailMadad but they closed it saying 'work in progress'. Real welfare action is needed.", createdAt: "4 hours ago" }
  ],
  "post-3": [
    { id: "c4", authorName: "Dr. Rajesh Shukla", content: "Excellent initiative. Our local communities must step up where administration delays. Count me in for Western Line companion team.", createdAt: "18 hours ago" },
    { id: "c5", authorName: "Pooja Hegde", content: "As a female passenger returning late from work, this companion patrol brings massive relief. Thank you MRPWA!", createdAt: "12 hours ago" }
  ]
};

// --- Custom Animated Train Illustration Component ---
const TrainIllustration = () => {
  return (
    <div className="relative w-full h-16 overflow-hidden border-b border-slate-800 bg-[#08101E]/40 my-6">
      {/* Dynamic railway track line */}
      <div className="absolute bottom-3 left-0 w-full h-[3px] bg-slate-700/80" />
      {/* Sleepers/Ties along track */}
      <div className="absolute bottom-1 left-0 w-full h-2 flex justify-between px-1 pointer-events-none">
        {Array.from({ length: 60 }).map((_, i) => (
          <div key={i} className="w-[3px] h-full bg-slate-800" />
        ))}
      </div>
      
      {/* Gliding Train Model */}
      <motion.div
        className="absolute bottom-3.5 flex items-end gap-[3px]"
        initial={{ x: "-100%" }}
        animate={{ x: "100vw" }}
        transition={{
          repeat: Infinity,
          duration: 25,
          ease: "linear"
        }}
      >
        {/* Locomotive Engine with custom shape & colors */}
        <div className="relative w-20 h-9 bg-gradient-to-r from-[#0E203C] to-[#122F5A] border-2 border-[#D4AF37] rounded-r-xl flex items-center justify-end pr-2 shadow-xl">
          {/* Cab Window with glowing effect */}
          <div className="w-5 h-4 bg-amber-300/90 rounded-sm absolute top-1 right-3 animate-pulse border border-amber-500 shadow-amber-300/50 shadow-md" />
          {/* Golden Rail Stripes */}
          <div className="w-full h-[4px] bg-[#D4AF37] absolute bottom-2 left-0" />
          <div className="w-full h-[2px] bg-white absolute bottom-4 left-0" />
          
          {/* Train Headlight Glow */}
          <div className="absolute -right-1 top-2.5 w-2 h-2 rounded-full bg-amber-300 shadow-lg shadow-amber-300/80 animate-ping" />
          <div className="absolute -right-4 top-1 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[16px] border-r-amber-300/30 blur-[1px] transform rotate-180" />
          
          {/* Wheel set with rotational animation */}
          <div className="absolute -bottom-2 right-2 flex gap-1.5">
            <div className="w-4 h-4 bg-slate-800 rounded-full border-2 border-[#D4AF37] animate-spin" style={{ animationDuration: "1.2s" }} />
            <div className="w-4 h-4 bg-slate-800 rounded-full border-2 border-[#D4AF37] animate-spin" style={{ animationDuration: "1.2s" }} />
          </div>
        </div>

        {/* Coach Link 1 */}
        <div className="w-3 h-2 bg-slate-600 mb-2 border-y border-slate-500" />

        {/* Premium Coach 1 */}
        <div className="relative w-24 h-8 bg-gradient-to-r from-[#0E203C] to-[#122F5A] border border-[#D4AF37] rounded-sm flex items-center justify-around px-2 shadow-lg">
          {/* Glowing cabin windows */}
          <div className="w-3.5 h-3 bg-amber-200/90 rounded-sm animate-pulse shadow-sm shadow-amber-200/40" />
          <div className="w-3.5 h-3 bg-amber-100/90 rounded-sm shadow-sm" />
          <div className="w-3.5 h-3 bg-amber-200/90 rounded-sm animate-pulse shadow-sm shadow-amber-200/40" />
          <div className="w-3.5 h-3 bg-amber-200/90 rounded-sm shadow-sm" />
          {/* Gold banner below windows */}
          <div className="w-full h-[2px] bg-[#D4AF37] absolute bottom-1.5 left-0" />
          {/* Wheel set */}
          <div className="absolute -bottom-2 left-3 flex gap-10">
            <div className="w-3.5 h-3.5 bg-slate-800 rounded-full border border-[#D4AF37] animate-spin" style={{ animationDuration: "1.2s" }} />
            <div className="w-3.5 h-3.5 bg-slate-800 rounded-full border border-[#D4AF37] animate-spin" style={{ animationDuration: "1.2s" }} />
          </div>
        </div>

        {/* Coach Link 2 */}
        <div className="w-3 h-2 bg-slate-600 mb-2 border-y border-slate-500" />

        {/* Premium Coach 2 */}
        <div className="relative w-24 h-8 bg-gradient-to-r from-[#0E203C] to-[#122F5A] border border-[#D4AF37] rounded-sm flex items-center justify-around px-2 shadow-lg">
          {/* Cabin windows */}
          <div className="w-3.5 h-3 bg-amber-100/90 rounded-sm shadow-sm" />
          <div className="w-3.5 h-3 bg-amber-200/90 rounded-sm animate-pulse shadow-sm shadow-amber-200/40" />
          <div className="w-3.5 h-3 bg-amber-200/90 rounded-sm animate-pulse shadow-sm shadow-amber-200/40" />
          <div className="w-3.5 h-3 bg-amber-100/90 rounded-sm shadow-sm" />
          {/* Gold banner */}
          <div className="w-full h-[2px] bg-[#D4AF37] absolute bottom-1.5 left-0" />
          {/* Wheel set */}
          <div className="absolute -bottom-2 left-3 flex gap-10">
            <div className="w-3.5 h-3.5 bg-slate-800 rounded-full border border-[#D4AF37] animate-spin" style={{ animationDuration: "1.2s" }} />
            <div className="w-3.5 h-3.5 bg-slate-800 rounded-full border border-[#D4AF37] animate-spin" style={{ animationDuration: "1.2s" }} />
          </div>
        </div>

        {/* Coach Link 3 */}
        <div className="w-3 h-2 bg-slate-600 mb-2 border-y border-slate-500" />

        {/* Premium Coach 3 */}
        <div className="relative w-24 h-8 bg-gradient-to-r from-[#0E203C] to-[#122F5A] border border-[#D4AF37] rounded-sm flex items-center justify-around px-2 shadow-lg">
          {/* Cabin windows */}
          <div className="w-3.5 h-3 bg-amber-200/90 rounded-sm animate-pulse shadow-sm shadow-amber-200/40" />
          <div className="w-3.5 h-3 bg-amber-100/90 rounded-sm shadow-sm" />
          <div className="w-3.5 h-3 bg-amber-200/90 rounded-sm animate-pulse shadow-sm shadow-amber-200/40" />
          <div className="w-3.5 h-3 bg-amber-200/90 rounded-sm shadow-sm" />
          {/* Gold banner */}
          <div className="w-full h-[2px] bg-[#D4AF37] absolute bottom-1.5 left-0" />
          {/* Wheel set */}
          <div className="absolute -bottom-2 left-3 flex gap-10">
            <div className="w-3.5 h-3.5 bg-slate-800 rounded-full border border-[#D4AF37] animate-spin" style={{ animationDuration: "1.2s" }} />
            <div className="w-3.5 h-3.5 bg-slate-800 rounded-full border border-[#D4AF37] animate-spin" style={{ animationDuration: "1.2s" }} />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// --- Main Application ---
export default function App() {
  // Navigation & Page State
  const [currentTab, setCurrentTab] = useState<"home" | "auth" | "forum" | "membership">("home");
  const [membershipView, setMembershipView] = useState<"card" | "form">("card");
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });
  
  // Custom Toast System State
  const [toasts, setToasts] = useState<{ id: string; message: string; type: "success" | "error" | "info" }[]>([]);
  
  // Auth state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  
  // Registration Form State
  const [regStep, setRegStep] = useState(1);
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regRoute, setRegRoute] = useState("Central Main Line");
  const [regStation, setRegStation] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regTier, setRegTier] = useState<"Standard" | "Patron">("Standard");
  const [regPhoto, setRegPhoto] = useState<string>("commuter_male_1");

  // Signature States
  const [regSignature, setRegSignature] = useState<string>("");
  const [regSignatureType, setRegSignatureType] = useState<"draw" | "upload">("draw");

  // Extended registration states matching the MRPWA physical form writeup
  const [regFatherOrHusbandName, setRegFatherOrHusbandName] = useState("");
  const [regDateOfBirth, setRegDateOfBirth] = useState("");
  const [regGender, setRegGender] = useState<"Male" | "Female" | "Other">("Male");
  const [regOccupation, setRegOccupation] = useState("");
  const [regWhatsAppNumber, setRegWhatsAppNumber] = useState("");
  const [regSameAsMobile, setRegSameAsMobile] = useState(true);
  
  const [regFlatHouseNo, setRegFlatHouseNo] = useState("");
  const [regBuildingSociety, setRegBuildingSociety] = useState("");
  const [regAreaLocality, setRegAreaLocality] = useState("");
  const [regCity, setRegCity] = useState("Mahanagar");
  const [regState, setRegState] = useState("Maharashtra");
  const [regPinCode, setRegPinCode] = useState("");
  
  const [regTravelCategory, setRegTravelCategory] = useState("Daily Passenger");
  const [regTravelCategoryOther, setRegTravelCategoryOther] = useState("");
  const [regVolunteerInterests, setRegVolunteerInterests] = useState<string[]>([]);
  const [regAcceptedDeclaration, setRegAcceptedDeclaration] = useState(false);
  const [regDeclarationPlace, setRegDeclarationPlace] = useState("");
  
  // Login Form State
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Forums State
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null);
  const [postComments, setPostComments] = useState<Record<string, Comment[]>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [newCommentText, setNewCommentText] = useState("");
  
  // New Discussion Modal State
  const [isNewPostModalOpen, setIsNewPostModalOpen] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostCategory, setNewPostCategory] = useState("General Welfare");
  const [newPostRoute, setNewPostRoute] = useState("All Corridors");

  // Selected Campaign Modal for Landing page detail drawer
  const [selectedCampaign, setSelectedCampaign] = useState<{
    title: string;
    description: string;
    stats: string;
    achieved: string;
    icon: React.ReactNode;
  } | null>(null);

  // Station Updates Google Search States
  const [updateStationInput, setUpdateStationInput] = useState("");
  const [stationUpdatesData, setStationUpdatesData] = useState<{
    station: string;
    lastUpdated: string;
    updates: {
      title: string;
      status: string;
      summary: string;
      date: string;
      source: string;
      sourceUrl: string;
    }[];
    citations?: { title: string; uri: string }[];
  } | null>(null);
  const [isSearchingUpdates, setIsSearchingUpdates] = useState(false);
  const [searchUpdatesError, setSearchUpdatesError] = useState("");

  // Load and Save Local Storage State
  useEffect(() => {
    const loadLocalStorageData = () => {
      try {
        // 1. Forums
        const localPosts = localStorage.getItem("mrpwa_posts");
        if (localPosts) {
          setPosts(JSON.parse(localPosts));
        } else {
          setPosts(DEFAULT_DISCUSSIONS);
          localStorage.setItem("mrpwa_posts", JSON.stringify(DEFAULT_DISCUSSIONS));
        }

        // 2. Comments
        const localComments = localStorage.getItem("mrpwa_comments");
        if (localComments) {
          setPostComments(JSON.parse(localComments));
        } else {
          setPostComments(DEFAULT_COMMENTS);
          localStorage.setItem("mrpwa_comments", JSON.stringify(DEFAULT_COMMENTS));
        }

        // 3. Logged User
        const loggedUser = localStorage.getItem("mrpwa_current_user");
        if (loggedUser) {
          setCurrentUser(JSON.parse(loggedUser));
        }
      } catch (err) {
        console.error("Error loading state from localStorage:", err);
      }
    };

    // Run in next task loop to prevent synchronous setState warning during mounting
    const timer = setTimeout(loadLocalStorageData, 0);
    return () => clearTimeout(timer);
  }, []);

  // Toast Trigger Helper
  const showToast = (message: string, type: "success" | "error" | "info" = "info") => {
    const id = getUniqueId("toast");
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Signature Drawing Canvas Refs & Handlers
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  const getCoordinates = (e: any, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    if (e.touches && e.touches.length > 0) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const startDrawing = (e: any) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    isDrawingRef.current = true;
    const pos = getCoordinates(e, canvas);
    lastPosRef.current = pos;

    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 1.25, 0, 2 * Math.PI);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
  };

  const draw = (e: any) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pos = getCoordinates(e, canvas);
    
    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    lastPosRef.current = pos;
  };

  const stopDrawing = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    saveSignature();
  };

  const saveSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    setRegSignature(dataUrl);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setRegSignature("");
  };

  // Station updates search API caller
  const handleStationSearch = async (stationName: string) => {
    if (!stationName || !stationName.trim()) {
      showToast("Please enter a valid station name.", "error");
      return;
    }
    setIsSearchingUpdates(true);
    setSearchUpdatesError("");
    setStationUpdatesData(null);
    try {
      const res = await fetch("/api/station-updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ station: stationName }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch station updates.");
      }
      setStationUpdatesData(data);
      showToast(`Google Search completed for ${stationName}!`, "success");
    } catch (err: any) {
      console.error(err);
      setSearchUpdatesError(err.message || "Failed to fetch service update headlines. Please try again.");
      showToast("Search failed.", "error");
    } finally {
      setIsSearchingUpdates(false);
    }
  };

  // Authentication Handlers
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPhone || !regStation || !regPassword) {
      showToast("Please fill in the required fields to register as a passenger member.", "error");
      return;
    }

    if (!regAcceptedDeclaration) {
      showToast("Please check and accept the Association declaration before submitting.", "error");
      return;
    }

    if (!regSignature) {
      showToast("Please provide your signature by drawing or uploading a signature photo.", "error");
      return;
    }

    // Check if user already exists
    const existingUsersRaw = localStorage.getItem("mrpwa_users");
    const users: User[] = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];
    if (users.some((u) => u.email.toLowerCase() === regEmail.toLowerCase())) {
      showToast("Email already registered with us. Try logging in instead.", "error");
      return;
    }

    const finalWhatsApp = regSameAsMobile ? regPhone : regWhatsAppNumber;

    const newUser: User = {
      id: generateMemberID(regTier),
      name: regName,
      email: regEmail,
      phone: regPhone,
      route: regRoute,
      station: regStation,
      joinDate: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      tier: regTier,
      fatherOrHusbandName: regFatherOrHusbandName,
      dateOfBirth: regDateOfBirth,
      gender: regGender,
      occupation: regOccupation,
      whatsAppNumber: finalWhatsApp,
      flatHouseNo: regFlatHouseNo,
      buildingSociety: regBuildingSociety,
      areaLocality: regAreaLocality,
      city: regCity,
      state: regState,
      pinCode: regPinCode,
      travelCategory: regTravelCategory,
      travelCategoryOther: regTravelCategoryOther,
      volunteerInterests: regVolunteerInterests,
      acceptedDeclaration: regAcceptedDeclaration,
      declarationPlace: regDeclarationPlace || "Mahanagar",
      photo: regPhoto || "commuter_male_1",
      signature: regSignature
    };

    // Save user
    users.push(newUser);
    localStorage.setItem("mrpwa_users", JSON.stringify(users));
    
    // Auto login
    localStorage.setItem("mrpwa_current_user", JSON.stringify(newUser));
    setCurrentUser(newUser);
    showToast(`Welcome! Successfully registered as a ${regTier} Member.`, "success");
    
    // Clear registration fields
    setRegName("");
    setRegEmail("");
    setRegPhone("");
    setRegStation("");
    setRegPassword("");
    setRegFatherOrHusbandName("");
    setRegDateOfBirth("");
    setRegGender("Male");
    setRegOccupation("");
    setRegWhatsAppNumber("");
    setRegSameAsMobile(true);
    setRegFlatHouseNo("");
    setRegBuildingSociety("");
    setRegAreaLocality("");
    setRegCity("Mahanagar");
    setRegState("Maharashtra");
    setRegPinCode("");
    setRegTravelCategory("Daily Passenger");
    setRegTravelCategoryOther("");
    setRegVolunteerInterests([]);
    setRegAcceptedDeclaration(false);
    setRegDeclarationPlace("");
    setRegPhoto("commuter_male_1");
    setRegSignature("");
    setRegSignatureType("draw");
    setRegStep(1);

    // Switch to membership tab to showcase dynamic card
    setCurrentTab("membership");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      showToast("Please enter your email and password.", "error");
      return;
    }

    const existingUsersRaw = localStorage.getItem("mrpwa_users");
    const users: User[] = existingUsersRaw ? JSON.parse(existingUsersRaw) : [];
    
    // Find matching user
    const foundUser = users.find((u) => u.email.toLowerCase() === loginEmail.toLowerCase());
    if (!foundUser) {
      showToast("No account found with this email. Please register first.", "error");
      return;
    }

    // Successful login (for demo purposes we bypass password security, only validating user presence)
    localStorage.setItem("mrpwa_current_user", JSON.stringify(foundUser));
    setCurrentUser(foundUser);
    showToast(`Welcome back, ${foundUser.name}!`, "success");
    setLoginEmail("");
    setLoginPassword("");
    setCurrentTab("forum");
  };

  const handleLogout = () => {
    localStorage.removeItem("mrpwa_current_user");
    setCurrentUser(null);
    showToast("You have safely logged out of the portal.", "info");
    setCurrentTab("home");
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    const degX = (mouseY / (height / 2)) * -15; // Limit rotation to max 15 degrees
    const degY = (mouseX / (width / 2)) * 15;
    setCardTilt({ x: degX, y: degY });
  };

  const handleCardMouseLeave = () => {
    setCardTilt({ x: 0, y: 0 });
  };

  // Forum Handlers
  const handleLikePost = (postId: string) => {
    if (!currentUser) {
      showToast("Please register or login to upvote or participate in the discussion forum.", "info");
      return;
    }

    const updatedPosts = posts.map((p) => {
      if (p.id === postId) {
        const likedBy = p.likedBy || [];
        const alreadyLiked = likedBy.includes(currentUser.email);
        let nextLikes = p.likes;
        let nextLikedBy = [...likedBy];

        if (alreadyLiked) {
          nextLikes -= 1;
          nextLikedBy = nextLikedBy.filter((email) => email !== currentUser.email);
          showToast("Upvote retracted.", "info");
        } else {
          nextLikes += 1;
          nextLikedBy.push(currentUser.email);
          showToast("Post upvoted successfully!", "success");
        }

        return { ...p, likes: nextLikes, likedBy: nextLikedBy };
      }
      return p;
    });

    setPosts(updatedPosts);
    localStorage.setItem("mrpwa_posts", JSON.stringify(updatedPosts));

    // Also update selected post state if currently viewing details
    if (selectedPost && selectedPost.id === postId) {
      const likedBy = selectedPost.likedBy || [];
      const alreadyLiked = likedBy.includes(currentUser.email);
      setSelectedPost({
        ...selectedPost,
        likes: alreadyLiked ? selectedPost.likes - 1 : selectedPost.likes + 1,
        likedBy: alreadyLiked 
          ? likedBy.filter((e) => e !== currentUser.email)
          : [...likedBy, currentUser.email]
      });
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      showToast("Please login or register to write replies.", "error");
      return;
    }
    if (!newCommentText.trim()) {
      showToast("Please enter text before replying.", "error");
      return;
    }
    if (!selectedPost) return;

    const newComment: Comment = {
      id: getUniqueId("comment"),
      authorName: currentUser.name,
      content: newCommentText,
      createdAt: "Just now"
    };

    const currentPostComments = postComments[selectedPost.id] || [];
    const updatedCommentsList = [newComment, ...currentPostComments];
    const updatedCommentsMap = {
      ...postComments,
      [selectedPost.id]: updatedCommentsList
    };

    setPostComments(updatedCommentsMap);
    localStorage.setItem("mrpwa_comments", JSON.stringify(updatedCommentsMap));

    // Update comment counter in original post list
    const updatedPosts = posts.map((p) => {
      if (p.id === selectedPost.id) {
        return { ...p, commentsCount: updatedCommentsList.length };
      }
      return p;
    });

    setPosts(updatedPosts);
    localStorage.setItem("mrpwa_posts", JSON.stringify(updatedPosts));
    
    // Update active selected post with new comment count
    setSelectedPost({ ...selectedPost, commentsCount: updatedCommentsList.length });
    setNewCommentText("");
    showToast("Reply published to discussion thread.", "success");
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      showToast("You must have an active membership account to post new topics.", "error");
      return;
    }
    if (!newPostTitle || !newPostContent) {
      showToast("Please write both a title and descriptive content.", "error");
      return;
    }

    const newPost: ForumPost = {
      id: getUniqueId("post"),
      title: newPostTitle,
      content: newPostContent,
      authorName: currentUser.name,
      authorId: currentUser.id,
      category: newPostCategory,
      route: newPostRoute,
      createdAt: "Just now",
      likes: 1, // Auto-liked by creator
      likedBy: [currentUser.email],
      commentsCount: 0
    };

    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem("mrpwa_posts", JSON.stringify(updatedPosts));

    // Clear and close
    setNewPostTitle("");
    setNewPostContent("");
    setIsNewPostModalOpen(false);
    showToast("New forum topic added successfully!", "success");
  };

  // Filter posts based on category and search query
  const filteredPosts = posts.filter((p) => {
    const categoryMatch = selectedCategory === "All" || p.category === selectedCategory;
    const queryMatch = 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.route.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && queryMatch;
  });

  // Category labels and icon pairing helper
  const categoryOptions = [
    "All",
    "Train Schedules & Capacity",
    "Station Amenities",
    "Safety & Security",
    "Ticket Concessions",
    "General Welfare"
  ];

  // Core Campaigns/Mission categories for landing page
  const campaigns = [
    {
      title: "Passenger Safety & Surveillance",
      description: "Securing evening railway commutes through enhanced RPF coordination, panic buttons, and fully operational CCTV grids across station fringes.",
      stats: "75% Drop in Unreported Night Thefts",
      achieved: "84 well-lit station zones added this quarter alone, backed by late-night volunteer companion walks.",
      icon: <ShieldCheck className="w-8 h-8 text-[#D4AF37]" />
    },
    {
      title: "Clean Platforms & Sanitation",
      description: "Demanding strict oversight on platform garbage clearing, hygienic passenger washrooms, and fully accessible water purifiers.",
      stats: "240+ Stations Monitored Yearly",
      achieved: "Active station deep cleans organized directly by MRPWA representatives, bringing cleaner facilities to 50k+ daily commuters.",
      icon: <CheckCircle className="w-8 h-8 text-[#D4AF37]" />
    },
    {
      title: "Capacity & Schedule Tuning",
      description: "Gathering and packaging route congestion surveys to pressure the Ministry for supplementary ladies-only local specials and peak hour coach upgrades.",
      stats: "4 New Local Specials Added",
      achieved: "Presented structural data-driven route reports which secured a critical time-table upgrade on busy morning transits.",
      icon: <Train className="w-8 h-8 text-[#D4AF37]" />
    },
    {
      title: "Restoration of Travel Concessions",
      description: "Active petition drives and legal representations advocating for the return of senior citizen concessions and expanding student passes to express train lines.",
      stats: "15,000+ Signatures Gathered",
      achieved: "A central delegation is representing our passenger issues in parliament next month.",
      icon: <Award className="w-8 h-8 text-[#D4AF37]" />
    }
  ];

  return (
    <div className="min-h-screen text-white bg-[#001B3D] selection:bg-[#D4AF37]/30 selection:text-[#D4AF37] relative overflow-x-hidden flex flex-col justify-between font-sans">
      
      {/* Background Decoration: Subtitle Tracks */}
      <div className="absolute top-[420px] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent pointer-events-none z-0"></div>
      <div className="absolute top-[435px] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent pointer-events-none z-0"></div>

      {/* Decorative Frame */}
      <div className="absolute top-6 left-6 right-6 bottom-6 border border-white/5 pointer-events-none z-40 hidden md:block"></div>

      {/* Toast Overlay */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-3 max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className={`p-4 rounded-xl shadow-2xl border flex gap-3 items-start pointer-events-auto ${
                toast.type === "success" 
                  ? "bg-[#0B2516] border-emerald-500/30 text-emerald-300"
                  : toast.type === "error"
                  ? "bg-[#2D0D14] border-rose-500/30 text-rose-300"
                  : "bg-[#0E1E38] border-blue-500/30 text-blue-300"
              }`}
            >
              <div className="mt-0.5">
                {toast.type === "success" ? (
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                ) : toast.type === "error" ? (
                  <AlertTriangle className="w-5 h-5 text-rose-400" />
                ) : (
                  <Info className="w-5 h-5 text-blue-400" />
                )}
              </div>
              <div className="flex-1 text-sm font-medium">{toast.message}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Background radial glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[150px] pointer-events-none" />

      {/* --- Header Section --- */}
      <header className="sticky top-0 z-40 bg-[#001B3D]/95 backdrop-blur-md border-b border-white/10 print-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
          {/* Logo Brand */}
          <div 
            onClick={() => setCurrentTab("home")}
            className="flex items-center gap-4 cursor-pointer group"
          >
            <div className="relative w-11 h-11 border-2 border-[#D4AF37] flex items-center justify-center rotate-45 transition-all duration-300 group-hover:bg-[#D4AF37]">
              <div className="-rotate-45 text-[#D4AF37] group-hover:text-[#001B3D] transition-colors">
                <Train className="w-5 h-5" />
              </div>
            </div>
            <div>
              <span className="font-display font-bold text-sm tracking-widest text-white block">
                MAHANAGAR
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#D4AF37] block">
                Rail Association
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-3">
            <button
              onClick={() => setCurrentTab("home")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                currentTab === "home" 
                  ? "bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/15" 
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              Mission
            </button>
            <button
              onClick={() => setCurrentTab("forum")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                currentTab === "forum" 
                  ? "bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/15" 
                  : "text-white/70 hover:text-white hover:bg-white/5"
              }`}
            >
              Forums
            </button>
            {currentUser && (
              <button
                onClick={() => setCurrentTab("membership")}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  currentTab === "membership" 
                    ? "bg-[#D4AF37] text-[#001B3D] shadow-md shadow-[#D4AF37]/15" 
                  : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                My Card
              </button>
            )}
          </nav>

          {/* User Auth Buttons */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <div 
                  onClick={() => setCurrentTab("membership")}
                  className="hidden sm:flex flex-col items-end cursor-pointer group"
                >
                  <span className="text-xs font-semibold text-white/90 group-hover:text-[#D4AF37] transition-colors">
                    {currentUser.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#D4AF37]">
                    {currentUser.id}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-full border border-white/10 hover:border-rose-500/50 hover:bg-rose-950/20 text-white/70 hover:text-rose-400 transition-all cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setAuthTab("login");
                    setCurrentTab("auth");
                  }}
                  className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    setAuthTab("register");
                    setCurrentTab("auth");
                  }}
                  className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest bg-[#D4AF37] text-[#001B3D] shadow-lg shadow-[#D4AF37]/10 hover:shadow-[#D4AF37]/25 hover:scale-105 transition-all duration-200 cursor-pointer"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* --- Main Content Area with Transitions --- */}
      <main className="flex-1 pb-20 md:pb-0">
        <AnimatePresence mode="wait">
          {currentTab === "home" && (
            <motion.div
              key="home-page"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="pb-20"
            >
              {/* Hero Banner Section */}
              <section className="relative pt-12 md:pt-24 pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                  
                  {/* Subtle Association Badge */}
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.2em] mb-8"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Est. 1998 • Passenger Advocacy
                  </motion.div>

                  {/* Majestic Title */}
                  <motion.h1 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15 }}
                    className="font-serif text-5xl sm:text-7xl leading-tight tracking-normal text-white max-w-4xl mx-auto"
                  >
                    Dignity in Every <br />
                    <span className="italic text-[#D4AF37]">Commute.</span>
                  </motion.h1>

                  {/* Professional Subheading */}
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mt-6 text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed"
                  >
                    Advocating for the welfare of millions. Join the collective voice shaping the future of metropolitan rail travel through unity and action. Preserving safety, comfort, and concessions.
                  </motion.p>

                  {/* High Animation Train Track gliding crosswise */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="my-10"
                  >
                    <TrainIllustration />
                  </motion.div>

                  {/* Clear Call To Actions (Pill shaped animated buttons) */}
                  <motion.div 
                    initial={{ y: 15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.35 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
                  >
                    <button
                      onClick={() => {
                        setAuthTab("register");
                        setCurrentTab("auth");
                      }}
                      className="w-full sm:w-auto px-10 py-4 bg-[#D4AF37] text-[#001B3D] rounded-full font-bold uppercase text-xs tracking-widest shadow-xl shadow-[#D4AF37]/10 hover:bg-amber-400 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    >
                      Become a Member
                    </button>
                    <button
                      onClick={() => setCurrentTab("forum")}
                      className="w-full sm:w-auto px-10 py-4 border border-white/20 rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white/10 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      Explore Forums
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>

                </div>
              </section>

              {/* Real-time Station Updates Google Search Section */}
              <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
                <div className="bg-[#001026]/40 backdrop-blur-md border border-white/5 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-48 h-48 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
                  
                  <div className="text-center max-w-2xl mx-auto mb-8">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-[#D4AF37] text-[10px] font-mono uppercase tracking-wider">
                      <Globe className="w-3 h-3 animate-pulse" />
                      Live Web Grounding • Google Search
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-white mt-3 font-bold">
                      Station Service Updates & Headlines
                    </h2>
                    <p className="text-xs text-white/60 mt-2 leading-relaxed">
                      Enter any railway station name to query live service notices, transit delays, safety advisories, and track maintenance bulletins fetched directly from live search indexes.
                    </p>
                  </div>

                  {/* Search Bar Input Form */}
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleStationSearch(updateStationInput);
                    }}
                    className="max-w-xl mx-auto"
                  >
                    <div className="flex flex-col sm:flex-row gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-white/40" />
                        <input
                          type="text"
                          required
                          value={updateStationInput}
                          onChange={(e) => setUpdateStationInput(e.target.value)}
                          placeholder="Enter station name (e.g. Kalyan Junction, CST Mumbai, Thane)"
                          className="w-full pl-10 pr-4 py-3 bg-black/35 border border-white/10 rounded-xl text-white placeholder-white/35 text-xs focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isSearchingUpdates}
                        className="px-6 py-3 bg-[#D4AF37] hover:bg-amber-400 disabled:bg-[#D4AF37]/50 text-[#001B3D] rounded-xl font-bold uppercase text-[10px] tracking-widest transition-all shadow-lg shadow-[#D4AF37]/10 flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                      >
                        {isSearchingUpdates ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            Searching...
                          </>
                        ) : (
                          <>
                            <Search className="w-3.5 h-3.5" />
                            Search Live
                          </>
                        )}
                      </button>
                    </div>

                    {/* Pre-fill Suggestion Chips */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                      <span className="text-[10px] text-white/40 uppercase font-mono mr-1">Popular:</span>
                      {["CST Mumbai", "Kalyan", "Thane", "Dadar", "Panvel", "New Delhi"].map((stationName) => (
                        <button
                          key={stationName}
                          type="button"
                          onClick={() => {
                            setUpdateStationInput(stationName);
                            handleStationSearch(stationName);
                          }}
                          className="px-3 py-1 text-[10px] font-medium bg-white/5 border border-white/5 hover:border-[#D4AF37]/30 hover:bg-white/10 text-white/70 hover:text-white rounded-full transition-all cursor-pointer"
                        >
                          {stationName}
                        </button>
                      ))}
                    </div>
                  </form>

                  {/* LOADING STATE DISPLAY */}
                  {isSearchingUpdates && (
                    <div className="mt-8 p-6 bg-black/20 border border-white/5 rounded-2xl flex flex-col items-center justify-center space-y-4 max-w-xl mx-auto">
                      <div className="relative flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full border-2 border-dashed border-[#D4AF37]/30 animate-spin" style={{ animationDuration: "3s" }} />
                        <Train className="w-5 h-5 text-[#D4AF37] absolute animate-pulse" />
                      </div>
                      <div className="text-center space-y-1">
                        <p className="text-xs font-mono text-[#D4AF37] animate-pulse">Retrieving Google Search indexes...</p>
                        <p className="text-[10px] text-white/40">{"Querying live announcements for \"" + updateStationInput + "\"..."}</p>
                      </div>
                    </div>
                  )}

                  {/* ERROR DISPLAY */}
                  {searchUpdatesError && (
                    <div className="mt-8 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-left max-w-xl mx-auto flex gap-3 items-start">
                      <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider">Search Failed</h4>
                        <p className="text-[11px] text-white/70 mt-1 leading-relaxed">
                          {searchUpdatesError}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* SEARCH RESULTS DISPLAY */}
                  {stationUpdatesData && !isSearchingUpdates && (
                    <div className="mt-8 text-left space-y-5 max-w-2xl mx-auto">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div>
                          <span className="text-[10px] font-mono text-white/40 block uppercase">Results for</span>
                          <h3 className="text-base font-serif font-bold text-white flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-[#D4AF37]" />
                            {stationUpdatesData.station} Station
                          </h3>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/15 border border-emerald-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          Verified Current
                        </span>
                      </div>

                      {/* Updates Grid */}
                      <div className="grid grid-cols-1 gap-4">
                        {stationUpdatesData.updates && stationUpdatesData.updates.length > 0 ? (
                          stationUpdatesData.updates.map((item: any, idx: number) => {
                            // Determine border/badge color based on status
                            const statusLower = item.status?.toLowerCase() || "";
                            let badgeColor = "bg-blue-500/10 text-blue-400 border-blue-500/20";
                            if (statusLower.includes("alert") || statusLower.includes("danger") || statusLower.includes("disrupt")) {
                              badgeColor = "bg-rose-500/10 text-rose-400 border-rose-500/20";
                            } else if (statusLower.includes("delay") || statusLower.includes("warn")) {
                              badgeColor = "bg-amber-500/10 text-amber-400 border-amber-500/20";
                            } else if (statusLower.includes("good") || statusLower.includes("normal") || statusLower.includes("active")) {
                              badgeColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
                            } else if (statusLower.includes("info")) {
                              badgeColor = "bg-purple-500/10 text-purple-400 border-purple-500/20";
                            }

                            return (
                              <div 
                                key={idx} 
                                className="p-4 bg-black/20 border border-white/5 rounded-xl hover:bg-black/30 transition-all flex flex-col justify-between"
                              >
                                <div className="space-y-1.5">
                                  <div className="flex items-center justify-between flex-wrap gap-2">
                                    <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase border ${badgeColor}`}>
                                      {item.status || "Information"}
                                    </span>
                                    <span className="text-[9px] font-mono text-white/40 flex items-center gap-1">
                                      <Clock className="w-3 h-3" />
                                      {item.date}
                                    </span>
                                  </div>
                                  <h4 className="font-sans font-bold text-xs sm:text-sm text-white">
                                    {item.title}
                                  </h4>
                                  <p className="text-xs text-white/70 leading-relaxed">
                                    {item.summary}
                                  </p>
                                </div>

                                <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-white/40">
                                  <span>Source: {item.source}</span>
                                  {item.sourceUrl && (
                                    <a 
                                      href={item.sourceUrl} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="text-[#D4AF37] hover:text-amber-400 hover:underline flex items-center gap-1 transition-all"
                                    >
                                      Full Report
                                      <ExternalLink className="w-3 h-3" />
                                    </a>
                                  )}
                                </div>
                              </div>
                            );
                          })
                        ) : (
                          <div className="p-6 text-center text-white/50 text-xs">
                            No service update bulletins reported for this terminal. Everything appears to be operating normally.
                          </div>
                        )}
                      </div>

                      {/* Google Search Citations List */}
                      {stationUpdatesData.citations && stationUpdatesData.citations.length > 0 && (
                        <div className="p-3 bg-black/30 border border-white/5 rounded-xl space-y-2">
                          <span className="text-[9px] font-mono uppercase tracking-wider text-white/40 block">Google Search References</span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[10px] font-mono">
                            {stationUpdatesData.citations.map((cite: any, citeIdx: number) => (
                              <a 
                                key={citeIdx}
                                href={cite.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 text-white/60 hover:text-[#D4AF37] transition-all truncate"
                              >
                                <Globe className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                                <span className="truncate hover:underline">{cite.title || cite.uri}</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </section>

              {/* Real-time Association Statistics Counters */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
                <div className="bg-black/20 backdrop-blur-md border border-white/5 rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/5 overflow-hidden">
                  <div className="flex flex-col justify-center p-8 group hover:bg-white/5 transition-colors text-left">
                    <span className="text-[#D4AF37] font-serif text-3xl sm:text-4xl mb-1">12,500+</span>
                    <span className="text-xs uppercase tracking-widest text-white/50 font-bold mb-3">Registered Members</span>
                    <p className="text-[11px] text-white/40 leading-tight">A powerful collective advocating for safer, cleaner transit.</p>
                  </div>
                  <div className="flex flex-col justify-center p-8 group hover:bg-white/5 transition-colors text-left">
                    <span className="text-white font-serif text-3xl sm:text-4xl mb-1">84+</span>
                    <span className="text-xs uppercase tracking-widest text-white/50 font-bold mb-3">RPF Patrol Guards</span>
                    <p className="text-[11px] text-white/40 leading-tight">Expert night-patrol companion walks added this quarter.</p>
                  </div>
                  <div className="flex flex-col justify-center p-8 group hover:bg-white/5 transition-colors text-left">
                    <span className="text-white font-serif text-3xl sm:text-4xl mb-1">1,200+</span>
                    <span className="text-xs uppercase tracking-widest text-white/50 font-bold mb-3">Grievances Resolved</span>
                    <p className="text-[11px] text-white/40 leading-tight">Expert aid and legal support resolved for commuter rights.</p>
                  </div>
                  <div className="flex flex-col justify-center p-8 group hover:bg-white/5 transition-colors text-left">
                    <div className="flex items-center gap-2 mb-2">
                       <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                       <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">Live Status</span>
                    </div>
                    <span className="text-white font-serif text-xl">Active Helpdesk</span>
                    <p className="text-[11px] text-white/40 leading-tight mt-2">24/7 passenger-welfare assistance lines open.</p>
                  </div>
                </div>
              </section>

              {/* Our Campaign and Mission Showcase (Interactive Cards) */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <div className="inline-block">
                    <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.3em] border-b border-[#D4AF37]/40 pb-2 mb-4 block">Welfare Campaigns</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-5xl text-white">
                    Our Core Pillars & <span className="italic text-[#D4AF37]">Actions</span>
                  </h2>
                  <p className="text-sm text-white/60 mt-3 max-w-lg mx-auto">
                    We convert public commuter concerns into direct institutional upgrades. Hover over each card to view recent achievements.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
                  {campaigns.map((camp, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.01 }}
                      onClick={() => setSelectedCampaign(camp)}
                      className="p-6 bg-black/20 backdrop-blur-md border border-white/5 rounded-xl hover:bg-white/5 hover:border-[#D4AF37]/30 transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="p-3 rounded-lg bg-white/5 border border-[#D4AF37]/30 group-hover:border-[#D4AF37] transition-all">
                            {camp.icon}
                          </div>
                          <h3 className="font-serif text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                            {camp.title}
                          </h3>
                        </div>
                        <p className="text-sm text-white/70 leading-relaxed font-sans">
                          {camp.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                        <span className="text-emerald-400 font-bold">{camp.stats}</span>
                        <span className="text-[#D4AF37] group-hover:underline flex items-center gap-1">
                          View details <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Timeline Section */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-white/5">
                <div className="p-8 bg-black/20 backdrop-blur-md border border-white/5 rounded-2xl">
                  <div className="max-w-3xl mx-auto">
                    <h3 className="font-serif text-2xl font-bold text-white text-center mb-10">
                      Our Progress & Historical Milestones
                    </h3>
                    
                    <div className="space-y-8 relative before:absolute before:inset-0 before:left-3.5 before:w-[2px] before:bg-white/5">
                      
                      {/* Milestone 1 */}
                      <div className="relative pl-10">
                        <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-[#D4AF37] border-4 border-[#001B3D]" />
                        <span className="text-xs font-mono text-[#D4AF37] font-semibold">NOVEMBER 2021</span>
                        <h4 className="font-serif font-bold text-base text-white mt-1">Foundation of MRPWA</h4>
                        <p className="text-sm text-white/70 mt-1">
                          Formed by 45 initial passengers in response to safety concerns on evening fast local routes. Registered as an official Welfare Association.
                        </p>
                      </div>

                      {/* Milestone 2 */}
                      <div className="relative pl-10">
                        <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-white/20 border-4 border-[#001B3D]" />
                        <span className="text-xs font-mono text-white/40">JULY 2023</span>
                        <h4 className="font-serif font-bold text-base text-white mt-1">First Major Victory: Escalator & Ramp Upgrades</h4>
                        <p className="text-sm text-white/70 mt-1">
                          Successfully petitioned for ramp access and escalators at 12 primary connecting suburban junctions.
                        </p>
                      </div>

                      {/* Milestone 3 */}
                      <div className="relative pl-10">
                        <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-[#D4AF37] border-4 border-[#001B3D]" />
                        <span className="text-xs font-mono text-[#D4AF37] font-semibold">MAY 2025</span>
                        <h4 className="font-serif font-bold text-base text-white mt-1">Late-Night Ladies Security Initiative</h4>
                        <p className="text-sm text-white/70 mt-1">
                          Collaborated with local authorities to double evening guard presence on ladies general compartments on peak suburban routes.
                        </p>
                      </div>

                    </div>
                  </div>
                </div>
              </section>

              {/* Interactive Call to Action Footer block */}
              <section className="max-w-5xl mx-auto px-4 mt-8">
                <div className="p-8 md:p-12 bg-black/20 backdrop-blur-md border border-[#D4AF37]/20 rounded-2xl text-center shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-white">
                    Ready to stand up for your commuter rights?
                  </h3>
                  <p className="text-white/70 text-sm max-w-xl mx-auto mt-4 leading-relaxed">
                    Membership is entirely free and grants you full access to post grievances, request safety audits, and receive a digital Passenger ID card.
                  </p>
                  <div className="mt-8">
                    <button
                      onClick={() => {
                        setAuthTab("register");
                        setCurrentTab("auth");
                      }}
                      className="px-10 py-4 rounded-full font-bold uppercase text-xs tracking-widest bg-[#D4AF37] text-[#001B3D] shadow-xl shadow-[#D4AF37]/10 hover:bg-amber-400 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    >
                      Become a Member
                    </button>
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* --- Auth (Sign In / Register) Portal --- */}
          {currentTab === "auth" && (
            <motion.div
              key="auth-page"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className={`${authTab === "register" ? "max-w-3xl" : "max-w-md"} mx-auto px-4 py-16 transition-all duration-300`}
            >
              <div className="bg-black/20 backdrop-blur-md border border-white/5 rounded-2xl shadow-2xl p-6 md:p-8 relative">
                {/* Back Link */}
                <button 
                  onClick={() => setCurrentTab("home")}
                  className="absolute -top-12 left-0 text-xs font-semibold text-white/50 hover:text-white flex items-center gap-1"
                >
                  &larr; Back to Landing Page
                </button>

                <div className="flex rounded-lg bg-black/20 p-1 mb-8 border border-white/5">
                  <button
                    onClick={() => setAuthTab("login")}
                    className={`flex-1 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${
                      authTab === "login" 
                        ? "bg-[#D4AF37] text-[#001B3D] shadow" 
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    Login
                  </button>
                  <button
                    onClick={() => setAuthTab("register")}
                    className={`flex-1 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${
                      authTab === "register" 
                        ? "bg-[#D4AF37] text-[#001B3D] shadow" 
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    Register
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {authTab === "login" ? (
                    <motion.div
                      key="login-form"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                    >
                      <div className="mb-6">
                        <h2 className="font-serif text-xl font-bold text-white">Welcome Representative</h2>
                        <p className="text-xs text-white/50 mt-1">Sign in using your email address to write replies and participate in discussions.</p>
                      </div>

                      <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1.5">
                            Email Address
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. rajshukla@gmail.com"
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-black/10 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1.5">
                            Password
                          </label>
                          <input
                            type="password"
                            required
                            placeholder="Enter login password"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-black/10 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-3.5 rounded-full font-bold uppercase text-xs tracking-widest bg-[#D4AF37] hover:bg-amber-400 text-[#001B3D] shadow-lg transition-all cursor-pointer mt-2"
                        >
                          Sign In Securely
                        </button>
                      </form>

                      {/* Default logins for preview */}
                      <div className="mt-8 p-3.5 bg-black/15 rounded-xl border border-white/5 text-xs">
                        <span className="font-semibold text-[#D4AF37] block mb-1">💡 Sandbox Access Info:</span>
                        <p className="text-slate-400 text-[11px] leading-relaxed">
                          Since Firebase cloud database setup was bypassed, your account is stored instantly in browser <code className="text-slate-200">localStorage</code>. To demo instantly, toggle above to <strong>Become MRPWA Member</strong> to register!
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="register-form"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                    >
                      <div className="mb-4">
                        <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest font-bold">Official Application Portal</span>
                        <h2 className="font-serif text-2xl font-bold text-white mt-0.5 font-bold">Free Membership Registration</h2>
                        <p className="text-xs text-white/50 mt-1">Submit the physical form details digitally to claim your verified digital passenger ID card instantly.</p>
                      </div>

                      {/* Wizard Step Header */}
                      <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4 mt-2">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold transition-all shrink-0 ${regStep >= 1 ? 'bg-[#D4AF37] text-[#001B3D]' : 'bg-white/10 text-white/40'}`}>1</div>
                          <span className={`text-[9px] sm:text-[10px] font-mono uppercase tracking-wider ${regStep === 1 ? 'text-[#D4AF37] font-bold' : 'text-white/40'}`}>
                            <span className="inline sm:hidden">Info</span>
                            <span className="hidden sm:inline">Personal</span>
                          </span>
                        </div>
                        <div className="h-[1px] bg-white/10 flex-1 mx-1 sm:mx-2 min-w-[10px]" />
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold transition-all shrink-0 ${regStep >= 2 ? 'bg-[#D4AF37] text-[#001B3D]' : 'bg-white/10 text-white/40'}`}>2</div>
                          <span className={`text-[9px] sm:text-[10px] font-mono uppercase tracking-wider ${regStep === 2 ? 'text-[#D4AF37] font-bold' : 'text-white/40'}`}>
                            <span className="inline sm:hidden">Address</span>
                            <span className="hidden sm:inline">Address & Route</span>
                          </span>
                        </div>
                        <div className="h-[1px] bg-white/10 flex-1 mx-1 sm:mx-2 min-w-[10px]" />
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold transition-all shrink-0 ${regStep >= 3 ? 'bg-[#D4AF37] text-[#001B3D]' : 'bg-white/10 text-white/40'}`}>3</div>
                          <span className={`text-[9px] sm:text-[10px] font-mono uppercase tracking-wider ${regStep === 3 ? 'text-[#D4AF37] font-bold' : 'text-white/40'}`}>
                            <span className="inline sm:hidden">Welfare</span>
                            <span className="hidden sm:inline">Welfare & Submit</span>
                          </span>
                        </div>
                      </div>

                      <form onSubmit={handleRegister} className="space-y-5">
                        {/* --- STEP 1: APPLICANT DETAILS --- */}
                        {regStep === 1 && (
                          <div className="space-y-4">
                            <div className="border-l-2 border-[#D4AF37] pl-3 py-0.5">
                              <h3 className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider font-bold">1. Applicant Details</h3>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Full Name *
                                </label>
                                <input
                                  type="text"
                                  required
                                  placeholder="e.g. Raj Deshmukh"
                                  value={regName}
                                  onChange={(e) => setRegName(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Father&apos;s / Husband&apos;s Name *
                                </label>
                                <input
                                  type="text"
                                  required
                                  placeholder="e.g. Mehmood Deshmukh"
                                  value={regFatherOrHusbandName}
                                  onChange={(e) => setRegFatherOrHusbandName(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Date of Birth *
                                </label>
                                <input
                                  type="date"
                                  required
                                  value={regDateOfBirth}
                                  onChange={(e) => setRegDateOfBirth(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Gender *
                                </label>
                                <select
                                  value={regGender}
                                  onChange={(e) => setRegGender(e.target.value as any)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#001B3D] border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] text-sm"
                                >
                                  <option value="Male">Male</option>
                                  <option value="Female">Female</option>
                                  <option value="Other">Other</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Occupation *
                                </label>
                                <input
                                  type="text"
                                  required
                                  placeholder="e.g. Professional, Student"
                                  value={regOccupation}
                                  onChange={(e) => setRegOccupation(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Mobile Number *
                                </label>
                                <input
                                  type="tel"
                                  required
                                  placeholder="e.g. 9876543210"
                                  value={regPhone}
                                  onChange={(e) => setRegPhone(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>

                              <div>
                                <div className="flex items-center justify-between mb-1">
                                  <label className="block text-xs font-bold text-white/70 uppercase tracking-wider">
                                    WhatsApp Number
                                  </label>
                                  <label className="flex items-center gap-1.5 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={regSameAsMobile}
                                      onChange={(e) => setRegSameAsMobile(e.target.checked)}
                                      className="rounded bg-black/40 border-white/10 text-[#D4AF37] focus:ring-0 w-3 h-3"
                                    />
                                    <span className="text-[10px] text-white/50">Same as Mobile</span>
                                  </label>
                                </div>
                                <input
                                  type="tel"
                                  disabled={regSameAsMobile}
                                  placeholder={regSameAsMobile ? regPhone || "Same as Mobile" : "e.g. 9876543210"}
                                  value={regSameAsMobile ? "" : regWhatsAppNumber}
                                  onChange={(e) => setRegWhatsAppNumber(e.target.value)}
                                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:border-[#D4AF37] ${
                                    regSameAsMobile 
                                      ? "bg-white/5 border-white/5 text-white/40 cursor-not-allowed" 
                                      : "bg-black/20 border-white/10 text-white placeholder-white/30"
                                  }`}
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Email Address *
                                </label>
                                <input
                                  type="email"
                                  required
                                  placeholder="e.g. name@domain.com"
                                  value={regEmail}
                                  onChange={(e) => setRegEmail(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Create Password *
                                </label>
                                <input
                                  type="password"
                                  required
                                  placeholder="Set secure login password"
                                  value={regPassword}
                                  onChange={(e) => setRegPassword(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>
                            </div>

                            {/* --- PASSENGER ID CARD PHOTO / AVATAR SELECTION --- */}
                            <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
                              <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                                <Camera className="w-4 h-4 text-[#D4AF37]" />
                                <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold">Passenger Identity Photograph *</h4>
                              </div>
                              <p className="text-[11px] text-white/50 leading-relaxed">
                                Select an official passenger avatar preset below, or upload a custom passport-sized portrait photograph from your device.
                              </p>

                              {/* Preset Grid */}
                              <div>
                                <label className="block text-[10px] font-mono uppercase text-white/40 tracking-wider mb-2">Preset Commuter Avatars</label>
                                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                                  {PRESET_AVATARS.map((av) => (
                                    <button
                                      key={av.id}
                                      type="button"
                                      onClick={() => setRegPhoto(av.id)}
                                      className={`relative p-1 rounded-lg border flex flex-col items-center justify-center transition-all bg-black/30 hover:bg-black/50 ${
                                        regPhoto === av.id ? "border-[#D4AF37] ring-1 ring-[#D4AF37]/30" : "border-white/10"
                                      }`}
                                    >
                                      <div className="w-10 h-10 mb-1">
                                        {PRESET_AVATARS.find(x => x.id === av.id)?.svg}
                                      </div>
                                      <span className="text-[8px] text-white/60 font-mono text-center truncate w-full">{av.label}</span>
                                      {regPhoto === av.id && (
                                        <div className="absolute top-1 right-1 bg-[#D4AF37] rounded-full p-0.5">
                                          <Check className="w-2 h-2 text-[#001B3D] stroke-[3.5px]" />
                                        </div>
                                      )}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Custom Upload Area */}
                              <div className="pt-2 border-t border-white/5">
                                <label className="block text-[10px] font-mono uppercase text-white/40 tracking-wider mb-2">Or Upload Custom Portrait (Max 1MB)</label>
                                <div className="flex flex-col sm:flex-row items-center gap-4">
                                  {/* Current Photo Preview */}
                                  <div className="flex items-center justify-center p-1 border border-white/10 rounded-xl bg-black/40">
                                    <UserAvatar photo={regPhoto} className="w-16 h-16" />
                                  </div>

                                  <div className="flex-1 w-full">
                                    <label className="relative flex flex-col items-center justify-center w-full h-16 border border-dashed border-white/20 rounded-xl cursor-pointer hover:bg-white/5 hover:border-[#D4AF37]/50 transition-all">
                                      <div className="flex items-center gap-2 text-white/60">
                                        <Upload className="w-4 h-4 text-[#D4AF37]" />
                                        <span className="text-xs font-medium">Browse photo from device</span>
                                      </div>
                                      <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) => {
                                          const file = e.target.files?.[0];
                                          if (file) {
                                            if (file.size > 1024 * 1024) {
                                              showToast("File size too large. Please upload an image under 1MB.", "error");
                                              return;
                                            }
                                            const reader = new FileReader();
                                            reader.onload = () => {
                                              if (typeof reader.result === "string") {
                                                setRegPhoto(reader.result);
                                                showToast("Custom photograph uploaded and verified successfully!", "success");
                                              }
                                            };
                                            reader.readAsDataURL(file);
                                          }
                                        }}
                                      />
                                    </label>
                                    <div className="text-[9px] text-white/40 mt-1 flex items-center gap-1">
                                      <Info className="w-3 h-3 text-[#D4AF37]" />
                                      Image will be converted to high resolution Base64 vector inside local storage.
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1.5">
                                Voluntary Tier Selection
                              </label>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <label className={`p-3 rounded-lg border cursor-pointer flex flex-col justify-between ${
                                  regTier === "Standard" 
                                    ? "border-[#D4AF37] bg-[#D4AF37]/5" 
                                    : "border-white/10 bg-black/10"
                                }`}>
                                  <input 
                                    type="radio" 
                                    name="tier" 
                                    checked={regTier === "Standard"}
                                    onChange={() => setRegTier("Standard")}
                                    className="sr-only" 
                                  />
                                  <span className="text-xs font-bold text-white">Standard Member</span>
                                  <span className="text-[10px] text-white/40 mt-1">Standard free advocacy and portal access.</span>
                                </label>

                                <label className={`p-3 rounded-lg border cursor-pointer flex flex-col justify-between ${
                                  regTier === "Patron" 
                                    ? "border-[#D4AF37] bg-[#D4AF37]/5" 
                                    : "border-white/10 bg-black/10"
                                }`}>
                                  <input 
                                    type="radio" 
                                    name="tier" 
                                    checked={regTier === "Patron"}
                                    onChange={() => setRegTier("Patron")}
                                    className="sr-only" 
                                  />
                                  <div className="flex items-center gap-1 justify-between">
                                    <span className="text-xs font-bold text-[#D4AF37]">Patron Member</span>
                                    <span className="text-[9px] bg-[#D4AF37]/20 px-1 py-0.5 rounded text-[#D4AF37] font-mono">SUPPORTER</span>
                                  </div>
                                  <span className="text-[10px] text-white/40 mt-1">Voluntary helper team with priority coordination role.</span>
                                </label>
                              </div>
                            </div>

                            <div className="pt-4 flex justify-end">
                              <button
                                type="button"
                                onClick={() => {
                                  if (!regName || !regFatherOrHusbandName || !regDateOfBirth || !regPhone || !regEmail || !regPassword) {
                                    showToast("Please fill in all required profile fields (*).", "error");
                                    return;
                                  }
                                  setRegStep(2);
                                }}
                                className="px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest bg-[#D4AF37] hover:bg-amber-400 text-[#001B3D] hover:shadow-lg hover:shadow-[#D4AF37]/10 transition-all cursor-pointer flex items-center gap-1.5"
                              >
                                Next Step (Address)
                                <ChevronRight className="w-4 h-4 stroke-[2.5px]" />
                              </button>
                            </div>
                          </div>
                        )}

                        {/* --- STEP 2: RESIDENTIAL ADDRESS & ROUTE --- */}
                        {regStep === 2 && (
                          <div className="space-y-4">
                            <div className="border-l-2 border-[#D4AF37] pl-3 py-0.5">
                              <h3 className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider font-bold">2. Residential Address & Transit Route</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Flat / House No. *
                                </label>
                                <input
                                  type="text"
                                  required
                                  placeholder="e.g. Flat 104, Block B"
                                  value={regFlatHouseNo}
                                  onChange={(e) => setRegFlatHouseNo(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Building / Society Name *
                                </label>
                                <input
                                  type="text"
                                  required
                                  placeholder="e.g. Sea Breeze Heights"
                                  value={regBuildingSociety}
                                  onChange={(e) => setRegBuildingSociety(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                Area / Locality *
                              </label>
                              <input
                                type="text"
                                required
                                placeholder="e.g. Sector 15, Vashi"
                                value={regAreaLocality}
                                onChange={(e) => setRegAreaLocality(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                              />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  City *
                                </label>
                                <input
                                  type="text"
                                  required
                                  value={regCity}
                                  onChange={(e) => setRegCity(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  State *
                                </label>
                                <input
                                  type="text"
                                  required
                                  value={regState}
                                  onChange={(e) => setRegState(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  PIN Code *
                                </label>
                                <input
                                  type="text"
                                  required
                                  placeholder="e.g. 400703"
                                  value={regPinCode}
                                  onChange={(e) => setRegPinCode(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Preferred Train Line / Corridor *
                                </label>
                                <select
                                  value={regRoute}
                                  onChange={(e) => setRegRoute(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#001B3D] border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] text-sm"
                                >
                                  <option value="Central Main Line">Central Main Line</option>
                                  <option value="Western Line Corridor">Western Line Corridor</option>
                                  <option value="Harbour Line Line">Harbour Line Line</option>
                                  <option value="Trans-Harbour Corridor">Trans-Harbour Corridor</option>
                                  <option value="Northern Express Route">Northern Express Route</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Nearest Railway Station *
                                </label>
                                <input
                                  type="text"
                                  required
                                  placeholder="e.g. West Terminal"
                                  value={regStation}
                                  onChange={(e) => setRegStation(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                                />
                              </div>
                            </div>

                            <div className="pt-4 flex justify-between">
                              <button
                                type="button"
                                onClick={() => setRegStep(1)}
                                className="px-5 py-3 rounded-full font-bold uppercase text-xs tracking-widest bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all cursor-pointer"
                              >
                                &larr; Back
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (!regFlatHouseNo || !regBuildingSociety || !regAreaLocality || !regPinCode || !regStation) {
                                    showToast("Please fill all address and transit station fields (*).", "error");
                                    return;
                                  }
                                  setRegStep(3);
                                }}
                                className="px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest bg-[#D4AF37] hover:bg-amber-400 text-[#001B3D] hover:shadow-lg hover:shadow-[#D4AF37]/10 transition-all cursor-pointer flex items-center gap-1.5"
                              >
                                Next Step (Welfare)
                                <ChevronRight className="w-4 h-4 stroke-[2.5px]" />
                              </button>
                            </div>
                          </div>
                        )}

                        {/* --- STEP 3: WELFARE ACTIVITIES & SUBMIT --- */}
                        {regStep === 3 && (
                          <div className="space-y-4">
                            <div className="border-l-2 border-[#D4AF37] pl-3 py-0.5">
                              <h3 className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider font-bold">3. Transit Profile & Welfare Interest</h3>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                  Railway Travel Category *
                                </label>
                                <select
                                  value={regTravelCategory}
                                  onChange={(e) => setRegTravelCategory(e.target.value)}
                                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#001B3D] border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] text-sm"
                                >
                                  <option value="Daily Passenger">Daily Passenger</option>
                                  <option value="Student">Student</option>
                                  <option value="Senior Citizen">Senior Citizen</option>
                                  <option value="Women Passenger">Women Passenger</option>
                                  <option value="Business Passenger">Business Passenger</option>
                                  <option value="Occasional Passenger">Occasional Passenger</option>
                                  <option value="Divyang Passenger">Divyang Passenger</option>
                                  <option value="Other">Other Category</option>
                                </select>
                              </div>

                              {regTravelCategory === "Other" && (
                                <div>
                                  <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1">
                                    Specify Other Category *
                                  </label>
                                  <input
                                    type="text"
                                    required
                                    placeholder="e.g. Tourist, Railway Staff"
                                    value={regTravelCategoryOther}
                                    onChange={(e) => setRegTravelCategoryOther(e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                                  />
                                </div>
                              )}
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-2">
                                Volunteer Interest (Select Willing Assistance areas)
                              </label>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {[
                                  "Passenger Welfare Activities",
                                  "Safety Awareness Programs",
                                  "Railway Complaint Assistance",
                                  "Membership Drive",
                                  "Social Media Awareness",
                                  "Legal Assistance",
                                  "Emergency Assistance"
                                ].map((item) => {
                                  const isChecked = regVolunteerInterests.includes(item);
                                  return (
                                    <label 
                                      key={item} 
                                      className={`flex items-center gap-3 p-2.5 rounded-lg border cursor-pointer transition-all ${
                                        isChecked ? "bg-[#D4AF37]/5 border-[#D4AF37]/30 text-white" : "bg-black/10 border-white/5 text-white/60 hover:text-white"
                                      }`}
                                    >
                                      <input
                                        type="checkbox"
                                        checked={isChecked}
                                        onChange={() => {
                                          if (isChecked) {
                                            setRegVolunteerInterests(regVolunteerInterests.filter((x) => x !== item));
                                          } else {
                                            setRegVolunteerInterests([...regVolunteerInterests, item]);
                                          }
                                        }}
                                        className="rounded bg-black border-white/10 text-[#D4AF37] focus:ring-0 w-3.5 h-3.5"
                                      />
                                      <span className="text-xs">{item}</span>
                                    </label>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Signature Selection Section */}
                            <div className="p-4 bg-black/25 border border-white/5 rounded-xl space-y-4">
                              <div className="flex items-center justify-between">
                                <label className="block text-xs font-bold text-white/70 uppercase tracking-wider">
                                  Passenger Signature *
                                </label>
                                <div className="flex bg-white/5 rounded-lg p-0.5 border border-white/10 text-[10px]">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setRegSignatureType("draw");
                                      setRegSignature("");
                                    }}
                                    className={`px-3 py-1 rounded-md font-bold uppercase transition-all ${
                                      regSignatureType === "draw" ? "bg-[#D4AF37] text-[#001B3D]" : "text-white/60 hover:text-white"
                                    }`}
                                  >
                                    Draw
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setRegSignatureType("upload");
                                      setRegSignature("");
                                    }}
                                    className={`px-3 py-1 rounded-md font-bold uppercase transition-all ${
                                      regSignatureType === "upload" ? "bg-[#D4AF37] text-[#001B3D]" : "text-white/60 hover:text-white"
                                    }`}
                                  >
                                    Upload Photo
                                  </button>
                                </div>
                              </div>

                              {regSignatureType === "draw" ? (
                                <div className="space-y-2">
                                  <div className="relative">
                                    <canvas
                                      ref={canvasRef}
                                      width={500}
                                      height={150}
                                      onMouseDown={startDrawing}
                                      onMouseMove={draw}
                                      onMouseUp={stopDrawing}
                                      onMouseLeave={stopDrawing}
                                      onTouchStart={startDrawing}
                                      onTouchMove={draw}
                                      onTouchEnd={stopDrawing}
                                      className="w-full h-36 bg-slate-950 rounded-lg border border-white/10 touch-none cursor-crosshair"
                                    />
                                    {regSignature && (
                                      <div className="absolute top-2 right-2 px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[9px] font-mono rounded uppercase tracking-wider">
                                        Saved
                                      </div>
                                    )}
                                  </div>
                                  <div className="flex items-center justify-between text-[11px] text-white/40">
                                    <span>Draw inside the black box using mouse or finger.</span>
                                    <button
                                      type="button"
                                      onClick={clearCanvas}
                                      className="text-rose-400 hover:text-rose-300 font-bold uppercase transition-colors"
                                    >
                                      Clear Signature
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div className="space-y-3">
                                  {!regSignature ? (
                                    <label className="flex flex-col items-center justify-center h-36 bg-slate-950/50 hover:bg-slate-950 rounded-lg border border-dashed border-white/10 hover:border-[#D4AF37]/50 cursor-pointer transition-all">
                                      <Upload className="w-6 h-6 text-[#D4AF37] mb-2" />
                                      <span className="text-xs text-[#D4AF37] font-bold mb-1">Click to Upload Signature Photo</span>
                                      <span className="text-[10px] text-white/40">Supports PNG, JPG, JPEG</span>
                                      <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) => {
                                          const file = e.target.files?.[0];
                                          if (file) {
                                            const reader = new FileReader();
                                            reader.onload = (event) => {
                                              if (event.target?.result) {
                                                setRegSignature(event.target.result as string);
                                                showToast("Signature photo loaded successfully!", "success");
                                              }
                                            };
                                            reader.readAsDataURL(file);
                                          }
                                        }}
                                      />
                                    </label>
                                  ) : (
                                    <div className="relative h-36 bg-slate-950 rounded-lg border border-white/10 flex items-center justify-center p-4">
                                      <img
                                        src={regSignature}
                                        alt="Uploaded Signature"
                                        className="max-h-full max-w-full object-contain filter brightness-100 contrast-125"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => setRegSignature("")}
                                        className="absolute bottom-2 right-2 px-2.5 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-[9px] font-bold uppercase tracking-wider rounded transition-all"
                                      >
                                        Remove Photo
                                      </button>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>

                            {/* Verification Declaration Block */}
                            <div className="p-4 bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-xl space-y-3">
                              <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] font-bold">Official Declaration</h4>
                              <p className="text-xs text-white/75 leading-relaxed italic">
                                &ldquo;I hereby apply for FREE MEMBERSHIP of Mahanagar Rail Passenger Welfare Association. I shall work for the welfare of railway passengers and follow the rules and objectives of the Association.&rdquo;
                              </p>
                              
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                                <div>
                                  <label className="block text-[10px] font-mono text-white/40 uppercase tracking-wider mb-1">
                                    Declaration Place *
                                  </label>
                                  <input
                                    type="text"
                                    required
                                    placeholder="e.g. Vashi, Mahanagar"
                                    value={regDeclarationPlace}
                                    onChange={(e) => setRegDeclarationPlace(e.target.value)}
                                    className="w-full px-3 py-1.5 rounded bg-black/30 border border-white/10 text-white text-xs placeholder-white/20 focus:outline-none focus:border-[#D4AF37]"
                                  />
                                </div>
                                <div>
                                  <span className="block text-[10px] font-mono text-white/40 uppercase tracking-wider mb-1">
                                    Declaration Date
                                  </span>
                                  <span className="block w-full px-3 py-1.5 bg-white/5 border border-white/5 text-white/50 text-xs rounded">
                                    {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                                  </span>
                                </div>
                              </div>

                              <label className="flex items-start gap-2.5 cursor-pointer mt-3 pt-2 border-t border-white/5">
                                <input
                                  type="checkbox"
                                  required
                                  checked={regAcceptedDeclaration}
                                  onChange={(e) => setRegAcceptedDeclaration(e.target.checked)}
                                  className="rounded mt-0.5 bg-black border-[#D4AF37] text-[#D4AF37] focus:ring-0 w-4 h-4"
                                />
                                <span className="text-xs text-white/80 font-bold select-none">
                                  I read, agree, and sign this digital declaration *
                                </span>
                              </label>
                            </div>

                            <div className="pt-4 flex justify-between">
                              <button
                                type="button"
                                onClick={() => setRegStep(2)}
                                className="px-5 py-3 rounded-full font-bold uppercase text-xs tracking-widest bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all cursor-pointer"
                              >
                                &larr; Back
                              </button>
                              
                              <button
                                type="submit"
                                className="px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest bg-[#D4AF37] hover:bg-amber-400 text-[#001B3D] hover:shadow-lg hover:shadow-[#D4AF37]/15 transition-all cursor-pointer flex items-center gap-1.5"
                              >
                                Submit FREE Application
                                <Plus className="w-4 h-4 stroke-[3px]" />
                              </button>
                            </div>
                          </div>
                        )}
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* --- Interactive Discussion Forum --- */}
          {currentTab === "forum" && (
            <motion.div
              key="forum-page"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
            >
              {/* Forum Header Banner */}
              <div className="p-6 md:p-8 rounded-2xl bg-black/20 backdrop-blur-md border border-white/5 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono uppercase tracking-widest text-white/50 font-bold">MRPWA Grievance Desk</span>
                  </div>
                  <h1 className="font-serif text-2xl md:text-3xl font-bold text-white mt-2">
                    Passenger Commuter Forum
                  </h1>
                  <p className="text-sm text-white/70 mt-1.5 max-w-xl">
                    Share daily travel issues, submit security observations, report station escalator statuses, and collaborate on schedule change petitions.
                  </p>
                </div>

                <div>
                  <button
                    onClick={() => {
                      if (!currentUser) {
                        showToast("Please register or sign in to start discussions.", "info");
                        setAuthTab("register");
                        setCurrentTab("auth");
                      } else {
                        setIsNewPostModalOpen(true);
                      }
                    }}
                    className="px-6 py-3.5 rounded-full bg-[#D4AF37] text-[#001B3D] font-bold text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg flex items-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[3px]" />
                    New Discussion
                  </button>
                </div>
              </div>

              <div className="grid lg:grid-cols-4 gap-8">
                
                {/* Forum Left Sidebar - Categories */}
                <div className="lg:col-span-1 space-y-6">
                  <div className="bg-black/20 backdrop-blur-md border border-white/5 rounded-xl p-4">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3 px-1 font-bold">
                      Filter by Category
                    </h3>
                    <div className="flex flex-wrap lg:flex-col gap-1">
                      {categoryOptions.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setSelectedCategory(cat);
                            setSelectedPost(null); // Clear selected if changing view
                          }}
                          className={`w-auto lg:w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-between gap-2 ${
                            selectedCategory === cat
                              ? "bg-white/5 text-[#D4AF37] border-l-2 border-[#D4AF37]"
                              : "text-white/60 hover:text-white hover:bg-white/5"
                          }`}
                        >
                          <span className="truncate">{cat}</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/25 border border-white/5 text-white/40">
                            {cat === "All" 
                              ? posts.length 
                              : posts.filter(p => p.category === cat).length
                            }
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Association Announcement card */}
                  <div className="p-5 bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-xl">
                    <div className="flex items-center gap-2 text-[#D4AF37] mb-2">
                      <Users className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">Advocacy Team</span>
                    </div>
                    <h4 className="text-xs font-bold text-white leading-snug">MRPWA General Delegation Scheduled</h4>
                    <p className="text-[11px] text-white/60 mt-2 leading-relaxed">
                      Our welfare delegation is submitting commuter reports regarding platform sanitation to the Divisional Railway Manager next Friday. Ensure to post your issues to be compiled!
                    </p>
                  </div>
                </div>

                {/* Forum Center & Right - Discussions Feed & Details Drawer */}
                <div className="lg:col-span-3 space-y-4">
                  
                  {/* Search Bar */}
                  <div className="relative">
                    <Search className="absolute left-4 top-3.5 w-5 h-5 text-white/40" />
                    <input
                      type="text"
                      placeholder="Search discussions, stations, specific train routes, or keywords..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-black/20 backdrop-blur-md border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm shadow-inner"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery("")}
                        className="absolute right-4 top-3 text-xs text-white/70 bg-white/10 px-2 py-0.5 rounded"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  {/* Feed container */}
                  <div className="grid gap-4">
                    {filteredPosts.length === 0 ? (
                      <div className="p-12 text-center bg-black/10 border border-white/5 rounded-xl">
                        <MessageSquare className="w-10 h-10 text-white/20 mx-auto mb-3" />
                        <h3 className="text-sm font-bold text-white/75">No discussions found</h3>
                        <p className="text-xs text-white/40 mt-1">Try resetting your category filter or adjusting your search keywords.</p>
                      </div>
                    ) : (
                      filteredPosts.map((post) => (
                        <div 
                          key={post.id}
                          className={`p-5 rounded-xl border transition-all ${
                            selectedPost?.id === post.id 
                              ? "bg-[#D4AF37]/5 border-[#D4AF37]" 
                              : "bg-black/15 border border-white/5 hover:border-white/10 hover:bg-black/25"
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/50 font-mono">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-[#D4AF37]">{post.authorName}</span>
                              <span>&bull;</span>
                              <span className="text-[10px] text-white/40 bg-black/20 border border-white/5 px-1.5 py-0.5 rounded">
                                {post.authorId}
                              </span>
                            </div>
                            <span>{post.createdAt}</span>
                          </div>

                          <h3 
                            onClick={() => {
                              setSelectedPost(post);
                              // Scroll details pane into view on smaller displays
                              if (window.innerWidth < 1024) {
                                document.getElementById("post-detail-view")?.scrollIntoView({ behavior: "smooth" });
                              }
                            }}
                            className="font-serif text-lg font-semibold text-white mt-2 hover:text-[#D4AF37] hover:underline cursor-pointer transition-colors"
                          >
                            {post.title}
                          </h3>

                          <p className="text-sm text-white/70 mt-2 line-clamp-2 leading-relaxed">
                            {post.content}
                          </p>

                          {/* Post Badges */}
                          <div className="flex flex-wrap items-center gap-2 mt-4">
                            <span className="text-[10px] uppercase font-mono tracking-wider font-semibold px-2 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37]">
                              {post.category}
                            </span>
                            <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-white/5 text-white/55 border border-white/5">
                              Route: {post.route}
                            </span>
                          </div>

                          {/* Footer Action Buttons */}
                          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <button
                                onClick={() => handleLikePost(post.id)}
                                className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                                  currentUser && post.likedBy?.includes(currentUser.email)
                                    ? "bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]"
                                    : "border-white/10 text-white/70 hover:bg-white/5"
                                }`}
                              >
                                <ThumbsUp className="w-3.5 h-3.5" />
                                <span>{post.likes} Upvotes</span>
                              </button>
                              
                              <button
                                onClick={() => {
                                  setSelectedPost(post);
                                  if (window.innerWidth < 1024) {
                                    document.getElementById("post-detail-view")?.scrollIntoView({ behavior: "smooth" });
                                  }
                                }}
                                className="flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-white px-3 py-1.5 rounded-full border border-white/10 hover:bg-white/5 transition-all"
                              >
                                <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                                <span>{post.commentsCount} Comments</span>
                              </button>
                            </div>

                            <button
                              onClick={() => {
                                setSelectedPost(post);
                                if (window.innerWidth < 1024) {
                                  document.getElementById("post-detail-view")?.scrollIntoView({ behavior: "smooth" });
                                  }
                              }}
                              className="text-xs font-semibold text-[#D4AF37] hover:underline flex items-center gap-1"
                            >
                              Open Thread &rarr;
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Active Selected Post Comment Box Section */}
                  {selectedPost && (
                    <motion.div 
                      id="post-detail-view"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 bg-black/20 backdrop-blur-md border border-[#D4AF37]/30 rounded-xl mt-8 shadow-2xl"
                    >
                      <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <div>
                          <span className="text-xs font-mono text-white/40">Viewing Active Discussion Thread</span>
                          <h2 className="font-serif text-xl font-bold text-white mt-1">{selectedPost.title}</h2>
                        </div>
                        <button 
                          onClick={() => setSelectedPost(null)}
                          className="text-xs font-bold text-white/70 hover:text-white bg-white/10 px-2 py-1 rounded"
                        >
                          Close Thread
                        </button>
                      </div>

                      {/* Main Post Content */}
                      <div className="my-4 p-4 bg-black/20 rounded-lg border border-white/5">
                        <div className="flex items-center gap-2 text-xs font-mono text-white/40 mb-2">
                          <span className="font-semibold text-[#D4AF37]">{selectedPost.authorName}</span>
                          <span>&bull;</span>
                          <span>{selectedPost.createdAt}</span>
                        </div>
                        <p className="text-sm text-white/85 leading-relaxed whitespace-pre-wrap">
                          {selectedPost.content}
                        </p>
                      </div>

                      {/* Comment Input */}
                      <div className="border-t border-white/5 pt-4">
                        <h3 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3">
                          Add Passenger Reply
                        </h3>
                        {currentUser ? (
                          <form onSubmit={handleAddComment} className="space-y-3">
                            <textarea
                              rows={3}
                              placeholder="Type your reply, suggest next welfare action steps, or share route updates..."
                              required
                              value={newCommentText}
                              onChange={(e) => setNewCommentText(e.target.value)}
                              className="w-full px-4 py-3 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                            />
                            <div className="flex justify-end">
                              <button
                                type="submit"
                                className="px-6 py-2.5 rounded-full font-bold uppercase text-xs tracking-widest bg-[#D4AF37] hover:bg-amber-400 text-[#001B3D] transition-all cursor-pointer"
                              >
                                Submit Reply
                              </button>
                            </div>
                          </form>
                        ) : (
                          <div className="p-4 bg-black/15 rounded-lg border border-white/5 text-center">
                            <p className="text-xs text-white/40">
                              You must be registered to reply.
                            </p>
                            <button
                              onClick={() => {
                                setAuthTab("register");
                                setCurrentTab("auth");
                              }}
                              className="mt-2.5 text-xs font-bold text-[#D4AF37] hover:underline"
                            >
                              Apply For Free Membership Card &rarr;
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Comments Feed list */}
                      <div className="mt-6 pt-4 border-t border-white/5">
                        <h3 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-3">
                          Replies ({selectedPost.commentsCount})
                        </h3>
                        <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                          {(postComments[selectedPost.id] || []).length === 0 ? (
                            <p className="text-xs text-white/40 italic">No replies posted to this topic yet. Be the first!</p>
                          ) : (
                            (postComments[selectedPost.id] || []).map((comm) => (
                              <div key={comm.id} className="p-3 bg-black/20 border border-white/5 rounded-lg">
                                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-white/40 mb-1">
                                  <span className="font-semibold text-white/70">{comm.authorName}</span>
                                  <span>{comm.createdAt}</span>
                                </div>
                                <p className="text-xs text-white/80 leading-normal">{comm.content}</p>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                    </motion.div>
                  )}

                </div>
              </div>
            </motion.div>
          )}

          {/* --- Member Profile & Digital Membership Card view --- */}
          {currentTab === "membership" && currentUser && (
            <motion.div
              key="membership-page"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-3xl mx-auto px-4 py-16 text-center"
            >
              <div className="mb-8">
                <span className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase font-bold">DIGITAL PASSENGER PORTAL</span>
                <h1 className="font-serif text-2xl md:text-3xl font-bold text-white mt-1 font-bold">
                  Your MRPWA Membership Portal
                </h1>
                <p className="text-xs text-white/50 mt-2">
                  Toggle between your dynamic holographic identity card and your official signed registration application form printout.
                </p>
              </div>

              {/* View Toggle */}
              <div className="flex justify-center gap-1.5 p-1 bg-black/20 border border-white/5 rounded-lg max-w-sm mx-auto mb-8">
                <button
                  type="button"
                  onClick={() => setMembershipView("card")}
                  className={`flex-1 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    membershipView === "card" 
                      ? "bg-[#D4AF37] text-[#001B3D] shadow" 
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Digital ID Card
                </button>
                <button
                  type="button"
                  onClick={() => setMembershipView("form")}
                  className={`flex-1 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    membershipView === "form" 
                      ? "bg-[#D4AF37] text-[#001B3D] shadow" 
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  Official Paper Form
                </button>
              </div>

              {membershipView === "card" ? (
                /* Dynamic Animated High Fidelity Gold/Navy 3D Flipping Card */
                <div className="flex flex-col items-center">
                  <p className="text-xs text-white/50 mb-5 flex items-center gap-1.5 justify-center">
                    <Info className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Hover to tilt holographic card. Click card to flip 3D back-side!
                  </p>

                  <div 
                    className="relative w-full max-w-md h-60 sm:h-72 cursor-pointer select-none"
                    style={{ perspective: "1500px" }}
                    onClick={() => setIsCardFlipped(!isCardFlipped)}
                    onMouseMove={handleCardMouseMove}
                    onMouseLeave={handleCardMouseLeave}
                  >
                    <motion.div
                      className="relative w-full h-full"
                      style={{ transformStyle: "preserve-3d" }}
                      animate={{
                        rotateX: cardTilt.x,
                        rotateY: (isCardFlipped ? 180 : 0) + cardTilt.y
                      }}
                      transition={{ type: "spring", stiffness: 180, damping: 20 }}
                    >
                      {/* CARD FRONT SIDE */}
                      <div 
                        className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#001B3D] via-[#05264F] to-[#001026] border-2 border-[#D4AF37] rounded-2xl p-5 shadow-2xl overflow-hidden flex flex-col justify-between"
                        style={{ backfaceVisibility: "hidden" }}
                      >
                        {/* Shimmer/Hologram layer overlay */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.05] to-transparent -translate-x-full animate-[shimmer_5s_infinite] pointer-events-none" />

                        {/* Card Top Header */}
                        <div className="flex items-start justify-between border-b border-white/10 pb-2">
                          <div className="flex items-center gap-2">
                            <div className="p-1.5 bg-[#001026] border border-[#D4AF37]/40 rounded-lg shadow-inner">
                              <Train className="w-5 h-5 text-[#D4AF37]" />
                            </div>
                            <div>
                              <span className="font-serif font-extrabold text-[11px] md:text-xs text-white block tracking-wider leading-none uppercase">
                                Mahanagar Rail Passenger Association
                              </span>
                              <span className="text-[7px] font-mono text-[#D4AF37] block mt-0.5 tracking-[0.15em] uppercase font-bold">
                                Passenger Welfare Association • Digital ID
                              </span>
                            </div>
                          </div>
                          
                          <div className="text-right flex flex-col items-end">
                            <span className="text-[6px] font-mono text-white/40 block">VALID THRU</span>
                            <span className="text-[8px] font-mono text-[#D4AF37] font-bold">DEC 2030</span>
                            <span className="text-[6px] bg-[#D4AF37]/15 text-[#D4AF37] px-1 rounded-sm mt-0.5 font-mono">ACTIVE</span>
                          </div>
                        </div>

                        {/* Card Main Body */}
                        <div className="grid grid-cols-12 gap-3 my-auto items-center">
                          {/* Photo Avatar Panel (col-span-4) */}
                          <div className="col-span-4 flex flex-col items-center">
                            <div className="relative p-1 bg-[#001026] border border-white/10 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                              <UserAvatar photo={currentUser.photo || "commuter_male_1"} className="w-16 h-16 md:w-20 md:h-20" />
                            </div>
                            <span className="text-[6px] font-mono text-white/30 mt-1 uppercase tracking-wider">MEMBER IMAGE</span>
                          </div>

                          {/* Member Details Panel (col-span-5) */}
                          <div className="col-span-5 space-y-1 text-[10px] md:text-xs">
                            <div>
                              <span className="text-[6px] md:text-[7px] font-mono text-white/40 block tracking-widest">FULL NAME</span>
                              <span className="font-serif font-bold text-white truncate block">{currentUser.name}</span>
                            </div>

                            <div className="grid grid-cols-2 gap-1">
                              <div>
                                <span className="text-[6px] md:text-[7px] font-mono text-white/40 block tracking-widest">ID NUMBER</span>
                                <span className="font-mono font-bold text-[#D4AF37] text-[8px] md:text-[9px]">{currentUser.id}</span>
                              </div>
                              <div>
                                <span className="text-[6px] md:text-[7px] font-mono text-white/40 block tracking-widest">JOIN DATE</span>
                                <span className="font-mono text-white/80 text-[8px] md:text-[9px]">{currentUser.joinDate}</span>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-1">
                              <div>
                                <span className="text-[6px] md:text-[7px] font-mono text-white/40 block tracking-widest">PREF. ROUTE</span>
                                <span className="font-sans text-white/80 truncate block text-[8px] md:text-[9px]">{currentUser.route}</span>
                              </div>
                              <div>
                                <span className="text-[6px] md:text-[7px] font-mono text-white/40 block tracking-widest">STATION</span>
                                <span className="font-sans text-white/80 truncate block text-[8px] md:text-[9px]">{currentUser.station}</span>
                              </div>
                            </div>
                          </div>

                          {/* Chips & Stamp Panel (col-span-3) */}
                          <div className="col-span-3 flex flex-col items-center justify-between h-full py-1">
                            {/* Smart Chip */}
                            <SmartChip />
                            
                            {/* Official Stamp */}
                            <div className="mt-3 flex flex-col items-center">
                              <div className="relative w-8 h-8 rounded-full border border-dashed border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37]/40">
                                <ShieldCheck className="w-4 h-4" />
                                <div className="absolute inset-0 rounded-full border border-[#D4AF37]/10 animate-spin" style={{ animationDuration: "12s" }} />
                              </div>
                              <span className="text-[5px] font-mono text-white/40 mt-1 uppercase text-center">APPROVED</span>
                            </div>
                          </div>
                        </div>

                        {/* Card Bottom Footer */}
                        <div className="border-t border-white/10 pt-2 flex items-center justify-between text-[7px] font-mono text-white/40">
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            CERTIFIED ADVOCATE • TIER: {currentUser.tier}
                          </span>
                          <span>ISSUE CODE: MRPWA-V3</span>
                        </div>
                      </div>

                      {/* CARD BACK SIDE */}
                      <div 
                        className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#001026] via-[#05264F] to-[#001B3D] border-2 border-[#D4AF37]/70 rounded-2xl p-5 shadow-2xl overflow-hidden flex flex-col justify-between"
                        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                      >
                        {/* Hologram layer overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#D4AF37]/5 to-transparent pointer-events-none" />

                        {/* Card Back Header */}
                        <div className="border-b border-white/10 pb-2">
                          <span className="text-[6px] font-mono text-[#D4AF37] block uppercase tracking-[0.2em] font-bold">MEMBERSHIP COVENANT & TERMS</span>
                          <span className="text-[7px] font-mono text-white/50 block mt-0.5">Mahanagar Rail Passenger Welfare Association (Regd.)</span>
                        </div>

                        {/* Guidelines & Declarations */}
                        <div className="text-[8px] text-white/60 leading-relaxed my-2 space-y-1.5">
                          <p>
                            1. This card certifies passenger involvement in advocating safer, cleaner, and punctual rail transit.
                          </p>
                          <p>
                            2. Members are requested to utilize the Community Forum to coordinate passenger feedback, report coach hygiene issues, and volunteer.
                          </p>
                          <p>
                            3. Card holder agrees to promote non-violent, constructive representation with the central and zonal railway authorities.
                          </p>
                        </div>

                        {/* QR Code and Signatures block */}
                        <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-2 items-center">
                          {/* QR Code block */}
                          <div className="col-span-1 flex flex-col items-center">
                            <div className="p-1 bg-white rounded shadow-inner">
                              <QrCode className="w-10 h-10 text-[#001B3D]" />
                            </div>
                            <span className="text-[5px] font-mono text-white/40 mt-1 uppercase">SECURE SCAN</span>
                          </div>

                          {/* Address details */}
                          <div className="col-span-1 text-[6px] font-mono text-white/40 space-y-0.5 border-l border-white/5 pl-2">
                            <span className="block text-white/70 font-semibold uppercase">RESIDENCE:</span>
                            <span className="block truncate">{currentUser.flatHouseNo} {currentUser.buildingSociety}</span>
                            <span className="block truncate">{currentUser.areaLocality}, {currentUser.city}</span>
                            <span className="block truncate">PIN: {currentUser.pinCode}</span>
                          </div>

                          {/* Official Stamps / Signature */}
                          <div className="col-span-1 flex flex-col items-center justify-between h-full py-0.5 text-center">
                            {currentUser.signature ? (
                              <div className="w-full flex flex-col items-center">
                                <div className="h-5 w-16 relative bg-white/5 rounded border border-white/5 flex items-center justify-center overflow-hidden">
                                  <img 
                                    src={currentUser.signature} 
                                    alt="Member Signature" 
                                    className="max-h-full max-w-full invert opacity-80" 
                                  />
                                </div>
                                <span className="text-[4px] font-mono text-white/30 uppercase mt-0.5 tracking-wider">MEMBER SIGNATURE</span>
                              </div>
                            ) : (
                              <div className="w-full flex flex-col items-center">
                                <div className="border-b border-white/20 w-16 h-4 flex items-end justify-center">
                                  <span className="text-[4px] text-white/20 italic">No Sign</span>
                                </div>
                                <span className="text-[4px] font-mono text-white/30 uppercase mt-0.5 tracking-wider">MEMBER SIGNATURE</span>
                              </div>
                            )}
                            <div className="w-full mt-auto">
                              <div className="border-b border-dashed border-white/30 w-full text-center py-0.5">
                                <span className="text-[6px] font-serif text-[#D4AF37] italic block font-bold leading-none">R. Deshmukh</span>
                              </div>
                              <span className="text-[4px] font-mono text-white/40 mt-0.5 uppercase block">AUTH. SIGNATORY</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Print and Download Interactive Buttons */}
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        window.print();
                      }}
                      className="flex items-center gap-2 bg-[#D4AF37] hover:bg-amber-400 text-[#001B3D] font-bold px-6 py-2.5 rounded-full text-xs uppercase tracking-widest transition-all cursor-pointer shadow-lg hover:shadow-amber-500/20"
                    >
                      <Printer className="w-4 h-4" />
                      Print Identity Card
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsCardFlipped(!isCardFlipped)}
                      className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-bold px-5 py-2.5 rounded-full text-xs uppercase tracking-widest transition-all cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4 text-[#D4AF37] animate-[spin_4s_linear_infinite]" />
                      Flip Card 3D
                    </button>
                  </div>

                  <div className="mt-4 max-w-sm text-center">
                    <p className="text-[10px] text-white/40 leading-relaxed">
                      💡 <strong>Print Mode Optimization:</strong> Clicking &ldquo;Print Identity Card&rdquo; automatically formats both front and back sides side-by-side on high-contrast paper layout, ready for pocket laminating!
                    </p>
                  </div>
                </div>
              ) : (
                /* High Fidelity Print-Ready scanned physical paper form */
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mx-auto max-w-2xl bg-[#faf6ee] text-slate-800 shadow-2xl border-2 sm:border-4 border-slate-700 rounded-sm p-4 sm:p-6 md:p-10 text-left font-sans relative overflow-hidden"
                >
                  {/* Watermark Logo Icon */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
                    <Train className="w-96 h-96 text-slate-800" />
                  </div>

                  {/* Document Header */}
                  <div className="text-center border-b-2 border-double border-slate-600 pb-4 mb-5">
                    <span className="text-xs font-mono font-bold tracking-widest text-slate-500 uppercase">OFFICIAL REGISTRATION RECOGNITION</span>
                    <h2 className="text-lg md:text-xl font-extrabold text-slate-900 tracking-tight leading-none mt-1 font-serif uppercase">
                      Mahanagar Rail Passenger Welfare Association
                    </h2>
                    <h3 className="text-sm font-bold text-slate-700 tracking-wider mt-1 uppercase font-serif">
                      Free Membership Form
                    </h3>
                    <p className="text-xs italic text-slate-600 mt-2 font-mono">
                      &ldquo;VOICE OF EVERY RAIL PASSENGER&rdquo; 🚂📮👥
                    </p>
                  </div>

                  {/* Form Metadata Fields */}
                  <div className="grid grid-cols-2 gap-4 border-b border-slate-300 pb-3 mb-4 text-xs font-mono">
                    <div>
                      <span className="text-slate-500">Membership No. (Office Use):</span>
                      <span className="font-bold border-b border-dashed border-slate-600 pb-0.5 ml-2 text-slate-900">{currentUser.id}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-500">Date of Approval:</span>
                      <span className="font-bold border-b border-dashed border-slate-600 pb-0.5 ml-2 text-slate-900">{currentUser.joinDate}</span>
                    </div>
                  </div>

                  {/* Section 1: APPLICANT DETAILS */}
                  <div className="space-y-3 mb-5 text-xs">
                    <div className="bg-slate-200/60 px-2 py-0.5 font-bold uppercase tracking-wider text-slate-800 border-l-4 border-slate-700 font-serif">
                      Applicant Details
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <span className="text-slate-500 font-sans">Full Name:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.name}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans">Father&apos;s / Husband&apos;s Name:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.fatherOrHusbandName || "—"}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <span className="text-slate-500 font-sans">Date of Birth:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.dateOfBirth || "—"}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans">Gender:</span>
                        <span className="ml-2 font-mono font-bold text-slate-900">
                          {currentUser.gender === "Male" ? "☑ Male" : "☐ Male"}&nbsp;&nbsp;
                          {currentUser.gender === "Female" ? "☑ Female" : "☐ Female"}&nbsp;&nbsp;
                          {currentUser.gender === "Other" ? "☑ Other" : "☐ Other"}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans">Occupation:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.occupation || "—"}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <span className="text-slate-500 font-sans">Mobile Number:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.phone}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans">WhatsApp Number:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.whatsAppNumber || currentUser.phone}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans">Email ID:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.email}</span>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: RESIDENTIAL ADDRESS */}
                  <div className="space-y-3 mb-5 text-xs">
                    <div className="bg-slate-200/60 px-2 py-0.5 font-bold uppercase tracking-wider text-slate-800 border-l-4 border-slate-700 font-serif">
                      Residential Address
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <span className="text-slate-500 font-sans">Flat/House No.:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.flatHouseNo || "—"}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans">Building/Society:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.buildingSociety || "—"}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <div className="md:col-span-2">
                        <span className="text-slate-500 font-sans">Area/Locality:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.areaLocality || "—"}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans">City:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.city || "Mahanagar"}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans">PIN Code:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.pinCode || "—"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Section 3: RAILWAY PASSENGER INFORMATION */}
                  <div className="space-y-3 mb-5 text-xs">
                    <div className="bg-slate-200/60 px-2 py-0.5 font-bold uppercase tracking-wider text-slate-800 border-l-4 border-slate-700 font-serif">
                      Railway Passenger Information
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-2">
                      <div>
                        <span className="text-slate-500 font-sans">Nearest Railway Station:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.station}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 font-sans">Route Used:</span>
                        <span className="font-bold border-b border-slate-400 pb-0.5 ml-2 block sm:inline text-slate-900">{currentUser.route}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-slate-500 font-bold block mb-1">Travel Category:</span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 font-mono text-[11px]">
                        {[
                          "Daily Passenger",
                          "Student",
                          "Senior Citizen",
                          "Women Passenger",
                          "Business Passenger",
                          "Occasional Passenger",
                          "Divyang Passenger"
                        ].map((cat) => {
                          const isMatch = currentUser.travelCategory === cat;
                          return (
                            <span key={cat} className={isMatch ? "font-bold text-slate-900" : "text-slate-500"}>
                              {isMatch ? "☑" : "☐"} {cat}
                            </span>
                          );
                        })}
                        <span className={currentUser.travelCategory === "Other" ? "font-bold text-slate-900" : "text-slate-500"}>
                          {currentUser.travelCategory === "Other" ? "☑ Other" : "☐ Other"} 
                          {currentUser.travelCategory === "Other" && currentUser.travelCategoryOther && ` (${currentUser.travelCategoryOther})`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Section 4: VOLUNTEER INTEREST */}
                  <div className="space-y-3 mb-5 text-xs">
                    <div className="bg-slate-200/60 px-2 py-0.5 font-bold uppercase tracking-wider text-slate-800 border-l-4 border-slate-700 font-serif">
                      Volunteer Interest
                    </div>
                    <span className="text-slate-500 italic block -mt-1 text-[11px]">&ldquo;I am willing to assist in:&rdquo;</span>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-[11px]">
                      {[
                        "Passenger Welfare Activities",
                        "Safety Awareness Programs",
                        "Railway Complaint Assistance",
                        "Membership Drive",
                        "Social Media Awareness",
                        "Legal Assistance",
                        "Emergency Assistance"
                      ].map((interest) => {
                        const isInterested = currentUser.volunteerInterests?.includes(interest);
                        return (
                          <span key={interest} className={isInterested ? "font-bold text-slate-900" : "text-slate-500"}>
                            {isInterested ? "☑" : "☐"} {interest}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section 5: DECLARATION */}
                  <div className="space-y-3 mb-5 text-xs border-t border-slate-300 pt-3">
                    <div className="bg-slate-200/60 px-2 py-0.5 font-bold uppercase tracking-wider text-slate-800 border-l-4 border-slate-700 font-serif">
                      Declaration
                    </div>
                    <p className="text-[11px] text-slate-700 leading-normal italic">
                      I hereby apply for FREE MEMBERSHIP of Mahanagar Rail Passenger Welfare Association. I shall work for the welfare of railway passengers and follow the rules and objectives of the Association.
                    </p>

                    <div className="grid grid-cols-3 gap-2 items-end pt-2">
                      <div className="font-mono">
                        <span className="text-[10px] text-slate-500 block uppercase">Date</span>
                        <span className="font-bold text-slate-900">{currentUser.joinDate}</span>
                      </div>
                      <div className="font-mono">
                        <span className="text-[10px] text-slate-500 block uppercase">Place</span>
                        <span className="font-bold text-slate-900">{currentUser.declarationPlace || "Mahanagar"}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-500 block uppercase text-right">Applicant Signature</span>
                        <span className="font-serif italic font-bold text-md text-blue-700 tracking-wide inline-block border-b border-slate-400 px-2 mt-1 select-none pr-3" style={{ fontFamily: "Georgia, serif" }}>
                          {currentUser.name}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Section 6: FOR OFFICE USE ONLY with Stamp Seal and signatures */}
                  <div className="p-4 bg-red-50/70 border-2 border-dashed border-red-300 rounded-lg relative my-6">
                    <h4 className="text-[11px] font-mono font-bold uppercase tracking-widest text-red-700 mb-3 border-b border-red-100 pb-1 font-serif">
                      FOR OFFICE USE ONLY
                    </h4>

                    {/* Circular Association Seal Stamp Mockup! */}
                    <div className="absolute right-4 bottom-4 w-28 h-28 rounded-full border-4 border-double border-red-600/35 flex flex-col items-center justify-center rotate-12 pointer-events-none select-none text-[8px] font-mono font-bold text-red-600/35 text-center p-1.5">
                      <div className="leading-none tracking-tighter uppercase mb-0.5">MAHANAGAR RAIL</div>
                      <div className="text-[10px] font-bold tracking-widest border-y border-red-600/35 py-0.5 my-0.5 leading-none px-1">SEAL</div>
                      <div className="leading-none tracking-tighter uppercase">ESTD. 2026</div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                      <div className="space-y-1.5">
                        <div>
                          <span className="text-red-600/80">Membership ID:</span>
                          <span className="font-bold text-red-950 ml-2">{currentUser.id}</span>
                        </div>
                        <div>
                          <span className="text-red-600/80">Approved By:</span>
                          <span className="font-bold text-red-950 ml-2">President Mehmood Deshmukh</span>
                        </div>
                        <div>
                          <span className="text-red-600/80">Date of Approval:</span>
                          <span className="font-bold text-red-950 ml-2">{currentUser.joinDate}</span>
                        </div>
                      </div>

                      <div className="space-y-3 pt-2 sm:pt-0 pl-0 sm:pl-4 sm:border-l border-red-200">
                        <div className="flex justify-between items-end">
                          <span className="text-[10px] text-red-600/80 uppercase">President Signature:</span>
                          <span className="text-sm font-semibold text-slate-800 italic pr-2 select-none" style={{ fontFamily: "Georgia, serif" }}>
                            Mehmood Deshmukh
                          </span>
                        </div>
                        <div className="flex justify-between items-end border-t border-red-100 pt-2">
                          <span className="text-[10px] text-red-600/80 uppercase">Vice President Signature:</span>
                          <span className="text-sm font-semibold text-slate-800 italic pr-2 select-none" style={{ fontFamily: "Georgia, serif" }}>
                            Jitendra Shukla
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section 7: ASSOCIATION OFFICE BEARERS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-700 bg-slate-100 p-3 rounded border border-slate-200 text-xs mt-4">
                    <div>
                      <span className="font-bold text-slate-900 block font-serif">President</span>
                      <p className="mt-0.5 text-slate-800">Mehmood Deshmukh</p>
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block font-serif">Vice President</span>
                      <p className="mt-0.5 text-slate-800">Jitendra Shukla, Advocate</p>
                      <p className="text-[10px] text-slate-600 mt-0.5 font-mono">📞 87675 74767 | 📧 advjitendar.shukla@gmail.com</p>
                    </div>
                  </div>

                  {/* Section 8: BENEFITS OF FREE MEMBERSHIP */}
                  <div className="mt-5 border-t border-slate-300 pt-4 text-xs text-slate-600">
                    <h4 className="font-bold text-slate-900 uppercase font-serif mb-2 tracking-wide text-center">Benefits of Free Membership</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] leading-relaxed">
                      <span>✔ Railway Passenger Rights Awareness</span>
                      <span>✔ Passenger Grievance Guidance</span>
                      <span>✔ Safety & Security Updates</span>
                      <span>✔ Participation in Welfare Activities</span>
                      <span>✔ Association News & Updates</span>
                      <span>✔ Voice Before Railway Authorities</span>
                    </div>
                    
                    <div className="text-center mt-4 pt-3 border-t border-dashed border-slate-300 font-mono text-[11px]">
                      <span className="bg-slate-200 px-3 py-1 rounded-full font-bold text-slate-800 text-xs">Membership Fee: NIL (FREE)</span>
                      <p className="mt-3 text-slate-800 font-bold tracking-widest text-[10px]">🚂 &ldquo;FOR PASSENGERS, BY PASSENGERS&rdquo; 🚂</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    if (membershipView === "form") {
                      window.print();
                    } else {
                      showToast("Digital ticket download started. (Mockup download completed!)", "success");
                    }
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold uppercase text-xs tracking-widest bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {membershipView === "form" ? (
                    <>
                      <Download className="w-4 h-4 text-[#D4AF37]" />
                      Print Official Application
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 text-[#D4AF37]" />
                      Download Pass Offline
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentTab("forum")}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold uppercase text-xs tracking-widest bg-[#D4AF37] hover:bg-amber-400 text-[#001B3D] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  Jump to Discussions Feed
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* --- Campaign Detail Popups/Modal --- */}
      <AnimatePresence>
        {selectedCampaign && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001B3D]/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg bg-[#001B3D] border border-white/10 rounded-2xl p-6 shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedCampaign(null)}
                className="absolute top-4 right-4 text-white/60 hover:text-white text-xs font-semibold bg-white/5 border border-white/5 px-2 py-1 rounded"
              >
                Close
              </button>

              <div className="flex items-center gap-3.5 mb-4">
                <div className="p-3 bg-[#001B3D] rounded-xl border border-[#D4AF37]/30">
                  {selectedCampaign.icon}
                </div>
                <h3 className="font-serif text-xl font-bold text-white">
                  {selectedCampaign.title}
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/40">Our Strategic Agenda</h4>
                  <p className="text-sm text-white/75 mt-1 leading-relaxed">
                    {selectedCampaign.description}
                  </p>
                </div>

                <div className="p-4 bg-black/20 rounded-xl border border-white/5">
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">Association Track Record</h4>
                  <p className="text-base font-serif font-bold text-emerald-400 mt-1">
                    {selectedCampaign.stats}
                  </p>
                  <p className="text-xs text-white/70 mt-2 leading-relaxed">
                    {selectedCampaign.achieved}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-2 text-xs">
                <button
                  onClick={() => setSelectedCampaign(null)}
                  className="px-4 py-2.5 rounded-full border border-white/10 text-white/70 hover:bg-white/5"
                >
                  Dismiss
                </button>
                <button
                  onClick={() => {
                    setSelectedCampaign(null);
                    setAuthTab("register");
                    setCurrentTab("auth");
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#D4AF37] hover:bg-amber-400 text-[#001B3D] font-bold uppercase tracking-widest text-[10px]"
                >
                  Register to Volunteer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- New Discussion Modal Window --- */}
      <AnimatePresence>
        {isNewPostModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001B3D]/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-xl bg-[#001B3D] border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#D4AF37]" />
                  Open New Grievance/Discussion Topic
                </h3>
                <button
                  onClick={() => setIsNewPostModalOpen(false)}
                  className="text-xs font-semibold text-white/60 hover:text-white bg-white/5 border border-white/5 px-2 py-1 rounded"
                >
                  Close
                </button>
              </div>

              <form onSubmit={handleCreatePost} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1.5">
                    Discussion Title / Issue Summary
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Elevator dysfunctional at West Terminal Platform 2"
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1.5">
                      Grievance Category
                    </label>
                    <select
                      value={newPostCategory}
                      onChange={(e) => setNewPostCategory(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#001B3D] border border-white/10 text-white focus:outline-none focus:border-[#D4AF37] text-xs font-semibold"
                    >
                      <option value="Train Schedules & Capacity">Train Schedules & Capacity</option>
                      <option value="Station Amenities">Station Amenities</option>
                      <option value="Safety & Security">Safety & Security</option>
                      <option value="Ticket Concessions">Ticket Concessions</option>
                      <option value="General Welfare">General Welfare</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1.5">
                      Target Train Route/Line
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Central line / western Corridor"
                      value={newPostRoute}
                      onChange={(e) => setNewPostRoute(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/35 focus:outline-none focus:border-[#D4AF37] text-xs font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-white/70 uppercase tracking-wider mb-1.5">
                    Describe the Issue / Suggestion
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Explain the problem in detail. State the dates, times, train numbers, or platform locations if applicable. Be clear and professional."
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-black/20 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] text-sm"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setIsNewPostModalOpen(false)}
                    className="px-4 py-2.5 rounded-full border border-white/10 text-white/70 hover:bg-white/5 cursor-pointer uppercase text-[10px] tracking-widest font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full font-bold uppercase tracking-widest text-[10px] bg-[#D4AF37] hover:bg-amber-400 text-[#001B3D] cursor-pointer shadow-lg"
                  >
                    Publish Discussion Topic
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- Print-Only Pocket-Sized Folding Double-Sided Card Layout --- */}
      {currentUser && (
        <div className="hidden print:block mx-auto max-w-4xl p-8 bg-white text-slate-900 border-2 border-slate-200 rounded-xl my-6">
          <div className="text-center mb-6">
            <h2 className="text-sm font-mono font-bold tracking-widest text-slate-500 uppercase">MAHANAGAR RAIL PASSENGER WELFARE ASSOCIATION</h2>
            <h3 className="text-base font-serif font-extrabold text-slate-800 uppercase mt-1">Official Pocket Identity Card (Print & Laminate)</h3>
            <p className="text-[10px] text-slate-500 mt-1 italic">Cut along the dotted borders, fold down the center, and laminate for a professional wallet card.</p>
          </div>

          <div className="grid grid-cols-2 gap-8 border-4 border-dashed border-slate-300 p-6 rounded-2xl bg-slate-50/50">
            
            {/* FRONT CARD (PRINT FORMAT) */}
            <div className="bg-[#001B3D] border-2 border-[#D4AF37] rounded-xl p-5 text-left flex flex-col justify-between h-64 text-white relative shadow-sm">
              <div className="flex items-start justify-between border-b border-white/10 pb-2">
                <div className="flex items-center gap-1.5">
                  <div className="p-1 bg-[#001026] border border-[#D4AF37]/40 rounded">
                    <Train className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div>
                    <span className="font-serif font-extrabold text-[10px] text-white block uppercase leading-none">MRPWA DIGITAL CARD</span>
                    <span className="text-[6px] font-mono text-[#D4AF37] block mt-0.5 tracking-wider uppercase font-bold">Passenger Welfare Advocate</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[5px] font-mono text-white/40 block">VALID THRU</span>
                  <span className="text-[7px] font-mono text-[#D4AF37] font-bold">DEC 2030</span>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-2 my-auto items-center">
                <div className="col-span-4 flex justify-center">
                  <div className="p-0.5 border border-white/15 rounded-lg bg-[#001026] flex items-center justify-center">
                    <UserAvatar photo={currentUser.photo || "commuter_male_1"} className="w-14 h-14" />
                  </div>
                </div>
                <div className="col-span-5 space-y-1 text-[9px]">
                  <div>
                    <span className="text-[5px] font-mono text-white/40 block">FULL NAME</span>
                    <span className="font-serif font-bold text-white block truncate">{currentUser.name}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    <div>
                      <span className="text-[5px] font-mono text-white/40 block">MEMBER ID</span>
                      <span className="font-mono font-bold text-[#D4AF37]">{currentUser.id}</span>
                    </div>
                    <div>
                      <span className="text-[5px] font-mono text-white/40 block">JOIN DATE</span>
                      <span className="font-mono text-white/80">{currentUser.joinDate}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    <div>
                      <span className="text-[5px] font-mono text-white/40 block">ROUTE</span>
                      <span className="text-white/80 truncate block">{currentUser.route}</span>
                    </div>
                    <div>
                      <span className="text-[5px] font-mono text-white/40 block">STATION</span>
                      <span className="text-white/80 truncate block">{currentUser.station}</span>
                    </div>
                  </div>
                </div>
                <div className="col-span-3 flex flex-col items-center justify-between py-1">
                  <SmartChip />
                  <div className="mt-2 text-center">
                    <span className="text-[5px] font-mono text-[#D4AF37] uppercase bg-[#D4AF37]/10 px-1 py-0.5 rounded block">
                      {currentUser.tier}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-2 flex items-center justify-between text-[6px] font-mono text-white/40">
                <span>CERTIFIED PASSENGER MEMBER</span>
                <span>MRPWA-V3-FRONT</span>
              </div>
            </div>

            {/* BACK CARD (PRINT FORMAT) */}
            <div className="bg-[#001026] border-2 border-[#D4AF37]/80 rounded-xl p-5 text-left flex flex-col justify-between h-64 text-white relative shadow-sm">
              <div className="border-b border-white/10 pb-1.5">
                <span className="text-[6px] font-mono text-[#D4AF37] block uppercase font-bold tracking-wider">COVENANT & CONDITIONS</span>
                <span className="text-[6px] font-mono text-white/50 block">Mahanagar Rail Passenger Welfare Association</span>
              </div>

              <div className="text-[7px] text-white/60 leading-relaxed my-2 space-y-1">
                <p>• This card certifies passenger involvement in advocating safer, cleaner transit.</p>
                <p>• Coordinate passenger feedback or report coach hygiene on the online portal.</p>
                <p>• Card holder agrees to promote constructive representations with railway authorities.</p>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-2 items-center">
                <div className="col-span-1 flex flex-col items-center">
                  <div className="p-0.5 bg-white rounded">
                    <QrCode className="w-8 h-8 text-[#001B3D]" />
                  </div>
                  <span className="text-[4px] font-mono text-white/40 mt-0.5 uppercase">SECURE SEC</span>
                </div>
                <div className="col-span-1 text-[5px] font-mono text-white/40 space-y-0.5 border-l border-white/5 pl-2">
                  <span className="text-white/60 block uppercase font-bold font-sans">RESIDENCE:</span>
                  <span className="block truncate">{currentUser.flatHouseNo} {currentUser.buildingSociety}</span>
                  <span className="block truncate">{currentUser.areaLocality}, {currentUser.city}</span>
                </div>
                <div className="col-span-1 flex flex-col items-center justify-between h-full text-center">
                  {currentUser.signature ? (
                    <div className="w-full flex flex-col items-center mb-1">
                      <div className="h-5 w-16 relative bg-white/5 rounded border border-white/5 flex items-center justify-center overflow-hidden">
                        <img 
                          src={currentUser.signature} 
                          alt="Member Signature" 
                          className="max-h-full max-w-full invert opacity-80" 
                        />
                      </div>
                      <span className="text-[4px] font-mono text-white/30 uppercase mt-0.5 tracking-wider">MEMBER SIGNATURE</span>
                    </div>
                  ) : (
                    <div className="w-full flex flex-col items-center mb-1">
                      <div className="border-b border-white/20 w-16 h-4 flex items-end justify-center">
                        <span className="text-[4px] text-white/20 italic">No Sign</span>
                      </div>
                      <span className="text-[4px] font-mono text-white/30 uppercase mt-0.5 tracking-wider">MEMBER SIGNATURE</span>
                    </div>
                  )}
                  <div className="w-full mt-auto">
                    <div className="border-b border-dashed border-white/30 w-full text-center pb-0.5">
                      <span className="text-[6px] font-serif text-[#D4AF37] italic block font-bold leading-none">R. Deshmukh</span>
                    </div>
                    <span className="text-[4px] font-mono text-white/40 block mt-0.5 uppercase">AUTH. SIGNATORY</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* --- Footer branding --- */}
      <footer className="bg-[#00142D] border-t border-white/5 py-12 text-center text-xs text-white/40 font-mono print-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            &copy; 2026 MAHANAGAR RAIL PASSENGER WELFARE ASSOCIATION. Registered Advocate Org.
          </div>
          <div className="flex gap-4">
            <span className="hover:text-[#D4AF37] cursor-pointer">Constitutional Rules</span>
            <span>&bull;</span>
            <span className="hover:text-[#D4AF37] cursor-pointer">Station Helplines</span>
            <span>&bull;</span>
            <span className="hover:text-[#D4AF37] cursor-pointer" onClick={() => setCurrentTab("home")}>Our Chapters</span>
          </div>
        </div>
      </footer>

      {/* --- Mobile Bottom Navigation Bar (Visible only on mobile viewports) --- */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#001B3D]/95 backdrop-blur-md border-t border-white/10 py-3 px-6 md:hidden print-hidden shadow-2xl flex items-center justify-around">
        <button
          onClick={() => setCurrentTab("home")}
          className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${
            currentTab === "home" ? "text-[#D4AF37]" : "text-white/60 hover:text-white"
          }`}
        >
          <Train className="w-5 h-5" />
          <span className="text-[9px] font-mono uppercase tracking-wider font-bold">Mission</span>
        </button>

        <button
          onClick={() => setCurrentTab("forum")}
          className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${
            currentTab === "forum" ? "text-[#D4AF37]" : "text-white/60 hover:text-white"
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          <span className="text-[9px] font-mono uppercase tracking-wider font-bold">Forums</span>
        </button>

        {currentUser ? (
          <>
            <button
              onClick={() => setCurrentTab("membership")}
              className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${
                currentTab === "membership" ? "text-[#D4AF37]" : "text-white/60 hover:text-white"
              }`}
            >
              <CreditCard className="w-5 h-5" />
              <span className="text-[9px] font-mono uppercase tracking-wider font-bold">My Card</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex flex-col items-center gap-1 transition-all text-white/60 hover:text-rose-400 cursor-pointer"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-[9px] font-mono uppercase tracking-wider font-bold">Logout</span>
            </button>
          </>
        ) : (
          <button
            onClick={() => {
              setAuthTab("login");
              setCurrentTab("auth");
            }}
            className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${
              currentTab === "auth" ? "text-[#D4AF37]" : "text-white/60 hover:text-white"
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[9px] font-mono uppercase tracking-wider font-bold">Sign In</span>
          </button>
        )}
      </div>

    </div>
  );
}
