export default function PageContainer({ className = "", children }) {
  return (
    <div className={`max-w-440 w-full px-5 py-4 mx-5 ${className}`}>
      {children}
    </div>
  );
}
