import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Droplet, 
  MapPin, 
  Users, 
  Clock, 
  Shield, 
  Heart,
  ArrowRight,
  Phone,
  Building2,
  Activity,
  Zap,
  Globe
} from 'lucide-react';
import { getStats, getAlerts, getEvents } from '@/lib/storage';

const HomePage: React.FC = () => {
  const stats = getStats();
  const alerts = getAlerts().slice(0, 3);
  const events = getEvents().slice(0, 3);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const features = [
    {
      icon: Clock,
      title: 'Real-Time Availability',
      description: 'Check blood availability across 20+ blood banks in Andhra Pradesh instantly.'
    },
    {
      icon: MapPin,
      title: 'Location-Based Search',
      description: 'Find the nearest blood bank with the blood group you need.'
    },
    {
      icon: Shield,
      title: 'Verified Blood Banks',
      description: 'All blood banks are verified and follow strict quality standards.'
    },
    {
      icon: Users,
      title: 'Donor Network',
      description: 'Connect with a vast network of voluntary blood donors across the state.'
    },
    {
      icon: Zap,
      title: 'Emergency Alerts',
      description: 'Receive instant notifications for critical blood requirements.'
    },
    {
      icon: Globe,
      title: 'State-Wide Coverage',
      description: 'Coverage across all major cities in Andhra Pradesh.'
    }
  ];

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="relative">
              <Droplet className="h-8 w-8 text-primary fill-primary" />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
              />
            </div>
            <span className="text-xl font-bold">RapidBlood</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/blood-banks" className="text-muted-foreground hover:text-foreground transition-colors">
              Blood Banks
            </Link>
            <Link to="/events" className="text-muted-foreground hover:text-foreground transition-colors">
              Events
            </Link>
            <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/auth">Login</Link>
            </Button>
            <Button asChild className="bg-gradient-primary hover:opacity-90">
              <Link to="/auth?mode=register">Get Started</Link>
            </Button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ 
              scale: [1.1, 1, 1.1],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-20 left-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Activity className="h-3 w-3 mr-1" />
              Real-Time Emergency Platform
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Save Lives with{' '}
              <span className="text-gradient">RapidBlood</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Andhra Pradesh's premier blood availability and donor coordination platform. 
              Find blood in seconds, save lives in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-gradient-primary hover:opacity-90 text-lg px-8">
                <Link to="/blood-banks">
                  <MapPin className="mr-2 h-5 w-5" />
                  Find Blood Near You
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg px-8">
                <Link to="/auth?mode=register">
                  <Heart className="mr-2 h-5 w-5" />
                  Become a Donor
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* 3D Blood Drop Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative mt-16 flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotateZ: [0, 5, -5, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10"
              >
                <div className="w-48 h-64 bg-gradient-to-b from-primary to-primary/80 rounded-full rounded-t-[40%] shadow-2xl shadow-primary/30">
                  <div className="absolute top-8 left-8 w-8 h-12 bg-white/20 rounded-full blur-sm" />
                </div>
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-primary/30 rounded-full blur-xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { value: stats.totalBloodBanks, label: 'Blood Banks', icon: Building2 },
              { value: stats.totalDonors, label: 'Active Donors', icon: Users },
              { value: stats.totalUnits, label: 'Units Available', icon: Droplet },
              { value: stats.activeEvents, label: 'Upcoming Events', icon: Activity },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-card rounded-2xl shadow-lg border"
              >
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="text-4xl font-bold text-primary"
                >
                  {stat.value}+
                </motion.p>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blood Groups Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              All Blood Groups Available
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Check real-time availability of all blood groups across verified blood banks
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-4 md:grid-cols-8 gap-4"
          >
            {bloodGroups.map((group, index) => (
              <motion.div
                key={group}
                variants={fadeInUp}
                whileHover={{ 
                  scale: 1.1, 
                  rotate: [0, -5, 5, 0],
                  transition: { duration: 0.3 }
                }}
              >
                <Link to={`/blood-banks?group=${group}`}>
                  <Card className="hover:border-primary hover:shadow-lg hover:shadow-primary/10 transition-all cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                        {group}
                      </div>
                      <p className="text-xs text-muted-foreground">Click to search</p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose RapidBlood?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our platform connects blood seekers with donors and blood banks seamlessly
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Emergency Alerts */}
      {alerts.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <Activity className="h-8 w-8 text-primary animate-pulse" />
                Emergency Blood Requests
              </h2>
              <p className="text-muted-foreground">Urgent requirements across Andhra Pradesh</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-4">
              {alerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className={`border-l-4 ${
                    alert.urgency === 'critical' ? 'border-l-destructive bg-destructive/5' :
                    alert.urgency === 'urgent' ? 'border-l-warning bg-warning/5' :
                    'border-l-primary'
                  }`}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant={alert.urgency === 'critical' ? 'destructive' : 'secondary'}>
                          {alert.urgency.toUpperCase()}
                        </Badge>
                        <span className="text-2xl font-bold text-primary">{alert.bloodGroup}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{alert.message}</p>
                      <p className="text-xs text-muted-foreground">{alert.bloodBankName}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Events */}
      {events.length > 0 && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between mb-8"
            >
              <div>
                <h2 className="text-3xl font-bold mb-2">Upcoming Blood Camps</h2>
                <p className="text-muted-foreground">Join a blood donation drive near you</p>
              </div>
              <Button variant="outline" asChild>
                <Link to="/events">
                  View All Events
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {events.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all">
                    <CardContent className="p-6">
                      <Badge className="mb-3">{event.city}</Badge>
                      <h3 className="text-lg font-semibold mb-2">{event.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{event.description}</p>
                      <div className="space-y-2 text-sm">
                        <p className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-primary" />
                          {event.date} • {event.startTime} - {event.endTime}
                        </p>
                        <p className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-primary" />
                          {event.venue}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-primary p-12 text-center"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"
            />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Every Drop Counts. Be a Hero Today.
              </h2>
              <p className="text-white/80 max-w-2xl mx-auto mb-8">
                Join thousands of donors across Andhra Pradesh who are saving lives every day. 
                Your single donation can save up to 3 lives.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link to="/auth?mode=register">
                    <Heart className="mr-2 h-5 w-5" />
                    Register as Donor
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="bg-transparent text-white border-white hover:bg-white/10">
                  <Link to="/blood-banks">
                    <Building2 className="mr-2 h-5 w-5" />
                    Find Blood Banks
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sidebar text-sidebar-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Droplet className="h-6 w-6 text-primary fill-primary" />
                <span className="text-lg font-bold text-white">RapidBlood</span>
              </div>
              <p className="text-sm text-sidebar-foreground/70">
                Andhra Pradesh's premier blood availability and donor coordination platform.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/blood-banks" className="hover:text-primary transition-colors">Blood Banks</Link></li>
                <li><Link to="/events" className="hover:text-primary transition-colors">Events</Link></li>
                <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">For Users</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/auth" className="hover:text-primary transition-colors">Login</Link></li>
                <li><Link to="/auth?mode=register" className="hover:text-primary transition-colors">Register</Link></li>
                <li><Link to="/auth?mode=register" className="hover:text-primary transition-colors">Become a Donor</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Emergency</h4>
              <div className="flex items-center gap-2 text-primary">
                <Phone className="h-5 w-5" />
                <span className="font-semibold">1800-XXX-XXXX</span>
              </div>
              <p className="text-sm mt-2 text-sidebar-foreground/70">
                24/7 Emergency Blood Helpline
              </p>
            </div>
          </div>
          <div className="border-t border-sidebar-border pt-8 text-center text-sm text-sidebar-foreground/50">
            <p>© 2026 RapidBlood. All rights reserved. Made with ❤️ for Andhra Pradesh</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
