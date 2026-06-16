import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  Calendar,
  TrendingUp,
  CreditCard,
  DollarSign,
  ArrowUpRight,
  Target,
  ChevronRight,
  ArrowRight,
  Check,
  X,
  Leaf,
  CalendarCheck,
  Users,
  Sparkles,
  Star,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { ClassCard } from "../../components/class-card";

const StudentDashboard = () => {
  const { user } = useAuth();

  return <div className="min-h-screen"></div>;
};

export default StudentDashboard;
