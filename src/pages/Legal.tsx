import { useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const Legal = () => {
  const location = useLocation();
  const isPrivacy = location.pathname.includes('privacy');
  const title = isPrivacy ? "Privacy Policy" : "Terms & Conditions";

  useEffect(() => {
    document.title = `${title} | NAMA Krityam Legal`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", `Read the ${title} for NAMA Krityam. We are committed to transparency and data integrity.`);
    }
  }, [title]);

  return (
    <PageLayout>
      <section className="pt-32 pb-20">
        <div className="container-page max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="prose prose-invert prose-p:text-gray-400 prose-headings:text-white prose-a:text-white max-w-none"
          >
            <h1 className="text-4xl md:text-5xl font-display font-semibold mb-8">{title}</h1>
            <p className="text-sm text-gray-500 mb-12">Last updated: May 3, 2026</p>
            
            <div className="space-y-8 text-gray-300">
               <div>
                  <h3 className="text-2xl font-semibold mb-4 text-white">1. Introduction</h3>
                  <p className="leading-relaxed">Welcome to NAMA Krityam. We respect your privacy and are committed to protecting your personal data. This policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>
               </div>
               
               <div>
                  <h3 className="text-2xl font-semibold mb-4 text-white">2. The data we collect about you</h3>
                  <p className="leading-relaxed">Personal data, or personal information, means any information about an individual from which that person can be identified. It does not include data where the identity has been removed (anonymous data). We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows: Identity Data, Contact Data, Technical Data, Usage Data, and Profile Data.</p>
               </div>
               
               <div>
                  <h3 className="text-2xl font-semibold mb-4 text-white">3. How we use your personal data</h3>
                  <p className="leading-relaxed">We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances: Where we need to perform the contract we are about to enter into or have entered into with you. Where it is necessary for our legitimate interests and your interests and fundamental rights do not override those interests. Where we need to comply with a legal obligation.</p>
               </div>

               <div>
                  <h3 className="text-2xl font-semibold mb-4 text-white">4. Data security</h3>
                  <p className="leading-relaxed">We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.</p>
               </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Legal;
