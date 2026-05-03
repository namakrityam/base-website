// File: NotFound.tsx
// Purpose: 404 fallback route.
import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/common/Button";

const NotFound = () => (
  <PageLayout>
    <section className="section">
      <div className="container-page max-w-xl text-center">
        <span className="eyebrow mb-5">404</span>
        <h1 className="font-display text-5xl md:text-6xl">Page not found</h1>
        <p className="mt-4 text-muted-foreground">The page you're looking for doesn't exist or has moved.</p>
        <Button asChild className="mt-8"><Link to="/">Back home</Link></Button>
      </div>
    </section>
  </PageLayout>
);

export default NotFound;
