import { useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";

const sections = [
  {
    title: "1. Information We Collect",
    body: `We collect information you provide directly to us, such as when you create an account, enroll in a course, or contact us for support. This may include your name, email address, billing information, and any other details you choose to provide.

We also automatically collect certain information when you use our platform, including your IP address, browser type, operating system, referring URLs, device information, and usage data such as pages visited, features used, and time spent on the platform.`,
  },
  {
    title: "2. How We Use Your Information",
    body: `We use the information we collect to:
• Provide, maintain, and improve our educational services
• Process transactions and send related information
• Send technical notices, updates, and support messages
• Respond to your comments and questions
• Monitor and analyze trends, usage, and activities on the platform
• Detect, investigate, and prevent fraudulent or illegal activities
• Personalize and improve your experience on the platform`,
  },
  {
    title: "3. Sharing of Information",
    body: `We do not sell, trade, or rent your personal information to third parties. We may share your information in the following limited circumstances:
• With service providers who assist us in operating the platform (e.g. payment processors, email providers)
• If required by law, such as to comply with a subpoena or similar legal process
• If we believe disclosure is necessary to protect the rights, property, or safety of NAMA Krityam, our users, or the public
• In connection with a merger, acquisition, or sale of assets, with appropriate confidentiality protections in place`,
  },
  {
    title: "4. Data Retention",
    body: `We retain your personal data for as long as your account is active or as needed to provide you services. If you wish to cancel your account or request that we no longer use your information, please contact us at privacy@namakrityam.com. We will retain and use your information as necessary to comply with our legal obligations, resolve disputes, and enforce our agreements.`,
  },
  {
    title: "5. Security",
    body: `We take the security of your personal information seriously. We implement industry-standard measures including SSL encryption, secure servers, and regular security audits to protect your data against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.`,
  },
  {
    title: "6. Cookies",
    body: `We use cookies and similar tracking technologies to track activity on our platform and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our service. We use cookies to improve site functionality, analyze usage, and personalize your experience.`,
  },
  {
    title: "7. Your Rights",
    body: `You have the right to access, update, or delete your personal information at any time by logging into your account settings or contacting us directly. If you are located in the European Economic Area, you have additional rights under the GDPR, including the right to data portability and the right to object to certain processing activities. To exercise any of these rights, contact us at privacy@namakrityam.com.`,
  },
  {
    title: "8. Contact Us",
    body: `If you have any questions about this Privacy Policy, please contact us at:

NAMA Krityam
Email: privacy@namakrityam.com
Website: www.namakrityam.com`,
  },
];

const Privacy = () => {
  useEffect(() => {
    document.title = "Privacy Policy | NAMA Krityam Data Integrity";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Learn how NAMA Krityam collects, uses, and safeguards your data through our comprehensive Privacy Policy.");
    }
  }, []);

  return (
    <PageLayout>
      <section className="pt-32 pb-20">
        <div className="container-page max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4 block">Legal</span>
              <h1 className="text-4xl md:text-5xl font-display font-semibold mb-4">Privacy Policy</h1>
              <p className="text-gray-500 text-sm">Last updated: May 3, 2026</p>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed mb-12 pb-12 border-b border-gray-800">
              At NAMA Krityam, your privacy is fundamental to everything we do. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our educational platform.
            </p>

            <div className="space-y-12">
              {sections.map((section, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <h2 className="text-xl font-semibold mb-4 text-white">{section.title}</h2>
                  <div className="text-gray-400 leading-relaxed whitespace-pre-line">{section.body}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Privacy;
