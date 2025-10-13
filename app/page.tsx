'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Sparkles, Search, Users, Zap, CheckCircle2, Star } from 'lucide-react';

interface Consultant {
  id: string;
  name: string;
  expertise: string[];
  matchScore: number;
  description: string;
  avatar: string;
  rating: number;
  projects: number;
}

export default function Home() {
  const [description, setDescription] = useState('');
  const [matches, setMatches] = useState<Consultant[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const mockConsultants: Consultant[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      expertise: ['Leadership Development', 'Team Building', 'Executive Coaching'],
      matchScore: 98,
      description: 'Built 50+ leadership programs for Fortune 500 companies',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      rating: 4.9,
      projects: 127
    },
    {
      id: '2',
      name: 'Marcus Johnson',
      expertise: ['Sales Training', 'Customer Success', 'Revenue Operations'],
      matchScore: 95,
      description: 'Specialized in B2B sales enablement and revenue growth',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus',
      rating: 4.8,
      projects: 93
    },
    {
      id: '3',
      name: 'Elena Rodriguez',
      expertise: ['Digital Transformation', 'Change Management', 'Agile'],
      matchScore: 92,
      description: 'Led transformation programs for 200+ enterprise clients',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
      rating: 5.0,
      projects: 156
    },
    {
      id: '4',
      name: 'David Kim',
      expertise: ['Product Management', 'Innovation Strategy', 'Design Thinking'],
      matchScore: 89,
      description: 'Expert in building product development frameworks',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
      rating: 4.7,
      projects: 81
    }
  ];

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      const filteredMatches = mockConsultants.sort((a, b) => b.matchScore - a.matchScore);
      setMatches(filteredMatches);
      setIsSearching(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Learnexus
            </span>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition">Features</a>
            <a href="#how-it-works" className="text-gray-600 hover:text-gray-900 transition">How It Works</a>
            <a href="#consultants" className="text-gray-600 hover:text-gray-900 transition">Consultants</a>
          </nav>
          <div className="flex gap-3">
            <Button variant="ghost">Sign In</Button>
            <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <Badge className="mb-6 bg-blue-100 text-blue-700 hover:bg-blue-200">
          AI-Powered Matching
        </Badge>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Find Your Perfect<br />Learning Consultant
        </h1>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          AI instantly matches you with consultants who've built similar programs.
          Get expert help to design and deliver your training programs faster.
        </p>

        {/* Search Section */}
        <Card className="max-w-3xl mx-auto shadow-xl border-2">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 text-blue-600" />
              Describe Your Program
            </CardTitle>
            <CardDescription>
              Tell us about the learning program you want to build, and we'll match you with experts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Example: I need to create a leadership development program for mid-level managers focusing on emotional intelligence, conflict resolution, and team motivation. The program should be 6 weeks long with weekly workshops..."
              className="min-h-[150px] text-base"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <Button
              onClick={handleSearch}
              disabled={!description || isSearching}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-lg py-6"
            >
              {isSearching ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                  Finding Matches...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5 mr-2" />
                  Find My Perfect Match
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Results Section */}
        {matches.length > 0 && (
          <div className="mt-16 max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Your Top Matches</h2>
              <p className="text-gray-600">AI-ranked consultants based on your requirements</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {matches.map((consultant) => (
                <Card key={consultant.id} className="hover:shadow-xl transition-shadow border-2 hover:border-blue-200">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-16 h-16">
                          <AvatarImage src={consultant.avatar} alt={consultant.name} />
                          <AvatarFallback>{consultant.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="text-left">
                          <CardTitle className="text-xl">{consultant.name}</CardTitle>
                          <div className="flex items-center gap-2 mt-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-semibold">{consultant.rating}</span>
                            <span className="text-sm text-gray-500">• {consultant.projects} projects</span>
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-700 font-bold">
                        {consultant.matchScore}% Match
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600">{consultant.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {consultant.expertise.map((skill, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-blue-50 text-blue-700">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                      View Profile & Connect
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700">Features</Badge>
            <h2 className="text-4xl font-bold mb-4">Why Choose Learnexus?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The smartest way to find and work with learning consultants
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>AI-Powered Matching</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Our intelligent algorithm analyzes your requirements and matches you with consultants who have proven experience in similar programs.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-indigo-600" />
                </div>
                <CardTitle>Verified Experts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Every consultant is vetted and verified. Browse portfolios, reviews, and past projects to make informed decisions.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Fast & Easy</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Get matched in seconds, not weeks. Connect directly with consultants and start building your program immediately.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700">How It Works</Badge>
            <h2 className="text-4xl font-bold mb-4">Three Simple Steps</h2>
          </div>
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-2">Describe Your Program</h3>
              <p className="text-gray-600">Tell us what you want to build and who it's for</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-2">Get AI Matches</h3>
              <p className="text-gray-600">Review consultant profiles ranked by relevance</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-2">Connect & Build</h3>
              <p className="text-gray-600">Work with your consultant to bring your vision to life</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Build Your Program?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of organizations finding the perfect learning consultants
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6">
              Get Started Free
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold">Learnexus</span>
              </div>
              <p className="text-gray-400">
                Connecting organizations with expert learning consultants.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">For Consultants</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Learnexus. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
