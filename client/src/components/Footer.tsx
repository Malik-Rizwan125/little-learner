import { School, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-2 rounded-lg text-white">
                <School className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl text-foreground">
                Little Learners
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Nurturing curiosity and building character in a safe, inclusive environment where every child can shine bright.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-muted text-foreground hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-muted text-foreground hover:bg-pink-500 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-muted text-foreground hover:bg-sky-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#mission" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#academics" className="text-muted-foreground hover:text-primary transition-colors">Academics</a></li>
              <li><a href="#overview" className="text-muted-foreground hover:text-primary transition-colors">Admissions</a></li>
              <li><a href="#announcements" className="text-muted-foreground hover:text-primary transition-colors">News & Events</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Programs</h4>
            <ul className="space-y-4">
              <li className="text-muted-foreground">Kindergarten</li>
              <li className="text-muted-foreground">Elementary (Grades 1-5)</li>
              <li className="text-muted-foreground">After School Care</li>
              <li className="text-muted-foreground">Summer Camp</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>123 Education Lane,<br />Sunnyville, CA 90210</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>hello@littlelearners.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Little Learners Elementary School. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
