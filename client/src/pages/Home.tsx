import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Section, SectionHeader } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { useAnnouncements } from "@/hooks/use-announcements";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  Users, 
  Trophy, 
  Palette, 
  Microscope, 
  Music,
  Calendar,
  ArrowRight,
  Star
} from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";

// --- HERO SECTION ---
function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-gradient-to-br from-blue-50 to-yellow-50/50">
      <div className="absolute inset-0 bg-pattern-dots opacity-30 pointer-events-none" />
      
      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-border/50 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-semibold text-foreground/80">Admissions Open for 2025-2026</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-foreground leading-[1.1] mb-6">
              Growing Bright <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">Futures</span> Together
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              We provide a nurturing environment where children discover the joy of learning, build character, and explore their potential.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="h-14 px-8 rounded-full text-lg font-bold shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:-translate-y-1"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Start Enrollment
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="h-14 px-8 rounded-full text-lg font-bold border-2 hover:bg-white/50"
                onClick={() => document.getElementById("mission")?.scrollIntoView({ behavior: "smooth" })}
              >
                Learn More
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl shadow-black/10 border-8 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
               {/* Unsplash image: Diverse elementary students learning in a bright classroom */}
              <img 
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2604&auto=format&fit=crop" 
                alt="Happy students learning" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce duration-[3000ms]">
              <div className="bg-yellow-100 p-3 rounded-xl text-yellow-600">
                <Star className="w-8 h-8 fill-current" />
              </div>
              <div>
                <p className="font-display font-bold text-2xl">#1</p>
                <p className="text-sm font-medium text-muted-foreground">Rated Elementary</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// --- MISSION SECTION ---
