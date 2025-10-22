import { FileText, Shield, AlertCircle, CheckCircle, Mail, Phone } from "lucide-react";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-blue-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Điều Khoản Sử Dụng</h1>
              <p className="text-sm text-gray-500 mt-1">Cổng Thông Tin Điện Tử Xã Giao Thủy</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 bg-blue-50 px-4 py-2 rounded-lg">
            <AlertCircle className="w-4 h-4" />
            <span>Cập nhật lần cuối: 08/10/2025</span>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {/* Giới thiệu */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-blue-600 rounded"></div>
              1. Giới Thiệu Chung
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              Chào mừng bạn đến với Cổng Thông Tin Điện Tử Xã Giao Thủy. Bằng việc truy cập và sử dụng cổng thông tin này, bạn đồng ý tuân thủ các điều khoản và điều kiện sử dụng được quy định dưới đây.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Cổng thông tin được quản lý và vận hành bởi Ủy ban Nhân dân Xã Giao Thủy, có chức năng cung cấp thông tin, dịch vụ công trực tuyến và tạo điều kiện giao tiếp giữa chính quyền địa phương và người dân.
            </p>
          </section>

          {/* Phạm vi áp dụng */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-blue-600 rounded"></div>
              2. Phạm Vi Áp Dụng
            </h2>
            <div className="space-y-3 text-gray-600">
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">Áp dụng cho tất cả cá nhân, tổ chức truy cập và sử dụng Cổng Thông Tin Điện Tử Xã Giao Thủy và các Xã lân cận</p>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">Bao gồm việc tra cứu thông tin, sử dụng dịch vụ công trực tuyến, đăng ký tài khoản và các hoạt động liên quan</p>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">Người dùng có trách nhiệm cập nhật và tuân thủ phiên bản mới nhất của điều khoản sử dụng</p>
              </div>
            </div>
          </section>

          {/* Quyền và nghĩa vụ */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-blue-600 rounded"></div>
              3. Quyền Và Nghĩa Vụ Của Người Dùng
            </h2>

            <h3 className="text-lg font-semibold text-gray-800 mb-3 mt-4">3.1. Quyền của người dùng</h3>
            <ul className="space-y-2 text-gray-600 ml-4">
              <li className="flex gap-2">
                <span className="text-blue-600">•</span> Được truy cập miễn phí vào các thông tin công khai trên cổng thông tin
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">•</span> Được sử dụng các dịch vụ công trực tuyến theo quy định
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">•</span> Được bảo mật thông tin cá nhân theo quy định pháp luật
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">•</span> Được phản ánh, kiến nghị với chính quyền địa phương qua cổng thông tin
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">•</span> Được hỗ trợ kỹ thuật khi gặp vấn đề trong quá trình sử dụng
              </li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-800 mb-3 mt-6">3.2. Nghĩa vụ của người dùng</h3>
            <ul className="space-y-2 text-gray-600 ml-4">
              <li className="flex gap-2">
                <span className="text-red-600">•</span> Cung cấp thông tin chính xác, trung thực khi đăng ký và sử dụng dịch vụ
              </li>
              <li className="flex gap-2">
                <span className="text-red-600">•</span> Bảo mật thông tin tài khoản, mật khẩu cá nhân
              </li>
              <li className="flex gap-2">
                <span className="text-red-600">•</span> Không sử dụng cổng thông tin cho mục đích vi phạm pháp luật
              </li>
              <li className="flex gap-2">
                <span className="text-red-600">•</span> Không đăng tải nội dung vi phạm thuần phong mỹ tục, an ninh quốc gia
              </li>
              <li className="flex gap-2">
                <span className="text-red-600">•</span> Tuân thủ các quy định về sử dụng dịch vụ công trực tuyến
              </li>
              <li className="flex gap-2">
                <span className="text-red-600">•</span> Chịu trách nhiệm về mọi hành vi từ tài khoản của mình
              </li>
            </ul>
          </section>

          {/* Quy định sử dụng */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-blue-600 rounded"></div>
              4. Quy Định Sử Dụng Dịch Vụ
            </h2>
            <div className="space-y-4 text-gray-600">
              <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
                <h4 className="font-semibold text-amber-800 mb-2">Các hành vi bị nghiêm cấm:</h4>
                <ul className="space-y-1 ml-4 text-amber-900">
                  <li>• Tấn công, xâm nhập trái phép vào hệ thống</li>
                  <li>• Phát tán virus, mã độc, spam</li>
                  <li>• Sử dụng tài khoản của người khác mà không được phép</li>
                  <li>• Làm giả, sửa đổi thông tin trên cổng thông tin</li>
                  <li>• Đăng tải nội dung xúc phạm, vu khống, kích động bạo lực</li>
                  <li>• Sử dụng dịch vụ cho mục đích thương mại trái phép</li>
                </ul>
              </div>
              <p className="leading-relaxed">Mọi vi phạm sẽ bị xử lý theo quy định của pháp luật Việt Nam và có thể dẫn đến việc khóa tài khoản vĩnh viễn.</p>
            </div>
          </section>

          {/* Bảo mật thông tin */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-blue-600 rounded"></div>
              5. Bảo Mật Thông Tin
            </h2>
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <div className="flex gap-3 mb-4">
                <Shield className="w-6 h-6 text-green-600 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-green-800 mb-2">Cam kết bảo mật</h4>
                  <p className="text-green-700 text-sm leading-relaxed">UBND Xã Giao Thủy cam kết bảo vệ thông tin cá nhân của người dùng theo Luật An toàn thông tin mạng và các quy định pháp luật có liên quan.</p>
                </div>
              </div>
              <ul className="space-y-2 text-green-700 text-sm ml-9">
                <li>• Thông tin cá nhân chỉ được sử dụng cho mục đích cung cấp dịch vụ công</li>
                <li>• Không chia sẻ thông tin cho bên thứ ba khi chưa có sự đồng ý</li>
                <li>• Áp dụng các biện pháp kỹ thuật để bảo vệ dữ liệu</li>
                <li>• Người dùng có quyền yêu cầu xem, sửa đổi hoặc xóa thông tin cá nhân</li>
              </ul>
            </div>
          </section>

          {/* Trách nhiệm */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-blue-600 rounded"></div>
              6. Giới Hạn Trách Nhiệm
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">UBND Xã Giao Thủy nỗ lực đảm bảo thông tin trên cổng thông tin chính xác và cập nhật. Tuy nhiên, chúng tôi không chịu trách nhiệm về:</p>
            <ul className="space-y-2 text-gray-600 ml-4">
              <li className="flex gap-2">
                <span className="text-gray-400">▸</span> Sự cố kỹ thuật, gián đoạn dịch vụ ngoài tầm kiểm soát
              </li>
              <li className="flex gap-2">
                <span className="text-gray-400">▸</span> Thiệt hại do người dùng cung cấp thông tin sai lệch
              </li>
              <li className="flex gap-2">
                <span className="text-gray-400">▸</span> Nội dung trên các website liên kết từ bên thứ ba
              </li>
              <li className="flex gap-2">
                <span className="text-gray-400">▸</span> Các quyết định được đưa ra dựa trên thông tin từ cổng thông tin
              </li>
            </ul>
          </section>

          {/* Quyền sở hữu trí tuệ */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-blue-600 rounded"></div>
              7. Quyền Sở Hữu Trí Tuệ
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">Toàn bộ nội dung, hình ảnh, logo, giao diện của Cổng Thông Tin Điện Tử Xã Giao Thủy thuộc quyền sở hữu của UBND Xã Giao Thủy và được bảo vệ bởi luật sở hữu trí tuệ Việt Nam.</p>
            <p className="text-gray-600 leading-relaxed">Nghiêm cấm sao chép, chỉnh sửa, phân phối hoặc sử dụng cho mục đích thương mại mà không có sự cho phép bằng văn bản.</p>
          </section>

          {/* Thay đổi điều khoản */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-blue-600 rounded"></div>
              8. Thay Đổi Điều Khoản
            </h2>
            <p className="text-gray-600 leading-relaxed">
              UBND Xã Giao Thủy có quyền sửa đổi, bổ sung các điều khoản sử dụng bất kỳ lúc nào mà không cần thông báo trước. Các thay đổi có hiệu lực ngay khi được đăng tải trên cổng thông tin. Việc tiếp tục sử dụng dịch vụ sau khi có thay
              đổi đồng nghĩa với việc bạn chấp nhận các điều khoản mới.
            </p>
          </section>

          {/* Liên hệ */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-blue-600 rounded"></div>
              9. Thông Tin Liên Hệ
            </h2>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 space-y-3">
              <p className="font-semibold text-gray-800">Ủy ban Nhân dân Xã Giao Thủy</p>
              <div className="flex items-start gap-3 text-gray-600">
                <Mail className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-800">Email:</p>
                  <a href="mailto:ubnd.giaothuy@ninhbinh.gov.vn" className="text-blue-600 hover:underline">
                    ubnd.giaothuy@ninhbinh.gov.vn
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 text-gray-600">
                <Phone className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-800">Điện thoại:</p>
                  <p>0123.456.789</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-gray-600">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-800">Giờ làm việc:</p>
                  <p>Thứ 2 - Thứ 6: 8h00 - 12h00 | 13h00 - 17h00</p>
                </div>
              </div>
            </div>
          </section>

          {/* Chấp nhận */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-6 text-center">
            <p className="text-lg font-semibold mb-2">Bằng việc sử dụng Cổng Thông Tin Điện Tử Xã Giao Thủy</p>
            <p className="text-blue-100">Bạn đã đọc, hiểu và đồng ý tuân thủ toàn bộ các điều khoản và điều kiện sử dụng nêu trên.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>© 2025 UBND Xã Giao Thủy - Tỉnh Ninh Bình</p>
          <p className="mt-1">Mọi quyền được bảo lưu</p>
        </div>
      </div>
    </div>
  );
}
