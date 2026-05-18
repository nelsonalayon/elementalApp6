import Image from "next/image";
import Link from "next/link";

const apartmentData = [
  { id: 1, name: "Apartment A", location: "Downtown", price: "$1200/mo" },
  { id: 2, name: "Apartment B", location: "Uptown", price: "$1500/mo" },
  { id: 3, name: "Apartment C", location: "Suburbs", price: "$1000/mo" },
];


export default function Sidenav() {
  return (
    <div className="flex flex-col w-64 h-screen bg-zinc-50 dark:bg-black">      
    <div className="p-4">
      <Image
        src="/elemental.png"
        alt="Elemental"
        width={160}
        height={48}
        priority
      />
    </div>
        <nav className="flex flex-col p-4">
            <h2 className="text-lg font-bold mb-4">Apartments</h2>
            {apartmentData.map((apartment) => (
                <Link
                    key={apartment.id}
                    href="#"
                    className="block px-4 py-2 rounded hover:bg-zinc-200 dark:hover:bg-gray-700"
                >   
                    {apartment.name} - {apartment.location} - {apartment.price}
                </Link>
            ))}
        </nav>
    </div>
  );
}   