export default function GreenUnderLineText({ children }) {
  return (
    <h2 className="text-xl font-bold font-gray-1 pb-2 border-b-2 border-brand-green inline-block">
      {children}
    </h2>
  );
}
