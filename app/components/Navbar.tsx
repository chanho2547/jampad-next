import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="bg-gray-800 text-white p-4">
      <nav className="flex justify-center items-center">
        <div className="flex items-center justify-center">
          <Link href="/">
            <Image src="/jampad-logo.png" alt="logo" width={60} height={60} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
