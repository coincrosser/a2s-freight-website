import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { GoogleGenAI } from "@google/genai";
import {
  Truck, Layers, Thermometer, Zap, Menu, X, ShieldCheck, CheckCircle, FileText, MapPin, ArrowRight,
  Shield, Users, Search, Phone, Briefcase, Lock, FileCode, Snowflake, Clock, DollarSign, Package,
  Navigation, Box, Globe, TrendingUp, Cpu, Activity, Building2, FileCheck, Upload, Calendar, Mail,
  Linkedin, Facebook, Instagram, Info, ChevronDown, Loader2, MessageCircle, Send, User, Bot
} from "lucide-react";


// ========== API CONFIGURATION ==========
const GEMINI_API_KEY = "AIzaSyD2Rxux6ulCavkOfjbIN4yOiM0J-6BOE-k";
const ZOHO_CLIENT_ID = "1000.AXQ7E2ID7B85VSQPWHQ3LSF395FWMW";
const ZOHO_CLIENT_SECRET = "ec8abf9d80f9b18f5d01d1e0e8e82fbc7eda18f72ad3c12f25b8e44e7e545f70";
// ========================================

// --- Components ---

import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { GoogleGenAI } from "@google/genai";
import {
  Truck,
  Layers,
  Thermometer,
  Zap,
  Menu,
  X,
  ShieldCheck,
  CheckCircle,
  FileText,
  MapPin,
  ArrowRight,
  Shield,
  Users,
  Search,
  Phone,
  Briefcase,
  Lock,
  FileCode,
  Snowflake,
  Clock,
  DollarSign,
  Package,
  Navigation,
  Box,
  Globe,
  TrendingUp,
  Cpu,
  Activity,
  Building2,
  FileCheck,
  Upload,
  Calendar,
  Mail,
  Linkedin,
  Facebook,
  Instagram,
  Info,
  ChevronDown,
  Loader2,
  MessageCircle,
  Send,
  User,
  Bot
} from 'lucide-react';


// --- Components ---

