import { useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";

const sections = [
  {
    title: "1. Agreement to Terms",
    body: `By accessing or using the NAMA Krityam platform, you confirm that you are at least 13 years of age, have read and understood these Terms, and agree to be bound by them. If you are using the platform on behalf of an organization, you represent that you have the authority to bind that organization to these Terms.`,
  },
  {
    title: "2. Use of the Platform",
    body: `NAMA Krityam grants you a limited, non-exclusive, non-transferable, and revocable license to access and use our platform solely for your personal, non-commercial educational purposes. You agree not to:
• Copy, modify, or distribute any content from the platform without permission
• Use the platform for any unlawful or unauthorized purpose
• Attempt to gain unauthorized access to any part of the platform
• Transmit any viruses, malware, or other harmful code
• Engage in any conduct that restricts or inhibits another user's enjoyment of the platform`,
  },
  {
    title: "3. Accounts and Registration",
    body: `When you create an account with NAMA Krityam, you must provide accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately at support@namakrityam.com if you suspect any unauthorized use of your account.`,
  },
  {
    title: "4. Course Enrollment and Access",
    body: `Upon successful payment (where applicable), you are granted access to the specific course or program you enrolled in. Course content is provided for your individual learning only. You may not share access credentials, reproduce, or redistribute course materials in any form. Access to course content may be time-limited as specified at the time of enrollment.`,
  },
  {
    title: "5. Intellectual Property",
    body: `All content on the NAMA Krityam platform — including courses, videos, articles, code examples, assessments, and design — is the intellectual property of NAMA Krityam or its instructors and is protected by applicable copyright, trademark, and intellectual property laws. You may not reproduce, republish, or commercially exploit any content without express written permission.`,
  },
  {
    title: "6. User-Generated Content",
    body: `If you submit any content to our platform (e.g. forum posts, project submissions, comments), you grant NAMA Krityam a non-exclusive, royalty-free, worldwide license to use, display, and distribute that content in connection with the platform. You represent that you own or have the rights to submit such content and that it does not infringe any third-party rights.`,
  },
  {
    title: "7. Disclaimer of Warranties",
    body: `The NAMA Krityam platform is provided on an "as is" and "as available" basis without warranties of any kind, either express or implied. We do not warrant that the platform will be uninterrupted, error-free, or completely secure. We disclaim all warranties, including implied warranties of merchantability, fitness for a particular purpose, and non-infringement.`,
  },
  {
    title: "8. Limitation of Liability",
    body: `To the maximum extent permitted by law, NAMA Krityam and its officers, directors, employees, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your access to or use of (or inability to access or use) the platform, even if we have been advised of the possibility of such damages.`,
  },
  {
    title: "9. Termination",
    body: `We reserve the right to suspend or terminate your account at our sole discretion if we believe you have violated these Terms or engaged in any conduct harmful to the platform, other users, or NAMA Krityam. Upon termination, your right to access the platform immediately ceases. You may request account deletion at any time by contacting support@namakrityam.com.`,
  },
  {
    title: "10. Changes to These Terms",
    body: `We may update these Terms from time to time. We will notify you of significant changes by posting the new Terms on this page and updating the "Last updated" date above. Your continued use of the platform after any changes constitutes acceptance of the new Terms.`,
  },
  {
    title: "11. Contact",
    body: `If you have any questions about these Terms, please contact us at:

NAMA Krityam
Email: legal@namakrityam.com
Website: www.namakrityam.com`,
  },
];

const Terms = () => {
  useEffect(() => {
    document.title = "Terms & Conditions | NAMA Krityam Engineering Protocol";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Review the Terms and Conditions for using NAMA Krityam's software laboratory and educational platform.");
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
              <h1 className="text-4xl md:text-5xl font-display font-semibold mb-4">Terms &amp; Conditions</h1>
              <p className="text-gray-500 text-sm">Last updated: May 3, 2026</p>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed mb-12 pb-12 border-b border-gray-800">
              Please read these Terms and Conditions carefully before using the NAMA Krityam platform. By accessing or using our services, you agree to be bound by these terms.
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

export default Terms;
