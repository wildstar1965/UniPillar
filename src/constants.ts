import { 
  BarChart3, 
  Calculator, 
  ChevronRight, 
  FileText, 
  GraduationCap, 
  History, 
  LayoutDashboard, 
  MessageSquare, 
  Milestone, 
  ShieldCheck, 
  Star, 
  Table2, 
  UserCircle 
} from 'lucide-react';

export type Page = 'dashboard' | 'predictor' | 'seat-matrix' | 'fees' | 'mentors' | 'preferences' | 'profile' | 'elite-hub';

export const TOOLS = [
  {
    id: 'predictor',
    title: 'College Predictor',
    description: 'Predict IIT/NIT/IIIT seats based on JEE ranks and JoSAA cutoffs.',
    icon: BarChart3,
    color: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    cta: 'Launch Tool'
  },
  {
    id: 'seat-matrix',
    title: 'Seat Matrix',
    description: 'Real-time update on available vacancies across 118 technical institutes.',
    icon: Table2,
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
    cta: 'View Matrix'
  },
  {
    id: 'fees',
    title: 'Fees Calculator',
    description: 'Compare ROI forecasting, tuition fee waivers, and hostel expenses.',
    icon: Calculator,
    color: 'bg-orange-50',
    iconColor: 'text-orange-600',
    cta: 'Calculate ROI'
  },
  {
    id: 'mentors',
    title: 'Mentor Insights',
    description: 'Exclusive placement trends and campus culture data from IIT alumni.',
    icon: GraduationCap,
    color: 'bg-purple-50',
    iconColor: 'text-purple-600',
    cta: 'Read Reports'
  }
];

export const UPDATES = [
  {
    date: 'OCT 12, 2023',
    title: 'IIT Madras Releases Updated Fee Waiver Guidelines',
    description: 'Parental income brackets for tuition fee exemptions have been revised for the 2024 session...'
  },
  {
    date: 'OCT 08, 2023',
    title: 'NIT Trichy introduces new B.Tech in Data Science',
    description: 'The institute expands its curriculum with a cutting-edge data science program starting this academic cycle...'
  }
];
