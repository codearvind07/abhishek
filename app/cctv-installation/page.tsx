import Image from "next/image";
import Header from "../components/Header";

export default function CCTVInstallation() {
  return (
    <div className="font-sans">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-3xl font-bold mb-4">CCTV Installation</h1>
        <p className="text-gray-700 mb-6">We provide professional CCTV installation services for homes, offices and industries. Our technicians handle HD/IP camera setups, DVR/NVR integration and mobile access configuration so you can monitor remotely.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div>
            <h3 className="font-semibold mb-2">What we install</h3>
            <ul className="list-disc pl-5 text-gray-700 mb-4">
              <li>HD and IP cameras (indoor & outdoor)</li>
              <li>DVR / NVR recording systems</li>
              <li>Remote viewing setup (mobile & web)</li>
              <li>Night vision and infrared cameras</li>
            </ul>
            <p className="text-gray-700">Our installations follow best practices for cable management, camera placement and secure storage to ensure reliable long-term operation.</p>
          </div>

          <div className="rounded overflow-hidden shadow-lg">
            <Image src="/images/camera1.jpg" alt="CCTV" width={800} height={520} className="w-full h-auto object-cover" />
          </div>
        </div>

        <section className="mt-10">
          <h4 className="text-xl font-semibold mb-3">Why choose us</h4>
          <p className="text-gray-700">Certified installers, prompt service, and customized solutions for every budget. We also offer maintenance plans to keep your system up-to-date.</p>
        </section>
      </main>
    </div>
  );
}
