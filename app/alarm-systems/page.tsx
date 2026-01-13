import Image from "next/image";
import Header from "../components/Header";

export default function AlarmSystems() {
  return (
    <div className="font-sans">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-3xl font-bold mb-4">Alarm Systems</h1>
        <p className="text-gray-700 mb-6">Protect your property with intrusion detection and motion sensors tailored to your site. We supply and install wired and wireless alarm systems with professional monitoring options.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div>
            <h3 className="font-semibold mb-2">Features</h3>
            <ul className="list-disc pl-5 text-gray-700 mb-4">
              <li>Door/window contact sensors</li>
              <li>Motion detectors and pet-immune sensors</li>
              <li>Smart alarm panels with app notifications</li>
              <li>24/7 monitoring integration</li>
            </ul>
            <p className="text-gray-700">We configure alarm zones, sensitivity, and notification rules so false alarms are minimized while coverage remains effective.</p>
          </div>

          <div className="rounded overflow-hidden shadow-lg">
            <Image src="/images/slider2.jpg" alt="Alarm" width={800} height={520} className="w-full h-auto object-cover" />
          </div>
        </div>
      </main>
    </div>
  );
}
