"use client";

// lucide-react v1 creates a React context at module evaluation time. Keeping
// its exports behind a client boundary prevents Server Components from loading
// that context through React's server-only entry point. The installed package's
// ESM bundle is absent, so use its shipped CommonJS bundle explicitly.
import type { ComponentType, SVGProps } from "react";

// @ts-expect-error lucide-react omits declarations for its deep CJS entry.
import * as Lucide from "lucide-react/dist/cjs/lucide-react.js";

export type LucideIcon = ComponentType<
  SVGProps<SVGSVGElement> & {
    size?: string | number;
    color?: string;
    absoluteStrokeWidth?: boolean;
  }
>;

export const {
  Activity, AlertCircle, AlertTriangle, ArrowDown, ArrowLeft, ArrowRight,
  ArrowUpRight, Award, Baby, Bath, Bed, BookOpen, Brain, Calendar, CalendarCheck,
  CalendarClock, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft,
  ChevronRight, CircleAlert, CircleDashed, CircleHelp, Clipboard, ClipboardCheck,
  ClipboardList, ClipboardPlus, Clock, CloudSun, Compass, CreditCard, Cross,
  Droplet, Droplets, Ear, ExternalLink, FileText, Flower2, Footprints, HandHeart,
  Headphones, Heart, HeartHandshake, HeartPulse, Home, Hospital, ImageIcon, Info,
  Laptop, Leaf, Mail, MapPin, Menu, MessageCircle, MessageCircleQuestionMark,
  MessageSquare, MessagesSquare, Milk, MoreHorizontal, Move, PersonStanding, Phone,
  PhoneCall, Pill, Plus, Puzzle, RefreshCw, RotateCcw, Route, Ruler, Scale, Search,
  ShieldCheck, ShieldPlus, Shuffle, Signpost, Snowflake, Sparkles, Sprout, Star,
  Stethoscope, StickyNote, Sun, Syringe, Timer, TrendingUp, TriangleAlert,
  UserCheck, UserRound, Users, UsersRound, Utensils, Waves, Wind, X,
} = Lucide;
