import React from 'react';
import { 
  Phone, MapPin, Clock, Calendar, CheckCircle2, 
  Menu, X, Star, HeartHandshake, ShieldCheck, 
  Smile, Activity, Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [formState, setFormState] = React.useState({ status: 'idle', name: '', phone: '' });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState(prev => ({ ...prev, status: 'submitting' }));

    try {
      const response = await fetch('/api/callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formState.name, phone: formState.phone }),
      });
      if (response.ok) {
        setFormState(prev => ({ ...prev, status: 'success' }));
      } else {
        setFormState(prev => ({ ...prev, status: 'error' }));
      }
    } catch (e) {
      setFormState(prev => ({ ...prev, status: 'error' }));
    }
  };

  return (
    <div className="min-h-screen bg-brand-base text-brand-dark overflow-x-hidden font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-surface border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-[60px]">
          <div className="flex justify-between items-center h-[90px]">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-3">
              <div className="w-[30px] h-[30px] border border-brand-dark flex items-center justify-center text-brand-dark">
                <Smile size={18} />
              </div>
              <span className="font-sans font-bold text-[24px] uppercase tracking-[2px] text-brand-dark">Dente South</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-[40px]">
              <a href="#services" className="text-[13px] uppercase tracking-[1px] font-[600] text-brand-muted hover:text-brand-dark transition-colors">Specialties</a>
              <a href="#about" className="text-[13px] uppercase tracking-[1px] font-[600] text-brand-muted hover:text-brand-dark transition-colors">Why Us</a>
              <a href="#team" className="text-[13px] uppercase tracking-[1px] font-[600] text-brand-muted hover:text-brand-dark transition-colors">Our Doctors</a>
              <a href="#contact" className="text-[13px] uppercase tracking-[1px] font-[600] text-brand-muted hover:text-brand-dark transition-colors">Location & Appt</a>
            </div>

            {/* Contact / Right */}
            <div className="hidden md:flex items-center gap-[30px]">
              <div className="flex items-center gap-2 text-[13px] font-[600] text-brand-muted tracking-[1px]">
                <Phone size={14} />
                <span>+91 98922 67682</span>
              </div>
              <a href="#contact" className="bg-brand-dark text-white px-[32px] py-[16px] text-[14px] font-[600] uppercase tracking-[1px] hover:opacity-90 transition-opacity">
                Book Visit
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 border border-brand-border bg-brand-base"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[90px] left-0 right-0 z-40 bg-brand-surface border-b border-brand-border shadow-[0_4px_20px_rgba(0,0,0,0.05)] overflow-hidden"
          >
            <div className="px-[#30px] p-[30px] flex flex-col gap-6 items-center">
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block text-[13px] uppercase tracking-[1px] font-[600] text-brand-dark">Specialties</a>
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block text-[13px] uppercase tracking-[1px] font-[600] text-brand-dark">Why Us</a>
              <a href="#team" onClick={() => setIsMobileMenuOpen(false)} className="block text-[13px] uppercase tracking-[1px] font-[600] text-brand-dark">Our Doctors</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block text-[13px] uppercase tracking-[1px] font-[600] text-brand-dark">Location & Appt</a>
              <div className="h-px w-full bg-brand-border my-2"></div>
              <div className="flex items-center gap-2 text-[13px] uppercase tracking-[1px] font-[600] text-brand-dark">
                <Phone size={14} />
                <span>+91 98922 67682</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="pt-[140px] pb-[80px] md:pt-[180px] md:pb-[100px] px-4 sm:px-6 lg:px-[60px] max-w-7xl mx-auto relative">
        <div className="grid md:grid-cols-2 gap-[60px] items-start">
          
          {/* Hero Text */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="z-10 mt-[20px]"
          >
            <div className="inline-flex items-center gap-3 px-[12px] py-[6px] bg-brand-dark text-brand-accent text-[11px] font-[700] uppercase tracking-[1.5px] mb-[24px]">
              <Star size={12} className="fill-brand-accent" />
              <span>4.9/5 Rating (101+ Reviews)</span>
            </div>
            
            <h1 className="font-serif text-[48px] md:text-[52px] lg:text-[60px] font-normal leading-[1.1] text-brand-darker mb-[24px]">
              Brighten Your Smile <br/>
              With Expert Care.
            </h1>
            
            <p className="text-[18px] text-brand-text mb-[40px] max-w-lg leading-[1.6]">
              Specialized in Dental Implants & Periodontics in Byculla West. 
              Experience stress-free, painless surgical procedures at transparent, affordable prices.
            </p>

            <div className="flex flex-wrap gap-[20px] mb-[40px]">
              <a href="#contact" className="bg-brand-dark text-white px-[32px] py-[16px] text-[14px] font-[600] uppercase tracking-[1px] hover:bg-brand-darker transition-all flex items-center gap-3">
                <Calendar size={16} />
                Book Appointment
              </a>
            </div>

            <div className="hidden sm:inline-flex items-center gap-4 px-[24px] py-[16px] border border-brand-border bg-brand-surface">
              <div className="flex -space-x-3">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60" alt="Patient" className="w-[36px] h-[36px] border-[2px] border-brand-surface object-cover grayscale" />
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=60" alt="Patient" className="w-[36px] h-[36px] border-[2px] border-brand-surface object-cover grayscale" />
                <div className="w-[36px] h-[36px] border-[2px] border-brand-surface bg-brand-base flex items-center justify-center text-[10px] font-bold text-brand-dark">+99</div>
              </div>
              <span className="text-[12px] uppercase tracking-[1px] font-semibold text-brand-muted">Happy Patients</span>
            </div>
          </motion.div>

          {/* Hero Image & Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] md:h-[600px] flex items-center justify-center isolate w-full max-w-[500px] mx-auto md:ml-auto"
          >
            {/* Architectural Frame around image */}
            <div className="absolute top-0 left-0 w-full h-[85%] md:h-full border-[15px] border-brand-surface shadow-[inset_0_0_10px_rgba(0,0,0,0.05)] bg-[#F1F2F6] z-10 overflow-hidden">
               <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2070&auto=format&fit=crop" 
                alt="Dental checkup" 
                className="absolute inset-0 w-full h-full object-cover grayscale-[30%]"
              />
            </div>
            {/* The offset gold square block from Professional Polish */}
            <div className="hidden md:block absolute -bottom-[20px] border border-[#d6b052] -right-[20px] w-[120px] h-[120px] bg-brand-accent z-0" />
            
            {/* Booking Form Overlay (Structured style) */}
            <div className="absolute left-[20px] right-[20px] bottom-[20px] md:left-[-40px] md:right-auto md:bottom-[40px] md:w-[340px] bg-brand-surface border border-brand-border p-[30px] z-20 shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
              {formState.status === 'success' ? (
                <div className="flex flex-col items-center justify-center text-center gap-4 py-4">
                  <div className="w-12 h-12 bg-brand-base border border-brand-dark rounded-full flex items-center justify-center text-brand-dark">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h3 className="font-serif text-[20px] text-brand-darker mb-2">Request Received</h3>
                    <p className="text-[13px] text-brand-text">Thank you! We will call you shortly to confirm your visit.</p>
                  </div>
                  <button onClick={() => setFormState({ status: 'idle', name: '', phone: '' })} className="mt-4 text-[11px] uppercase font-bold text-brand-muted hover:text-brand-dark transition-colors">Submit Another</button>
                </div>
              ) : (
                <>
                  <h3 className="font-serif text-[20px] text-brand-darker mb-[20px]">Request a Callback</h3>
                  <form onSubmit={handleFormSubmit} className="flex flex-col gap-[15px]">
                    <input 
                      type="text" 
                      required
                      value={formState.name}
                      onChange={e => setFormState(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Full Name" 
                      className="border border-brand-border bg-brand-base px-[15px] py-[12px] text-[13px] outline-none focus:border-brand-dark text-brand-dark placeholder:text-brand-muted" 
                    />
                    <input 
                      type="tel" 
                      required
                      value={formState.phone}
                      onChange={e => setFormState(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="Phone Number" 
                      className="border border-brand-border bg-brand-base px-[15px] py-[12px] text-[13px] outline-none focus:border-brand-dark text-brand-dark placeholder:text-brand-muted" 
                    />
                    <button 
                      type="submit" 
                      disabled={formState.status === 'submitting'}
                      className="bg-brand-accent text-brand-darker font-[700] text-[11px] uppercase tracking-[1.5px] py-[14px] mt-[10px] hover:bg-[#d6b052] transition-colors border border-transparent hover:border-brand-dark border-opacity-10 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {formState.status === 'submitting' ? 'Submitting...' : 'Submit Request'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Specialties/Services Section */}
      <section id="services" className="py-[80px] px-4 sm:px-6 lg:px-[60px] max-w-7xl mx-auto border-t border-brand-border">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-[60px] gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[42px] font-normal text-brand-darker mb-[16px]">Specialized Solutions</h2>
            <p className="text-[18px] text-brand-text leading-[1.6]">Focusing on complex procedures to restore and maintain your oral health.</p>
          </div>
          <a href="#contact" className="px-[32px] py-[16px] border border-brand-dark text-[14px] font-[600] uppercase tracking-[1px] text-brand-dark hover:bg-brand-dark hover:text-white transition-colors">
            Explore All Services
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[30px]">
          <ServiceCard 
            num="01."
            title="Dental Implants"
            desc="Permanent, painless solutions for missing teeth. Quick surgical procedures well-explained by our experts."
          />
          <ServiceCard 
            num="02."
            title="Periodontics"
            desc="Expert care for your gums and supporting structures to ensure a strong foundation for your teeth."
          />
          <ServiceCard 
            num="03."
            title="Crowns & Bridges"
            desc="Restore the function and aesthetics of damaged or missing teeth with high-quality, durable materials."
          />
          <ServiceCard 
            num="04."
            title="General Dentistry"
            desc="Preventive care, routine checkups, and cleanings for excellent lifelong oral health."
          />
        </div>
      </section>

      {/* Why Choose Us / Patient Feedback */}
      <section id="about" className="py-[100px] border-y border-brand-border bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-[60px]">
          <div className="max-w-3xl mb-[60px]">
            <span className="inline-block px-[12px] py-[6px] bg-brand-base border border-brand-border text-brand-muted text-[11px] font-bold uppercase tracking-[1.5px] mb-[20px]">
              Patient Feedback
            </span>
            <h2 className="font-serif text-[42px] font-normal text-brand-darker mb-[20px]">Why Patients Choose Us</h2>
            <p className="text-[18px] text-brand-text leading-[1.6]">
              Based on over 100 top reviews, here is why our patients trust us with their most complex dental needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-[30px] border-t border-brand-border pt-[60px]">
            <FeatureItem 
              icon={<Star size={24} />}
              title="Professional Expertise"
              desc="Our doctors are highly praised for their professional handling of complex procedures."
            />
             <FeatureItem 
              icon={<CheckCircle2 size={24} />}
              title="Transparent Pricing"
              desc="Highly regarded for providing specialty treatments at budget-friendly rates."
            />
            <FeatureItem 
              icon={<HeartHandshake size={24} />}
              title="Patient-First Care"
              desc="Our staff consistently prioritizes patient health over profit, offering genuine advice."
            />
            <FeatureItem 
              icon={<Smile size={24} />}
              title="Painless Procedures"
              desc="Surgical procedures like implants are noted to be exceptionally quick and painless."
            />
          </div>

          {/* Stats mapped to theme style */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-[36px] gap-x-[24px] md:gap-x-[40px] mt-[80px]">
            <StatCard target={4.9} suffix="/5" decimals={1} label="Average Rating" />
            <StatCard target={101} suffix="+" delayMs={120} label="Patient Reviews" />
            <StatCard target={15} suffix="+" delayMs={240} label="Years Experience" />
            <StatCard target={100} suffix="%" delayMs={360} label="Commitment to Care" />
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section id="team" className="py-[100px] px-4 sm:px-6 lg:px-[60px] max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-[60px] items-start">
          <div className="lg:w-1/3">
            <h2 className="font-serif text-[42px] font-normal text-brand-darker mb-[24px]">Expert Specialists</h2>
            <p className="text-brand-text text-[18px] mb-[40px] leading-[1.6]">
              Compassionate, expert care from trusted professionals. Our team specializes in complex restorative and periodontal procedures.
            </p>
            <a href="#contact" className="hidden lg:inline-flex px-[32px] py-[16px] border border-brand-dark font-[600] text-[14px] uppercase tracking-[1px] hover:bg-brand-dark hover:text-white transition-colors">
              Book Consultation
            </a>
          </div>
          
          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-[30px] w-full">
            <TeamCard 
              image="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop"
              name="Dr. Tejal Chindarkar"
              role="Lead Specialist"
            />
             <TeamCard 
              image="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop"
              name="Dr. Tejas"
              role="Dental Surgeon"
            />
          </div>
        </div>
      </section>

      {/* Virtual Tour / Clinic Showcase */}
      <section id="tour" className="py-[100px] px-4 sm:px-6 lg:px-[60px] max-w-7xl mx-auto border-t border-brand-border">
        <div className="flex flex-col md:flex-row gap-[60px] items-center">
          <div className="md:w-1/3">
            <span className="inline-block px-[12px] py-[6px] bg-brand-base border border-brand-border text-brand-muted text-[11px] font-bold uppercase tracking-[1.5px] mb-[20px]">
              Virtual Walkthrough
            </span>
            <h2 className="font-serif text-[42px] font-normal text-brand-darker mb-[20px]">The Clinic</h2>
            <p className="text-[18px] text-brand-text leading-[1.6] mb-[30px]">
              Step inside Dente South. Our modern, sterile, and calming environment is intentionally designed to alleviate anxiety and provide a stress-free dental experience for every patient.
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 text-brand-dark font-[600] text-[13px] uppercase tracking-[1px] hover:text-brand-accent transition-colors">
               <span>Book a Visit</span>
            </a>
          </div>
          
          <div className="md:w-2/3 w-full">
            <div className="relative aspect-video border-[15px] border-brand-surface shadow-[0_4px_20px_rgba(0,0,0,0.05)] bg-brand-base w-full flex items-center justify-center">
              <div className="relative w-full h-full bg-brand-darker group cursor-pointer overflow-hidden border border-brand-border">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-e13d9cfc8928?q=80&w=2000&auto=format&fit=crop" 
                  alt="Clinic Interior" 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity grayscale-[20%]" 
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[80px] h-[80px] border-[2px] border-brand-accent rounded-full flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-brand-darker transition-all duration-300 transform group-hover:scale-110">
                    <Play size={24} className="ml-2" fill="currentColor" />
                  </div>
                </div>
                
                {/* Video Info overlay */}
                <div className="absolute bottom-[20px] left-[20px] text-white">
                  <p className="font-[600] text-[11px] uppercase tracking-[2px] mb-[4px]">Play Tour</p>
                  <p className="font-serif italic text-white/70 text-[14px]">2:15 Min</p>
                </div>
              </div>
              
              {/* Architectural Gold Accent */}
              <div className="hidden md:block absolute -bottom-[20px] border border-[#d6b052] -right-[20px] w-[80px] h-[80px] bg-brand-accent z-[-1]" />
            </div>
          </div>
        </div>
      </section>

      {/* Timings & Location (Structured Style) */}
      <section id="contact" className="py-[100px] px-4 sm:px-6 lg:px-[60px] max-w-7xl mx-auto border-t border-brand-border">
        <div className="max-w-2xl mb-[60px]">
          <h2 className="font-serif text-[42px] font-normal text-brand-darker mb-[16px]">Visit Our Clinic</h2>
          <p className="text-[18px] text-brand-text leading-[1.6]">Convenient shifts and a central location in Byculla West.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-[30px]">
          
          {/* Operating Hours Card */}
          <div className="lg:col-span-2 bg-brand-surface border border-brand-border p-[30px] md:p-[60px]">
            <h3 className="font-serif text-[24px] font-normal text-brand-darker mb-[16px] flex items-center gap-3">
              <Clock className="text-brand-accent" size={24} /> Operating Hours
            </h3>
            <p className="text-brand-text mb-[40px] text-[14px] leading-[1.6] max-w-md">
              We operate in two shifts on most days to accommodate your schedule. Closed on Sundays.
            </p>
            
            <div className="w-full">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-brand-border">
                    <th className="py-[16px] font-[600] text-[11px] uppercase tracking-[1px] text-brand-muted w-1/3">Day</th>
                    <th className="py-[16px] font-[600] text-[11px] uppercase tracking-[1px] text-brand-muted w-1/3">Morning Shift</th>
                    <th className="py-[16px] font-[600] text-[11px] uppercase tracking-[1px] text-brand-muted w-1/3">Evening Shift</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border/50">
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => (
                    <tr key={day} className="hover:bg-brand-base transition-colors">
                      <td className="py-[16px] font-serif text-[18px] text-brand-darker">{day}</td>
                      <td className="py-[16px] text-brand-text text-[14px]">10:30 am – 2:00 pm</td>
                      <td className="py-[16px] text-brand-text text-[14px]">6:00 pm – 10:00 pm</td>
                    </tr>
                  ))}
                  <tr className="bg-brand-base">
                    <td className="py-[16px] font-serif text-[18px] text-brand-darker opacity-50">Sunday</td>
                    <td className="py-[16px] font-[600] text-[11px] uppercase tracking-[1px] text-brand-dark opacity-50" colSpan={2}>Closed</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Location & Contact Stack */}
          <div className="flex flex-col gap-[30px]">
            {/* Address Card */}
            <div className="bg-brand-surface border border-brand-border p-[30px] flex-1 flex flex-col justify-between">
              <div>
                <div className="mb-[20px] text-brand-accent">
                  <MapPin size={24} />
                </div>
                <h3 className="font-serif text-[24px] text-brand-darker mb-[16px]">Location</h3>
                <p className="text-brand-text leading-[1.6] mb-[24px] text-[14px]">
                  Shop-18, Stone Building, Plot-876, <br/>
                  Bapurao Jagtap Marg, Municipal Colony, <br/>
                  Byculla West, Mumbai,<br/>
                  Maharashtra 400027, India
                </p>
              </div>
              <div className="mt-auto">
                <p className="text-[11px] text-brand-muted mb-[8px] uppercase tracking-[1px] font-[600]">Plus Code</p>
                <div className="bg-brand-base border border-brand-border px-[15px] py-[8px] text-[13px] inline-block font-mono text-brand-dark">
                  XRFJ+VM Mumbai
                </div>
              </div>
            </div>

            {/* Quick Contact Card */}
            <div className="bg-brand-dark text-white p-[30px] flex flex-col justify-between">
               <div>
                  <h3 className="font-serif text-[24px] text-brand-accent mb-[8px]">Book a Visit</h3>
                  <p className="text-white/70 mb-[24px] text-[14px] leading-[1.6]">Call us to schedule your consultation today.</p>
               </div>
               <div className="flex items-center justify-between border-t border-white/10 pt-[20px]">
                 <span className="font-sans text-[20px] font-bold tracking-wide">+91 98922 67682</span>
                 <div className="w-[30px] h-[30px] border border-white/20 flex items-center justify-center text-white">
                   <Phone size={14} />
                 </div>
               </div>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="py-[40px] bg-brand-base border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-[60px] flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[12px] uppercase tracking-[1px] font-[600] text-brand-muted">
            &copy; {new Date().getFullYear()} Dente South. All rights reserved.
          </div>
          <div className="text-[12px] uppercase tracking-[1px] font-[600] text-brand-muted flex flex-col md:flex-row items-center gap-[10px] md:gap-[20px]">
            <span>Shop-18, Stone Building, Byculla West</span>
            <span className="hidden md:inline">&bull;</span>
            <span>+91 98922 67682</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Subcomponents

function ServiceCard({ title, desc, num }: { title: string, desc: string, num: string }) {
  return (
    <div className="bg-brand-surface border border-brand-border p-[30px] hover:border-brand-dark transition-colors duration-200">
      <span className="font-serif italic text-[24px] text-brand-accent block mb-[15px]">{num}</span>
      <h3 className="font-sans text-[18px] font-bold mb-[12px] text-brand-darker">{title}</h3>
      <p className="text-[14px] text-brand-muted leading-[1.5]">{desc}</p>
    </div>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex flex-col items-start mb-[40px] text-left lg:mb-0 border-l border-brand-border pl-[20px]">
      <div className="text-brand-accent mb-[20px]">
        {icon}
      </div>
      <h3 className="text-[18px] font-bold mb-[12px] text-brand-darker">{title}</h3>
      <p className="text-brand-text text-[14px] leading-[1.5]">{desc}</p>
    </div>
  );
}

function StatCard({
  target,
  label,
  suffix = '',
  decimals = 0,
  delayMs = 0,
}: {
  target: number;
  label: string;
  suffix?: string;
  decimals?: number;
  delayMs?: number;
}) {
  const statRef = React.useRef<HTMLDivElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = React.useState(false);
  const [displayValue, setDisplayValue] = React.useState(0);

  React.useEffect(() => {
    if (!statRef.current || hasEnteredView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(statRef.current);

    return () => observer.disconnect();
  }, [hasEnteredView]);

  React.useEffect(() => {
    if (!hasEnteredView) return;

    let animationFrameId = 0;
    let startTime: number | null = null;
    const durationMs = 1400;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime - delayMs;
      if (elapsed < 0) {
        animationFrameId = window.requestAnimationFrame(step);
        return;
      }

      const progress = Math.min(elapsed / durationMs, 1);
      // Ease-out for a smoother finish.
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * easedProgress);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(animationFrameId);
  }, [delayMs, hasEnteredView, target]);

  const formattedValue = displayValue.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <div ref={statRef} className="border-l-[2px] border-brand-accent pl-[18px] text-left min-w-[165px] md:min-w-[200px]">
      <div className="font-sans text-[44px] md:text-[56px] font-bold text-brand-dark block mb-[6px] leading-[0.95] tracking-[-1px]">
        {formattedValue}
        {suffix}
      </div>
      <div className="text-[11px] md:text-[12px] uppercase tracking-[1.2px] font-[700] text-brand-muted">
        {label}
      </div>
    </div>
  );
}

function TeamCard({ image, name, role }: { image: string, name: string, role: string }) {
  return (
    <div className="group border border-brand-border bg-brand-surface p-[20px] flex flex-col gap-[20px]">
      <div className="w-full aspect-[4/5] bg-brand-base overflow-hidden border border-brand-border relative">
         <img src={image} alt={name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[20%]" />
      </div>
      <div className="text-left">
        <h4 className="font-serif italic text-[24px] text-brand-darker mb-[5px]">{name}</h4>
        <p className="text-[11px] uppercase tracking-[1px] font-[600] text-brand-muted">{role}</p>
      </div>
    </div>
  );
}
