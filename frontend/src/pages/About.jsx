import React from 'react';
import { Target, Eye, Heart, Award, Users, Lightbulb, TrendingUp } from 'lucide-react';

export default function About() {
  const coreValues = [
    {
      title: 'Integrity & Loyalty',
      description: 'Demonstrating openness and honesty at all times and building strong connections with customers and staff.',
      icon: Heart,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Quality',
      description: 'Improving the quality and efficiency of our work to deliver exceptional results every time.',
      icon: Award,
      color: 'from-cyan-500 to-teal-500',
    },
    {
      title: 'Knowledge',
      description: 'Fostering a culture that encourages learning and personal development across our team.',
      icon: Lightbulb,
      color: 'from-teal-500 to-green-500',
    },
    {
      title: 'Leadership',
      description: 'Improving the quality and efficiency of our work through strong leadership and innovation.',
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0099CC] to-[#00BCD4] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
            <p className="text-xl text-white/90">
              Leading the way in modern sanitation solutions for Malawi and Africa
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#0099CC] to-[#00BCD4] rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Who We Are</h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                <strong className="text-[#0099CC]">Modern Sanitation Services</strong> is a leading cleaning, landscaping, trash collection, 
                pest control and drainage/emptying toilets solutions provider. The company provides professional modern 
                sanitation services catering both residential and commercial market.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Modern Sanitation Services has developed a system on effectively serving the clients' demand for thorough 
                modern ways of providing sanitation services. We are committed to bringing sanitation closer to the community 
                through innovative solutions and exceptional service delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Vision */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-[#0099CC] to-[#00BCD4] rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To become the leading company in providing modern solutions to sanitation challenges in Malawi and Africa.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-[#4CAF50] to-[#66BB6A] rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To provide sanitation services closer to community, residential and commercial clients with focus on 
                environment, technology and customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {coreValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-100"
                >
                  <div className={`w-14 h-14 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-[#0099CC] to-[#00BCD4] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose Modern Sanitation Services?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">10+</div>
                <div className="text-white/90">Years of Experience</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">500+</div>
                <div className="text-white/90">Satisfied Clients</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">99%</div>
                <div className="text-white/90">Customer Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}