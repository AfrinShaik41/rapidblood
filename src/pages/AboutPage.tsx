// About page - displays information about the application and its mission
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Droplet, 
  ArrowLeft,
  Heart,
  Users,
  Shield,
  Target,
  Award,
  Zap
} from 'lucide-react';

const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We believe in the power of human kindness to save lives.'
    },
    {
      icon: Shield,
      title: 'Trust',
      description: 'All blood banks are verified and follow strict quality protocols.'
    },
    {
      icon: Zap,
      title: 'Speed',
      description: 'Real-time updates ensure you find blood when every second counts.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building a network of donors committed to saving lives.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" asChild>
                <Link to="/">
                  <ArrowLeft className="h-5 w-5" />
                </Link>
              </Button>
              <div className="flex items-center gap-2">
                <Droplet className="h-6 w-6 text-primary fill-primary" />
                <span className="text-lg font-bold">RapidBlood</span>
              </div>
            </div>
            <Button asChild>
              <Link to="/auth">Login</Link>
            </Button>
          </div>
        </div>
      </motion.header>

      <main className="container mx-auto px-4 py-12">
        {/* Hero */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">RapidBlood</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connecting blood donors with those in need across Andhra Pradesh, 
            one life at a time.
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-16"
        >
          <Card className="overflow-hidden">
            <div className="bg-gradient-primary p-8 text-white">
              <div className="flex items-center gap-3 mb-4">
                <Target className="h-8 w-8" />
                <h2 className="text-2xl font-bold">Our Mission</h2>
              </div>
              <p className="text-lg text-white/90 max-w-3xl">
                To create a seamless platform that bridges the gap between blood 
                donors and recipients, ensuring no one loses their life due to 
                unavailability of blood. We aim to make blood donation and 
                discovery as simple as a few clicks.
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-8">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full text-center hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <Card className="bg-muted/50">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <Award className="h-12 w-12 text-primary mx-auto mb-3" />
                  <p className="text-4xl font-bold text-primary mb-1">20+</p>
                  <p className="text-muted-foreground">Verified Blood Banks</p>
                </div>
                <div>
                  <Users className="h-12 w-12 text-primary mx-auto mb-3" />
                  <p className="text-4xl font-bold text-primary mb-1">1000+</p>
                  <p className="text-muted-foreground">Registered Donors</p>
                </div>
                <div>
                  <Heart className="h-12 w-12 text-primary mx-auto mb-3" />
                  <p className="text-4xl font-bold text-primary mb-1">500+</p>
                  <p className="text-muted-foreground">Lives Saved</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-muted-foreground mb-6">
            Join our community of donors and help save lives in Andhra Pradesh
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" asChild className="bg-gradient-primary">
              <Link to="/auth?mode=register">
                <Heart className="mr-2 h-5 w-5" />
                Become a Donor
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/blood-banks">
                Find Blood Banks
              </Link>
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default AboutPage;