const Tooltip = ({ text }: { text: string }) => {
  const [show, setShow] = useState(false);
  return (
    <div 
      className="relative inline-flex items-center ml-1.5 align-middle" 
      onMouseEnter={() => setShow(true)} 
      onMouseLeave={() => setShow(false)}
    >
      <div className="w-3.5 h-3.5 rounded-full border border-gray-300 flex items-center justify-center text-[10px] text-gray-400 font-serif italic cursor-help hover:border-accent hover:text-accent transition-colors">i</div>
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 5 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-2.5 bg-gulf text-white text-[11px] leading-snug rounded-lg shadow-2xl z-[100] pointer-events-none text-center font-medium border border-white/10 backdrop-blur-md"
          >
            {text}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-gulf"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MultiSelectDropdown = ({ 
  label, 
  options, 
  selected, 
  onToggle, 
  placeholder = "Select options..." 
}: { 
  label: string; 
  options: string[]; 
  selected: string[]; 
  onToggle: (option: string) => void;
  placeholder?: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">{label}</label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 flex items-center justify-between font-bold text-gulf focus:ring-2 focus:ring-gulf/20 focus:border-gulf transition-all text-left"
      >
        <span className="truncate text-sm">
          {selected.length === 0 ? placeholder : `${selected.length} Selected: ${selected.join(', ')}`}
        </span>
        <ChevronDown size={18} className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-2xl overflow-hidden"
          >
            <div className="max-h-60 overflow-y-auto p-2 space-y-1">
              {options.map((option) => {
                const isSelected = selected.includes(option);
                return (
                  <label
                    key={option}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                      isSelected ? 'bg-accent/10 text-gulf' : 'hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-accent border-accent text-white' : 'border-gray-300 bg-white'
                    }`}>
                      {isSelected && <CheckCircle size={14} />}
                    </div>
                    <span className="text-sm font-bold">{option}</span>
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={isSelected}
                      onChange={() => onToggle(option)}
                    />
                  </label>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Logo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 400 200" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="A2S Freight Logo">
    <defs>
      <linearGradient id="truckGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#0B1E3F" />
        <stop offset="100%" stopColor="#051B4C" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <rect x="25" y="25" width="230" height="95" rx="8" fill="url(#truckGrad)" stroke="#00D2EA" strokeWidth="2" filter="url(#glow)" />
    <path d="M265 45 H295 L325 85 V120 H265 V45 Z" fill="url(#truckGrad)" stroke="#00D2EA" strokeWidth="2" />
    <path d="M295 50 H315 L320 80 H295 V50 Z" fill="#00D2EA" opacity="0.3" />
    <g stroke="#F59E0B" strokeWidth="2" fill="none" strokeLinecap="round">
      <path d="M35 40 H70 L80 50 H120" />
      <circle cx="35" cy="40" r="2" fill="#F59E0B" stroke="none"/>
      <circle cx="120" cy="50" r="2" fill="#F59E0B" stroke="none"/>
      <path d="M245 105 H190 L180 95 H150" />
      <circle cx="245" cy="105" r="2" fill="#F59E0B" stroke="none"/>
      <circle cx="150" cy="95" r="2" fill="#F59E0B" stroke="none"/>
      <path d="M275 60 H285" />
      <circle cx="275" cy="60" r="2" fill="#F59E0B" stroke="none"/>
    </g>
    <text x="140" y="95" fontFamily="sans-serif" fontWeight="900" fontSize="70" textAnchor="middle" fill="#00D2EA" stroke="#051B4C" strokeWidth="1">A2S</text>
    <g fill="#111" stroke="#333" strokeWidth="3">
      <circle cx="70" cy="120" r="16" />
      <circle cx="110" cy="120" r="16" />
      <circle cx="290" cy="120" r="16" />
    </g>
    <text x="200" y="185" fontFamily="sans-serif" fontWeight="900" fontSize="62" textAnchor="middle" fill="#00D2EA" stroke="#051B4C" strokeWidth="1.5" letterSpacing="4">FREIGHT</text>
  </svg>
);

const Navbar = ({ onOpenAccess, activePage, onNavigate }: { onOpenAccess: (type: 'shipper') => void, activePage: string, onNavigate: (page: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ["Services", "Shippers", "Carriers", "About", "Contact"];

  const handleLogoClick = () => {
    onNavigate('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMenu = () => setIsOpen(!isOpen);
  const handleMobileQuote = () => {
    onOpenAccess('shipper');
    setIsOpen(false);
  };

  const handleNavClick = (page: string) => {
    onNavigate(page.toLowerCase());
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-gray-100 py-2' : 'bg-white/90 backdrop-blur-sm py-4'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center cursor-pointer group" onClick={handleLogoClick}>
          <Logo className={`w-auto hover:scale-105 transition-all duration-300 drop-shadow-sm ${scrolled ? 'h-12' : 'h-16'}`} />
        </div>
        <div className="hidden md:flex items-center gap-10 font-bold text-gulf/80 text-sm tracking-wide uppercase">
          {navLinks.map((link) => {
            const pageId = link.toLowerCase();
            const isActive = activePage === pageId;
            return (
              <button 
                key={link} 
                onClick={() => handleNavClick(pageId)}
                className={`hover:text-accent transition-colors relative group py-2 ${isActive ? 'text-accent' : ''}`}
              >
                {link}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-accent transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </button>
            );
          })}
        </div>
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => onOpenAccess('shipper')}
            className={`bg-accent text-white rounded-lg font-bold text-sm tracking-wider hover:bg-cyan-500 transition-all shadow-lg hover:shadow-cyan-500/30 active:scale-95 flex items-center gap-2 ${scrolled ? 'px-4 py-2' : 'px-6 py-3'}`}
          >
            REQUEST SHIPPING ACCESS
          </button>
        </div>
        <button className="md:hidden text-gulf p-2 hover:bg-gray-100 rounded-md transition-colors" onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <button 
                  key={link} 
                  onClick={() => handleNavClick(link.toLowerCase())}
                  className="text-lg font-bold text-gulf uppercase tracking-wide hover:text-accent flex justify-between items-center group w-full text-left"
                >
                  {link}
                  <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-accent" />
                </button>
              ))}
              <hr className="border-gray-100" />
              <button 
                onClick={handleMobileQuote}
                className="bg-accent text-white px-6 py-4 rounded-lg font-bold text-center uppercase tracking-wider shadow-md active:scale-95 transition-transform w-full"
              >
                REQUEST SHIPPING ACCESS
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const GenericModal = ({ isOpen, onClose, title, children, icon: Icon }: { isOpen: boolean; onClose: () => void; title: string; children?: React.ReactNode; icon?: any; }) => {
  useEffect(() => {
    if (isOpen) { document.body.style.overflow = 'hidden'; } else { document.body.style.overflow = 'unset'; }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-gulf/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative max-h-[90vh] flex flex-col"
        >
          <div className="bg-gulf px-6 py-6 text-white flex items-center gap-4 relative overflow-hidden shrink-0">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
            {Icon && (<div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-accent backdrop-blur-sm"><Icon size={20} /></div>)}
            <div><h2 className="text-xl font-black tracking-tight uppercase relative z-10">{title}</h2></div>
            <button onClose={onClose} className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"><X size={24} /></button>
          </div>
          <div className="p-8 overflow-y-auto custom-scrollbar">{children}</div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const AccessModal = ({ isOpen, onClose, mode }: { isOpen: boolean; onClose: () => void; mode: 'shipper' | 'carrier' }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileUploading, setFileUploading] = useState(false);
  const [selectedFreightTypes, setSelectedFreightTypes] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) { document.body.style.overflow = 'hidden'; } else { 
      document.body.style.overflow = 'unset';
      const timer = setTimeout(() => { 
        setSuccess(false); 
        setIsSubmitting(false); 
        setFileName(null); 
        setFileUploading(false);
        setSelectedFreightTypes([]);
      }, 300);
      return () => clearTimeout(timer);
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const handleToggleFreightType = (type: string) => {
    setSelectedFreightTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => { 
    e.preventDefault(); 
    setIsSubmitting(true);
    
    // Construct Payload for Zoho CRM / Webhook
    const formData = new FormData(e.currentTarget);
    const payload = {
      LeadSource: "Website – Freight Quote",
      PageURL: window.location.href,
      SubmissionTimestamp: new Date().toISOString(),
      Data: {
        ...Object.fromEntries(formData.entries()),
        preferredFreightTypes: selectedFreightTypes
      }
    };

    console.log("POST to Webhook:", payload);

    setTimeout(() => { setIsSubmitting(false); setSuccess(true); }, 1500); 
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileUploading(true);
      setFileName(null);
      
      // Simulate upload latency
      setTimeout(() => {
        setFileName(file.name);
        setFileUploading(false);
      }, 1500);
    }
  };

  if (!isOpen) return null;

  const isShipper = mode === 'shipper';
  const title = isShipper ? "GET A FREE QUOTE FOR YOUR LOAD" : "CARRIER PARTNER APPLICATION";
  const subtitle = isShipper ? "For your load. Secure, transparent pricing." : "Join our vetted carrier network.";

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-gulf/80 backdrop-blur-sm" onClick={onClose}>
        <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }} onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden relative max-h-[90vh] flex flex-col">
          <button onClick={onClose} className="absolute top-4 right-4 text-white/80 hover:text-white z-20 bg-black/20 hover:bg-black/30 rounded-full p-1 transition-colors"><X size={20} /></button>
          {success ? (
            <div className="p-12 flex flex-col items-center justify-center text-center bg-white min-h-[400px]">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-cyan-50 text-accent rounded-full flex items-center justify-center mb-6"><CheckCircle size={40} strokeWidth={3} /></motion.div>
              <h3 className="text-2xl font-bold text-gulf mb-2">
                {isShipper ? "Quote Request Received" : "Application Submitted"}
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                {isShipper 
                  ? "Thank you. Your quote request has been received. A member of our team will review it shortly."
                  : "Carrier information submitted successfully. Our compliance team will review your details and contact you by email if approved."
                }
              </p>
              <button onClick={onClose} className="text-gulf font-bold hover:text-accent">Close Window</button>
            </div>
          ) : (
            <>
              <div className="bg-gulf px-8 py-8 text-white relative overflow-hidden shrink-0">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
                <h2 className="text-2xl font-black tracking-tight uppercase relative z-10 pr-8">{title}</h2>
                <p className="text-blue-100 text-sm mt-1 relative z-10">{subtitle}</p>
              </div>
              
              <div className="p-8 overflow-y-auto custom-scrollbar">
                <div className="mb-6 bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-3">
                   <Lock size={20} className="text-gulf shrink-0" />
                   <p className="text-xs text-gulf/80 leading-relaxed font-medium">
                     A2S Freight is a secure logistics platform. All {isShipper ? 'quote' : 'carrier'} requests are reviewed to ensure compliance and accuracy.
                   </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* --- SHIPPER FORM START --- */}
                  {isShipper && (
                    <>
                       {/* Section: Shipment Information */}
                       <div className="space-y-4">
                          <h4 className="text-sm font-black text-gulf uppercase tracking-widest border-b border-gray-100 pb-2 mb-4">Shipment Information</h4>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Full Name <span className="text-red-500">*</span></label>
                              <input name="fullName" type="text" className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 font-bold text-gulf focus:ring-2 focus:ring-gulf/20 focus:border-gulf transition-all" required />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email Address <span className="text-red-500">*</span></label>
                              <input name="email" type="email" className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 font-bold text-gulf focus:ring-2 focus:ring-gulf/20 focus:border-gulf transition-all" required />
                            </div>
                          </div>

                          {/* Origin */}
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                             <label className="block text-xs font-bold text-accent uppercase tracking-wider mb-3 flex items-center gap-2"><MapPin size={14}/> Pickup Origin</label>
                             <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                   <input name="originCity" type="text" placeholder="City" className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-sm font-bold text-gulf focus:ring-1 focus:ring-gulf" />
                                </div>
                                <div>
                                   <input name="originState" type="text" placeholder="State" className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-sm font-bold text-gulf focus:ring-1 focus:ring-gulf" />
                                </div>
                             </div>
                             <div>
                                <input name="originZip" type="text" placeholder="ZIP Code *" className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-sm font-bold text-gulf focus:ring-1 focus:ring-gulf" required />
                             </div>
                          </div>

                          {/* Destination */}
                          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                             <label className="block text-xs font-bold text-accent uppercase tracking-wider mb-3 flex items-center gap-2"><MapPin size={14}/> Destination</label>
                             <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                   <input name="destCity" type="text" placeholder="City" className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-sm font-bold text-gulf focus:ring-1 focus:ring-gulf" />
                                </div>
                                <div>
                                   <input name="destState" type="text" placeholder="State" className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-sm font-bold text-gulf focus:ring-1 focus:ring-gulf" />
                                </div>
                             </div>
                             <div>
                                <input name="destZip" type="text" placeholder="ZIP Code *" className="w-full bg-white border border-gray-200 rounded-lg py-2 px-3 text-sm font-bold text-gulf focus:ring-1 focus:ring-gulf" required />
                             </div>
                          </div>

                          <div>
                             <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Requested Pickup Date <span className="text-red-500">*</span></label>
                             <div className="relative">
                               <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                               <input name="pickupDate" type="date" className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 pl-10 pr-4 font-bold text-gulf focus:ring-2 focus:ring-gulf/20 focus:border-gulf transition-all" required />
                             </div>
                          </div>
                       </div>

                       {/* Section: Load Information */}
                       <div className="space-y-4 pt-4">
                          <h4 className="text-sm font-black text-gulf uppercase tracking-widest border-b border-gray-100 pb-2 mb-4">Load Information</h4>
                          
                          <div>
                            <label className="flex items-center text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                               Load Details / Notes
                               <Tooltip text="Provide commodity type, dimensions, stackability, and any special requirements like tarping or lift-gates." />
                            </label>
                            <textarea name="loadDetails" rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 text-sm font-medium text-gulf focus:ring-2 focus:ring-gulf/20 focus:border-gulf transition-all" placeholder="Commodity, weight, dimensions, special handling requirements..."></textarea>
                          </div>

                          <div>
                            <label className="flex items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                               <span>File Upload <span className="text-gray-400 font-normal normal-case">(Optional, max 5MB)</span></span>
                               {fileUploading && (
                                  <motion.div 
                                    initial={{ opacity: 0, x: 10 }} 
                                    animate={{ opacity: 1, x: 0 }} 
                                    className="flex items-center gap-2 text-accent"
                                  >
                                    <Loader2 size={12} className="animate-spin" />
                                    <span className="text-[10px] lowercase tracking-normal">uploading...</span>
                                  </motion.div>
                               )}
                            </label>
                            <div className="relative">
                               <input type="file" name="attachment" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed" accept=".pdf,.jpg,.jpeg,.png" disabled={fileUploading} />
                               <div className={`w-full border border-dashed rounded-lg py-4 px-4 flex flex-col items-center justify-center gap-2 transition-all ${
                                 fileUploading ? 'bg-gray-100 border-accent/30' : 'bg-gray-50 border-gray-300 hover:bg-gray-100'
                               }`}>
                                  {fileUploading ? (
                                    <div className="w-full px-8">
                                      <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden mb-1">
                                         <motion.div 
                                           initial={{ width: "0%" }}
                                           animate={{ width: "100%" }}
                                           transition={{ duration: 1.5, ease: "easeInOut" }}
                                           className="h-full bg-accent"
                                         />
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="flex items-center gap-3 text-gray-500">
                                       <Upload size={20} className={fileName ? 'text-accent' : ''} />
                                       <span className={`text-sm font-bold truncate ${fileName ? 'text-gulf' : ''}`}>{fileName || "Click to upload BOL or Reference (PDF/JPG)"}</span>
                                    </div>
                                  )}
                               </div>
                            </div>
                          </div>
                       </div>
                    </>
                  )}
                  {/* --- SHIPPER FORM END --- */}


                  {/* --- CARRIER FORM START --- */}
                  {!isShipper && (
                    <>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Company Name</label>
                            <input name="companyName" type="text" className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 font-bold text-gulf focus:ring-2 focus:ring-gulf/20 focus:border-gulf transition-all" required />
                         </div>
                         <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">DOT Number</label>
                            <input name="dotNumber" type="text" className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 font-bold text-gulf focus:ring-2 focus:ring-gulf/20 focus:border-gulf transition-all" required />
                         </div>
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">MC Number</label>
                            <input name="mcNumber" type="text" className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 font-bold text-gulf focus:ring-2 focus:ring-gulf/20 focus:border-gulf transition-all" required />
                         </div>
                         <div>
                           <label className="flex items-center text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                             Primary Lanes
                             <Tooltip text="List your strongest regions, specific states, or city pairs where you have regular available capacity." />
                           </label>
                           <input name="lanes" type="text" placeholder="e.g. Midwest, Southeast" className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 font-bold text-gulf focus:ring-2 focus:ring-gulf/20 focus:border-gulf transition-all" required />
                         </div>
                       </div>
                       
                       <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
                          <input name="email" type="email" className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 font-bold text-gulf focus:ring-2 focus:ring-gulf/20 focus:border-gulf transition-all" required />
                       </div>

                       <div>
                         <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Equipment (Select all that apply)</label>
                         <div className="grid grid-cols-2 gap-3 mb-6">
                           {['Dry Van', 'Reefer', 'Flatbed', 'Power Only'].map(eq => (
                             <label key={eq} className="flex items-center gap-2 text-sm font-medium text-gulf p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                               <input type="checkbox" name="equipment" value={eq} className="w-4 h-4 text-gulf rounded border-gray-300 focus:ring-gulf" />
                               {eq}
                             </label>
                           ))}
                         </div>
                       </div>

                       <MultiSelectDropdown 
                          label="Preferred Freight Types"
                          placeholder="Select Freight Modes"
                          options={['FTL', 'LTL', 'Reefer', 'Expedited', 'Flatbed', 'Specialized']}
                          selected={selectedFreightTypes}
                          onToggle={handleToggleFreightType}
                       />

                       <div>
                          <label className="flex items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                             <span>Documents Upload <span className="text-gray-400 font-normal normal-case">(Insurance/Authority, max 5MB)</span></span>
                             {fileUploading && (
                                <motion.div 
                                  initial={{ opacity: 0, x: 10 }} 
                                  animate={{ opacity: 1, x: 0 }} 
                                  className="flex items-center gap-2 text-accent"
                                >
                                  <Loader2 size={12} className="animate-spin" />
                                  <span className="text-[10px] lowercase tracking-normal">uploading...</span>
                                </motion.div>
                             )}
                          </label>
                          <div className="relative">
                             <input type="file" name="carrierAttachment" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed" accept=".pdf,.jpg,.jpeg,.png" disabled={fileUploading} />
                             <div className={`w-full border border-dashed rounded-lg py-4 px-4 flex flex-col items-center justify-center gap-2 transition-all ${
                               fileUploading ? 'bg-gray-100 border-accent/30' : 'bg-gray-50 border-gray-300 hover:bg-gray-100'
                             }`}>
                                {fileUploading ? (
                                  <div className="w-full px-8">
                                    <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden mb-1">
                                       <motion.div 
                                         initial={{ width: "0%" }}
                                         animate={{ width: "100%" }}
                                         transition={{ duration: 1.5, ease: "easeInOut" }}
                                         className="h-full bg-accent"
                                       />
                                    </div>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-3 text-gray-500">
                                     <Upload size={20} className={fileName ? 'text-accent' : ''} />
                                     <span className={`text-sm font-bold truncate ${fileName ? 'text-gulf' : ''}`}>{fileName || "Upload Authority or Insurance (PDF/JPG)"}</span>
                                  </div>
                                )}
                             </div>
                          </div>
                       </div>

                       <div>
                         <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Additional Message</label>
                         <textarea name="message" rows={3} className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 font-bold text-gulf focus:ring-2 focus:ring-gulf/20 focus:border-gulf transition-all"></textarea>
                       </div>
                    </>
                  )}
                  {/* --- CARRIER FORM END --- */}

                  <div className="space-y-4">
                    <button type="submit" disabled={isSubmitting || fileUploading} className="w-full bg-accent hover:bg-cyan-500 text-white font-black py-4 rounded-lg shadow-lg hover:shadow-cyan-500/25 active:scale-95 transition-all uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-70 disabled:pointer-events-none">
                      {isSubmitting ? (<span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>) : (<>{isShipper ? "GET MY QUOTE" : "SUBMIT APPLICATION"} <ArrowRight size={18} /></>)}
                    </button>
                    
                    {isShipper && (
                      <a href="mailto:suraj@a2sfreight.com?subject=Freight%20Quote%20Request" className="w-full border border-gray-200 bg-white hover:bg-gray-50 text-gulf font-bold py-3.5 rounded-lg transition-all uppercase text-xs tracking-widest flex items-center justify-center gap-2">
                        <Mail size={14} /> Please Email for Quote
                      </a>
                    )}
                  </div>
                </form>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Define chat message type locally to fix TS inference issues
type ChatMessage = { role: 'user' | 'agent'; text: string };

const LiveChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [chatStep, setChatStep] = useState<'form' | 'chat'>('form');
  const [visitorInfo, setVisitorInfo] = useState({ name: '', email: '' });
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isZohoSynced, setIsZohoSynced] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const syncLeadToZoho = async (transcript: string) => {
    try {
      const payload = {
        data: [{
          "Full_Name": visitorInfo.name,
          "Email": visitorInfo.email,
          "Lead_Source": "Website Chat",
          "Description": `Chat Transcript [${new Date().toLocaleString()}]:\n\n${transcript}`
        }]
      };

      console.log("Syncing to Zoho CRM:", payload);
      
      const response = await fetch('https://www.zohoapis.com/crm/v2/Leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setIsZohoSynced(true);
      }
    } catch (err) {
      console.error("Zoho Sync Error (Likely OAuth/CORS in browser):", err);
    }
  };

  const handleStartChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorInfo.name || !visitorInfo.email) return;
    
    setMessages([{ 
      role: 'agent', 
      text: `Hello ${visitorInfo.name}! Welcome to A2S Freight Enterprise Support. How can I assist you with your logistics needs today?` 
    }]);
    setChatStep('chat');
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    // Fix: Explicitly type updatedMessages to match state expectations
    const updatedMessages: ChatMessage[] = [...messages, { role: 'user', text: userMsg }];
    setMessages(updatedMessages);
    setInput('');
    setIsTyping(true);

    try {
      if (!chatSessionRef.current) {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        chatSessionRef.current = ai.chats.create({
          model: 'gemini-3-flash-preview',
          config: {
            systemInstruction: `You are the A2S Freight Support Assistant. 
            A2S Freight is an enterprise logistics provider specializing in Full Truckload (FTL), LTL Optimization, Reefer/Cold Chain, and Expedited shipping.
            
            Customer context: The person you are talking to is named ${visitorInfo.name}.
            
            Guidelines for communication:
            - Professional, efficient, and helpful tone.
            - Provide concise details about our services (FTL, LTL, Reefer, Expedited).
            - Highlight our 98.4% on-time performance and network of 12,000+ vetted carriers.
            - Mention transparent insurance (GL $1M, Cargo $100k Base).
            - If users want a specific quote, direct them to use the "Request Shipping Access" button in the navigation or email suraj@a2sfreight.com.
            - Address: 1112 E. Elder Ave, Altus, OK 73521.
            - Keep responses brief and focused on solving logistics pain points.`,
          },
        });
      }

      const response = await chatSessionRef.current.sendMessage({ message: userMsg });
      const agentResponse: string = response.text || "I apologize, but I am having trouble connecting to our logistics database. Please try again or email us at suraj@a2sfreight.com.";
      
      // Fix: Explicitly type finalMessages to match state expectations
      const finalMessages: ChatMessage[] = [...updatedMessages, { role: 'agent', text: agentResponse }];
      setMessages(finalMessages);

      if (!isZohoSynced) {
        const transcript = finalMessages.map(m => `${m.role.toUpperCase()}: ${m.text}`).join('\n\n');
        syncLeadToZoho(transcript);
      }
    } catch (err) {
      console.error("Chat Error:", err);
      setMessages(prev => [...prev, { role: 'agent', text: "Service temporarily unavailable. Please use our contact form or email our support desk at suraj@a2sfreight.com." } as ChatMessage]);
      chatSessionRef.current = null;
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-[360px] max-w-[90vw] h-[520px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gulf p-4 flex items-center justify-between text-white shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center text-accent">
                    <Bot size={20} />
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-gulf rounded-full"></div>
                </div>
                <div>
                  <div className="font-bold text-sm">A2S Support AI</div>
                  <div className="text-[10px] text-blue-200 uppercase tracking-widest font-bold">Online & Ready</div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-accent transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-hidden bg-gray-50/50 flex flex-col">
              <AnimatePresence mode="wait">
                {chatStep === 'form' ? (
                  <motion.div
                    key="form-step"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="p-8 h-full flex flex-col justify-center"
                  >
                    <div className="text-center mb-8">
                       <h3 className="text-gulf font-black text-xl mb-2">Welcome to A2S</h3>
                       <p className="text-gray-500 text-sm">Enter your details to start a live support session.</p>
                    </div>
                    <form onSubmit={handleStartChat} className="space-y-4">
                       <div>
                          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Full Name</label>
                          <input 
                            required
                            type="text" 
                            placeholder="John Doe"
                            value={visitorInfo.name}
                            onChange={(e) => setVisitorInfo(prev => ({ ...prev, name: e.target.value }))}
                            className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all font-medium"
                          />
                       </div>
                       <div>
                          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-1">Email Address</label>
                          <input 
                            required
                            type="email" 
                            placeholder="john@example.com"
                            value={visitorInfo.email}
                            onChange={(e) => setVisitorInfo(prev => ({ ...prev, email: e.target.value }))}
                            className="w-full bg-white border border-gray-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all font-medium"
                          />
                       </div>
                       <button 
                         type="submit"
                         className="w-full bg-accent text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-cyan-500 shadow-lg shadow-accent/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                       >
                         Start Chat <ArrowRight size={18} />
                       </button>
                    </form>
                    <p className="mt-8 text-[10px] text-center text-gray-400 leading-relaxed px-4">
                       By starting this chat, you agree to our logistics service terms. Your info is used for support and CRM purposes.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="chat-step"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex-1 flex flex-col overflow-hidden"
                  >
                    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                      {messages.map((msg, i) => (
                        <motion.div
                          initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          key={i}
                          className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-[80%] p-3 rounded-2xl text-sm font-medium shadow-sm ${
                            msg.role === 'user' 
                            ? 'bg-accent text-white rounded-tr-none' 
                            : 'bg-white border border-gray-100 text-gulf rounded-tl-none'
                          }`}>
                            {msg.text}
                          </div>
                        </motion.div>
                      ))}
                      {isTyping && (
                        <div className="flex justify-start">
                          <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-tl-none flex gap-1">
                            <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-accent rounded-full" />
                            <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-accent rounded-full" />
                            <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-accent rounded-full" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Input Area */}
                    <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-gray-100 flex gap-2">
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask us anything..."
                        className="flex-1 bg-gray-50 border border-gray-200 rounded-lg py-2 px-3 text-sm focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all"
                      />
                      <button 
                        type="submit"
                        disabled={!input.trim() || isTyping}
                        className="bg-gulf hover:bg-gulf/90 text-white p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Send size={18} />
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gulf text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-blue-900 transition-colors relative"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={28} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle size={28} />
            </motion.div>
          )}
        </AnimatePresence>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-white animate-pulse"></span>
      </motion.button>
    </div>
  );
};

