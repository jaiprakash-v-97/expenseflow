import React from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { HelpCircle, Mail, MessageCircle, FileText, ChevronDown } from 'lucide-react';

export const HelpCenter: React.FC = () => {
  const faqs = [
    {
      question: 'How do I add a new expense?',
      answer: 'You can add a new expense by clicking the "Add Expense" button on the Dashboard or Expenses page. Fill in the required details like amount, category, and date, then click Save.'
    },
    {
      question: 'Can I export my reports?',
      answer: 'Yes! Navigate to the Reports page and look for the export options. You can download your data in CSV or PDF format for your personal records.'
    },
    {
      question: 'How do I change my currency?',
      answer: 'Go to Settings > Currency. Select your preferred currency from the dropdown menu, and all your existing and new expenses will be displayed in that currency.'
    },
    {
      question: 'Is my data secure?',
      answer: 'We use industry-standard encryption to protect your data. Your financial information is stored securely and never shared with third parties.'
    }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      <PageHeader 
        title="Help Center" 
        description="Find answers, contact support, and learn more about ExpenseFlow."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {/* Contact Cards */}
        <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl border border-slate-200 dark:border-[#334155] shadow-card dark:shadow-dark-card text-center">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F8FAFC] mb-2">Email Support</h3>
          <p className="text-sm text-slate-500 dark:text-[#94A3B8] mb-4">Get help via email within 24 hours.</p>
          <a href="mailto:support@expenseflow.com" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">support@expenseflow.com</a>
        </div>

        <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl border border-slate-200 dark:border-[#334155] shadow-card dark:shadow-dark-card text-center">
          <div className="w-12 h-12 bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F8FAFC] mb-2">Live Chat</h3>
          <p className="text-sm text-slate-500 dark:text-[#94A3B8] mb-4">Chat with our support team instantly.</p>
          <button className="text-green-600 dark:text-green-400 font-medium hover:underline">Start Chat</button>
        </div>

        <div className="bg-white dark:bg-[#111827] p-6 rounded-2xl border border-slate-200 dark:border-[#334155] shadow-card dark:shadow-dark-card text-center">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-[#F8FAFC] mb-2">Documentation</h3>
          <p className="text-sm text-slate-500 dark:text-[#94A3B8] mb-4">Read our detailed user guides.</p>
          <button className="text-purple-600 dark:text-purple-400 font-medium hover:underline">Browse Docs</button>
        </div>
      </div>

      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-[#334155] shadow-card dark:shadow-dark-card overflow-hidden mt-8">
        <div className="p-6 border-b border-slate-200 dark:border-[#334155]">
          <h2 className="text-xl font-bold text-slate-900 dark:text-[#F8FAFC] flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-primary" />
            Frequently Asked Questions
          </h2>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-[#334155]">
          {faqs.map((faq, idx) => (
            <details key={idx} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-1.5 text-slate-900 dark:text-[#F8FAFC] font-medium">
                <h2 className="text-lg">{faq.question}</h2>
                <span className="shrink-0 rounded-full bg-slate-100 dark:bg-[#1F2937] p-1.5 text-slate-900 dark:text-[#F8FAFC] sm:p-3">
                  <ChevronDown className="w-5 h-5 transition duration-300 group-open:-rotate-180" />
                </span>
              </summary>
              <p className="mt-4 leading-relaxed text-slate-500 dark:text-[#94A3B8]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
      
      <div className="text-center mt-12 text-slate-500 dark:text-slate-400 text-sm">
        <p>ExpenseFlow Version 2.0.0</p>
        <p className="mt-1">© 2026 ExpenseFlow Inc. All rights reserved.</p>
      </div>
    </div>
  );
};
