import Image from "next/image";
import Header from "../components/Header";

export default function BiometricAccess() {
  return (
    <div className="font-sans">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-3xl font-bold mb-4">Biometric Access</h1>
        <p className="text-gray-700 mb-6">Secure your premises with fingerprint and facial recognition systems. We supply biometric controllers for offices, labs, and restricted areas.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div>
            <h3 className="font-semibold mb-2">Solutions</h3>
            <ul className="list-disc pl-5 text-gray-700 mb-4">
              <li>Fingerprint readers</li>
              <li>Face recognition terminals</li>
              <li>Time & attendance integration</li>
              <li>Access control with event logs</li>
            </ul>
            <p className="text-gray-700">Our installers configure user databases, enrollment kiosks, and secure door controllers for reliable access management.</p>
          </div>

          <div className="rounded overflow-hidden shadow-lg">
            <Image src="/images/slider4.jpg" alt="Biometric" width={800} height={520} className="w-full h-auto object-cover" />
          </div>
        </div>
      </main>
    </div>
  );
}
