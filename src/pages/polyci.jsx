import { Shield, Lock, Eye, Database, UserCheck, AlertTriangle, CheckCircle, FileText, Mail, Phone } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-green-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-green-100 rounded-xl">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Chính Sách Bảo Mật</h1>
              <p className="text-sm text-gray-500 mt-1">Cổng Thông Tin Điện Tử Xã Giao Thủy</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 bg-green-50 px-4 py-2 rounded-lg">
            <AlertTriangle className="w-4 h-4" />
            <span>Có hiệu lực từ: 08/10/2025</span>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {/* Cam kết */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <Lock className="w-6 h-6 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold mb-2">Cam kết của chúng tôi</h3>
                <p className="text-green-50 leading-relaxed">
                  UBND Xã Giao Thủy cam kết bảo vệ quyền riêng tư và thông tin cá nhân của bạn. Chính sách này giải thích cách chúng tôi thu thập, sử dụng, lưu trữ và bảo vệ thông tin của bạn khi sử dụng Cổng Thông Tin Điện Tử.
                </p>
              </div>
            </div>
          </div>

          {/* 1. Thu thập thông tin */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-green-600 rounded"></div>
              1. Thông Tin Chúng Tôi Thu Thập
            </h2>

            <div className="space-y-4">
              <div className="border-l-4 border-green-500 bg-green-50 p-4 rounded-r-lg">
                <h3 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                  <UserCheck className="w-5 h-5" />
                  1.1. Thông tin cá nhân bạn cung cấp
                </h3>
                <ul className="space-y-2 text-gray-700 ml-7">
                  <li className="flex gap-2">
                    <span className="text-green-600">•</span> Họ và tên đầy đủ
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-600">•</span> Số điện thoại, địa chỉ email
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-600">•</span> Số CMND/CCCD, ngày sinh
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-600">•</span> Địa chỉ thường trú, tạm trú
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-600">•</span> Thông tin trong hồ sơ thủ tục hành chính
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-600">•</span> Thông tin đăng nhập tài khoản (email, mật khẩu)
                  </li>
                </ul>
              </div>

              <div className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-r-lg">
                <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <Database className="w-5 h-5" />
                  1.2. Thông tin tự động thu thập
                </h3>
                <ul className="space-y-2 text-gray-700 ml-7">
                  <li className="flex gap-2">
                    <span className="text-blue-600">•</span> Địa chỉ IP, loại thiết bị, trình duyệt
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-600">•</span> Thời gian truy cập, trang đã xem
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-600">•</span> Cookie và dữ liệu phiên làm việc
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-600">•</span> Lịch sử tìm kiếm và thao tác trên cổng thông tin
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* 2. Mục đích sử dụng */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-green-600 rounded"></div>
              2. Mục Đích Sử Dụng Thông Tin
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <h4 className="font-semibold text-gray-800">Cung cấp dịch vụ</h4>
                </div>
                <ul className="space-y-1 text-sm text-gray-600 ml-7">
                  <li>• Xử lý hồ sơ thủ tục hành chính</li>
                  <li>• Cung cấp dịch vụ công trực tuyến</li>
                  <li>• Xác thực danh tính người dùng</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-sky-50 border border-blue-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <h4 className="font-semibold text-gray-800">Liên lạc & hỗ trợ</h4>
                </div>
                <ul className="space-y-1 text-sm text-gray-600 ml-7">
                  <li>• Gửi thông báo về trạng thái hồ sơ</li>
                  <li>• Phản hồi yêu cầu, khiếu nại</li>
                  <li>• Cung cấp hỗ trợ kỹ thuật</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                  <h4 className="font-semibold text-gray-800">Cải thiện dịch vụ</h4>
                </div>
                <ul className="space-y-1 text-sm text-gray-600 ml-7">
                  <li>• Phân tích hành vi người dùng</li>
                  <li>• Tối ưu hóa trải nghiệm</li>
                  <li>• Phát triển tính năng mới</li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-orange-600" />
                  <h4 className="font-semibold text-gray-800">Tuân thủ pháp luật</h4>
                </div>
                <ul className="space-y-1 text-sm text-gray-600 ml-7">
                  <li>• Thực hiện nghĩa vụ pháp lý</li>
                  <li>• Phòng chống gian lận</li>
                  <li>• Bảo vệ quyền lợi hợp pháp</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 3. Chia sẻ thông tin */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-green-600 rounded"></div>
              3. Chia Sẻ Thông Tin
            </h2>

            <p className="text-gray-600 leading-relaxed mb-4">
              Chúng tôi <strong className="text-red-600">KHÔNG bán, cho thuê hoặc trao đổi</strong> thông tin cá nhân của bạn cho bên thứ ba vì mục đích thương mại.
            </p>

            <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-lg">
              <h4 className="font-semibold text-amber-800 mb-3">Chúng tôi chỉ chia sẻ thông tin trong các trường hợp:</h4>
              <ul className="space-y-2 text-gray-700 ml-4">
                <li className="flex gap-2">
                  <span className="text-amber-600 font-bold">1.</span>
                  <span>
                    <strong>Với cơ quan nhà nước:</strong> Khi có yêu cầu theo quy định pháp luật (công an, tòa án, thanh tra...)
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-600 font-bold">2.</span>
                  <span>
                    <strong>Với đơn vị liên quan:</strong> Các sở, ban, ngành cần thiết để xử lý thủ tục hành chính
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-600 font-bold">3.</span>
                  <span>
                    <strong>Khi có đồng ý:</strong> Chúng tôi đã được sự cho phép rõ ràng từ bạn
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-600 font-bold">4.</span>
                  <span>
                    <strong>Bảo vệ quyền lợi:</strong> Để phòng chống gian lận, bảo vệ an ninh quốc gia
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* 4. Bảo mật thông tin */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-green-600 rounded"></div>
              4. Biện Pháp Bảo Mật
            </h2>

            <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl p-6 mb-4">
              <p className="leading-relaxed">Chúng tôi áp dụng các biện pháp kỹ thuật và tổ chức phù hợp để bảo vệ thông tin cá nhân của bạn khỏi truy cập trái phép, mất mát, tiết lộ hoặc sử dụng sai mục đích.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-5 bg-blue-50 rounded-xl border border-blue-200">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Mã hóa dữ liệu</h4>
                <p className="text-sm text-gray-600">SSL/TLS cho kết nối an toàn</p>
              </div>

              <div className="text-center p-5 bg-purple-50 rounded-xl border border-purple-200">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Tường lửa</h4>
                <p className="text-sm text-gray-600">Bảo vệ máy chủ và database</p>
              </div>

              <div className="text-center p-5 bg-green-50 rounded-xl border border-green-200">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Giám sát 24/7</h4>
                <p className="text-sm text-gray-600">Phát hiện hoạt động bất thường</p>
              </div>
            </div>

            <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-sm text-red-800">
                <strong>Lưu ý:</strong> Không có hệ thống nào an toàn 100%. Bạn có trách nhiệm bảo mật tài khoản, mật khẩu của mình và không chia sẻ cho người khác.
              </p>
            </div>
          </section>

          {/* 5. Lưu trữ thông tin */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-green-600 rounded"></div>
              5. Thời Gian Lưu Trữ
            </h2>

            <div className="space-y-3 text-gray-600">
              <p className="leading-relaxed">Chúng tôi chỉ lưu trữ thông tin cá nhân trong thời gian cần thiết để:</p>
              <ul className="space-y-2 ml-4">
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Thực hiện các mục đích đã nêu trong chính sách này</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Tuân thủ các nghĩa vụ pháp lý (lưu trữ hồ sơ theo quy định)</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>Giải quyết tranh chấp và thực thi thỏa thuận</span>
                </li>
              </ul>
              <p className="leading-relaxed text-sm bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                📌 Sau khi không còn cần thiết, thông tin sẽ được <strong>xóa bỏ an toàn</strong> hoặc
                <strong> vô danh hóa</strong> để không thể nhận dạng cá nhân.
              </p>
            </div>
          </section>

          {/* 6. Quyền của người dùng */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-green-600 rounded"></div>
              6. Quyền Của Bạn
            </h2>

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6">
              <h4 className="font-semibold text-indigo-900 mb-4">Bạn có các quyền sau đối với thông tin cá nhân:</h4>

              <div className="space-y-3">
                <div className="flex gap-3 items-start bg-white p-3 rounded-lg">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-indigo-600 font-bold">1</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800">Quyền truy cập</h5>
                    <p className="text-sm text-gray-600">Yêu cầu xem thông tin cá nhân chúng tôi đang lưu trữ</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start bg-white p-3 rounded-lg">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-indigo-600 font-bold">2</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800">Quyền chỉnh sửa</h5>
                    <p className="text-sm text-gray-600">Yêu cầu sửa đổi thông tin không chính xác hoặc không đầy đủ</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start bg-white p-3 rounded-lg">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-indigo-600 font-bold">3</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800">Quyền xóa</h5>
                    <p className="text-sm text-gray-600">Yêu cầu xóa thông tin cá nhân (trừ trường hợp pháp luật yêu cầu lưu trữ)</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start bg-white p-3 rounded-lg">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-indigo-600 font-bold">4</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800">Quyền phản đối</h5>
                    <p className="text-sm text-gray-600">Phản đối việc xử lý thông tin cho mục đích marketing</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start bg-white p-3 rounded-lg">
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-indigo-600 font-bold">5</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800">Quyền rút lại đồng ý</h5>
                    <p className="text-sm text-gray-600">Rút lại sự đồng ý đã cung cấp trước đó (không ảnh hưởng tính hợp pháp của việc xử lý trước đó)</p>
                  </div>
                </div>
              </div>

              <p className="text-sm text-indigo-800 mt-4 bg-indigo-100 p-3 rounded-lg">
                💡 <strong>Để thực hiện các quyền trên</strong>, vui lòng liên hệ với chúng tôi qua thông tin bên dưới.
              </p>
            </div>
          </section>

          {/* 7. Cookie */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-green-600 rounded"></div>
              7. Sử Dụng Cookie
            </h2>

            <div className="space-y-4 text-gray-600">
              <p className="leading-relaxed">Cổng thông tin sử dụng cookie và công nghệ tương tự để cải thiện trải nghiệm người dùng.</p>

              <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
                <h4 className="font-semibold text-gray-800 mb-3">Cookie là gì?</h4>
                <p className="text-sm">Cookie là các tệp văn bản nhỏ được lưu trữ trên thiết bị của bạn khi truy cập website. Chúng giúp website ghi nhớ thông tin về lần truy cập của bạn.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h5 className="font-semibold text-green-800 mb-2">✅ Cookie cần thiết</h5>
                  <p className="text-sm text-gray-600">Duy trì phiên đăng nhập, bảo mật, chức năng cơ bản</p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h5 className="font-semibold text-blue-800 mb-2">📊 Cookie phân tích</h5>
                  <p className="text-sm text-gray-600">Google Analytics để hiểu cách người dùng sử dụng website</p>
                </div>
              </div>

              <p className="text-sm bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">🍪 Bạn có thể từ chối cookie thông qua cài đặt trình duyệt, nhưng điều này có thể ảnh hưởng đến một số chức năng.</p>
            </div>
          </section>

          {/* 8. Thay đổi chính sách */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-green-600 rounded"></div>
              8. Thay Đổi Chính Sách
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Chúng tôi có thể cập nhật Chính sách Bảo mật này theo thời gian. Mọi thay đổi sẽ được thông báo trên trang này với ngày "Cập nhật lần cuối". Chúng tôi khuyến khích bạn thường xuyên xem lại chính sách để nắm bắt cách chúng tôi
              bảo vệ thông tin của bạn.
            </p>
          </section>

          {/* 9. Liên hệ */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-8 bg-green-600 rounded"></div>
              9. Liên Hệ
            </h2>

            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-6 space-y-4">
              <p className="font-semibold text-lg">Nếu bạn có bất kỳ câu hỏi hoặc thắc mắc về Chính sách Bảo mật này, vui lòng liên hệ:</p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                  <FileText className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-blue-100">Đơn vị</p>
                    <p className="font-medium">Ủy ban Nhân dân Xã Giao Thủy</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-blue-100">Email</p>
                    <a href="mailto:ubnd.giaothuy@ninhbinh.gov.vn" className="font-medium hover:underline">
                      ubnd.giaothuy@ninhbinh.gov.vn
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-blue-100">Điện thoại</p>
                    <p className="font-medium">0123.456.789</p>
                  </div>
                </div>
              </div>

              <p className="text-sm text-blue-100 bg-white/10 backdrop-blur-sm rounded-lg p-3">
                ⏰ <strong>Giờ làm việc:</strong> Thứ 2 - Thứ 6 | 7h30 - 11h30 và 13h30 - 17h00
              </p>
            </div>
          </section>

          {/* Xác nhận */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl p-6 text-center">
            <Shield className="w-12 h-12 mx-auto mb-3 opacity-90" />
            <p className="text-lg font-semibold mb-2">Bảo vệ thông tin của bạn là ưu tiên hàng đầu</p>
            <p className="text-green-100 text-sm">Bằng việc sử dụng Cổng Thông Tin Điện Tử Xã Giao Thủy, bạn</p>
          </div>
        </div>
      </div>
    </div>
  );
}
