import Image from "next/image";
import Header from "./components/Header";
import Slider from "./components/Slider";
import GalleryPage from "./gallery/page";

export default function Home() {
  return (
    <div className="font-sans">
      <Header />
      {/* Hero */}
       <div className="mb-8">
            <Slider />
          </div>
      <section
  id="home"
  className="site-hero py-12 bg-gradient-to-b from-[#] to-[#708F96]"
>
  <div className="mx-auto max-w-6xl px-6 lg:flex lg:items-center lg:gap-8">
    <div className="lg:w-1/2">
      <h1 className="text-4xl font-bold text-[#0f2b33]">
        Reliable CCTV & Security Solutions
      </h1>
      <p className="mt-4 text-lg text-gray-700">
        Professional installation for homes, offices & industries.
      </p>
    </div>

    <div className="lg:w-1/2 mt-6 lg:mt-0">
      <Image
        src="/images/smartmonitor.jpg"
        alt="hero"
        width={720}
        height={360}
        className="rounded shadow-lg"
      />
    </div>
  </div>
</section>


     {/* Smart Monitoring */}
<section id="security" className="monitor-section py-16 bg-gradient-to-b from-[#0f2b33] to-[#164a52]">
  <div className="mx-auto max-w-6xl px-6">
    <h2 className="text-3xl font-bold text-white text-center">Smart Monitoring</h2>
    <p className="mt-3 text-white/90 text-center max-w-2xl mx-auto">
      Monitor your premises in real-time from anywhere in the world with secure cloud-based surveillance.
    </p>

    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-white">
      <div>
        <h3 className="text-lg font-semibold">📱 Remote Access</h3>
        <p className="mt-2 text-white/90">Watch live feeds on mobile, tablet, or desktop using encrypted channels.</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold">🔔 Instant Alerts</h3>
        <p className="mt-2 text-white/90">Get motion, intrusion, and tamper alerts directly on your device.</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold">☁️ Cloud Storage</h3>
        <p className="mt-2 text-white/90">Secure footage backups with scalable storage to protect evidence.</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold">🛡 End-to-End Security</h3>
        <p className="mt-2 text-white/90">AES-encrypted streaming ensures privacy and data protection.</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold">🎥 Multi-Camera Support</h3>
        <p className="mt-2 text-white/90">Monitor multiple locations or viewpoints on a single dashboard.</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold">📊 Video Analytics</h3>
        <p className="mt-2 text-white/90">Smart detection helps identify unusual activity and reduces false alerts.</p>
      </div>
    </div>

    <div className="mt-10 text-center">
      <button className="px-6 py-3 bg-white text-[#164a52] font-semibold rounded-lg shadow hover:bg-gray-100 transition">
        Get Smart Monitoring
      </button>
    </div>
  </div>
</section>


      {/* Our Services */}
<section id="automation" className="py-20 bg-gray-50">
  <div className="mx-auto max-w-6xl px-6 text-center">
    <h3 className="text-3xl font-bold text-[#0f2b33]">Our Services</h3>
    <p className="text-gray-600 mt-2 text-sm max-w-xl mx-auto">
      Complete security & surveillance solutions for homes, offices and industries.
    </p>

    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Card */}
      <div className="group p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
        <div className="text-3xl mb-4">🎥</div>
        <h4 className="font-semibold text-lg text-[#0f2b33]">CCTV Installation</h4>
        <p className="text-sm text-gray-600 mt-2">
          HD/IP cameras with DVR/NVR setup and remote mobile access.
        </p>
      </div>

      <div className="group p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
        <div className="text-3xl mb-4">🚨</div>
        <h4 className="font-semibold text-lg text-[#0f2b33]">Alarm Systems</h4>
        <p className="text-sm text-gray-600 mt-2">
          Intrusion & motion sensors to protect your premises.
        </p>
      </div>

      <div className="group p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
        <div className="text-3xl mb-4">📞</div>
        <h4 className="font-semibold text-lg text-[#0f2b33]">Video Door Phones</h4>
        <p className="text-sm text-gray-600 mt-2">
          See & communicate with visitors before entry approval.
        </p>
      </div>

      <div className="group p-6 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
        <div className="text-3xl mb-4">🖐</div>
        <h4 className="font-semibold text-lg text-[#0f2b33]">Biometric Access</h4>
        <p className="text-sm text-gray-600 mt-2">
          Secure fingerprint & facial recognition access control.
        </p>
      </div>
    </div>
  </div>
</section>


     {/* Monitor Section */}
<section className="monitor-section py-24 bg-gradient-to-br from-[#0F2B33] to-[#164A52] text-white">
  <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
    
    {/* LEFT CONTENT */}
    <div className="space-y-4 lg:col-span-1">
      <h2 className="text-3xl font-bold leading-snug">
        Monitor Your Workplace <br />From Anywhere, Anytime
      </h2>
      <p className="text-white/90 max-w-sm text-sm leading-relaxed">
        Stay connected and ensure safety with remote live viewing, alerts, and cloud-backed video surveillance directly on your phone.
      </p>

      <ul className="mt-3 space-y-2 text-sm text-white/90">
        <li>✓ Live HD camera access</li>
        <li>✓ Multi-location dashboard</li>
        <li>✓ Motion & intrusion alerts</li>
        <li>✓ AES encrypted streams</li>
      </ul>

      <button className="mt-5 inline-block rounded-md bg-white text-[#164A52] px-5 py-2.5 font-medium shadow hover:bg-gray-100 transition">
        Learn More
      </button>
    </div>

    {/* CENTER VISUAL */}
    <div className="flex justify-center lg:col-span-1">
      <div className="bg-white/10 rounded-xl p-10 shadow-2xl backdrop-blur-md">
        <Image src="/camera.svg" alt="camera" width={260} height={200} className="opacity-95" />
      </div>
    </div>

    {/* RIGHT FORM */}
    <div className="bg-white/10 rounded-xl p-6 backdrop-blur-md shadow-xl lg:col-span-1">
      <h4 className="font-semibold text-lg mb-2">Request a Demo</h4>
      <p className="text-white/80 text-sm mb-4">
        Experience smart surveillance in action.
      </p>

      <form className="flex flex-col gap-3">
        <input
          className="rounded-md border border-white/30 bg-white/5 p-2.5 text-sm placeholder-white/60 focus:border-white transition"
          placeholder="Full Name"
        />
         <input
          className="rounded-md border border-white/30 bg-white/5 p-2.5 text-sm placeholder-white/60 focus:border-white transition"
          placeholder="Mobile Number"
        />
        <input
          className="rounded-md border border-white/30 bg-white/5 p-2.5 text-sm placeholder-white/60 focus:border-white transition"
          placeholder="Email Address"
        />
        <select className="rounded-md border border-white/30 bg-white/5 p-2.5 text-sm text-white focus:border-white transition">
          <option className="text-black">Business Type</option>
          <option className="text-black">Home</option>
          <option className="text-black">Office</option>
          <option className="text-black">Industrial</option>
        </select>
        <textarea
          className="rounded-md border border-white/30 bg-white/5 p-2.5 text-sm placeholder-white/60 focus:border-white transition"
          rows={4}
          placeholder="Your Requirements"
        />
        
        <button className="mt-2 rounded-md bg-white text-[#164A52] px-4 py-2.5 font-medium shadow hover:bg-gray-100 transition">
          Submit Request
        </button>
      </form>
    </div>

  </div>
</section>


      {/* Working Process */}
<section className="py-20 bg-gray-50">
  <div className="mx-auto max-w-6xl px-6 text-center">
    <h3 className="text-3xl font-bold text-[#0f2b33]">Our Working Process</h3>
    <p className="text-sm text-gray-600 max-w-md mx-auto mt-2">
      From consultation to implementation, we ensure a seamless experience.
    </p>

    <div className="relative mt-14 grid grid-cols-1 md:grid-cols-3 gap-10">

      {/* Connector line for desktop */}
      <div className="hidden md:block absolute top-12 left-1/2 w-2/3 -translate-x-1/2 border-t-2 border-gray-300"></div>

      {/* Step 1 */}
      <div className="group flex flex-col items-center text-center">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white border shadow-sm mb-4 text-2xl">
          👥
        </div>
        <h4 className="font-semibold text-lg text-[#0f2b33]">Consultation</h4>
        <p className="text-sm text-gray-600 mt-2 max-w-xs">
          We assess your security requirements and suggest the best solution.
        </p>
      </div>

      {/* Step 2 */}
      <div className="group flex flex-col items-center text-center md:-translate-y-4">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#164a52] text-white shadow-md mb-4 text-2xl">
          ⚙️
        </div>
        <h4 className="font-semibold text-lg text-[#164a52]">Installation</h4>
        <p className="text-sm text-gray-600 mt-2 max-w-xs">
          Our trained technicians install hardware and configure systems efficiently.
        </p>
      </div>

      {/* Step 3 */}
      <div className="group flex flex-col items-center text-center">
        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white border shadow-sm mb-4 text-2xl">
          🛠️
        </div>
        <h4 className="font-semibold text-lg text-[#0f2b33]">Maintenance & Support</h4>
        <p className="text-sm text-gray-600 mt-2 max-w-xs">
          We provide ongoing support, monitoring and timely maintenance.
        </p>
      </div>
    </div>
  </div>
</section>

<GalleryPage />
      

      <section id="contact" className="py-12 bg-[#f8fafb]">
        <div className="mx-auto max-w-4xl px-6">
          <h3 className="text-2xl font-bold mb-3">Contact</h3>
          <p className="text-sm text-gray-600 mb-4">Call: <a href="tel:+919643078923" className="underline">+91-9643078923</a> | WhatsApp: <a href="https://wa.me/919315053829" className="underline">+91-9315053829</a> | Email: <a href="mailto:abhishekcctv11@gmail.com" className="underline">abhishekcctv11@gmail.com</a></p>

          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input placeholder="Name" className="p-3 rounded border" />
            <input placeholder="Phone" className="p-3 rounded border" />
            <input placeholder="Email" className="p-3 rounded border sm:col-span-2" />
            <textarea placeholder="Message" className="p-3 rounded border sm:col-span-2" rows={5} />
            <button className="rounded bg-[#164a52] px-6 py-3 text-white sm:col-span-2">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
}
