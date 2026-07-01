import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 pt-[72px] lg:pt-[108px] text-center">
        <span className="font-heading text-8xl font-extrabold text-primary-600">404</span>
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
          Page Not Found
        </h1>
        <p className="max-w-md text-secondary-600 dark:text-secondary-300">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/">
          <Button size="lg">Back to Home</Button>
        </Link>
      </main>
      <Footer />
    </>
  );
}
