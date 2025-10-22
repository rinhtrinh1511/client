import React from "react";
import { Clock } from "lucide-react";

const NewsSection = () => {
  const news = [
    {
      title: "Thông báo lịch nghỉ Tết Nguyên đán 2025",
      date: "15/01/2025",
      content: "UBND xã thông báo lịch nghỉ Tết và lịch làm việc sau Tết...",
    },
    {
      title: "Triển khai dịch vụ công trực tuyến mới",
      date: "10/01/2025",
      content: "Từ ngày 15/01/2025, xã sẽ triển khai thêm 5 dịch vụ công trực tuyến...",
    },
    {
      title: "Chương trình khám sức khỏe miễn phí",
      date: "05/01/2025",
      content: "Tổ chức khám sức khỏe miễn phí cho người cao tuổi và trẻ em...",
    },
  ];
  return (
    <section className="bg-blue-50 rounded-xl p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Tin tức - Thông báo</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {news.map((item, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center text-blue-600 text-sm mb-2">
                <Clock className="w-4 h-4 mr-1" />
                {item.date}
              </div>
              <h3 className="font-semibold text-gray-800 mb-3 line-clamp-2">{item.title}</h3>
              <p className="text-gray-600 text-sm line-clamp-3">{item.content}</p>
              <button className="mt-4 text-blue-600 hover:text-blue-700 font-medium text-sm">Xem chi tiết →</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewsSection;
