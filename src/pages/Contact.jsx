import { Clock, Mail, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <div className="max-w-[1200px] h-[900px] mx-auto space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Liên hệ</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">Chúng tôi luôn sẵn sàng hỗ trợ và giải đáp mọi thắc mắc của bạn</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Thông tin liên hệ</h2>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Địa chỉ</h3>
                <p className="text-gray-600">0123.456.789</p>
                <p className="text-gray-600">0987.654.321</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                <p className="text-gray-600">ubndxgiaothuy@ninhbinh.gov.vn</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Giờ làm việc</h3>
                <p className="text-gray-600">Thứ 2 - Thứ 6: 8:00 - 17:00</p>
                <p className="text-gray-600">Thứ bảy, chủ nhật: Nghỉ</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Gửi tin nhắn</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Họ và tên <span className="text-red-700">*</span>
              </label>
              <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-600 focus:outline-none transition-colors duration-300" placeholder="Nhập họ và tên của bạn" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email <span className="text-red-700">*</span>
              </label>
              <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-600 focus:outline-none transition-colors duration-300" placeholder="Nhập email của bạn" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Số điện thoại <span className="text-red-700">*</span>
              </label>
              <input
                type="tel"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-600 focus:outline-none transition-colors duration-300"
                // className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-300"
                placeholder="Nhập số điện thoại của bạn"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nội dung tin nhắn <span className="text-red-700">*</span>
              </label>
              <textarea rows="4" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-600 focus:outline-none transition-colors duration-300" placeholder="Nhập nội dung tin nhắn của bạn"></textarea>
            </div>
            <div className="text-red-500">* Email phản hồi sẽ được gửi vào email của bạn nhập bên trên</div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors duration-300">
              Gửi tin nhắn
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
