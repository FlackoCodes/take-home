"use client";

import { useRouter } from "next/navigation";

export default function NotFoundPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <h1 className="text-6xl font-bold text-gray-800 animate-pulse">404</h1>
      <h2 className="mt-2 text-2xl font-semibold text-gray-700">
        Page Not Found
      </h2>
      <p className="mt-2 text-gray-500 text-center max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <button
        onClick={() => router.push("/")}
        className="mt-6 bg-blue-600 text-white px-5 py-3 rounded-md hover:bg-blue-700 transition-colors"
      >
        Go Back
      </button>
    </div>
  );
}
