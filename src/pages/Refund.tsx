import { useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";

const sections = [
  {
    title: "1. Overview",
    body: `This Refund Policy applies to all purchases made on the NAMA Krityam platform, including individual courses, program bundles, and subscription plans. We are committed to ensuring you have a positive learning experience, and we offer refunds in accordance with the conditions described below.`,
  },
  {
    title: "2. 7-Day Money-Back Guarantee",
    body: `We offer a 7-day money-back guarantee on all individual course purchases and new subscription plans. If you are not satisfied with your purchase for any reason, you may request a full refund within 7 days of your original payment date, provided that:
• You have not completed more than 20% of the course content
• You have not downloaded any course materials or certificates
• Your account is in good standing and has not violated our Terms of Service

To request a refund, contact us at refunds@namakrityam.com with your order details.`,
  },
  {
    title: "3. Non-Refundable Situations",
    body: `Refunds will not be issued in the following circumstances:
• More than 7 days have passed since your original purchase date
• You have completed more than 20% of the course or program
• The refund request is for a course purchased during a promotional or discounted sale (unless otherwise stated)
• The account has been found in violation of our Terms of Service
• Refund requests made after a certificate of completion has been issued
• Partially used subscription periods (monthly or annual)`,
  },
  {
    title: "4. Subscription Cancellations",
    body: `You may cancel your subscription at any time from your account settings. Upon cancellation:
• Your access to the platform will continue until the end of your current billing period
• You will not be charged for subsequent billing periods
• No partial refunds will be issued for unused days remaining in your current billing cycle

If you believe you were charged in error after cancellation, contact support@namakrityam.com immediately.`,
  },
  {
    title: "5. Duplicate Charges",
    body: `If you have been charged more than once for the same course or subscription, please contact us immediately at billing@namakrityam.com. We will investigate and, if confirmed, issue a full refund for the duplicate charge within 5–7 business days.`,
  },
  {
    title: "6. How Refunds Are Processed",
    body: `Approved refunds are returned to the original payment method used at the time of purchase. Processing times vary by payment provider:
• Credit / Debit Card: 5–10 business days
• UPI / Net Banking: 3–5 business days
• Wallets (e.g. Paytm): 1–3 business days

NAMA Krityam is not responsible for delays caused by your bank or payment provider.`,
  },
  {
    title: "7. How to Request a Refund",
    body: `To request a refund, please send an email to refunds@namakrityam.com with the following information:
• Your registered email address
• Your order ID or payment confirmation
• The course or plan you are requesting a refund for
• A brief reason for your request (optional but appreciated)

We will review and respond to your request within 2 business days.`,
  },
  {
    title: "8. Changes to This Policy",
    body: `NAMA Krityam reserves the right to update this Refund Policy at any time. Changes will be posted on this page with an updated revision date. Continued use of the platform after changes are posted constitutes your acceptance of the revised policy.`,
  },
  {
    title: "9. Contact",
    body: `For any questions regarding this Refund Policy, please contact us:

Email: refunds@namakrityam.com
Support: support@namakrityam.com
Website: www.namakrityam.com`,
  },
];

const Refund = () => {
  useEffect(() => {
    document.title = "Refund Policy | NAMA Krityam Financial Transparency";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Review NAMA Krityam's refund policy, including our 7-day money-back guarantee and subscription cancellation terms.");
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
              <h1 className="text-4xl md:text-5xl font-display font-semibold mb-4">Refund Policy</h1>
              <p className="text-gray-500 text-sm">Last updated: May 3, 2026</p>
            </div>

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

export default Refund;
