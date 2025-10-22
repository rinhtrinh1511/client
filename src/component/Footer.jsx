import { Calendar, Globe, Mail, MapPin, Phone } from "lucide-react";
import logo from "..//assets/imgs/logo.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-6 h-6 rounded-lg">
                <img src={logo} alt="" />
              </div>
              <div>
                <h3 className="font-bold text-lg">UBND Xã Giao Thủy</h3>
              </div>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">Phục vụ nhân dân tận tâm, xây dựng quê hương phát triển bền vững, văn minh và hiện đại.</p>
            <div className="flex items-center space-x-2 text-gray-300">
              <Calendar className="text-green-500" size={16} />
              <span className="text-green-400">Cập nhật: 16/09/2025</span>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Dịch vụ</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Dịch vụ hành chính
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Dịch vụ công trực tuyến
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Tra cứu hồ sơ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Đánh giá dịch vụ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Liên kết</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="https://ninhbinh.gov.vn/" target="_blank" className="hover:text-white transition-colors">
                  Cổng thông tin tỉnh
                </a>
              </li>
              <li>
                <a href="https://dichvucong.gov.vn/" target="_blank" className="hover:text-white transition-colors">
                  Dịch vụ công quốc gia
                </a>
              </li>
              <li>
                <a href="https://xagiaothuy.com" target="_blank" className="hover:text-white transition-colors">
                  Cổng UBND Xã
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Báo điện tử địa phương
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Liên hệ</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>86 Đường Trần Hưng Đạo, Xã Giao Thủy</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <span>(024) 3555-1234</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span>ubndxgiaothuy@ninhbinh.gov.vn</span>
              </div>
              <div className="flex space-x-4 mt-4">
                <div className="bg-blue-600 p-2 rounded hover:bg-blue-700 transition-colors cursor-pointer">
                  <Mail size={16} />
                </div>
                <div className="bg-green-600 p-2 rounded hover:bg-green-700 transition-colors cursor-pointer">
                  <Phone size={16} />
                </div>
                <div className="bg-purple-600 p-2 rounded hover:bg-purple-700 transition-colors cursor-pointer">
                  <Globe size={16} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <p className="text-gray-300">&copy; 2025 UBND Xã Giao Thủy. Developer With GiaoThuy.</p>
            <div className="flex space-x-6 mt-4 md:mt-0 text-gray-300 text-sm">
              <Link to="/privacypolicy" className="hover:text-white transition-colors">
                Chính sách bảo mật
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                Điều khoản sử dụng
              </Link>
              <Link to="/" className="hover:text-white transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
