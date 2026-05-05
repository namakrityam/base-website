import { useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound = () => {
  useEffect(() => {
    document.title = "404 - Page Not Found | NAMA Krityam";
  }, []);
  return (
    <PageLayout>
      <section className="pt-48 pb-32 flex flex-col items-center justify-center text-center min-h-[80vh]">
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.5 }}
           className="container-page"
        >
           <h1 className="text-[120px] md:text-[180px] font-display font-bold leading-none mb-6 text-white tracking-tighter">404</h1>
           <h2 className="text-3xl font-semibold mb-6">Page not found</h2>
           <p className="text-gray-400 mb-10 max-w-md mx-auto text-lg">The page you are looking for doesn't exist or has been moved to another universe.</p>
           <Link to="/" className="inline-block bg-white text-black font-semibold rounded-full px-8 py-3 hover:bg-gray-200 transition-colors">
              Return Home
           </Link>
        </motion.div>
      </section>
    </PageLayout>
  );
};

export default NotFound;
