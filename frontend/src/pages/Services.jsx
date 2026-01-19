import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  Sparkles,
  Droplet,
  Trash2,
  Trees,
  Shirt,
  Wrench,
  Hammer,
  Zap,
  Paintbrush,
  ArrowRight,
  Loader2,
} from 'lucide-react';

const serviceIcons = {
  cleaning: Sparkles,
  drainage: Droplet,
  garbage: Trash2,
  landscaping: Trees,
  laundry: Shirt,
  renovation: Wrench,
  plumbing: Hammer,
  electrical: Zap,
  painting: Paintbrush,
};

const defaultServices = [
  {
    id: 1,
    name: 'Cleaning Services',
    description: 'Professional commercial and residential cleaning services with attention to detail.',
    category: 'cleaning',
    features: ['Commercial cleaning', 'Residential cleaning', 'Deep cleaning', 'Regular maintenance'],
  },
  {
    id: 2,
    name: 'Drainage/Emptying Services',
    description: 'Expert drainage and toilet emptying solutions for homes and businesses.',
    category: 'drainage',
    features: ['Toilets/Pit Latrines', 'Sewage systems', 'Placenta Pit', 'Septic tank'],
  },
  {
    id: 3,
    name: 'Garbage/Trash Collection',
    description: 'Efficient waste collection services for commercial and residential properties.',
    category: 'garbage',
    features: ['Commercial waste collection', 'Residential waste collection', 'Scheduled pickups', 'Recycling services'],
  },
  {
    id: 4,
    name: 'Landscaping and Gardening',
    description: 'Professional landscaping consultation and garden design services.',
    category: 'landscaping',
    features: ['Landscaping consultation', 'Garden design', 'Lawn maintenance', 'Plant care'],
  },
  {
    id: 5,
    name: 'Commercial Laundry Services',
    description: 'High-quality commercial laundry solutions for businesses.',
    category: 'laundry',
    features: ['Bulk laundry', 'Hotel linens', 'Restaurant uniforms', 'Medical facility laundry'],
  },
  {
    id: 6,
    name: 'Renovation and Repairs',
    description: 'Comprehensive renovation and repair services for your property.',
    category: 'renovation',
    features: [
      'Minor/Major leaks and tap fittings',
      'Paintwork',
      'Light fitting and fixture maintenance',
      'General building maintenance',
      'Plumbing',
      'Electrical repairs',
      'Handyman services',
      'Carpentry',
    ],
  },
];

export default function Services() {
  const [services, setServices] = useState(defaultServices);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/services/');
      const apiServices = response.data.results || response.data;
      
      // If API returns services, use them; otherwise use defaults
      if (apiServices && apiServices.length > 0) {
        setServices(apiServices);
      }
    } catch (err) {
      console.error('Error fetching services:', err);
      // Use default services if API fails
      setServices(defaultServices);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (category) => {
    const Icon = serviceIcons[category] || Sparkles;
    return Icon;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#0099CC]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0099CC] to-[#00BCD4] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-white/90">
              Comprehensive sanitation solutions tailored to your needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = getIcon(service.category);
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-100"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#0099CC] to-[#00BCD4] rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {service.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>

                  {service.features && service.features.length > 0 && (
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className="text-[#4CAF50] mt-0.5">▸</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {service.price && (
                    <div className="text-3xl font-bold text-[#0099CC] mb-6">
                      ${service.price}
                    </div>
                  )}

                  <Link
                    to="/apply"
                    state={{ service: service.name }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#0099CC] text-white rounded-full font-semibold hover:bg-[#0088BB] transition-colors w-full justify-center"
                  >
                    Apply Now
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0099CC] to-[#00BCD4] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Contact us to discuss your specific sanitation needs and get a personalized quote
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#0099CC] rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Us
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}