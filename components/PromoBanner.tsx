type PromoBannerProps = {
  title: string;
  text: string;
};

export function PromoBanner({ title, text }: PromoBannerProps) {
  return (
    <div className="rounded-lg bg-indigo-700 px-6 py-10 text-center text-white">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-2">{text}</p>
    </div>
  );
}
