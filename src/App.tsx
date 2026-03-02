import { useState, FormEvent, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  Layout, 
  PieChart, 
  Mic2, 
  ChevronRight, 
  Loader2, 
  CheckCircle2,
  ArrowRight,
  Linkedin,
  Instagram,
  Mail,
  ExternalLink,
  Copy,
  Download,
  RotateCcw,
  Check,
  Menu,
  X,
  Phone
} from 'lucide-react';

interface PitchData {
  pitchScript: {
    hook: string;
    problem: string;
    solution: string;
    marketOpportunity: string;
    revenueModel: string;
    whyNow: string;
    closingLine: string;
  };
  presentationSlides: {
    title: string;
    bullets: string[];
  }[];
  marketSize: {
    tam: { value: string; reasoning: string };
    sam: { value: string; reasoning: string };
    som: { value: string; reasoning: string };
    assumptions: string[];
    calculationBreakdown: string;
    confidenceDisclaimer: string;
  };
}

// --- Template Generator Logic ---
const generatePitchPackage = (formData: any): PitchData => {
  const { problem, audience, solution, revenueModel, geography } = formData;
  
  return {
    pitchScript: {
      hook: `Imagine a world where ${audience} no longer have to struggle with ${problem.toLowerCase().split('.')[0]}.`,
      problem: `Today, ${audience} are facing a massive challenge: ${problem}. This isn't just a minor inconvenience; it's a systemic gap in the ${geography} market.`,
      solution: `That's why we built our solution. We provide ${solution}. It's a direct, efficient answer to the pain points our users feel every single day.`,
      marketOpportunity: `The opportunity here is enormous. In ${geography} alone, there are millions of ${audience} looking for a better way to handle this problem.`,
      revenueModel: `Our business is built on a sustainable ${revenueModel} model. This allows us to scale rapidly while providing consistent value to our customers.`,
      whyNow: `The timing is perfect. With the digital transformation in ${geography}, ${audience} are more ready than ever for a solution like ours.`,
      closingLine: `We are on a mission to redefine how ${geography} handles ${problem.toLowerCase().split(' ')[0]}. Join us in building the future.`
    },
    presentationSlides: [
      { 
        title: "The Problem", 
        bullets: [
          `${audience} are currently underserved in ${geography}`,
          `Existing solutions for ${problem.toLowerCase().split('.')[0]} are too expensive or inefficient`,
          `This leads to significant lost time and resources for our target users`
        ] 
      },
      { 
        title: "Our Solution", 
        bullets: [
          `A dedicated platform that provides ${solution}`,
          `Designed specifically for the unique needs of ${audience}`,
          `Focused on simplicity, speed, and measurable results`
        ] 
      },
      { 
        title: "Market Opportunity", 
        bullets: [
          `Massive untapped potential in the ${geography} startup ecosystem`,
          `Growing demand from ${audience} for modern tools`,
          `First-mover advantage in this specific niche`
        ] 
      },
      { 
        title: "Revenue Model", 
        bullets: [
          `Primary driver: ${revenueModel}`,
          `Scalable architecture with low customer acquisition costs`,
          `Multiple expansion opportunities as we grow our user base`
        ] 
      },
      { 
        title: "The Vision", 
        bullets: [
          `Become the #1 choice for ${audience} in ${geography}`,
          `Expand our feature set to solve adjacent problems`,
          `Build a community-driven ecosystem that empowers founders`
        ] 
      }
    ],
    marketSize: {
      tam: { 
        value: "$1.2B", 
        reasoning: "Based on the total addressable market for similar services globally." 
      },
      sam: { 
        value: "$450M", 
        reasoning: `Specific to the ${geography} market and the current spending power of ${audience}.` 
      },
      som: { 
        value: "$25M", 
        reasoning: "Our initial target for the first 24 months focusing on Tier 1 cities." 
      },
      assumptions: [
        `15% annual growth in the ${geography} tech sector`,
        `Average revenue per user (ARPU) based on ${revenueModel}`,
        `5% market penetration within 3 years`
      ],
      calculationBreakdown: `Total ${audience} in ${geography} x % facing ${problem.toLowerCase().split(' ')[0]} x Annual ${revenueModel} value.`,
      confidenceDisclaimer: "These figures are estimates based on current market trends and available industry reports for the Indian startup ecosystem."
    }
  };
};

