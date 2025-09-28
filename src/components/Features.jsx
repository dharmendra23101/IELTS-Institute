import React from 'react';
import { Brain, Users, Target, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Brain className="h-12 w-12" />,
      title: "AI-Powered Learning",
      description: "Our advanced AI analyzes your performance and creates personalized study plans to maximize your IELTS score improvement.",
      color: "from-purple-500 to-pink-500",
      stats: "Smart Analytics"
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: "Expert Speaking Practice",
      description: "Practice with certified IELTS trainers through live sessions and get real-time feedback on your speaking skills.",
      color: "from-blue-500 to-cyan-500",
      stats: "Live Sessions"
    },
    {
      icon: <Target className="h-12 w-12" />,
      title: "Comprehensive Mock Tests",
      description: "Take unlimited full-length mock tests that simulate the real IELTS exam environment with detailed performance analysis.",
      color: "from-green-500 to-teal-500",
      stats: "Unlimited Tests"
    },
    {
      icon: <TrendingUp className="h-12 w-12" />,
      title: "Band Score Predictor",
      description: "Get accurate band score predictions based on your practice performance with our advanced scoring algorithm.",
      color: "from-orange-500 to-red-500",
      stats: "99% Accuracy"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <CheckCircle className="h-4 w-4" />
            <span>Why Choose IELTS Pro</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need to
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}Succeed
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform combines cutting-edge technology with expert guidance 
            to deliver the most effective IELTS preparation experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} text-white mb-6 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              
              <div className="absolute top-4 right-4">
                <span className="text-xs bg-gradient-to-r from-gray-100 to-gray-200 text-gray-600 px-2 py-1 rounded-full font-medium">
                  {feature.stats}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <a href="#" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium group">
                  Learn More
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">15,000+</div>
              <div className="text-blue-200">Students Enrolled</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">8.5</div>
              <div className="text-blue-200">Average Band Score</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <div className="text-blue-200">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-200">Expert Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;