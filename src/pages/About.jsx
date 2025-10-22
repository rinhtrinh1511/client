import React from "react";
import { MapPin, Phone, Mail, Clock, Users, Building, FileText, CheckCircle, Award, TreePine } from "lucide-react";

const About = () => {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Về Xã Giao Thủy</h1>
        <p className="text-xl text-gray-600 max-w-7xl mx-auto">
          Xã Giao Thủy là một đơn vị hành chính thuộc huyện Giao Thủy, tỉnh Nam Định, nơi sông Hồng đổ ra biển qua cửa Ba Lạt. Trải qua mấy trăm năm, mảnh đất này đã được hình thành từ phù sa mầu mỡ
          của sông Hồng, tạo nên vùng đất giàu truyền thống lịch sử và văn hóa.
        </p>
      </div>

      {/* Lịch sử hình thành */}
      <div className="bg-gradient-to-r from-blue-300 to-indigo-100 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Lịch sử hình thành</h2>
        <div className="max-w-7xl mx-auto text-gray-700 space-y-4">
          <p className="text-base leading-relaxed">
            <strong>Xưa:</strong> Vùng đất Giao Thủy được hình thành từ phù sa khổng lồ từ miền nam Trung Quốc chảy qua lưu vực sông Hồng. Qua nhiều thế kỷ bồi đắp, tạo nên vùng đồng bằng phì nhiêu,
            là cái nôi của nền văn minh sông Hồng với truyền thống canh tác lúa nước và nghề thủ công truyền thống.
          </p>
          <p className="text-base leading-relaxed">
            <strong>Nay:</strong> Hiện tại, xã Giao Thủy đã phát triển thành một đơn vị hành chính hiện đại, kết hợp hài hòa giữa bảo tồn giá trị truyền thống và ứng dụng công nghệ trong quản lý, phục
            vụ nhân dân với tinh thần đổi mới, sáng tạo và trách nhiệm cao.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Thông tin cơ bản</h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-blue-600 mt-1" />
              <div>
                <p className="font-semibold text-gray-800">Địa chỉ:</p>
                <p className="text-gray-600">Xã Giao Thủy, Huyện Giao Thủy, Tỉnh Nam Định</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-blue-600 mt-1" />
              <div>
                <p className="font-semibold text-gray-800">Điện thoại:</p>
                <p className="text-gray-600">0228.123.456</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Mail className="w-5 h-5 text-blue-600 mt-1" />
              <div>
                <p className="font-semibold text-gray-800">Email:</p>
                <p className="text-gray-600">ubndxgiaothuy@ninhbinh.gov.vn</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Clock className="w-5 h-5 text-blue-600 mt-1" />
              <div>
                <p className="font-semibold text-gray-800">Giờ làm việc:</p>
                <p className="text-gray-600">Thứ 2 - Thứ 6: 7:30 - 16:30</p>
                <p className="text-gray-600">Thứ 7: 7:30 - 11:30</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <TreePine className="w-5 h-5 text-blue-600 mt-1" />
              <div>
                <p className="font-semibold text-gray-800">Đặc sản:</p>
                <p className="text-gray-600">Gạo thơm, tôm cua biển, muối tinh</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-200 to-indigo-100 rounded-xl p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Thống kê</h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-800">46,000</div>
              <div className="text-sm text-gray-600">Dân số</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Building className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-800">2,150</div>
              <div className="text-sm text-gray-600">Hộ gia đình</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-800">850</div>
              <div className="text-sm text-gray-600">Hồ sơ/tháng</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-800">97%</div>
              <div className="text-sm text-gray-600">Hài lòng</div>
            </div>
          </div>
        </div>
      </div>

      {/* Ban lãnh đạo */}
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Ban lãnh đạo xã</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Ông Trần Hoài Thanh</h3>
            <p className="text-blue-600 font-medium mb-2">Chủ tịch UBND xã</p>
            <p className="text-sm text-gray-600">Phụ trách chung, điều hành hoạt động của UBND xã</p>
          </div>

          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Ông Nguyễn Văn Đông</h3>
            <p className="text-green-600 font-medium mb-2">Phó Chủ tịch UBND xã</p>
            <p className="text-sm text-gray-600">Phụ trách lĩnh vực kinh tế, đầu tư, xây dựng</p>
          </div>

          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Bà Phạm Thị A</h3>
            <p className="text-purple-600 font-medium mb-2">Phó Chủ tịch UBND xã</p>
            <p className="text-sm text-gray-600">Phụ trách lĩnh vực văn hóa, giáo dục, y tế</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-12 h-12 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Ông Lê Văn A</h4>
              <p className="text-blue-600 font-medium">Bí thư Đảng ủy xã</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-12 h-12 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Bà Đinh Thị C</h4>
              <p className="text-green-600 font-medium">Chủ tịch Hội đồng nhân dân xã</p>
            </div>
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-12 h-12 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Bà Đinh Thị C</h4>
              <p className="text-green-600 font-medium">Chủ tịch Hội đồng nhân dân xã</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
