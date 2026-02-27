import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

/**
 * Design Philosophy: Professional & Accessible
 * - Clean typography hierarchy with semantic HTML
 * - Smooth section navigation with active indicators
 * - Accordion-style FAQs for readability
 * - Responsive layout that works on all devices
 * - Business-focused color scheme: blue primary with neutral grays
 */

interface FAQItem {
  question: string;
  answer: string;
}

interface ModuleContent {
  title: string;
  description: string;
  faqs: FAQItem[];
}

const modules: Record<string, ModuleContent> = {
  telephone: {
    title: "Telephone Directory",
    description: "A comprehensive business directory for enterprises in Eswatini.",
    faqs: [
      {
        question: "How do I search for businesses in the Telephone Directory?",
        answer:
          "Use the search bar to find businesses by name, category, or location. You can filter results by industry type, region, or business size to narrow down your search.",
      },
      {
        question: "How can I add my business to the directory?",
        answer: `Contact the Indabuko Tech Crafts company at their phone and email as put in the bottom. Make a request to register your company, and add you contact details. 
          Indabuko Tech Crafts admin will respond and submit a template to you that will guide you on the data/information for registering, this will go along a request for company verification documents. After submiting the filled template back to Indabuko Tech Crafts admin, they will enlist your company in the system after verifying your company. 
          Your company will take 24-48 hours to be visible in the system.`,
      },
      {
        question: "Is there a fee to list my business?",
        answer:
          "Business listings are free for the first three months after enlistment. Subscriptions then commences after the free trial period with either Bronze, Silver or Gold. Check the pricing section for details https://industrylines.netlify.app.",
      },
      {
        question: "How do I update my business information?",
        answer:
          "Submit a request to Indabuko Tech Crafts admin using their email, provide the details that you need updated, and they will make the updates. Updates are typically reflected within a few minutes.",
      },
    ],
  },
  quickjobs: {
    title: "Quick Jobs",
    description: "A platform for posting and finding quick, informal piece-work opportunities.",
    faqs: [
      {
        question: "What types of jobs can I post on Quick Jobs?",
        answer:
          "You can post any informal piece-work such as delivery tasks, handyman services, tutoring, data entry, cleaning, or any short-term work. Jobs should be completable within a few hours to a few days.",
      },
      {
        question: "How do I create a worker profile?",
        answer:
          "Go to 'My Profile' and select 'Create Worker Profile'. List your professional and non-professional skills, experience, hourly rate, and availability. Add a profile photo and description to attract more job offers.",
      },
      {
        question: "How do I apply for a Quick Job?",
        answer:
          "Browse available jobs, review the job details and requirements, and click 'Apply'. The job poster will review your profile and skills, then approve or decline your application.",
      },
      {
        question: "What is the approval process for job applications?",
        answer:
          "After you apply, the job poster has 24-48 hours to review your profile and skills. They will either approve your application or provide feedback. Approved workers can then communicate with the poster to finalize details.",
      },
      {
        question: "How are payments handled for completed jobs?",
        answer:
          "Payments are made between the two individuals that connected through the app. The Business Link app does not take any responsibility for payment exchange. Once a job is marked as taken, it ceases to appear in the Quick Jobs screen, but in the approved applicant(s).",
      },
    ],
  },
  forhire: {
    title: "For-Hires",
    description:
      "A dedicated platform for transport services, allowing vehicle owners to market their for-hire services.",
    faqs: [
      {
        question: "How do I list my transport service on For-Hires?",
        answer:
          "Navigate to the For-Hires section and click 'Post Vehicle'. Provide details about your vehicle(s), services offered (taxi, delivery, charter, etc.), rates, and availability. Include photos of your vehicle for better visibility.",
      },
      {
        question: "What information should I include in my For-Hires listing?",
        answer:
          "Include vehicle type, capacity, condition, insurance details, driver information, service areas, hourly/daily rates, and contact information. The more detailed your listing, the more likely you are to attract customers.",
      },
      {
        question: "How do customers find my For-Hires service?",
        answer:
          "Customers can search by service type, location, vehicle type, and availability. Your listing appears in search results based on relevance and rating. Maintaining good customer reviews improves your visibility.",
      },
      {
        question: "Can I update my rates and availability?",
        answer:
          "Yes, you can update your rates, availability, and service areas anytime from your dashboard. Changes take effect immediately and are visible to potential customers.",
      },
      {
        question: "How are disputes resolved if there's an issue with a booking?",
        answer:
          "Contact our Indabuko Tech Crafts admin team with details of the issue. We mediate between service providers and customers to ensure fair resolution. Review our dispute resolution policy for more details.",
      },
    ],
  },
  smartshopping: {
    title: "Smart Shopping",
    description:
      "An AI-powered shopping assistant that scans products and compares prices across stores.",
    faqs: [
      {
        question: "How do I use the Smart Shopping feature?",
        answer:
          "Open the Smart Shopping module, point your camera at a product barcode or image, and tap 'Scan'. The app uses AI to identify the product and displays prices from participating stores.",
      },
      {
        question: "How does the AI extract product information?",
        answer:
          "Our AI analyzes product images, barcodes, and packaging to identify the product name, brand, size, and specifications. This information is matched against our database to find comparable products and prices.",
      },
      {
        question: "Can I save products for later comparison?",
        answer:
          "Yes, tap the 'Save' button on any product to add it to your shopping list. You can compare prices of saved products across stores and set price alerts for items you're interested in.",
      },
      {
        question: "How accurate are the price comparisons?",
        answer:
          "Prices are updated regularly from partner stores. However, prices may vary due to promotions, stock levels, or regional differences. Always verify prices directly with stores before making purchases.",
      },
      {
        question: "Which stores are included in the price comparison?",
        answer:
          "We partner with major retailers and local stores in Eswatini. The list of participating stores is available in the app settings. More stores are added regularly.",
      },
    ],
  },
  financialplanning: {
    title: "Financial Planning",
    description:
      "A comprehensive platform displaying loans, insurance, and investment products with AI-powered guidance.",
    faqs: [
      {
        question: "What financial products are available in Financial Planning?",
        answer:
          "The module displays loans (personal, business, auto), insurance products (life, health, property), and investment options (savings, mutual funds, stocks) from multiple financial institutions.",
      },
      {
        question: "How does the AI provide financial advice?",
        answer:
          "The AI analyzes your financial profile, goals, and risk tolerance to recommend suitable products. It educates you about features, benefits, and risks associated with each product.",
      },
      {
        question: "Are the financial advisors qualified?",
        answer:
          "Our AI system is powered by financial data and best practices. For personalized advice, we recommend consulting with licensed financial advisors. The app provides educational content to help you make informed decisions.",
      },
      {
        question: "How do I compare different financial products?",
        answer:
          "Use the comparison tool to view side-by-side details of products including interest rates, fees, terms, and benefits. You can filter by product type, provider, or your specific needs.",
      },
      {
        question: "Can I apply for products directly through the app?",
        answer:
          "No, but you can contact the financial product directly through the app.",
      },
    ],
  },
  properties: {
    title: "Properties",
    description: "A marketplace for buying, selling, and renting residential and commercial properties.",
    faqs: [
      {
        question: "What types of properties can I list?",
        answer:
          "You can list houses, flats, apartments, land, fields, and commercial properties for sale or rent. Include property type, location, size, amenities, and asking price.",
      },
      {
        question: "How do I post a property listing?",
        answer:
          "Navigate to the Properties section, click 'Post Property', and fill in the property details. Add high-quality photos, description, and contact information. Your listing will be published after review.",
      },
      {
        question: "Can I edit or delete my property listing?",
        answer:
          "Yes, you can edit your listing anytime from your dashboard. To delete, select the property and choose 'Remove Listing'. Deleted listings cannot be recovered.",
      },
      {
        question: "How do I contact interested buyers or renters?",
        answer:
          "Interested parties can message you directly through the app. You'll receive notifications for inquiries. Respond promptly to increase chances of successful transactions.",
      },
      {
        question: "Are there any fees for posting properties?",
        answer:
          "Basic property listings are free. Premium listings with featured placement and enhanced visibility are available at competitive rates. Check the pricing section for details.",
      },
    ],
  },
  tenders: {
    title: "Tenders",
    description: "A platform for discovering and bidding on open government and private sector tenders.",
    faqs: [
      {
        question: "How do I find relevant tenders?",
        answer:
          "Use the search and filter options to find tenders by category, organization, deadline, or value. Set up alerts to be notified of new tenders matching your criteria.",
      },
      {
        question: "What information is provided for each tender?",
        answer:
          "Each tender listing includes the tender title, description, requirements, deadline, submission guidelines, contact information, and evaluation criteria. Download tender documents for detailed specifications.",
      },
      {
        question: "How do I submit a tender bid?",
        answer:
          "Review the tender requirements carefully, prepare your proposal, and submit through the app before the deadline. Ensure all required documents are included and properly formatted.",
      },
      {
        question: "Can I track the status of my submitted tenders?",
        answer:
          "Yes, you can view the status of all your submissions from your dashboard. Statuses include 'Submitted', 'Under Review', 'Shortlisted', 'Awarded', or 'Unsuccessful'.",
      },
      {
        question: "What happens after I submit a tender?",
        answer:
          "Your submission is reviewed by the tender issuer according to their evaluation criteria. You'll be notified of the outcome via email and in-app notifications. Contact details for clarifications are provided in the tender document.",
      },
    ],
  },
  vacancies: {
    title: "Vacancies",
    description: "A job board for discovering and applying to professional employment opportunities.",
    faqs: [
      {
        question: "How do I search for job vacancies?",
        answer:
          "Use the search bar and filters to find jobs by title, company, location, industry, or experience level. Save job listings to your favorites for easy access later.",
      },
      {
        question: "How do I apply for a job vacancy?",
        answer:
          "Click on a job listing, review the requirements and responsibilities, and click 'Apply'. You can upload your resume and cover letter directly through the app.",
      },
      {
        question: "Can I set up job alerts?",
        answer:
          "Yes, create custom job alerts based on your preferences. You'll receive notifications whenever new vacancies matching your criteria are posted.",
      },
      {
        question: "How do I track my applications?",
        answer:
          "View all your applications from your dashboard. Track the status of each application: 'Applied', 'Under Review', 'Interview Scheduled', 'Offer Extended', or 'Rejected'.",
      },
      {
        question: "What should I include in my application?",
        answer:
          "Include a complete resume, professional cover letter, and any certifications or portfolios requested. Tailor your application to the specific job requirements for better chances of success.",
      },
    ],
  },
};

