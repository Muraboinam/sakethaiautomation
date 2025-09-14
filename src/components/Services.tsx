import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Bot, MessageSquare, FileText, BarChart3, Workflow, Zap } from 'lucide-react';

const services = [
  {
    icon: Bot,
    title: 'Intelligent Chatbots',
    subtitle: 'Smart conversational AI for customer support',
    description: 'Deploy AI-powered chatbots that handle customer inquiries 24/7, reducing response times by 90%.',
    features: ['Multi-language support', 'Natural conversation flow', 'CRM integration'],
    backTitle: 'Advanced AI Conversations',
    backSubtitle: 'Next-generation customer engagement',
    backDescription: 'Our chatbots learn from every interaction, becoming smarter and more helpful over time. Experience human-like conversations that solve problems instantly.'
  },
  {
    icon: FileText,
    title: 'Document Processing',
    subtitle: 'Automated data extraction and analysis',
    description: 'Automate document analysis, data extraction, and processing with 99.5% accuracy.',
    features: ['OCR technology', 'Data validation', 'Automated filing'],
    backTitle: 'Smart Document Intelligence',
    backSubtitle: 'Transform paperwork into digital insights',
    backDescription: 'Turn mountains of documents into actionable data. Our AI reads, understands, and processes any document format with enterprise-grade security.'
  },
  {
    icon: Workflow,
    title: 'Process Automation',
    subtitle: 'Streamline repetitive business workflows',
    description: 'Streamline repetitive tasks and workflows to focus on high-value activities.',
    features: ['Custom workflows', 'API integrations', 'Real-time monitoring'],
    backTitle: 'Workflow Revolution',
    backSubtitle: 'Eliminate manual tasks forever',
    backDescription: 'Watch your business processes run themselves. From simple tasks to complex workflows, our automation adapts to your unique business needs.'
  },
  {
    icon: BarChart3,
    title: 'Predictive Analytics',
    subtitle: 'Data-driven insights and forecasting',
    description: 'Leverage AI to forecast trends, optimize inventory, and make data-driven decisions.',
    features: ['Trend analysis', 'Risk assessment', 'Performance insights'],
    backTitle: 'Future-Ready Analytics',
    backSubtitle: 'See tomorrow\'s opportunities today',
    backDescription: 'Make decisions with confidence using AI that predicts market trends, customer behavior, and business opportunities before they happen.'
  },
  {
    icon: MessageSquare,
    title: 'Email Automation',
    subtitle: 'Intelligent email management system',
    description: 'Smart email management, categorization, and automated responses powered by AI.',
    features: ['Smart categorization', 'Auto-responses', 'Priority scoring'],
    backTitle: 'Email Intelligence Hub',
    backSubtitle: 'Never miss important messages again',
    backDescription: 'Our AI understands context, urgency, and intent. It prioritizes your inbox, drafts responses, and ensures nothing important slips through the cracks.'
  },
  {
    icon: Zap,
    title: 'API Integration',
    subtitle: 'Seamless system connectivity',
    description: 'Connect all your tools and systems with intelligent automation bridges.',
    features: ['System connectivity', 'Data synchronization', 'Error handling'],
    backTitle: 'Universal System Bridge',
    backSubtitle: 'Connect everything, automate anything',
    backDescription: 'Break down data silos and create a unified digital ecosystem. Our integrations work seamlessly across platforms, keeping your data synchronized and secure.'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive AI Automation Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From simple task automation to complex AI implementations, we've got you covered.
          </p>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        loop={true}
        spaceBetween={30}
        slidesPerView={1}
        speed={800}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 30,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        }}
        className="services-swiper w-full px-4 sm:px-6 lg:px-8"
      >
        {services.map((service, index) => (
          <SwiperSlide key={index}>
            <div className="flip-card h-full min-h-[380px]">
              <div className="flip-card-inner h-full">
                <div className="flip-card-front border-2 border-blue-500 rounded-xl p-8 h-full">
                  <div className="flex items-center space-x-4 mb-4 -mt-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-2 font-medium">{service.subtitle}</p>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {service.features.join(', ')}
                  </p>
                </div>
                <div className="flip-card-back border-2 border-gray-200 rounded-xl p-6 h-full flex flex-col justify-between">
                  <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center mb-6 -mt-2">
                  </div>
                  
                  <div className="flex-1 flex flex-col items-center">
                    <h3 className="title text-gray-900 mb-3 text-center">{service.backTitle}</h3>
                    <p className="text-sm text-gray-700 mb-4 font-medium text-center">{service.backSubtitle}</p>
                    <p className="text-gray-800 mb-6 leading-relaxed text-center text-sm">{service.backDescription}</p>
                  </div>
                  
                  <p className="text-xs text-gray-700 text-center mb-6 leading-relaxed">
                    {service.features.join(', ')}
                  </p>
                  
                  <button className="bg-white/20 hover:bg-white/30 text-gray-900 px-6 py-2 rounded-lg font-semibold transition-all duration-300 border border-white/30 hover:border-white/50 mx-auto">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Services;