const BADGES = [
  { label: "GL $1M Typical", icon: ShieldCheck },
  { label: "Cargo $100k Base", icon: FileText },
  { label: "EDI-Ready", icon: Zap }
];

// --- LEGENDARY HERO ANIMATION ---

const HeroBackgroundEffect = () => {
  const { scrollY } = useScroll();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = (e.clientY / window.innerHeight) * 2 - 1;
        mouseX.set(x);
        mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const moveBackgroundX = useTransform(springX, [-1, 1], [-20, 20]);
  const moveBackgroundY = useTransform(springY, [-1, 1], [-20, 20]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none perspective-[1200px] bg-gulf">
       {/* 1. Deep Space Atmospheric Gradient */}
       <motion.div 
         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] bg-[radial-gradient(circle,rgba(0,210,234,0.15)_0%,rgba(5,27,76,0)_60%)] blur-[120px]"
         style={{ x: moveBackgroundX, y: moveBackgroundY }}
         animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
         transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
       />

       {/* 2. 3D Infinite Grid Floor */}
       <motion.div
         style={{
             rotateX: 65,
             rotateZ: useTransform(springX, [-1, 1], [-5, 5]),
             y: useTransform(scrollY, [0, 500], [0, 150]),
         }}
         className="absolute top-[30%] -left-[50%] w-[200%] h-[200%] origin-center perspective-origin-center"
       >
          <div className="w-full h-full opacity-[0.2]" 
               style={{ 
                   backgroundImage: `linear-gradient(rgba(0, 210, 234, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 210, 234, 0.5) 1px, transparent 1px)`,
                   backgroundSize: '100px 100px',
               }} 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gulf/0 via-gulf/50 to-gulf" />
       </motion.div>

       {/* 3. Floating Data Nodes */}
       {[...Array(8)].map((_, i) => (
           <motion.div
             key={i}
             className="absolute border border-accent/20 bg-accent/5 backdrop-blur-[2px] shadow-[0_0_20px_rgba(0,210,234,0.1)]"
             initial={{ opacity: 0, scale: 0 }}
             animate={{ 
                 opacity: 1, 
                 scale: 1,
                 y: [0, -20, 0],
                 rotate: [0, 10, -10, 0]
             }}
             transition={{ 
                 delay: i * 0.1, 
                 duration: 0.5,
                 y: { duration: 3 + i, repeat: Infinity, ease: "easeInOut" },
                 rotate: { duration: 5 + i, repeat: Infinity, ease: "easeInOut" }
             }}
             style={{
                 width: 50 + (i * 15),
                 height: 50 + (i * 15),
                 left: `${10 + (i * 12)}%`,
                 top: `${15 + (i % 4) * 20}%`,
                 x: useTransform(springX, (v) => v * (30 * (i + 1))),
                 y: useTransform(springY, (v) => v * (30 * (i + 1))),
                 zIndex: i,
                 borderRadius: i % 2 === 0 ? '12px' : '50%'
             }}
           >
              <div className="absolute inset-2 border border-accent/10 rounded-lg opacity-50" />
              {i % 2 === 0 && <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-accent rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(0,210,234,0.8)]" />}
           </motion.div>
       ))}

       {/* 4. Scanning Laser Beams */}
       <motion.div
         className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent blur-[2px] opacity-40"
         animate={{ top: ['10%', '90%'], opacity: [0, 1, 0] }}
         transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
       />
       <motion.div
         className="absolute top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-accent to-transparent blur-[2px] opacity-20"
         animate={{ left: ['10%', '90%'], opacity: [0, 1, 0] }}
         transition={{ duration: 8, repeat: Infinity, ease: "linear", delay: 2 }}
       />
       
       {/* 5. Particle Dust */}
       {[...Array(20)].map((_, i) => (
         <motion.div
           key={`p-${i}`}
           className="absolute w-[2px] h-[2px] bg-white rounded-full"
           style={{
             left: `${Math.random() * 100}%`,
             top: `${Math.random() * 100}%`,
           }}
           animate={{
             y: [0, -200],
             opacity: [0, 0.8, 0],
             scale: [0, 1, 0]
           }}
           transition={{
             duration: 1 + Math.random() * 3,
             repeat: Infinity,
             ease: "linear",
             delay: Math.random() * 2
           }}
         />
       ))}
    </div>
  );
};

