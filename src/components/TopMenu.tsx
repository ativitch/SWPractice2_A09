import Image from "next/image";
import Link from "next/link";
import TopMenuItem from "./TopMenuItem";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";

export default async function TopMenu() {
  const session = await getServerSession(authOptions);

  return (
    <div className="flex h-14 w-full items-center justify-between bg-white px-6 shadow-sm">
      <div>
        {session ? (
          <Link
            href="/api/auth/signout"
            className="px-3 py-2 text-sm font-medium text-gray-900"
          >
            Sign-Out
          </Link>
        ) : (
          <Link
            href="/api/auth/signin"
            className="px-3 py-2 text-sm font-semibold text-amber-900 hover:text-amber-700"
          >
            Sign-In
          </Link>
        )}
      </div>

      <div className="flex items-center gap-4">
        <TopMenuItem title="Booking" pageRef="/booking" />
        <Image
          src="/img/logo.png"
          alt="logo"
          width={32}
          height={32}
          className="rounded-full"
        />
      </div>
    </div>
  );
}