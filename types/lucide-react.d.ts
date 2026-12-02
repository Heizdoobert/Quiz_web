declare module 'lucide-react' {
  import type { SVGAttributes, ForwardRefExoticComponent, RefAttributes } from 'react';
  
  export interface LucideIconProps extends SVGAttributes<SVGSVGElement> {
    size?: number | string;
    strokeWidth?: number | string;
    absoluteStrokeWidth?: boolean;
    color?: string;
  }
  
  export type LucideIcon = ForwardRefExoticComponent<LucideIconProps & RefAttributes<SVGSVGElement>>;
  
  export const Activity: LucideIcon;
  export const AlertCircle: LucideIcon;
  export const AlertTriangle: LucideIcon;
  export const ArrowLeft: LucideIcon;
  export const ArrowRight: LucideIcon;
  export const Award: LucideIcon;
  export const BarChart3: LucideIcon;
  export const BookOpen: LucideIcon;
  export const Calendar: LucideIcon;
  export const Check: LucideIcon;
  export const CheckCircle2: LucideIcon;
  export const ChevronDown: LucideIcon;
  export const ChevronLeft: LucideIcon;
  export const ChevronRight: LucideIcon;
  export const Circle: LucideIcon;
  export const Clock: LucideIcon;
  export const Copy: LucideIcon;
  export const Crown: LucideIcon;
  export const Download: LucideIcon;
  export const Edit: LucideIcon;
  export const Eye: LucideIcon;
  export const EyeOff: LucideIcon;
  export const FileText: LucideIcon;
  export const Filter: LucideIcon;
  export const Flame: LucideIcon;
  export const Folder: LucideIcon;
  export const Globe: LucideIcon;
  export const HelpCircle: LucideIcon;
  export const Home: LucideIcon;
  export const Layers: LucideIcon;
  export const Loader2: LucideIcon;
  export const Lock: LucideIcon;
  export const LogOut: LucideIcon;
  export const Mail: LucideIcon;
  export const MapPin: LucideIcon;
  export const Menu: LucideIcon;
  export const MessageSquare: LucideIcon;
  export const Minus: LucideIcon;
  export const Moon: LucideIcon;
  export const MoreHorizontal: LucideIcon;
  export const MoreVertical: LucideIcon;
  export const MousePointer: LucideIcon;
  export const Music: LucideIcon;
  export const Navigation: LucideIcon;
  export const Pen: LucideIcon;
  export const Plus: LucideIcon;
  export const PlusCircle: LucideIcon;
  export const RefreshCw: LucideIcon;
  export const RotateCcw: LucideIcon;
  export const Save: LucideIcon;
  export const Search: LucideIcon;
  export const Send: LucideIcon;
  export const Settings: LucideIcon;
  export const Shield: LucideIcon;
  export const ShieldCheck: LucideIcon;
  export const ShieldOff: LucideIcon;
  export const Shop: LucideIcon;
  export const Sparkles: LucideIcon;
  export const Star: LucideIcon;
  export const Sun: LucideIcon;
  export const Target: LucideIcon;
  export const Trash2: LucideIcon;
  export const TrendingUp: LucideIcon;
  export const TrendingDown: LucideIcon;
  export const Triangle: LucideIcon;
  export const Truck: LucideIcon;
  export const User: LucideIcon;
  export const Users: LucideIcon;
  export const X: LucideIcon;
  export const Zap: LucideIcon;
  
  // Missing icons from type-check errors
  export const Ghost: LucideIcon;
  export const Volume2: LucideIcon;
  export const VolumeX: LucideIcon;
  export const Trophy: LucideIcon;
  export const Compass: LucideIcon;
  export const History: LucideIcon;
  export const Medal: LucideIcon;
  export const Flag: LucideIcon;
  export const ShieldAlert: LucideIcon;
  export const UserPlus: LucideIcon;
  export const Lightbulb: LucideIcon;
  export const FileEdit: LucideIcon;
  export const Boxes: LucideIcon;
  export const Rocket: LucideIcon;
  export const XCircle: LucideIcon;
  export const LogIn: LucideIcon;
  export const FileQuestion: LucideIcon;
  export const ListChecks: LucideIcon;
  export const Edit3: LucideIcon;
  export const ChevronUp: LucideIcon;
  export const Bot: LucideIcon;
  export const Timer: LucideIcon;
  export const Settings2: LucideIcon;
  export const FastForward: LucideIcon;
  export const ExternalLink: LucideIcon;
  export const Swords: LucideIcon;
  export const Share2: LucideIcon;
  export const CheckCircle: LucideIcon;
  export const Info: LucideIcon;
  
  // Additional missing icons from type-check errors
  export const Hash: LucideIcon;
  export const Play: LucideIcon;
  export const KeyRound: LucideIcon;
  export const SearchX: LucideIcon;
  export const FolderOpen: LucideIcon;
  
  // Allow any other icon to be imported via dynamic imports
  // Note: lucide-react uses dynamic imports for icons not explicitly exported
}