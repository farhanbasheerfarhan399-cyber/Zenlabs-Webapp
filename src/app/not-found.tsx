import Link from "next/link";
import { Layout } from "@/components/layout/Layout";

export default function NotFound() {
  return (
    <Layout>
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 text-6xl font-bold text-highlight">404</h1>
          <p className="mb-8 text-xl text-muted-foreground">Oops! The page you're looking for doesn't exist.</p>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-highlight px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-highlight/90"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </Layout>
  );
}
