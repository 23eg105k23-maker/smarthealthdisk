import { Heart, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t bg-card mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Health Desk Agent</h3>
                <p className="text-xs text-muted-foreground">Your Health Companion</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Connecting citizens to quality healthcare services across India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/hospitals" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Find Hospitals
                </Link>
              </li>
              <li>
                <Link to="/appointment" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/schemes" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Government Schemes
                </Link>
              </li>
              <li>
                <Link to="/awareness" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Health Awareness
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Contact Us</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>Emergency: 108</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>Helpline: 1800-XXX-XXXX</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>support@healthdesk.gov.in</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>

          {/* Additional Info */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Important</h4>
            <p className="text-sm text-muted-foreground mb-2">
              In case of medical emergency, immediately call 108 for ambulance services.
            </p>
            <p className="text-sm text-muted-foreground">
              This is a government initiative to improve healthcare accessibility.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Health Desk Agent. All rights reserved. | A Government of India Initiative
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
