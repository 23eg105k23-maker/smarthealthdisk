import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Hospital,
  Calendar,
  UserPlus,
  BookOpen,
  FileText,
  MessageCircle,
  Heart,
  Shield,
  Users,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Home = () => {
  const features = [
    {
      icon: Hospital,
      title: "Find Hospitals",
      description: "Locate nearby hospitals and healthcare facilities",
      link: "/hospitals",
      gradient: "from-primary to-blue-600",
    },
    {
      icon: Calendar,
      title: "Book Appointment",
      description: "Schedule appointments with doctors online",
      link: "/appointment",
      gradient: "from-secondary to-green-600",
    },
    {
      icon: UserPlus,
      title: "Patient Registration",
      description: "Register as a patient and maintain your health records",
      link: "/register",
      gradient: "from-accent to-orange-600",
    },
    {
      icon: BookOpen,
      title: "Health Awareness",
      description: "Read articles about health tips and wellness",
      link: "/awareness",
      gradient: "from-purple-500 to-purple-600",
    },
    {
      icon: FileText,
      title: "Government Schemes",
      description: "Explore health schemes and check eligibility",
      link: "/schemes",
      gradient: "from-pink-500 to-pink-600",
    },
    {
      icon: MessageCircle,
      title: "Chat Support",
      description: "Get instant help from health support agents",
      link: "/chat",
      gradient: "from-cyan-500 to-cyan-600",
    },
  ];

  const stats = [
    { icon: Users, label: "Registered Patients", value: "50,000+" },
    { icon: Hospital, label: "Partner Hospitals", value: "500+" },
    { icon: Shield, label: "Active Schemes", value: "15+" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b bg-gradient-to-br from-primary/5 via-secondary/5 to-background">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Heart className="h-4 w-4" />
              <span>Government of India Initiative</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Welcome to Health Desk Agent
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Your Smart Health Companion - Connecting citizens to quality healthcare services,
              government health schemes, and medical support across India.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/hospitals">
                <Button size="lg" className="text-base">
                  <Hospital className="mr-2 h-5 w-5" />
                  Find Hospitals
                </Button>
              </Link>
              <Link to="/appointment">
                <Button size="lg" variant="outline" className="text-base">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Appointment
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="container mx-auto px-4 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              >
                <Card className="text-center border-2 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                    <p className="text-3xl font-bold text-foreground mb-1">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Access comprehensive healthcare services at your fingertips
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <Link to={feature.link}>
                  <Card className="group h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2">
                    <CardContent className="p-6">
                      <div
                        className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4 group-hover:scale-110 transition-transform`}
                      >
                        <feature.icon className="h-7 w-7 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Health Desk Agent is a government initiative aimed at bridging the gap between
                citizens and healthcare services. We strive to make quality healthcare accessible to
                everyone, especially those in underserved communities.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Through our digital platform, we connect patients with nearby hospitals, facilitate
                appointment bookings, provide health awareness, and help citizens access government
                health schemes they're eligible for.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-r from-destructive to-destructive/80 border-0">
              <CardContent className="p-8 text-center text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Medical Emergency?</h3>
                <p className="text-lg mb-6 opacity-90">
                  For immediate medical assistance, call our 24/7 emergency helpline
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="text-lg font-bold"
                    asChild
                  >
                    <a href="tel:108">
                      <Phone className="mr-2 h-5 w-5" />
                      Call 108
                    </a>
                  </Button>
                  <Link to="/chat">
                    <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Chat with Agent
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
