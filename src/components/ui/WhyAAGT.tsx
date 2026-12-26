'use client';

import { motion } from 'framer-motion';
import { Banknote, Clock, FileText, Users } from 'lucide-react';

const features = [
  {
    icon: Banknote,
    title: 'Direct Funding',
    description:
      'We lend our own funds, which means faster decisions and loan structures tailored to your business needs.',
    bgColor: 'bg-gradient-to-br from-green-50 to-green-100',
    iconBg: 'bg-green-500',
  },
  {
    icon: Clock,
    title: 'Same Day Approval',
    description:
      'Quick decisions when you need them most, with settlement in as little as 4 business days.',
    bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
    iconBg: 'bg-blue-500',
  },
  {
    icon: FileText,
    title: 'Minimal Documentation',
    description:
      'No full financials or tax returns. We assess the security, the purpose and the exit, not a pile of paperwork.',
    bgColor: 'bg-gradient-to-br from-amber-50 to-amber-100',
    iconBg: 'bg-amber-500',
  },
  {
    icon: Users,
    title: 'Personal Service',
    description:
      'You deal directly with the people making the lending decision, from first call to settlement.',
    bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100',
    iconBg: 'bg-purple-500',
  },
];

export const WhyAAGT = () => {
  return (
    <section className="py-24 bg-white" aria-labelledby="why-aagt-heading">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 id="why-aagt-heading" className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose a Non-Bank Private Lender
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Same-day approval, direct decisions and published terms for Australian companies and
            trustees
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className={`p-8 transition-all duration-300 group rounded-xl ${feature.bgColor} hover:shadow-lg text-center shadow-sm`}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="mb-6">
                <div
                  className={`inline-flex p-4 ${feature.iconBg} rounded-full shadow-md group-hover:shadow-lg transition-all duration-300`}
                >
                  <feature.icon className="h-8 w-8 text-white" aria-hidden="true" />
                </div>
              </div>
              <h3 className="font-medium mb-3 text-lg">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
