import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { getScore } from "../store/slices/score";
import { ArrowBigLeft } from "lucide-react";

// Mock data từ database

const FIELDS = [
  { key: "TDGQ", label: "Tiến độ giải quyết", color: "#3b82f6", max: 20 },
  { key: "MDHL", label: "Mức độ hài lòng", color: "#ec4899", max: 18 },
  { key: "MDSH", label: "Số hóa hồ sơ", color: "#8b5cf6", max: 22 },
  { key: "TTTT", label: "Thanh toán trực tuyến", color: "#f97316", max: 10 },
  { key: "CLGQ", label: "Dịch vụ công trực tuyến", color: "#10b981", max: 12 },
  { key: "CKMB", label: "Công khai minh bạch", color: "#a855f7", max: 18 },
];

export default function DailyStatistics() {
  const [selectedMetric, setSelectedMetric] = useState("all");
  const [viewMode, setViewMode] = useState("table");
  const { score, loading, error } = useSelector(state => state.score);
  console.log(score);
  const navigate = useNavigate();
  const [data, setData] = useState({});
  const [name, setName] = useState(null);
  const dispatch = useDispatch();
  const { id } = useParams();
  useEffect(() => {
    dispatch(getScore(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (score?.thang10) {
      try {
        const parsed = JSON.parse(score.thang10);
        setName(score.TEN);
        setData(parsed);
      } catch (e) {
        console.error("Không thể parse JSON:", e);
      }
    }
  }, [score]);

  const normalizedData = {};
  // Normalize data: chuyển array cũ sang object
  Object.keys(data).forEach(date => {
    const value = data[date]; // ✅ ĐÚNG: dùng data[date]

    if (Array.isArray(value)) {
      // Nếu là array format cũ: ['19.31', '18', '18.32', '8.42', '8.07', '18']
      normalizedData[date] = {
        TDGQ: parseFloat(value[0]) || 0,
        MDHL: parseFloat(value[1]) || 0,
        MDSH: parseFloat(value[2]) || 0,
        TTTT: parseFloat(value[3]) || 0,
        CLGQ: parseFloat(value[4]) || 0,
        CKMB: parseFloat(value[5]) || 0,
      };
    } else if (typeof value === "object" && value !== null) {
      // Nếu là object format mới: {TDGQ: 18.94, MDHL: 18, ...}
      normalizedData[date] = {
        TDGQ: parseFloat(value.TDGQ) || 0,
        MDHL: parseFloat(value.MDHL) || 0,
        MDSH: parseFloat(value.MDSH) || 0,
        TTTT: parseFloat(value.TTTT) || 0,
        CLGQ: parseFloat(value.CLGQ) || 0,
        CKMB: parseFloat(value.CKMB) || 0,
      };
    }
  });

  // Prepare chart data
  const chartData = Object.keys(normalizedData).map(date => ({
    date: new Date(date).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" }),
    fullDate: date,
    ...normalizedData[date],
    total: Object.values(normalizedData[date])
      .reduce((sum, val) => sum + parseFloat(val), 0)
      .toFixed(2),
  }));

  // Calculate statistics
  const calculateStats = key => {
    const values = Object.values(normalizedData).map(d => parseFloat(d[key]));
    const avg = (values.reduce((a, b) => a + b, 0) / values.length).toFixed(2);
    const max = Math.max(...values).toFixed(2);
    const min = Math.min(...values).toFixed(2);
    return { avg, max, min };
  };

  return (
    <div className="p-6 bg-gray-50 rounded-2xl">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-3 mb-4">
              <button onClick={() => navigate(-1)} className="flex cursor-pointer items-center justify-center p-1 rounded-full hover:bg-gray-200 transition duration-200" title="Quay lại">
                <ArrowBigLeft className="w-6 h-6 text-gray-700" />
              </button>

              <div>
                <h1 className="text-2xl font-bold text-gray-800">Thống Kê Điểm Theo Ngày</h1>
                <p className="text-gray-600 text-sm bold mt-1">{name}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={() => setViewMode("table")} className={`px-4 py-2 rounded-lg font-medium transition-all ${viewMode === "table" ? "bg-blue-500 text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                📊 Bảng
              </button>
              <button onClick={() => setViewMode("chart")} className={`px-4 py-2 rounded-lg font-medium transition-all ${viewMode === "chart" ? "bg-blue-500 text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                📈 Biểu đồ
              </button>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-300 to-blue-300 rounded-lg shadow-lg p-3 mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white">Điểm trung bình theo các ngày</h2>
          </div>
        </div>
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {FIELDS.map(field => {
            const stats = calculateStats(field.key);
            return (
              <div key={field.key} className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedMetric(field.key)}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-600">{field.label}</span>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: field.color }}></div>
                </div>
                <div className="text-2xl font-bold" style={{ color: field.color }}>
                  {stats.avg}/{field.max}
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>Min: {stats.min}</span>
                  <span>Max: {stats.max}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Table View */}
        {viewMode === "table" && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider sticky left-0 bg-gray-50 z-10">Ngày</th>
                    {FIELDS.map(field => (
                      <th key={field.key} className="px-6 py-4 text-center text-xs font-semibold text-gray-600  tracking-wider">
                        <div>{field.label}</div>
                      </th>
                    ))}
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Tổng điểm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {Object.keys(normalizedData)
                    .reverse()
                    .map((date, idx) => {
                      const data = normalizedData[date];
                      const total = Object.values(data).reduce((sum, val) => sum + parseFloat(val), 0);

                      return (
                        <tr key={date} className={`hover:bg-gray-50 transition-colors ${idx === 0 ? "bg-blue-50/30" : ""}`}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 sticky left-0 bg-white">
                            <div className="flex items-center gap-2">
                              {idx === 0 && <span className="text-blue-500">📌</span>}
                              {new Date(date).toLocaleDateString("vi-VN")}
                            </div>
                          </td>
                          {FIELDS.map(field => {
                            const value = parseFloat(data[field.key]);
                            const percentage = ((value / field.max) * 100).toFixed(0);
                            const isPerfect = percentage === "100";

                            return (
                              <td key={field.key} className="px-6 py-4 text-center">
                                <div className="flex flex-col items-center gap-1">
                                  <span className={`text-sm font-semibold ${isPerfect ? "text-yellow-600" : ""}`} style={{ color: isPerfect ? "#ca8a04" : field.color }}>
                                    {value}
                                    {isPerfect && " 👑"}
                                  </span>
                                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                                    <div
                                      className="h-1.5 rounded-full transition-all duration-300"
                                      style={{
                                        width: `${percentage}%`,
                                        backgroundColor: isPerfect ? "#fbbf24" : field.color,
                                      }}
                                    ></div>
                                  </div>
                                </div>
                              </td>
                            );
                          })}
                          <td className="px-6 py-4 text-center">
                            <span className="text-lg font-bold text-gray-900">{total.toFixed(2)}</span>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Chart View */}
        {viewMode === "chart" && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 mb-2 block">Chọn chỉ tiêu:</label>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => setSelectedMetric("all")} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${selectedMetric === "all" ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                  Tất cả
                </button>
                {FIELDS.map(field => (
                  <button
                    key={field.key}
                    onClick={() => setSelectedMetric(field.key)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${selectedMetric === field.key ? "text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                    style={{
                      backgroundColor: selectedMetric === field.key ? field.color : undefined,
                    }}
                  >
                    {field.label}
                  </button>
                ))}
              </div>
            </div>

            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: "12px" }} />
                <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Legend />
                {(selectedMetric === "all" ? FIELDS : FIELDS.filter(f => f.key === selectedMetric)).map(field => (
                  <Line key={field.key} type="monotone" dataKey={field.key} name={field.label} stroke={field.color} strokeWidth={2} dot={{ fill: field.color, r: 4 }} activeDot={{ r: 6 }} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Trend Analysis */}
        <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">📊 Phân tích xu hướng 2 ngày gần nhất</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FIELDS.map(field => {
              const values = Object.values(normalizedData).map(d => parseFloat(d[field.key]));
              const latest = values[values.length - 1];
              const previous = values[values.length - 2];
              const change = latest - previous;

              // Icon & style dựa trên xu hướng
              const getTrendInfo = () => {
                if (change > 0) {
                  return {
                    icon: "🚀",
                    bgGradient: "from-green-50 to-emerald-50",
                    textColor: "text-green-600",
                    borderColor: "border-green-300 border-2",
                    badge: "bg-green-100 text-green-700",
                    shadow: "shadow-green-100",
                    ringColor: "hover:ring-2 hover:ring-green-300",
                  };
                } else if (change < 0) {
                  return {
                    icon: "⚠️",
                    bgGradient: "from-red-50 to-rose-50",
                    textColor: "text-red-600",
                    borderColor: "border-red-300 border-2",
                    badge: "bg-red-100 text-red-700",
                    shadow: "shadow-red-100",
                    ringColor: "hover:ring-2 hover:ring-red-300",
                  };
                } else {
                  return {
                    icon: "✓",
                    bgGradient: "from-gray-50 to-slate-50",
                    textColor: "text-gray-600",
                    borderColor: "border-gray-300 border-2",
                    badge: "bg-gray-100 text-gray-700",
                    shadow: "shadow-gray-100",
                    ringColor: "hover:ring-2 hover:ring-gray-300",
                  };
                }
              };

              const trendInfo = getTrendInfo();

              return (
                <div
                  key={field.key}
                  className={`bg-gradient-to-br ${trendInfo.bgGradient} ${trendInfo.borderColor} rounded-lg p-4 
        shadow-md ${trendInfo.shadow} hover:shadow-lg hover:shadow-${trendInfo.shadow.split("-")[1]}-200 
        ${trendInfo.ringColor} transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-700">{field.label}</span>
                    <div className={`w-10 h-10 rounded-full ${trendInfo.badge} flex items-center justify-center text-lg shadow-lg border-2 ${trendInfo.borderColor.split(" ")[0].replace("border-", "border-")}`}>{trendInfo.icon}</div>
                  </div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-bold drop-shadow-sm" style={{ color: field.color }}>
                      {latest}
                    </span>
                    <span className="text-xs text-gray-500">/{field.max}</span>
                  </div>
                  <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold ${trendInfo.badge} shadow-sm border ${trendInfo.borderColor.split(" ")[0]}`}>
                    <span>{change > 0 ? "↑" : change < 0 ? "↓" : "="}</span>
                    <span>
                      {change > 0 ? "+" : ""}
                      {change.toFixed(2)}
                    </span>
                    <span className="opacity-60">vs hôm qua</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
