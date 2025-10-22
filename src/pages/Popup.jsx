import React, { useState } from "react";
import { Mail, Phone, MapPin, MessageSquare, Facebook, Instagram, X } from "lucide-react";

export default function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false);

  const contacts = [
    { icon: Mail, text: "Email", color: "from-blue-500 to-cyan-500", angle: 90 },
    { icon: Phone, text: "Điện thoại", color: "from-green-500 to-emerald-500", angle: 120 },
    { icon: MapPin, text: "Địa chỉ", color: "from-red-500 to-orange-500", angle: 150 },
    { icon: MessageSquare, text: "Tin nhắn", color: "from-purple-500 to-pink-500", angle: 180 },
    { icon: Facebook, text: "Facebook", color: "from-blue-600 to-blue-400", angle: 210 },
    { icon: Instagram, text: "Instagram", color: "from-pink-500 to-purple-500", angle: 240 },
  ];

  const getPosition = (angle, radius = 120) => {
    const rad = (angle * Math.PI) / 180;
    const x = Math.cos(rad) * radius;
    const y = Math.sin(rad) * radius;
    return { x, y };
  };

  return (
    <>
      {/* Overlay khi mở */}
      {isOpen && <div className="fixed inset-0 transition-opacity duration-300" onClick={() => setIsOpen(false)} />}

      {/* Nút tròn chính ở góc dưới phải */}
      <div className="fixed bottom-[50%] right-8 z-540">
        <div className="relative">
          {/* Các nút xung quanh */}
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            const pos = getPosition(contact.angle);
            return (
              <div
                key={index}
                className={`absolute transition-all duration-500 ease-out ${isOpen ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
                style={{
                  left: "50%",
                  top: "50%",
                  transform: isOpen ? `translate(calc(-50% + ${pos.x}px), calc(-100% + ${pos.y}px))` : "translate(-50%, -50%)",
                  transitionDelay: isOpen ? `${index * 50}ms` : "0ms",
                }}
              >
                <button
                  className={`w-14 h-14 bg-gradient-to-br ${contact.color} rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-200 group relative`}
                  onClick={e => {
                    e.stopPropagation();
                    alert(`Clicked: ${contact.text}`);
                  }}
                >
                  <Icon className="w-6 h-6 text-white" />

                  {/* Tooltip */}
                  <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    <div className="bg-gray-900 text-white text-xs px-3 py-1 rounded-lg whitespace-nowrap shadow-lg">{contact.text}</div>
                  </div>
                </button>
              </div>
            );
          })}

          {/* Nút chính */}
          <button
            className={`relative z-10 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${isOpen ? "rotate-90" : "rotate-0"}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-7 h-7 text-white" /> : <MessageSquare className="w-7 h-7 text-white" />}
          </button>

          {/* Hiệu ứng glow */}
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-purple-500/30 rounded-full blur-2xl transition-opacity duration-500 pointer-events-none ${isOpen ? "opacity-100" : "opacity-0"}`} />
        </div>
      </div>
    </>
  );
}
