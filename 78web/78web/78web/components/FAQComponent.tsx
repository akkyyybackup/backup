import { MessageSquare } from 'lucide-react';
import React, { useState } from 'react';


// Icon for the accordion (plus/minus)
const AccordionIcon = ({ isOpen }) => (
    <div className="relative w-6 h-6">
        <span className={`absolute h-0.5 w-4 bg-gray-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ${isOpen ? 'rotate-0' : 'rotate-90'}`}></span>
        <span className="absolute h-0.5 w-4 bg-gray-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
    </div>
);


// --- Static Data for FAQs ---

const faqData = [
    {
        question: 'The expense windows adapted sir. Wrong widen drawn.',
        answer: 'Offending belonging promotion provision an be oh consulted ourselves it. Blessing welcomed ladyship she met humoured sir breeding her.',
    },
    {
        question: 'Is your data telling the full story yet?',
        answer: 'Our platform provides comprehensive analytics and visualization tools that connect disparate data points, helping you uncover the hidden details and see the full story.',
    },
    {
        question: 'What moments matter most to your users?',
        answer: 'We help you track user journeys, identify friction points, and pinpoint the crucial moments that lead to conversion and long-term retention.',
    },
    {
        question: 'How does design shape desire and delight?',
        answer: 'Great design builds trust and creates intuitive, enjoyable experiences. It turns users into loyal advocates by making them fall in love with your product.',
    },
    {
        question: 'Can your product promise gravity and grace?',
        answer: 'Absolutely. We deliver "gravity" through a robust and reliable platform, and "grace" through an elegant, seamless user interface that feels effortless.',
    },
];

// --- Main FAQ Component ---

export const FAQComponent = () => {
    // State to track the currently open accordion item. Default is 0 (the first item).
    const [openIndex, setOpenIndex] = useState(0);

    // Function to toggle the accordion
    const handleToggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="bg-gray-50 font-sans w-full min-h-screen flex items-center justify-center p-4 relative overflow-hidden">

            {/* Decorative background shapes */}
            <div aria-hidden="true" className="absolute top-10 left-0 -translate-x-1/4 lg:translate-x-0">
                <img src="https://images.vexels.com/media/users/3/150983/isolated/preview/1a755c2d31dfe791de432eb8cd1d8cdc-flower-colored-doodle.png" className='h-10 w-10 md:h-28 md:w-28 relative md:left-6' alt="" />
            </div>
            <div aria-hidden="true" className="absolute -top-24 -right-24 lg:-top-16 lg:-right-16 transform rotate-12">
                <svg width="300" height="300" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Updated Star with Gradient */}
                    <defs>
                        <linearGradient id="starGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#FFCD0F" /> {/* Lighter yellow at the top */}
                            <stop offset="100%" stopColor="#FF6F47" /> {/* Orange at the bottom */}
                        </linearGradient>
                    </defs>
                    <path d="M50 0L61.2257 32.5534L95.1056 34.5491L69.4399 55.9017L78.3883 88.4509L50 69.1966L21.6117 88.4509L30.5601 55.9017L4.89435 34.5491L38.7743 32.5534L50 0Z" fill="url(#starGradient)" />
                </svg>
            </div>

            <div className="w-full max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8 z-10">
                <div className="text-left mb-12">
                    <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
                        Fequently<br />asked questions
                    </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">

                    {/* Left Column: Accordion List */}
                    <div className="lg:col-span-3 bord space-y-4">
                        {faqData.map((faq, index) => (
                            <div key={index} className="border border-gray-800 bg-white rounded-xl overflow-hidden"> {/* Changed shadow-sm to border */}
                                <button
                                    onClick={() => handleToggle(index)}
                                    className="w-full flex justify-between items-center p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7F5C]"
                                    aria-expanded={openIndex === index}
                                    aria-controls={`faq-answer-${index}`}
                                >
                                    <h3 className="text-lg font-semibold text-gray-800">{faq.question}</h3>
                                    <span className="ml-4">
                                        <AccordionIcon isOpen={openIndex === index} />
                                    </span>
                                </button>
                                <div
                                    id={`faq-answer-${index}`}
                                    className={`grid overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="px-5 pb-5 text-gray-600 leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Column: Contact Card */}
                    <div className="lg:col-span-2  rounded-xl">
                        <div className="bg-white border border-gray-800 rounded-xl p-8 text-center flex flex-col items-center justify-center h-full">
                            <MessageSquare fill='black' className="h-22 w-22 text-black mb-6" />
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">
                                Do you have more questions?
                            </h3>
                            <p className="text-gray-600 mb-8 max-w-xs">
                                End-to-end payments and financial management in a single solution. Meet the right platform to help realize.
                            </p>
                            <a
                                href="mailto:support@example.com"
                                className="w-full bg-[#FF7F5C] text-white font-bold py-3 px-6 hover:bg-opacity-90 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF7F5C]"
                            >
                                Shoot a direct mail
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FAQComponent;