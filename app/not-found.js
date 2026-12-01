// 404 page: friendly not-found screen with a way back home.
// Route: app/not-found.js

import { NotFoundVisual } from "@/components/NotFoundVisual";

export const metadata = {
  title: "Page Not Found | SohailWorks",
  description:
    "This page went missing. Head back home or book a call with SohailWorks.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-5 py-20 sm:py-24">
      <NotFoundVisual />
    </main>
  );
}