const sections = [
  { id: "help", label: "Help & Support" },
  { id: "privacy", label: "Privacy Policy" },
  { id: "terms", label: "Terms of Service" },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("help");
  const [expandedFAQs, setExpandedFAQs] = useState<Record<string, boolean>>({});

  const toggleFAQ = (key: string) => {
    setExpandedFAQs((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const renderHelpSupport = () => (
    <div className="space-y-12">
      <div className="prose prose-sm max-w-none">
        <h2 className="text-3xl font-bold text-foreground mb-4">Help & Support</h2>
        <p className="text-muted-foreground text-lg mb-8">
          Welcome to Business Link Support. Below you'll find comprehensive help information for each
          module of our application. Click on any question to expand the answer.
        </p>
      </div>

      {Object.entries(modules).map(([key, module]) => (
        <div key={key} className="bg-card rounded-lg border border-border p-6 shadow-sm">
          <h3 className="text-2xl font-semibold text-foreground mb-2">{module.title}</h3>
          <p className="text-muted-foreground mb-6">{module.description}</p>

          <div className="space-y-3">
            {module.faqs.map((faq, idx) => {
              const faqKey = `${key}-${idx}`;
              const isExpanded = expandedFAQs[faqKey];

              return (
                <div
                  key={faqKey}
                  className="border border-border rounded-md overflow-hidden hover:bg-muted/50 transition-colors"
                >
                  <button
                    onClick={() => toggleFAQ(faqKey)}
                    className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-muted/30 transition-colors"
                  >
                    <span className="font-medium text-foreground">{faq.question}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-4 py-3 bg-muted/30 border-t border-border">
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  const renderPrivacyPolicy = () => (
    <div className="prose prose-sm max-w-none space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-4">Privacy Policy</h2>
        <p className="text-muted-foreground text-sm">Last Updated: February 2026</p>
      </div>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">1. Introduction</h3>
        <p className="text-muted-foreground">
          Business Link we, are committed to protecting your privacy. This Privacy
          Policy explains how we collect, use, disclose, and safeguard your information when you use
          our mobile application and related services.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">2. Information We Collect</h3>
        <p className="text-muted-foreground mb-3">We collect information in the following ways:</p>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>
            <strong>Account Information:</strong> Name, email, phone number, address, and payment
            details
          </li>
          <li>
            <strong>Profile Information:</strong> Skills, experience, qualifications, and preferences
            (for Quick Jobs and Vacancies modules)
          </li>
          <li>
            <strong>Transaction Data:</strong> Job postings, applications, purchases, and payment
            history
          </li>
          <li>
            <strong>Device Information:</strong> Device type, operating system, unique identifiers,
            and mobile network information
          </li>
          <li>
            <strong>Usage Data:</strong> Pages visited, features used, search queries, and time spent
            on the app
          </li>
          <li>
            <strong>Camera/Photo Data:</strong> Images captured through the Smart Shopping module for
            product scanning
          </li>
          <li>
            <strong>Location Data:</strong> Approximate location for service recommendations (with
            your permission)
          </li>
        </ul>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">3. How We Use Your Information</h3>
        <p className="text-muted-foreground mb-3">We use collected information for:</p>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Providing and improving our services</li>
          <li>Processing transactions and payments</li>
          <li>Sending service updates and support notifications</li>
          <li>Personalizing your experience with relevant recommendations</li>
          <li>Conducting research and analytics to improve functionality</li>
          <li>Detecting and preventing fraud and security issues</li>
          <li>Complying with legal obligations</li>
        </ul>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">4. Data Security</h3>
        <p className="text-muted-foreground">
          We implement industry-standard security measures to protect your personal information,
          including encryption, secure servers, and access controls. However, no method of
          transmission over the internet is 100% secure. While we strive to protect your data, we
          cannot guarantee absolute security.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">5. Sharing Your Information</h3>
        <p className="text-muted-foreground mb-3">We may share your information with:</p>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>
            <strong>Service Providers:</strong> Third parties who assist in operating our app and
            conducting our business
          </li>
          <li>
            <strong>Other Users:</strong> Limited information shared as necessary for transactions
            (e.g., job posters see worker profiles)
          </li>
          <li>
            <strong>Financial Institutions:</strong> Payment processors and banks for transaction
            processing
          </li>
          <li>
            <strong>Legal Authorities:</strong> When required by law or to protect our rights
          </li>
        </ul>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">6. Your Privacy Rights</h3>
        <p className="text-muted-foreground mb-3">You have the right to:</p>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Access your personal data</li>
          <li>Correct inaccurate information</li>
          <li>Request deletion of your data</li>
          <li>Opt-out of marketing communications</li>
          <li>Withdraw consent for data processing</li>
        </ul>
        <p className="text-muted-foreground mt-3">
          To exercise these rights, contact us at indabukocalculus@gmail.com
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">7. Cookies and Tracking</h3>
        <p className="text-muted-foreground">
          We use cookies and similar tracking technologies to enhance your experience. You can
          control cookie settings through your device or browser preferences. Disabling cookies may
          affect app functionality.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">8. Data Retention</h3>
        <p className="text-muted-foreground">
          We retain your personal data for as long as necessary to provide our services and fulfill
          the purposes outlined in this policy. You can request data deletion anytime, subject to
          legal retention requirements.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">9. Children's Privacy</h3>
        <p className="text-muted-foreground">
          Business Link is not intended for users under 18 years old. We do not knowingly collect
          personal information from children. If we become aware of such collection, we will delete
          it immediately.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">10. Changes to This Policy</h3>
        <p className="text-muted-foreground">
          We may update this Privacy Policy periodically. We will notify you of significant changes
          via email or in-app notification. Your continued use of the app constitutes acceptance of
          the updated policy.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">11. Contact Us</h3>
        <p className="text-muted-foreground">
          For privacy concerns or questions, please contact us at:
        </p>
        <div className="mt-3 p-4 bg-muted rounded-md">
          <p className="text-muted-foreground">
            <strong>Email:</strong> indabukocalculus@gmail.com
            <br />
            <strong>Address:</strong> RSTP Phocweni, Manzini, Eswatini
            <br />
            <strong>Phone:</strong> +268 7695 7019
          </p>
        </div>
      </section>
    </div>
  );

  const renderTermsOfService = () => (
    <div className="prose prose-sm max-w-none space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-4">Terms of Service</h2>
        <p className="text-muted-foreground text-sm">Last Updated: February 2026</p>
      </div>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">1. Acceptance of Terms</h3>
        <p className="text-muted-foreground">
          By downloading and using the Business Link application, you agree to be bound by these
          Terms of Service. If you do not agree to these terms, you may not use the app.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">2. User Eligibility</h3>
        <p className="text-muted-foreground">
          You must be at least 18 years old to use Business Link. By using the app, you represent
          and warrant that you meet this requirement and have the legal authority to enter into this
          agreement.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">3. Account Registration</h3>
        <p className="text-muted-foreground mb-3">
          You are responsible for maintaining the confidentiality of your account credentials. You
          agree to:
        </p>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Provide accurate and complete information during registration</li>
          <li>Update your information to keep it current</li>
          <li>Notify us immediately of unauthorized account access</li>
          <li>Accept responsibility for all activities under your account</li>
        </ul>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">4. User Conduct</h3>
        <p className="text-muted-foreground mb-3">You agree not to:</p>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Post false, misleading, or fraudulent information</li>
          <li>Engage in harassment, abuse, or discrimination</li>
          <li>Violate intellectual property rights</li>
          <li>Attempt to hack or compromise app security</li>
          <li>Use the app for illegal activities</li>
          <li>Spam or send unsolicited messages</li>
          <li>Manipulate ratings or reviews</li>
        </ul>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">5. Module-Specific Terms</h3>

        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-foreground mb-2">5.1 Telephone Directory</h4>
            <p className="text-muted-foreground">
              Business listings must be accurate and current. We reserve the right to remove listings
              that contain false information or violate these terms. Listing owners are responsible
              for maintaining their information.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-2">5.2 Quick Jobs</h4>
            <p className="text-muted-foreground mb-2">
              Job posters and workers agree to conduct transactions in good faith. Payment disputes
              will be mediated by Business Link. Failure to complete agreed-upon work may result in
              account suspension.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-2">5.3 For-Hires</h4>
            <p className="text-muted-foreground">
              Service providers must maintain valid insurance and comply with local transportation
              regulations. Customers rely on accurate service descriptions and vehicle information.
              Misrepresentation may result in account termination.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-2">5.4 Smart Shopping</h4>
            <p className="text-muted-foreground">
              Price information is provided for reference only. Actual prices may vary. We are not
              responsible for price discrepancies or product availability at specific stores.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-2">5.5 Financial Planning</h4>
            <p className="text-muted-foreground">
              Information provided is educational only and not financial advice. Consult licensed
              financial advisors before making investment decisions. Business Link is not liable for
              financial losses resulting from app usage.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-2">5.6 Properties</h4>
            <p className="text-muted-foreground">
              Property listings must be accurate and legal. Landlords and sellers are responsible for
              compliance with local housing laws. Business Link does not guarantee transaction
              completion.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-2">5.7 Tenders</h4>
            <p className="text-muted-foreground">
              Tender information is provided by issuing organizations. Business Link is not
              responsible for tender accuracy or fairness. Bidders must comply with tender
              requirements and deadlines.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-2">5.8 Vacancies</h4>
            <p className="text-muted-foreground">
              Job listings are provided by employers. Business Link does not verify employer
              legitimacy. Applicants should research employers independently before applying.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">6. Payment Terms</h3>
        <p className="text-muted-foreground mb-3">
          Payments through Business Link are processed securely. By making a payment, you authorize
          us to charge your payment method. Refund policies vary by module and transaction type.
        </p>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Premium listings: Non-refundable after purchase</li>
          <li>Job payments: Refundable if job is not completed as agreed</li>
          <li>Disputed transactions: Reviewed and mediated by Business Link</li>
        </ul>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">7. Intellectual Property</h3>
        <p className="text-muted-foreground">
          All content, features, and functionality of Business Link are owned by us or our licensors.
          You may not reproduce, distribute, or transmit any content without permission. User-generated
          content remains your property, but you grant us a license to use it for app operations.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">8. Limitation of Liability</h3>
        <p className="text-muted-foreground">
          To the maximum extent permitted by law, Business Link is not liable for indirect,
          incidental, special, or consequential damages arising from app usage. Our total liability
          is limited to the amount you paid for premium services in the past 12 months.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">9. Disclaimer of Warranties</h3>
        <p className="text-muted-foreground">
          Business Link is provided "as is" without warranties of any kind. We do not warrant that
          the app will be uninterrupted, error-free, or free from viruses. Use at your own risk.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">10. Indemnification</h3>
        <p className="text-muted-foreground">
          You agree to indemnify and hold harmless Business Link from any claims, damages, or costs
          arising from your violation of these terms or misuse of the app.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">11. Account Suspension and Termination</h3>
        <p className="text-muted-foreground mb-3">
          We reserve the right to suspend or terminate your account if you:
        </p>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>Violate these terms</li>
          <li>Engage in fraudulent or illegal activity</li>
          <li>Repeatedly breach agreements with other users</li>
          <li>Fail to pay outstanding balances</li>
        </ul>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">12. Dispute Resolution</h3>
        <p className="text-muted-foreground">
          Disputes between users or between users and Business Link will be resolved through our
          in-app mediation process. If unresolved, disputes may be escalated to arbitration or legal
          proceedings as permitted by law.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">13. Changes to Terms</h3>
        <p className="text-muted-foreground">
          We may modify these terms at any time. Continued use of the app after changes constitutes
          acceptance. We will notify users of material changes via email or in-app notification.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">14. Governing Law</h3>
        <p className="text-muted-foreground">
          These terms are governed by the laws of Eswatini. Any legal action or proceeding shall be
          conducted in the courts of Eswatini.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold text-foreground mb-3">15. Contact Information</h3>
        <p className="text-muted-foreground">
          For questions about these terms, please contact:
        </p>
        <div className="mt-3 p-4 bg-muted rounded-md">
          <p className="text-muted-foreground">
            <strong>Email:</strong> indabukocalculus@gmail.com
            <br />
            <strong>Address:</strong> RSTP Phocweni, Manzini, Eswatini
            <br />
            <strong>Phone:</strong> +268 7695 7019
          </p>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Business Link</h1>
              <p className="text-muted-foreground text-sm">Help, Privacy & Legal</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`px-4 py-2 rounded-md font-medium whitespace-nowrap transition-colors ${activeSection === section.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-6xl mx-auto px-4 py-12">
        {activeSection === "help" && renderHelpSupport()}
        {activeSection === "privacy" && renderPrivacyPolicy()}
        {activeSection === "terms" && renderTermsOfService()}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="container max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-semibold text-foreground mb-3">Business Link</h3>
              <p className="text-muted-foreground text-sm">
                Your all-in-one platform for business services, employment, and smart shopping in
                Eswatini.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    onClick={() => setActiveSection("help")}
                    className="text-primary hover:underline"
                  >
                    Help & Support
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveSection("privacy")}
                    className="text-primary hover:underline"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveSection("terms")}
                    className="text-primary hover:underline"
                  >
                    Terms of Service
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-3">Contact</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Email: indabukocalculus@gmail.com</li>
                <li>Phone: +268 7695 7019</li>
                <li>Location: RSTP Phocweni, Manzini, Eswatini</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <p className="text-center text-muted-foreground text-sm">
              © 2026 Indabuko Tech Crafts. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
