import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0b2226] text-white py-12">
      <div className="mx-auto max-w-6xl px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-xl font-semibold mb-3">Abhishek Security</h4>
          <p className="text-sm text-gray-200">Industry-leading security solutions for homes and businesses. We provide installation, monitoring, and maintenance services.</p>
        </div>

        <div>
          <h5 className="font-semibold mb-3">Quick Links</h5>
          <ul className="space-y-2 text-sm text-gray-200">
            <li><Link href="#home" className="hover:underline">Home</Link></li>
            <li><Link href="#security" className="hover:underline">Security</Link></li>
            <li><Link href="#automation" className="hover:underline">Automation</Link></li>
            <li><Link href="#products" className="hover:underline">Products</Link></li>
            <li><Link href="#about" className="hover:underline">About</Link></li>
            <li><Link href="#gallery" className="hover:underline">Gallery</Link></li>
            <li><Link href="#contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-semibold mb-3">Contact</h5>
          <p className="text-sm text-gray-200">Phone: +91-9643078923</p>
          <p className="text-sm text-gray-200">WhatsApp: <a href="https://wa.me/919315053829" className="underline">+91-9315053829</a></p>
          <p className="text-sm text-gray-200">Email: <a href="mailto:abhishekcctv11@gmail.com" className="underline">abhishekcctv11@gmail.com</a></p>
          <p className="text-sm text-gray-200 mt-3">Subscribe to our newsletter for latest updates.</p>
          <form className="mt-3 flex gap-2">
            <input aria-label="email" placeholder="Email" className="flex-1 rounded px-3 py-2 text-black" />
            <button className="rounded bg-[#164a52] px-4 py-2">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="mt-8 border-t border-white/10 pt-6">
        <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row justify-between text-sm text-gray-300">
          <div>© {new Date().getFullYear()} Abhishek Security. All rights reserved.</div>
          <div className="mt-3 md:mt-0">Designed with care • Privacy Policy</div>
        </div>
      </div>
    </footer>
  );
}
