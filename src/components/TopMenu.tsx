import Link from "next/link";
import TopMenuItem from "./TopMenuItem";

export default function TopMenu() {
  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-white shadow-sm">
      <Link href="/" className="text-xl font-bold text-gray-800">
        VenueExplorer
      </Link>
      <div className="flex items-center gap-4">
        <TopMenuItem title="Booking" pageRef="/booking" />
        <TopMenuItem title="Sign-In" pageRef="/api/auth/signin" />
        <TopMenuItem title="My Booking" pageRef="/mybooking" />
      </div>
    </nav>
  );
}