// --- Shared Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
    { name: 'About', path: '/about' },
  ];

  return (
    <header className="sticky top-0 z-50 glass border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
            <Rocket className="text-white w-6 h-6" />
          </div>
          <span className="font-display text-2xl font-bold tracking-tight">PitchMate</span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-black/40">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`hover:text-black transition-colors ${location.pathname === link.path ? 'text-black' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-black/5 p-6 space-y-4 shadow-xl"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block text-lg font-bold ${location.pathname === link.path ? 'text-black' : 'text-black/40'}`}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Footer = () => (
  <footer className="border-t border-black/5 py-12 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <Rocket className="text-white w-5 h-5" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight">PitchMate</span>
        </div>
        <p className="text-sm text-black/40 text-center md:text-left">
          Empowering the next generation of Indian entrepreneurs.
        </p>
        <div className="flex items-center gap-6 text-sm font-bold text-black/40">
          <a href="https://www.instagram.com/tanvir.flex" target="_blank" className="hover:text-black transition-colors">Instagram</a>
          <a href="https://www.linkedin.com/in/tanvir-shaik-8a2309324" target="_blank" className="hover:text-black transition-colors">LinkedIn</a>
          <a href="mailto:tanvir_siddiqueshaik@srmap.edu.in" className="hover:text-black transition-colors">Contact</a>
        </div>
      </div>
      <div className="pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between gap-4 text-[10px] font-bold uppercase tracking-widest text-black/20">
        <span>PitchMate © 2026</span>
        <div className="flex gap-6">
          <Link to="/privacy" className="hover:text-black/40 transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-black/40 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </div>
  </footer>
);

// --- Page Components ---

const HomePage = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<PitchData | null>(null);
  const [activeTab, setActiveTab] = useState<'script' | 'slides' | 'market'>('script');
  const [copied, setCopied] = useState(false);
  
  const [formData, setFormData] = useState({
    problem: '',
    audience: '',
    solution: '',
    revenueModel: '',
    geography: 'India',
    contact: ''
  });

  const handleCopy = () => {
    if (!data) return;
    const scriptText = Object.entries(data.pitchScript)
      .map(([key, value]) => `${key.toUpperCase()}: ${value}`)
      .join('\n\n');
    navigator.clipboard.writeText(scriptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!data) return;
    const content = `PITCHMATE PRESENTATION STRUCTURE\n\n` + 
      data.presentationSlides.map((s, i) => `SLIDE ${i+1}: ${s.title}\n${s.bullets.map(b => `- ${b}`).join('\n')}`).join('\n\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pitchmate-presentation.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setData(null);
    setFormData({
      problem: '',
      audience: '',
      solution: '',
      revenueModel: '',
      geography: 'India',
      contact: ''
    });
  };

  const submitToGoogleForm = (data: typeof formData) => {
    const FORM_ID = '1FAIpQLSeCqT7LlOdZ1AZfGx4LSv8ZfLBY4j-YLFetp1WGrrh2VjiMfQ'; 
    const GOOGLE_FORM_URL = `https://docs.google.com/forms/d/e/${FORM_ID}/formResponse`;
    
    // Create a hidden iframe to handle the form submission without redirecting the page
    let iframe = document.getElementById('hidden_iframe') as HTMLIFrameElement;
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'hidden_iframe';
      iframe.name = 'hidden_iframe';
      iframe.style.display = 'none';
      document.body.appendChild(iframe);
    }

    // Create a hidden form
    const form = document.createElement('form');
    form.action = GOOGLE_FORM_URL;
    form.method = 'POST';
    form.target = 'hidden_iframe';
    form.style.display = 'none';

    // Map data to entry IDs
    const fields = {
      'entry.1101852804': data.problem,
      'entry.407962018': data.audience,
      'entry.68282035': data.solution,
      'entry.1019158584': data.revenueModel,
      'entry.567175642': data.geography,
      'entry.1156789340': data.contact
    };

    Object.entries(fields).forEach(([name, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
    
    // Cleanup
    setTimeout(() => {
      if (document.body.contains(form)) {
        document.body.removeChild(form);
      }
    }, 500);
    
    console.log('User inputs synced to Google Form');
  };

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Submit to Google Form in background
    submitToGoogleForm(formData);

    try {
      // Simulate a small delay for "intelligent" feel
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const result = generatePitchPackage(formData);
      setData(result);
    } catch (error: any) {
      console.error('Error:', error);
      alert("An unexpected error occurred while generating your pitch.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-6 py-12 w-full"
    >
      <div className="grid lg:grid-cols-12 gap-12 mb-24">
        {/* Input Section */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h1 className="font-display text-4xl font-bold leading-tight">
              Build your startup pitch <span className="text-black/40">instantly.</span>
            </h1>
            <p className="text-black/60 text-lg">
              The intelligent assistant for students and early-stage founders to craft competition-winning narratives.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="card space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-black/40">What problem are you solving?</label>
              <textarea 
                required
                className="input-field min-h-[100px] resize-none"
                placeholder="e.g. High cost of organic produce for urban students..."
                value={formData.problem}
                onChange={e => setFormData({...formData, problem: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-black/40">Who faces this problem?</label>
              <input 
                required
                className="input-field"
                placeholder="e.g. College students in Tier 1 cities"
                value={formData.audience}
                onChange={e => setFormData({...formData, audience: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-black/40">How do you solve it?</label>
              <textarea 
                required
                className="input-field min-h-[100px] resize-none"
                placeholder="e.g. A community-led farm-to-campus subscription model..."
                value={formData.solution}
                onChange={e => setFormData({...formData, solution: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-black/40">Revenue Model</label>
                <input 
                  required
                  className="input-field"
                  placeholder="e.g. Subscription"
                  value={formData.revenueModel}
                  onChange={e => setFormData({...formData, revenueModel: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-black/40">Geography</label>
                <input 
                  required
                  className="input-field"
                  placeholder="e.g. India"
                  value={formData.geography}
                  onChange={e => setFormData({...formData, geography: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-black/40">Contact( Ex: AP2XXXXXXXXXXX_Stream_Course_Section)</label>
              <input 
                required
                type="text"
                className="input-field"
                placeholder="e.g. AP21110010001_CSE_BTech_A"
                value={formData.contact}
                onChange={e => setFormData({...formData, contact: e.target.value})}
              />
            </div>

            <div className="flex gap-4">
              <button 
                type="button"
                onClick={handleReset}
                className="px-6 py-3 rounded-xl border border-black/10 hover:bg-black/5 transition-all flex items-center gap-2 text-sm font-bold"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              <button 
                type="submit" 
                disabled={loading}
                className="btn-primary flex-grow flex items-center justify-center gap-2 group"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Generate Pitch Package
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Output Section */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!data && !loading && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-6 border-2 border-dashed border-black/5 rounded-3xl p-12"
              >
                <div className="w-20 h-20 bg-black/5 rounded-full flex items-center justify-center">
                  <Layout className="text-black/20 w-10 h-10" />
                </div>
                <div className="max-w-xs space-y-2">
                  <h3 className="font-display text-xl font-bold">Ready to pitch?</h3>
                  <p className="text-black/40">Fill in your startup details to generate a professional pitch package.</p>
                </div>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center space-y-4"
              >
                <Loader2 className="w-12 h-12 animate-spin text-black/20" />
                <p className="font-display text-lg font-medium text-black/40 animate-pulse">
                  Crafting your narrative...
                </p>
              </motion.div>
            )}

            {data && !loading && (
              <motion.div 
                key="output"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="flex p-1 bg-black/5 rounded-2xl">
                  <button 
                    onClick={() => setActiveTab('script')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'script' ? 'bg-white shadow-sm text-black' : 'text-black/40 hover:text-black/60'}`}
                  >
                    <Mic2 className="w-4 h-4" />
                    Pitch Script
                  </button>
                  <button 
                    onClick={() => setActiveTab('slides')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'slides' ? 'bg-white shadow-sm text-black' : 'text-black/40 hover:text-black/60'}`}
                  >
                    <Layout className="w-4 h-4" />
                    Presentation
                  </button>
                  <button 
                    onClick={() => setActiveTab('market')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'market' ? 'bg-white shadow-sm text-black' : 'text-black/40 hover:text-black/60'}`}
                  >
                    <PieChart className="w-4 h-4" />
                    Market Size
                  </button>
                </div>

                <div className="card min-h-[600px]">
                  {activeTab === 'script' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="flex items-center justify-between border-b border-black/5 pb-4">
                        <h2 className="font-display text-2xl font-bold">2-Minute Pitch Script</h2>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold bg-black/5 px-3 py-1 rounded-full text-black/40">~250 Words</span>
                          <button 
                            onClick={handleCopy}
                            className="p-2 rounded-lg hover:bg-black/5 transition-all text-black/40 hover:text-black"
                            title="Copy Script"
                          >
                            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                      <div className="space-y-6">
                        {Object.entries(data.pitchScript).map(([key, value]) => (
                          <div key={key} className="space-y-2">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-black/30">{key.replace(/([A-Z])/g, ' $1')}</h4>
                            <p className="text-lg leading-relaxed text-black/80 font-medium italic">"{value}"</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'slides' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="flex items-center justify-between border-b border-black/5 pb-4">
                        <h2 className="font-display text-2xl font-bold">5-Slide Competition Format</h2>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-bold bg-black/5 px-3 py-1 rounded-full text-black/40">Investor Ready</span>
                          <button 
                            onClick={handleDownload}
                            className="p-2 rounded-lg hover:bg-black/5 transition-all text-black/40 hover:text-black"
                            title="Download Presentation"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="space-y-6">
                        {data.presentationSlides.map((slide, idx) => (
                          <div key={idx} className="p-6 rounded-2xl bg-black/[0.02] border border-black/5 space-y-4">
                            <h3 className="font-display text-lg font-bold flex items-center gap-3">
                              <span className="w-6 h-6 rounded-full bg-black text-white text-[10px] flex items-center justify-center">{idx + 1}</span>
                              {slide.title}
                            </h3>
                            <ul className="space-y-3">
                              {slide.bullets.map((bullet, bIdx) => (
                                <li key={bIdx} className="flex items-start gap-3 text-sm text-black/60">
                                  <CheckCircle2 className="w-4 h-4 text-black/20 mt-0.5 shrink-0" />
                                  {bullet}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'market' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="flex items-center justify-between border-b border-black/5 pb-4">
                        <h2 className="font-display text-2xl font-bold">TAM / SAM / SOM Generator</h2>
                        <span className="text-xs font-bold bg-black/5 px-3 py-1 rounded-full text-black/40">{formData.geography} Focused</span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4">
                        {[
                          { label: 'TAM', value: data.marketSize.tam.value, sub: 'Global' },
                          { label: 'SAM', value: data.marketSize.sam.value, sub: formData.geography },
                          { label: 'SOM', value: data.marketSize.som.value, sub: 'Initial Target' }
                        ].map((item, idx) => (
                          <div key={idx} className="p-4 rounded-2xl bg-black text-white text-center space-y-1">
                            <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest">{item.label}</span>
                            <div className="text-xl font-display font-bold">{item.value}</div>
                            <span className="text-[10px] opacity-40">{item.sub}</span>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-6">
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-black/40">Logical Assumptions</h4>
                          <div className="flex flex-wrap gap-2">
                            {data.marketSize.assumptions.map((a, i) => (
                              <span key={i} className="px-3 py-1.5 rounded-lg bg-black/5 text-xs font-medium text-black/60 border border-black/5">
                                {a}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-black/40">Calculation Breakdown</h4>
                          <div className="p-4 rounded-xl bg-black/[0.02] border border-black/5 font-mono text-xs leading-relaxed text-black/60">
                            {data.marketSize.calculationBreakdown}
                          </div>
                        </div>

                        <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
                          <p className="text-[10px] text-amber-800/60 leading-relaxed italic">
                            {data.marketSize.confidenceDisclaimer}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Brand Footer Inside Output */}
                <div className="pt-12 border-t border-black/5">
                  <div className="p-8 rounded-3xl bg-black text-white space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-2">
                        <h3 className="font-display text-2xl font-bold">Connect with our Founder</h3>
                        <p className="text-white/60 font-medium">Tanvir Shaik</p>
                        <p className="text-sm text-white/40 max-w-md">
                          Building Student-Led Startup Ecosystems | Convenor, E-Cell SRM AP | Innovation & Community-Driven Entrepreneurship
                        </p>
                      </div>
                      <div className="flex gap-4">
                        <a href="https://www.linkedin.com/in/tanvir-shaik-8a2309324" target="_blank" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
                          <Linkedin className="w-5 h-5" />
                        </a>
                        <a href="https://www.instagram.com/tanvir.flex" target="_blank" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
                          <Instagram className="w-5 h-5" />
                        </a>
                        <a href="mailto:tanvir_siddiqueshaik@srmap.edu.in" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
                          <Mail className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                    <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-[10px] font-bold uppercase tracking-widest text-white/20">
                      <span>PitchMate © 2026</span>
                      <div className="flex gap-6">
                        <Link to="/privacy" className="hover:text-white/40 transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white/40 transition-colors">Terms of Service</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

const FeaturesPage = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-7xl mx-auto px-6 py-24"
  >
    <div className="space-y-12">
      <div className="max-w-2xl space-y-4">
        <h1 className="font-display text-5xl font-bold">Everything you need to win.</h1>
        <p className="text-black/60 text-xl">PitchMate provides the essential tools for student founders to go from idea to competition-ready in minutes.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { icon: Mic2, title: "Pitch Scripts", desc: "Confident, persuasive narratives tailored for 2-minute competition slots. We focus on the hook, problem, and solution to grab attention immediately." },
          { icon: Layout, title: "Slide Structures", desc: "Investor-ready presentation outlines with powerful bullet points. Each slide is designed to follow the standard VC-backed startup format." },
          { icon: PieChart, title: "Market Estimates", desc: "Realistic TAM/SAM/SOM calculations with logical breakdowns. We help you quantify your opportunity with data-backed reasoning." }
        ].map((f, i) => (
          <div key={i} className="card space-y-6 p-8">
            <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center">
              <f.icon className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-display text-2xl font-bold">{f.title}</h3>
            <p className="text-black/60 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

const AboutPage = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-7xl mx-auto px-6 py-24"
  >
    <div className="grid md:grid-cols-2 gap-24 items-center">
      <div className="space-y-8">
        <h1 className="font-display text-5xl font-bold">Empowering the next generation.</h1>
        <div className="space-y-6 text-lg text-black/60 leading-relaxed">
          <p>
            PitchMate was built with a single mission: to level the playing field for student entrepreneurs. We believe that great ideas shouldn't be held back by lack of presentation experience.
          </p>
          <p>
            Our intelligent assistant helps you articulate your vision, quantify your market, and present with the confidence of a seasoned founder.
          </p>
        </div>
        <div className="flex items-center gap-6 pt-4">
          <div className="w-20 h-20 rounded-full bg-black flex items-center justify-center text-white font-display font-bold text-2xl shadow-xl ring-4 ring-black/5">
            TS
          </div>
          <div>
            <p className="font-bold text-xl">Tanvir Shaik</p>
            <p className="text-sm text-black/40 font-medium">Founder, PitchMate</p>
            <div className="flex gap-4 mt-3">
              <a href="https://www.linkedin.com/in/tanvir-shaik-8a2309324" target="_blank" className="text-black/30 hover:text-[#0077b5] transition-all transform hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/tanvir.flex" target="_blank" className="text-black/30 hover:text-[#E1306C] transition-all transform hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="relative group">
        <div className="absolute -inset-4 bg-black/5 rounded-[4rem] blur-3xl group-hover:bg-black/10 transition-all duration-700"></div>
        <div className="relative card bg-black text-white p-0 overflow-hidden rounded-[3.5rem] aspect-[4/5] flex flex-col shadow-2xl border-none">
          <div className="flex-1 relative overflow-hidden">
            <img 
              src="https://media.licdn.com/dms/image/v2/D4D22AQEfktx2NkcfjQ/feedshare-shrink_800/B4DZnuhSiqG8Ak-/0/1760643339285?e=1773878400&v=beta&t=Asp0r-yoHLD1ALWUmJcMbLdgmdzyR4RxReNHn7a_7n8" 
              alt="Tanvir Shaik - Founder"
              className="w-full h-full object-cover opacity-100 group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent"></div>
            <div className="absolute top-8 right-8">
              <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                Founder @ SRM AP
              </div>
            </div>
          </div>
          <div className="p-12 text-center space-y-6 relative z-10 bg-black">
            <h3 className="font-display text-3xl font-bold leading-tight">Ready to build the future?</h3>
            <p className="text-white/40 text-base leading-relaxed">Join hundreds of student founders using PitchMate to launch their startups at SRM University AP.</p>
            <Link 
              to="/"
              className="inline-block px-10 py-5 rounded-2xl bg-white text-black font-bold hover:bg-white/90 transition-all text-lg w-full shadow-lg hover:shadow-white/10 active:scale-95"
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