const Hero = ({ onOpenAccess, onNavigate }: { onOpenAccess: (type: 'shipper') => void, onNavigate: (page: string) => void }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-36 pb-20 overflow-hidden bg-gulf">
      <div className="absolute inset-0 z-0">
         <HeroBackgroundEffect />
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#051B4C_90%)] pointer-events-none"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-1.5 text-blue-200 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm shadow-lg">
              <span className="w-2 h-2 rounded-full bg-accent animate-[pulse_1.5s_ease-in-out_infinite]"></span>
              A2S Freight Enterprise
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tighter mb-6 drop-shadow-2xl">
              SHIP WITH <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-cyan-300 animate-[text-shimmer_3s_ease-in-out_infinite]">COVERAGE</span> <br/>
              CONFIDENCE.
            </h1>
            <p className="text-lg text-blue-100/80 leading-relaxed max-w-lg font-medium">
              Nationwide freight brokerage specializing in transparent insurance, fast communication, and vetted carriers.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button 
              onClick={() => onOpenAccess('shipper')}
              className="bg-accent text-white px-8 py-4 rounded-lg font-bold text-lg tracking-wider hover:bg-cyan-500 transition-all shadow-[0_0_30px_rgba(0,210,234,0.3)] hover:shadow-[0_0_50px_rgba(0,210,234,0.5)] active:scale-95 flex items-center justify-center gap-2"
            >
              Request Shipping Access
            </button>
            <button 
              onClick={() => onNavigate('services')}
              className="px-8 py-4 rounded-lg font-bold text-lg text-white border border-white/20 hover:bg-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer backdrop-blur-sm"
            >
              Our Coverage
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="pt-8 border-t border-white/10 flex flex-wrap gap-6 md:gap-8"
          >
            {BADGES.map((badge, idx) => (
              <div key={idx} className="flex items-center gap-2 text-white/90">
                <div className="p-1.5 rounded-md bg-white/10 text-accent">
                  <badge.icon size={16} />
                </div>
                <span className="font-bold text-sm tracking-wide">{badge.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative hidden md:block perspective-[1000px]"
        >
           <motion.div 
              className="relative z-10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 shadow-2xl"
              whileHover={{ rotateY: -5, rotateX: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
           >
             <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
               <div className="flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500"></div>
               </div>
               <div className="text-white/40 text-xs font-mono">LIVE_TRACKING_V2.0</div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 bg-gulf/50 p-3 rounded-lg border border-white/5">
                    <div className="p-2 bg-blue-500/20 rounded-md text-blue-400"><Truck size={16} /></div>
                    <div>
                      <div className="text-white text-sm font-bold">In Transit</div>
                      <div className="text-white/50 text-xs">Unit #4092 • Chicago -&gt; Dallas</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-gulf/50 p-3 rounded-lg border border-white/5">
                    <div className="p-2 bg-accent/20 rounded-md text-accent"><CheckCircle size={16} /></div>
                    <div>
                      <div className="text-white text-sm font-bold">Delivered</div>
                      <div className="text-white/50 text-xs">Unit #8821 • Atlanta -&gt; Miami</div>
                    </div>
                  </div>
                </div>
                <div className="bg-gulf/80 rounded-lg border border-white/5 flex items-center justify-center relative overflow-hidden">
                    <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 100 100">
                      <path d="M 20 20 Q 50 10 80 50 T 50 90" fill="none" stroke="currentColor" strokeWidth="1" className="text-blue-400" />
                      <circle cx="20" cy="20" r="3" fill="currentColor" className="text-white" />
                      <circle cx="80" cy="50" r="3" fill="currentColor" className="text-accent" />
                    </svg>
                    <div className="text-center relative z-10">
                      <div className="text-3xl font-black text-white">98.4%</div>
                      <div className="text-xs text-white/60 font-medium uppercase tracking-wider">On-Time Performance</div>
                    </div>
                </div>
             </div>
           </motion.div>
           
           <div className="absolute -top-10 -right-10 w-full h-full border border-white/5 rounded-2xl -z-10 opacity-50"></div>
           <div className="absolute -bottom-10 -left-10 w-full h-full border border-white/5 rounded-2xl -z-10 opacity-50"></div>
        </motion.div>
      </div>
    </section>
  );
};

const ServiceCard: React.FC<{ service: any; onClick: () => void }> = ({ service, onClick }) => {
  const Icon = service.icon;
  return (
    <motion.div 
      whileHover={{ 
        y: -12, 
        scale: 1.02,
        boxShadow: "0 25px 50px -12px rgba(5, 27, 76, 0.15)"
      }}
      transition={{ 
        duration: 0.3, 
        ease: "easeOut" 
      }}
      onClick={onClick}
      className="group relative bg-white border border-gray-100 rounded-3xl p-8 overflow-hidden cursor-pointer shadow-sm transition-all"
    >
      <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-125 origin-top-right pointer-events-none">
        <Icon size={120} />
      </div>
      
      <div className="relative z-10">
        <div className="w-16 h-16 bg-gradient-to-br from-gulf to-blue-900 rounded-2xl flex items-center justify-center text-accent mb-6 shadow-lg shadow-gulf/20 group-hover:scale-110 transition-transform duration-500">
           <Icon size={32} strokeWidth={1.5} />
        </div>
        
        <h3 className="text-xl font-black text-gulf mb-6">{service.title}</h3>
        
        <div className="space-y-4 mb-6">
          {service.features.map((feature: any, idx: number) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-50 shrink-0 flex items-center justify-center text-gulf/70 group-hover:bg-accent/10 group-hover:text-accent transition-colors duration-300">
                <feature.icon size={14} />
              </div>
              <span className="text-sm font-bold text-gray-500 group-hover:text-gray-700 transition-colors">{feature.label}</span>
            </div>
          ))}
        </div>
        
        <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
           <span className="text-xs font-bold text-gray-400 uppercase tracking-wider group-hover:text-accent transition-colors">View Capabilities</span>
           <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center text-gray-300 group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-all duration-300">
             <ArrowRight size={14} />
           </div>
        </div>
      </div>
    </motion.div>
  );
};

const SERVICES_DATA = [
  { 
    title: "FTL (Full Truckload)", 
    icon: Truck, 
    features: [
      { icon: Box, label: "Dry Van & Flatbed" },
      { icon: Navigation, label: "GPS Tracking" },
      { icon: Globe, label: "Nationwide Network" }
    ],
    details: "Our Full Truckload service guarantees dedicated capacity for your most critical shipments. We leverage a network of over 12,000 pre-vetted carriers." 
  },
  { 
    title: "LTL Optimization", 
    icon: Layers, 
    features: [
      { icon: DollarSign, label: "Cost Effective" },
      { icon: Package, label: "Consolidation" },
      { icon: TrendingUp, label: "Route Optimization" }
    ],
    details: "Don't pay for empty space. Our LTL consolidation algorithms match your partial shipments with others moving in the same direction." 
  },
  { 
    title: "Reefer / Cold Chain", 
    icon: Thermometer, 
    features: [
      { icon: Snowflake, label: "Temp Control" },
      { icon: ShieldCheck, label: "Food Grade Safety" },
      { icon: FileText, label: "Digital Logs" }
    ],
    details: "Your perishables are in safe hands. Our cold chain experts monitor temperature logs in real-time to ensure compliance." 
  },
  { 
    title: "Expedited & Team", 
    icon: Zap, 
    features: [
      { icon: Users, label: "Team Drivers" },
      { icon: Clock, label: "Non-Stop Transit" },
      { icon: CheckCircle, label: "Guaranteed Delivery" }
    ],
    details: "When tomorrow is too late. Our expedited service utilizes team drivers who keep the wheels turning non-stop." 
  }
];

const LogisticsArchitecture = ({ onServiceClick }: { onServiceClick: (service: any) => void }) => {
  return (
    <section id="services" className="py-24 bg-white relative">
       <div className="container mx-auto px-6">
         <div className="text-center max-w-2xl mx-auto mb-16">
           <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-3">Our Expertise</h2>
           <h3 className="text-4xl md:text-5xl font-black text-gulf mb-6 tracking-tight">LOGISTICS ARCHITECTURE</h3>
           <p className="text-gray-500 text-lg">A suite of shipping solutions designed to adapt to your supply chain needs with precision and reliability.</p>
         </div>
         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
           {SERVICES_DATA.map((s, i) => (<ServiceCard key={i} service={s} onClick={() => onServiceClick(s)} />))}
         </div>
       </div>
    </section>
  );
};

const ShippersSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  // Parallax move from -15% to 15% of its height
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section ref={sectionRef} id="shippers" className="py-24 bg-gray-50 border-y border-gray-100 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
               <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-3">For Shippers</h2>
               <h3 className="text-4xl font-black text-gulf mb-6">STREAMLINED FREIGHT MANAGEMENT</h3>
               <p className="text-gray-600 mb-8 leading-relaxed text-lg">We eliminate the volatility of the spot market by providing consistent capacity and transparent pricing. Our technology integrates directly with your TMS for seamless tendering.</p>
               <ul className="space-y-4">
                 {["Real-time visibility from pickup to delivery", "Dedicated account management teams", "Claims ratio under 0.02%", "24/7 Support access"].map((item, i) => (
                   <li key={i} className="flex items-center gap-3 text-gulf font-bold text-sm md:text-base"><CheckCircle className="text-accent shrink-0" size={20} />{item}</li>
                 ))}
               </ul>
          </div>
          <div className="md:w-1/2 relative">
               <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 group h-[450px]">
                  <motion.img 
                    style={{ y }}
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Logistics Warehouse" 
                    className="absolute top-[-10%] left-0 w-full h-[120%] object-cover transform transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gulf/90 via-gulf/20 to-transparent opacity-80 pointer-events-none"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-none">
                      <div className="bg-white/95 backdrop-blur-md rounded-lg p-4 shadow-lg border-l-4 border-accent">
                          <div className="text-sm font-bold text-gulf uppercase mb-1">Success Story</div>
                          <p className="text-xs text-gray-600">Reduced annual shipping spend by 18% for a leading automotive manufacturer.</p>
                      </div>
                  </div>
               </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CarriersSection = ({ onOpenCarrier }: { onOpenCarrier: () => void }) => (
  <section id="carriers" className="py-24 bg-gulf relative overflow-hidden">
     <div className="absolute inset-0 z-0">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-accent/5 skew-x-12"></div>
        <div className="absolute left-0 bottom-0 w-1/3 h-1/2 bg-blue-900/10 -skew-x-12"></div>
     </div>
     <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-accent/50 transition-colors">
                     <DollarSign className="text-accent mb-4" size={32} />
                     <h4 className="text-white font-bold text-lg mb-2">Quick Pay</h4>
                     <p className="text-blue-200/60 text-sm">2-day payment options available for qualified carriers.</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-accent/50 transition-colors">
                     <TrendingUp className="text-accent mb-4" size={32} />
                     <h4 className="text-white font-bold text-lg mb-2">Lane Density</h4>
                     <p className="text-blue-200/60 text-sm">Consistent freight in your preferred lanes to keep moving.</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-accent/50 transition-colors">
                     <Smartphone className="text-accent mb-4" size={32} />
                     <h4 className="text-white font-bold text-lg mb-2">Digital Booking</h4>
                     <p className="text-blue-200/60 text-sm">Book loads instantly through our carrier portal app.</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-accent/50 transition-colors">
                     <Headphones className="text-accent mb-4" size={32} />
                     <h4 className="text-white font-bold text-lg mb-2">Driver Support</h4>
                     <p className="text-blue-200/60 text-sm">24/7 dedicated dispatch support team.</p>
                  </div>
               </div>
            </div>
            <div className="order-1 md:order-2 text-white">
               <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-3">For Carriers</h2>
               <h3 className="text-4xl font-black mb-6">KEEP YOUR WHEELS TURNING</h3>
               <p className="text-blue-100/80 text-lg mb-8 leading-relaxed">Join our network of over 12,000 vetted carriers. We treat our carrier partners with respect, transparency, and fair rates. No hidden fees, no games.</p>
               <button onClick={onOpenCarrier} className="bg-white text-gulf px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center gap-2">
                  JOIN NETWORK <ArrowRight size={18} />
               </button>
            </div>
        </div>
     </div>
  </section>
);

const AboutSection = () => (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6 text-center max-w-4xl">
         <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-3">About Us</h2>
         <h3 className="text-3xl md:text-4xl font-black text-gulf mb-8">BUILT ON TRUST, DRIVEN BY TECHNOLOGY.</h3>
         <p className="text-gray-600 text-lg leading-relaxed mb-12">
            A2S Freight isn't just another brokerage. We are a logistics technology partner committed to simplifying the complex world of supply chain management. By combining human expertise with cutting-edge digital tools, we deliver an experience that is efficient, transparent, and reliable.
         </p>
         <div className="flex flex-wrap justify-center gap-8 md:gap-16 border-t border-gray-100 pt-12">
            <div className="text-center">
               <div className="text-4xl font-black text-gulf mb-1">12K+</div>
               <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Carriers</div>
            </div>
            <div className="text-center">
               <div className="text-4xl font-black text-gulf mb-1">$500M+</div>
               <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Freight Managed</div>
            </div>
             <div className="text-center">
               <div className="text-4xl font-black text-gulf mb-1">98%</div>
               <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">On-Time Delivery</div>
            </div>
         </div>
      </div>
    </section>
);

const ContactSection = ({ onOpenQuote }: { onOpenQuote: () => void }) => (
  <section id="contact" className="py-24 bg-silver-light border-y border-gray-200">
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-16">
        <div className="lg:w-1/2 space-y-8">
          <div>
            <h2 className="text-accent font-bold tracking-widest uppercase text-sm mb-3">Contact Us</h2>
            <h3 className="text-4xl font-black text-gulf mb-6">READY TO MOVE YOUR FREIGHT?</h3>
            <p className="text-gray-600 text-lg">Our team of logistics experts is standing by to help you optimize your supply chain. Reach out today for a consultation or immediate quote.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <Mail className="text-accent mb-4" size={32} />
              <h4 className="font-bold text-gulf mb-1">Email Support</h4>
              <p className="text-sm text-gray-500 mb-4">Direct quotes and queries.</p>
              <a href="mailto:suraj@a2sfreight.com" className="text-accent font-black hover:underline transition-all">suraj@a2sfreight.com</a>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <MapPin className="text-accent mb-4" size={32} />
              <h4 className="font-bold text-gulf mb-1">Office Address</h4>
              <p className="text-sm text-gray-500 mb-4">Altus Regional Office.</p>
              <p className="text-sm font-bold text-gulf">1112 E. Elder Ave, Altus, OK 73521</p>
            </div>
          </div>
        </div>
        
        <div className="lg:w-1/2">
          <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 transition-transform duration-700 group-hover:scale-150"></div>
            <h4 className="text-2xl font-black text-gulf mb-4">Send a Message</h4>
            <p className="text-gray-500 mb-8">Fill out our request form for a guaranteed response within 2 hours during business hours.</p>
            
            <button 
              onClick={onOpenQuote}
              className="w-full bg-gulf text-white py-5 rounded-xl font-black uppercase tracking-widest hover:bg-accent transition-all shadow-lg hover:shadow-accent/20 flex items-center justify-center gap-3 active:scale-95"
            >
              Start My Free Quote <ArrowRight size={20} />
            </button>
            
            <div className="mt-8 pt-8 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-xs font-bold text-gray-400 uppercase">Agents Online</span>
              </div>
              <div className="flex gap-4">
                <Linkedin size={18} className="text-gray-300 hover:text-accent transition-colors cursor-pointer" />
                <Facebook size={18} className="text-gray-300 hover:text-accent transition-colors cursor-pointer" />
                <Instagram size={18} className="text-gray-300 hover:text-accent transition-colors cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = ({ onNavigate }: { onNavigate: (page: string) => void }) => (
  <footer className="bg-gray-900 text-white border-t border-gray-800">
    <div className="container mx-auto px-6 py-16">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
         <div className="space-y-6">
            <Logo className="h-12 w-auto" />
            <p className="text-gray-400 text-sm leading-relaxed">
              Next-generation freight logistics. Connecting shippers and carriers with technology, transparency, and trust.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Facebook, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
         </div>
         
         <div>
           <h4 className="font-bold text-lg mb-6">Services</h4>
           <ul className="space-y-3 text-gray-400 text-sm">
             <li><button onClick={() => onNavigate('services')} className="hover:text-accent transition-colors">Full Truckload</button></li>
             <li><button onClick={() => onNavigate('services')} className="hover:text-accent transition-colors">LTL Consolidation</button></li>
             <li><button onClick={() => onNavigate('services')} className="hover:text-accent transition-colors">Refrigerated</button></li>
             <li><button onClick={() => onNavigate('services')} className="hover:text-accent transition-colors">Expedited</button></li>
           </ul>
         </div>

         <div>
           <h4 className="font-bold text-lg mb-6">Company</h4>
           <ul className="space-y-3 text-gray-400 text-sm">
             <li><button onClick={() => onNavigate('about')} className="hover:text-accent transition-colors">About Us</button></li>
             <li><button onClick={() => onNavigate('contact')} className="hover:text-accent transition-colors">Careers</button></li>
             <li><button onClick={() => onNavigate('contact')} className="hover:text-accent transition-colors">Contact</button></li>
             <li><button className="hover:text-accent transition-colors opacity-50 cursor-not-allowed">Privacy Policy</button></li>
           </ul>
         </div>

         <div>
           <h4 className="font-bold text-lg mb-6">Contact</h4>
           <ul className="space-y-4 text-gray-400 text-sm">
             <li className="flex items-start gap-3">
               <MapPin className="text-accent shrink-0 mt-1" size={16} />
               <span>1112 E. Elder Ave<br/>Altus, OK 73521</span>
             </li>
             <li className="flex items-center gap-3">
               <Mail className="text-accent shrink-0" size={16} />
               <span>suraj@a2sfreight.com</span>
             </li>
           </ul>
         </div>
      </div>
      <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} A2S Freight Enterprise. All rights reserved.
      </div>
    </div>
  </footer>
);

// --- Missing Icons ---
const Smartphone = ({ className, size }: {className?: string, size?: number}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
);
const Headphones = ({ className, size }: {className?: string, size?: number}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>
);

// --- MAIN APP COMPONENT ---

const App = () => {
  const [accessModal, setAccessModal] = useState<'shipper' | 'carrier' | null>(null);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [activePage, setActivePage] = useState('home');
•
  const handleOpenAccess = (type: 'shipper' | 'carrier') => setAccessModal(type);
  const handleCloseAccess = () => setAccessModal(null);
  
  const handleNavigate = (page: string) => {
     setActivePage(page);
     const element = document.getElementById(page === 'home' ? 'root' : page);
     if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
     } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
     }
  };

  return (
    <div className="bg-white min-h-screen text-gulf font-sans selection:bg-accent/30 selection:text-gulf">
      <Navbar onOpenAccess={handleOpenAccess} activePage={activePage} onNavigate={handleNavigate} />
      
      <main>
        <div id="home"><Hero onOpenAccess={handleOpenAccess} onNavigate={handleNavigate} /></div>
        <div id="services"><LogisticsArchitecture onServiceClick={setSelectedService} /></div>
        <div id="shippers"><ShippersSection /></div>
        <div id="carriers"><CarriersSection onOpenCarrier={() => handleOpenAccess('carrier')} /></div>
        <div id="about"><AboutSection /></div>
        <div id="contact"><ContactSection onOpenQuote={() => handleOpenAccess('shipper')} /></div>
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Live Chat Component */}
      <LiveChatWidget />

      {/* Modals */}
      <AccessModal 
        isOpen={!!accessModal} 
        mode={accessModal || 'shipper'} 
        onClose={handleCloseAccess} 
      />

      <GenericModal
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        title={selectedService?.title || ''}
        icon={selectedService?.icon}
      >
        <p className="text-gray-600 text-lg leading-relaxed mb-6">{selectedService?.details}</p>
        <h4 className="font-bold text-gulf uppercase text-sm tracking-wider mb-4 border-b border-gray-100 pb-2">Key Features</h4>
        <ul className="space-y-3">
          {selectedService?.features.map((f: any, i: number) => (
             <li key={i} className="flex items-center gap-3 text-gulf font-medium">7
               <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-accent"><f.icon size={16} /></div>
               {f.label}
             </li>
          ))}
        </ul>
          <div className="mt-8 pt-6 border-t border-gray-100">
           <button onClick={() => { setSelectedService(null); handleOpenAccess('shipper'); }} className="w-full bg-gulf text-white font-bold py-4 rounded-lg hover:bg-accent hover:text-white transition-colors">
              Request {selectedService?.title} Quote
           </button>
        </div>
      </GenericModal>
    </div>
  );
};

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });


const root = createRoot(document.getElementById('root')!);
root.render(<App />);
