import Link from "next/link";
const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-between gap-2 rounded border-2 border-border p-4">
      <p>There is no valid pokemon here</p>
      <Link
        className="w-30 rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
        href="/"
      >
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
