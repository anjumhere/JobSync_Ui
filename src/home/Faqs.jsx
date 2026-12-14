import { useState } from "react";

const FAQS = [
  {
    question: "Is Jobsync free to use?",
    answer:
      "Yes. Candidates can create a profile, browse jobs and apply for free. Recruiters can create a company and post jobs at no cost.",
  },

  {
    question: "How do I apply for a job?",
    answer:
      "Create an account, complete your profile and upload your resume. Then open any job listing and click Apply. Your application goes straight to the recruiter who posted it.",
  },
  {
    question: "Can I track the status of my applications?",
    answer:
      "Yes. Every job you apply to appears in your dashboard with its current status, so you always know where you stand.",
  },
  {
    question: "How do I post a job as a recruiter?",
    answer:
      "Sign up as a recruiter, create your company profile, then go to Post a job. Fill in the role, location, salary range and requirements, and publish it.",
  },
  {
    question: "Can I manage more than one company?",
    answer:
      "Yes. Recruiters can create and manage multiple companies, and each company has its own list of job postings.",
  },
  {
    question: "Is my personal information safe?",
    answer:
      "Your account is protected with secure authentication, and only you can edit your profile, companies and jobs. Recruiters only see the details you include in your applications.",
  },
];

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Frequently asked questions
        </h2>
        <p className="mt-3 text-base text-gray-600">
          Everything you need to know about finding work and hiring on Jobsync.
        </p>

        <ul className="mt-10 divide-y divide-gray-200 border-y border-gray-200">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <li key={faq.question}>
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2"
                >
                  <span className="text-lg font-medium text-gray-900">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-700 transition-transform duration-200 motion-reduce:transition-none ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-200 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-10 text-base leading-relaxed text-gray-600">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
