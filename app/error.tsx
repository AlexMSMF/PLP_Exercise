"use client"; // Next.js requires error pages to be Client Components.

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorPage({ retry }: ErrorPageProps) {
  return (
    <main
      role="alert"
      className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center font-sans"
    >
      <h2 className="text-2xl font-semibold">We couldn&apos;t load this page</h2>
      <p>Something went wrong on our side. Please try again in a moment.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="cursor-pointer rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white hover:bg-indigo-800"
      >
        Try again
      </button>
    </main>
  );
}
