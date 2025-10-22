import React from "react";
import { FileText, ArrowRight } from "lucide-react";

const QuickServices = () => {
  const services = [
    {
      id: 1,
      title: "Giấy chứng nhận khai sinh",
      description: "Đăng ký khai sinh cho trẻ em mới sinh",
      documents: ["Giấy chứng sinh", "CMND/CCCD của cha mẹ", "Giấy đăng ký kết hôn"],
      time: "3-5 ngày làm việc",
      fee: "Miễn phí",
    },
    {
      id: 2,
      title: "Giấy chứng nhận độc thân",
      description: "Xác nhận tình trạng hôn nhân độc thân",
      documents: ["CMND/CCCD", "Sổ hộ khẩu", "Đơn đề nghị"],
      time: "1-2 ngày làm việc",
      fee: "50.000 VNĐ",
    },
    {
      id: 3,
      title: "Giấy xác nhận cư trú",
      description: "Xác nhận nơi cư trú hiện tại",
      documents: ["CMND/CCCD", "Hợp đồng thuê nhà", "Giấy tờ liên quan"],
      time: "1 ngày làm việc",
      fee: "20.000 VNĐ",
    },
    {
      id: 4,
      title: "Đăng ký tạm trú",
      description: "Đăng ký tạm trú cho người ngoại tỉnh",
      documents: ["CMND/CCCD", "Giấy tờ nhà ở", "Đơn đăng ký"],
      time: "Ngay trong ngày",
      fee: "Miễn phí",
    },
  ];
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Dịch vụ nhanh</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.slice(0, 4).map(service => (
          <div key={service.id} className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="p-6">
              <FileText className="w-12 h-12 text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{service.description}</p>
              <div className="flex items-center text-blue-600 font-medium hover:text-blue-700 cursor-pointer">
                <span className="text-sm leading-none">Làm ngay</span>
                <ArrowRight className="w-4 h-4 ml-0.5 mt-1 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default QuickServices;