function Mission() {
  const values = [
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: "Community First",
      desc: "We build strong partnerships between school, home, and community."
    },
    {
      icon: <BookOpen className="w-6 h-6 text-secondary-foreground" />,
      title: "Love for Learning",
      desc: "Curriculum designed to spark curiosity and critical thinking skills."
    },
    {
      icon: <Trophy className="w-6 h-6 text-accent" />,
      title: "Character Growth",
      desc: "Focusing on kindness, resilience, and respect in everything we do."
    }
  ];

  return (
    <Section id="mission" background="white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
           {/* Unsplash image: Teacher helping young student with reading */}
          <div className="relative rounded-[2rem] overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=2574&auto=format&fit=crop" 
              alt="Teacher helping student" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8">
              <p className="text-white font-display font-bold text-2xl">"Every child deserves a champion."</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-3">Our Mission</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold mb-6">Empowering Young Minds to Change the World</h3>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            At Little Learners, we believe education is more than just grades. It's about developing the whole child – socially, emotionally, and academically. We are committed to creating a safe, inclusive space where students feel valued and inspired to explore.
          </p>

          <div className="space-y-6">
            {values.map((val, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors">
                <div className={`p-3 rounded-xl bg-white shadow-sm border border-border/50`}>
                  {val.icon}
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg mb-1">{val.title}</h4>
                  <p className="text-muted-foreground">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// --- ACADEMICS SECTION ---
function Academics() {
  const subjects = [
    { icon: <Microscope />, name: "STEM", color: "text-blue-500", bg: "bg-blue-50" },
    { icon: <Palette />, name: "Arts", color: "text-pink-500", bg: "bg-pink-50" },
    { icon: <Music />, name: "Music", color: "text-purple-500", bg: "bg-purple-50" },
    { icon: <BookOpen />, name: "Literacy", color: "text-yellow-600", bg: "bg-yellow-50" },
  ];

  return (
    <Section id="academics" background="muted">
      <SectionHeader 
        title="Comprehensive Curriculum" 
        subtitle="We offer a balanced blend of core academics and creative enrichment designed for the modern world."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {subjects.map((sub, i) => (
          <div 
            key={i}
            className="bg-white rounded-2xl p-6 text-center shadow-lg shadow-black/5 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
          >
            <div className={`w-16 h-16 mx-auto rounded-full ${sub.bg} ${sub.color} flex items-center justify-center mb-4`}>
              {/* Clone element to add class */}
              {/* @ts-ignore */}
              <sub.icon.type {...sub.icon.props} className="w-8 h-8" />
            </div>
            <h4 className="font-display font-bold text-xl">{sub.name}</h4>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-border/50 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h3 className="font-display font-bold text-2xl mb-2">After School Programs</h3>
          <p className="text-muted-foreground max-w-xl">
            From robotics club to soccer team, our after-school activities help students discover new passions and build friendships.
          </p>
        </div>
        <Button variant="outline" className="shrink-0 h-12 px-6 rounded-xl border-2 font-bold">
          View All Activities
        </Button>
      </div>
    </Section>
  );
}

// --- OVERVIEW SECTION ---
function Overview() {
  const grades = [
    { grade: "Kindergarten", age: "Age 5-6", desc: "Building foundations through play and structured learning." },
    { grade: "Grades 1-2", age: "Age 6-8", desc: "Developing core literacy and numeracy skills with curiosity." },
    { grade: "Grades 3-5", age: "Age 8-11", desc: "Fostering independence, critical thinking, and collaboration." },
  ];

  return (
    <Section id="overview" background="pattern">
      <SectionHeader title="Programs by Age" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {grades.map((g, i) => (
          <div key={i} className="group relative">
            <div className="absolute inset-0 bg-primary/5 rounded-2xl transform rotate-1 group-hover:rotate-2 transition-transform" />
            <div className="relative bg-white p-8 rounded-2xl border border-border shadow-sm group-hover:-translate-y-1 transition-transform">
              <span className="inline-block px-3 py-1 rounded-full bg-secondary/20 text-secondary-foreground text-xs font-bold mb-4">
                {g.age}
              </span>
              <h3 className="font-display font-bold text-2xl mb-3">{g.grade}</h3>
              <p className="text-muted-foreground">{g.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// --- ANNOUNCEMENTS SECTION ---
function Announcements() {
  const { data: announcements, isLoading } = useAnnouncements();

  if (isLoading) return null;

  return (
    <Section id="announcements" background="white">
      <SectionHeader 
        title="School Happenings" 
        subtitle="Stay up to date with the latest news, events, and highlights."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Empty state or skeleton could go here, but focusing on happiness path */}
        {announcements && announcements.length > 0 ? (
          announcements.map((item) => (
            <div key={item.id} className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-2 bg-primary w-full" />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">{item.category}</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {format(new Date(item.date), 'MMM d, yyyy')}
                  </span>
                </div>
                <h4 className="font-display font-bold text-xl mb-3 line-clamp-2">{item.title}</h4>
                <p className="text-muted-foreground text-sm line-clamp-3 mb-4">{item.content}</p>
                <button className="text-primary font-bold text-sm hover:underline">Read more</button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12 bg-muted/30 rounded-2xl border-2 border-dashed border-border">
            <p className="text-muted-foreground font-medium">No announcements at this time.</p>
          </div>
        )}
      </div>
    </Section>
  );
}

// --- CONTACT SECTION ---
function Contact() {
  return (
    <Section id="contact" background="muted">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        <div>
          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">Join Our Family</h2>
          <p className="text-lg text-muted-foreground mb-8">
            We are accepting applications for the upcoming school year. Schedule a tour or send us a message to learn more about our admissions process.
          </p>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-border mb-8">
            <h4 className="font-bold text-lg mb-2">Admissions Office</h4>
            <p className="text-muted-foreground">Monday - Friday: 8:00 AM - 4:00 PM</p>
            <p className="text-primary font-bold mt-2 text-lg">(555) 123-4567</p>
          </div>

           {/* Unsplash image: School exterior or hallway */}
          <div className="rounded-2xl overflow-hidden shadow-lg h-64">
            <img 
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2670&auto=format&fit=crop" 
              alt="School campus" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="relative">
          {/* Decorative element behind form */}
          <div className="absolute top-10 -right-10 w-32 h-32 bg-secondary rounded-full blur-3xl opacity-20" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary rounded-full blur-3xl opacity-20" />
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-background text-foreground selection:bg-primary/20">
      <Navbar />
      <main>
        <Hero />
        <Mission />
        <Academics />
        <Overview />
        <Announcements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
