import Image from "next/image";
import Header from "../components/Header";

export default function VideoDoorPhones() {
  return (
    <div className="font-sans">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-3xl font-bold mb-4">Video Door Phones</h1>
        <p className="text-gray-700 mb-6">Install video door phone systems to screen visitors and improve access control. Our solutions include intercoms, door release and integration with CCTV.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div>
            <h3 className="font-semibold mb-2">Capabilities</h3>
            <ul className="list-disc pl-5 text-gray-700 mb-4">
              <li>Two-way audio and video</li>
              <li>Remote door release</li>
              <li>Integration with phone and mobile apps</li>
              <li>Weatherproof outdoor units</li>
            </ul>
            <p className="text-gray-700">We recommend units based on your door type and network infrastructure, and ensure secure mounting and cabling.</p>
          </div>

          <div className="rounded overflow-hidden shadow-lg">
            <Image src="/images/slider3.jpg" alt="Video Door Phone" width={800} height={520} className="w-full h-auto object-cover" />
          </div>
        </div>
      </main>
    </div>
  );
}
