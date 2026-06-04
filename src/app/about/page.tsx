'use client';

import type { Metadata } from 'next';
import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Zap, Users, Award, Headphones } from 'lucide-react';

const stats = [
  { label: 'Happy Customers', value: '50,000+' },
  { label: 'Products Available', value: '500+' },
  { label: 'Cities Served', value: '100+' },
  { label: 'Years of Trust', value: '5+' },
];

const team = [
  { name: 'Rahul Sharma', role: 'Founder & CEO', emoji: '👨‍💼' },
  { name: 'Priya Patel', role: 'Head of Products', emoji: '👩‍💻' },
  { name: 'Amit Kumar', role: 'Lead Developer', emoji: '👨‍💻' },
  { name: 'Sneha Joshi', role: 'Customer Success', emoji: '👩‍🎧' },
];

const values = [
  { icon: Zap, title: 'Innovation', desc: 'We bring the latest tech to your doorstep.' },
  { icon: Users, title: 'Customer First', desc: 'Your satisfaction is our top priority.' },
  { icon: Award, title: 'Quality', desc: 'Only genuine, certified products.' },
  { icon: Headphones, title: 'Support', desc: '24/7 assistance whenever you need us.' },
];

export default function AboutPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-gray-950">

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-950 via-indigo-950 to-gray-950 py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            About TechZone
          </span>
          <h1 className="text-5xl font-bold text-white mb-6">
            We Live & Breathe <span className="text-indigo-400">Technology</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            TechZone was founded with a simple mission — make premium electronics accessible
            to everyone in India. From the latest smartphones to professional laptops,
            we curate only the best for our customers.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-gray-900 border-y border-gray-800">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(stat => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-bold text-indigo-400 mb-2">{stat.value}</p>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {values.map(v => (
              <div key={v.title} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center hover:border-indigo-500 transition-colors">
                <div className="bg-indigo-600/20 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-indigo-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{v.title}</h3>
                <p className="text-gray-400 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 bg-gray-900 border-y border-gray-800">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Meet the Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map(member => (
              <div key={member.name} className="bg-gray-950 border border-gray-800 rounded-2xl p-6 text-center hover:border-indigo-500 transition-colors">
                <div className="text-5xl mb-4">{member.emoji}</div>
                <h3 className="text-white font-semibold text-sm mb-1">{member.name}</h3>
                <p className="text-indigo-400 text-xs">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-4 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Get in Touch</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Contact Info */}
            <div className="flex flex-col gap-6">
              <p className="text-gray-400 leading-relaxed">
                Have a question, feedback, or just want to say hi?
                We'd love to hear from you. Our team is always ready to help.
              </p>
              {[
                { icon: Mail, label: 'Email Us', value: 'support@techzone.in' },
                { icon: Phone, label: 'Call Us', value: '+91 98765 43210' },
                { icon: MapPin, label: 'Visit Us', value: 'Nagpur, Maharashtra, India' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="bg-indigo-600/20 p-3 rounded-xl">
                    <item.icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">{item.label}</p>
                    <p className="text-white font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
              {sent ? (
                <div className="text-center py-8">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-white font-bold text-xl mb-2">Message Sent!</h3>
                  <p className="text-gray-400">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="text-gray-400 text-sm mb-1 block">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm mb-1 block">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm mb-1 block">Message</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Write your message..."
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}