import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useParams } from "react-router-dom";
import { fetchData } from "../store/slices/dataSlice";

const currentDate = new Date();
const monthIndex = currentDate.getMonth() + 1;

export default function ShowPoint({ data1, selectedMonth = monthIndex }) {
  const dispatch = useDispatch();
  const location = useLocation();
  const [score, setScore] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const { data, loading, error } = useSelector(state => state.statistics);

  useEffect(() => {
    dispatch(fetchData(selectedMonth));
  }, [dispatch, selectedMonth]);

  useEffect(() => {
    if (data && data.length > 0) {
      const foundItem = data.find(element => element.ID === parseInt(location.pathname.slice(13)));
      if (foundItem) {
        setScore(foundItem);
        setTimeout(() => setIsVisible(true), 100);
      }
    }
  }, [data, location.pathname]);

  const items = [
    {
      title: "Công khai, minh bạch",
      score: score?.CKMB,
      maxScore: 18,
      percentage: ((score?.CKMB / 18) * 100).toFixed(2),
      bgColor: "bg-purple-50",
      textColor: "text-purple-700",
      icon: "📊",
      accentColor: "text-purple-600",
      borderColor: "border-purple-200",
      progressColor: "bg-purple-500", // ✅ Thêm dòng này
    },
    {
      title: "Tiến độ giải quyết",
      score: score?.TDGQ,
      maxScore: 20,
      percentage: ((score?.TDGQ / 20) * 100).toFixed(2),
      bgColor: "bg-blue-50",
      textColor: "text-blue-700",
      icon: "📈",
      accentColor: "text-blue-600",
      borderColor: "border-blue-200",
      progressColor: "bg-blue-500", // ✅ Thêm dòng này
    },
    {
      title: "Dịch vụ công trực tuyến",
      score: score?.CLGQ,
      maxScore: 12,
      percentage: ((score?.CLGQ / 12) * 100).toFixed(2),
      bgColor: "bg-green-50",
      textColor: "text-green-700",
      icon: "💻",
      accentColor: "text-green-600",
      borderColor: "border-green-200",
      progressColor: "bg-green-500", // ✅ Thêm dòng này
    },
    {
      title: "Thanh toán trực tuyến",
      score: score?.TTTT,
      maxScore: 10,
      percentage: ((score?.TTTT / 10) * 100).toFixed(2),
      bgColor: "bg-orange-50",
      textColor: "text-orange-700",
      icon: "💰",
      accentColor: "text-orange-600",
      borderColor: "border-orange-200",
      progressColor: "bg-orange-500", // ✅ Thêm dòng này
    },
    {
      title: "Mức độ hài lòng",
      score: score?.MDHL,
      maxScore: 18,
      percentage: ((score?.MDHL / 18) * 100).toFixed(2),
      bgColor: "bg-pink-50",
      textColor: "text-pink-700",
      icon: "😎",
      accentColor: "text-pink-600",
      borderColor: "border-pink-200",
      progressColor: "bg-pink-500", // ✅ Thêm dòng này
    },
    {
      title: "Số hóa hồ sơ",
      score: score?.MDSH,
      maxScore: 22,
      percentage: ((score?.MDSH / 22) * 100).toFixed(2),
      bgColor: "bg-violet-50",
      textColor: "text-violet-700",
      icon: "📄",
      accentColor: "text-violet-600",
      borderColor: "border-violet-200",
      progressColor: "bg-violet-500", // ✅ Thêm dòng này
    },
  ];
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-xl">⚠️</span>
            <div>
              <p className="text-red-700 font-semibold">Lỗi tải dữ liệu</p>
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!score) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-xl">🔍</span>
            <p className="text-amber-700 font-medium">Không tìm thấy dữ liệu</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`transition-opacity duration-500 cursor-pointer ${isVisible ? "opacity-100" : "opacity-0"}`}>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center ">
        <h2 className="relative inline-block group cursor-pointer">
          <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 bg-clip-text text-transparent animate-gradient">{score.TEN_COQUAN}</span>
          <span className="ml-2 text-xl md:text-2xl font-extrabold text-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 bg-clip-text inline-block">Score: {score.TONG_SCORE}</span>
          <span className="absolute -bottom-1 left-0 w-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 group-hover:w-full transition-all duration-500 rounded-full"></span>
        </h2>

        <Link to={`${location.pathname}/score`}>
          <span className="text-xs md:text-sm font-semibold text-gray-700 cursor-pointer hover:text-purple-400 transition-colors">📅 Xem chi tiết điểm theo từng ngày</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-4">
        {items.map((item, index) => {
          const isPerfect = parseFloat(item.percentage) === 100;

          return (
            <div
              key={index}
              className={`${item.bgColor} border ${item.borderColor} rounded-xl p-2 ${item.textColor} hover:shadow-md transition-all duration-300 relative overflow-hidden ${isPerfect ? "shadow-lg ring-2 ring-purple-300" : ""}`}
            >
              {isPerfect && (
                <>
                  {/* Subtle sparkles */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-8 right-2 text-xl animate-bounce">✨</div>
                  </div>

                  {/* Small crown badge */}
                  <div className="absolute -top-2 -right-2 z-10">
                    <div className="bg-gradient-to-br from-purple-200 to-purple-400 rounded-full p-1.5 shadow-md">
                      <span className="text-sm">👑</span>
                    </div>
                  </div>

                  {/* Subtle glow */}
                  {/* <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/30 to-transparent rounded-xl">👑</div> */}
                </>
              )}
              <div className="flex items-center gap-1 mb-2 text-xs font-semibold">
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.title}</span>
              </div>

              <div className="text-2xl font-bold">
                <span>{item.score}</span>
                <span className="text-lg opacity-60">/{item.maxScore}</span>
              </div>

              <div
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${isPerfect ? "bg-green-100 text-green-700 border border-green-200" : "bg-white border " + item.borderColor + " " + item.accentColor}`}
              >
                <span>{isPerfect ? "✓" : "⚡"}</span>
                <span>{item.percentage}%</span>
              </div>

              {/* Simple progress bar */}
              <div className="mt-2 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-800 ${isPerfect ? "bg-yellow-400" : item.progressColor}`}
                  style={{
                    width: `${item.percentage}%`,
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
