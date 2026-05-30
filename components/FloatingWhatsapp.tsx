import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsapp() {
  return (
    <a
      href="https://wa.me/5511958765164"
      target="_blank"
      rel="noopener noreferrer"
      className="
      fixed bottom-4 right-4 md:bottom-6 md:right-6
      z-50 w-14 h-14 md:w-16 md:h-16
      rounded-full bg-green-500
      flex items-center justify-center
      shadow-[0_0_30px_rgba(34,197,94,0.5)]
      hover:scale-110
      animate-pulse
      transition-all duration-300
      "
    >
       <FaWhatsapp className="text-white text-3xl md:text-4xl" />
    </a>
  );
}