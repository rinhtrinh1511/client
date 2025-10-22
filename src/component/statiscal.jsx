import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { FileText, CheckCircle, Clock, XCircle, TrendingUp, Activity, Search, Filter } from "lucide-react";

const ProcedureStatistics = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSector, setSelectedSector] = useState("all");

  // Mock data from API
  const procedures = [
    {
      procedure: {
        id: "6861febcacfde3146c44c6cb",
        code: "2.001035.000.00.00.H42",
        name: "Thủ tục chứng thực hợp đồng, giao dịch liên quan đến tài sản là động sản, quyền sử dụng đất, nhà ở",
        sector: { id: "682c47141269a75fd1937582", code: "G15-TP03", name: "Chứng thực" },
      },
      procedureLevel: { id: "5f5b2c4b4e1bd312a6f3ae24", name: "DVCTT Một phần" },
      received: 47,
      receivedOnline: 47,
      receivedDirect: 0,
      receivedOld: 2,
      resolved: 49,
      resolvedOnline: 49,
      resolvedDirect: 0,
      resolvedEarly: 49,
      resolvedOnTime: 0,
      resolvedOverdue: 0,
      unresolved: 0,
      unresolvedOnTime: 0,
      unresolvedOverdue: 0,
      paused: 0,
      suspended: 0,
      cancelled: 0,
      agencyName: "Trung tâm Phục vụ hành chính công - Xã Giao Thủy",
    },
    {
      procedure: {
        code: "1.000656.000.00.00.H42",
        name: "Thủ tục đăng ký khai tử",
        sector: { code: "G15-TP07", name: "Hộ tịch" },
      },
      procedureLevel: { name: "DVCTT Toàn trình" },
      received: 8,
      receivedOnline: 8,
      receivedDirect: 0,
      receivedOld: 0,
      resolved: 8,
      resolvedOnline: 8,
      resolvedDirect: 0,
      resolvedEarly: 8,
      resolvedOnTime: 0,
      resolvedOverdue: 0,
      unresolved: 0,
      unresolvedOnTime: 0,
      unresolvedOverdue: 0,
      paused: 0,
      suspended: 0,
      cancelled: 0,
      agencyName: "Trung tâm Phục vụ hành chính công - Xã Giao Thủy",
    },
    {
      procedure: {
        code: "1.001193.000.00.00.H42",
        name: "Thủ tục đăng ký khai sinh",
        sector: { code: "G15-TP07", name: "Hộ tịch" },
      },
      procedureLevel: { name: "DVCTT Toàn trình" },
      received: 18,
      receivedOnline: 18,
      receivedDirect: 0,
      receivedOld: 0,
      resolved: 18,
      resolvedOnline: 18,
      resolvedDirect: 0,
      resolvedEarly: 18,
      resolvedOnTime: 0,
      resolvedOverdue: 0,
      unresolved: 0,
      unresolvedOnTime: 0,
      unresolvedOverdue: 0,
      paused: 0,
      suspended: 0,
      cancelled: 0,
      agencyName: "Trung tâm Phục vụ hành chính công - Xã Giao Thủy",
    },
    {
      procedure: {
        code: "1.001266.000.00.00.H42",
        name: "Chấm dứt hoạt động hộ kinh doanh",
        sector: { code: "G05-KD10", name: "acv" },
      },
      procedureLevel: { name: "DVCTT Toàn trình" },
      received: 1,
      receivedOnline: 1,
      receivedDirect: 0,
      receivedOld: 0,
      resolved: 0,
      resolvedOnline: 0,
      resolvedDirect: 0,
      resolvedEarly: 0,
      resolvedOnTime: 0,
      resolvedOverdue: 0,
      unresolved: 1,
      unresolvedOnTime: 1,
      unresolvedOverdue: 0,
      paused: 0,
      suspended: 0,
      cancelled: 0,
      agencyName: "Trung tâm Phục vụ hành chính công - Xã Giao Thủy",
    },
    {
      procedure: {
        code: "2.000815.000.00.00.H42",
        name: "Chứng thực bản sao từ bản chính giấy tờ, văn bản do cơ quan, tổ chức có thẩm quyền của Việt Nam; cơ quan, tổ chức có thẩm quyền của nước ngoài; cơ quan, tổ chức có thẩm quyền của Việt Nam liên kết với cơ quan, tổ chức có thẩm quyền của nước ngoài cấp hoặc chứng nhận",
        sector: { code: "G15-TP03", name: "Chứng thực" },
      },
      procedureLevel: { name: "DVCTT Toàn trình" },
      received: 412,
      receivedOnline: 412,
      receivedDirect: 0,
      receivedOld: 0,
      resolved: 412,
      resolvedOnline: 412,
      resolvedDirect: 0,
      resolvedEarly: 412,
      resolvedOnTime: 0,
      resolvedOverdue: 0,
      unresolved: 0,
      unresolvedOnTime: 0,
      unresolvedOverdue: 0,
      paused: 0,
      suspended: 0,
      cancelled: 0,
      agencyName: "Trung tâm Phục vụ hành chính công - Xã Giao Thủy",
    },
    {
      procedure: {
        code: "1.004746.000.00.00.H42",
        name: "Thủ tục đăng ký lại kết hôn",
        sector: { code: "G15-TP07", name: "Hộ tịch" },
      },
      procedureLevel: { name: "DVCTT Một phần" },
      received: 2,
      receivedOnline: 2,
      receivedDirect: 0,
      receivedOld: 0,
      resolved: 2,
      resolvedOnline: 2,
      resolvedDirect: 0,
      resolvedEarly: 2,
      resolvedOnTime: 0,
      resolvedOverdue: 0,
      unresolved: 0,
      unresolvedOnTime: 0,
      unresolvedOverdue: 0,
      paused: 0,
      suspended: 0,
      cancelled: 0,
      agencyName: "Trung tâm Phục vụ hành chính công - Xã Giao Thủy",
    },
    {
      procedure: {
        code: "1.000894.000.00.00.H42",
        name: "Thủ tục đăng ký kết hôn",
        sector: { code: "G15-TP07", name: "Hộ tịch" },
      },
      procedureLevel: { name: "DVCTT Một phần" },
      received: 12,
      receivedOnline: 12,
      receivedDirect: 0,
      receivedOld: 2,
      resolved: 14,
      resolvedOnline: 14,
      resolvedDirect: 0,
      resolvedEarly: 13,
      resolvedOnTime: 1,
      resolvedOverdue: 0,
      unresolved: 0,
      unresolvedOnTime: 0,
      unresolvedOverdue: 0,
      paused: 0,
      suspended: 0,
      cancelled: 0,
      agencyName: "Trung tâm Phục vụ hành chính công - Xã Giao Thủy",
    },
    {
      procedure: {
        code: "1.012796.H42",
        name: "Đính chính Giấy chứng nhận đã cấp lần đầu có sai sót",
        sector: { code: "G13-TN02", name: "Đất đai" },
      },
      procedureLevel: { name: "DVCTT Toàn trình" },
      received: 20,
      receivedOnline: 20,
      receivedDirect: 0,
      receivedOld: 0,
      resolved: 16,
      resolvedOnline: 16,
      resolvedDirect: 0,
      resolvedEarly: 16,
      resolvedOnTime: 0,
      resolvedOverdue: 0,
      unresolved: 4,
      unresolvedOnTime: 4,
      unresolvedOverdue: 0,
      paused: 0,
      suspended: 0,
      cancelled: 0,
      agencyName: "Trung tâm Phục vụ hành chính công - Xã Giao Thủy",
    },
    {
      procedure: {
        code: "1.001612.000.00.00.H42",
        name: "Đăng ký thành lập hộ kinh doanh",
        sector: { code: "G05-KD10", name: "acv" },
      },
      procedureLevel: { name: "DVCTT Toàn trình" },
      received: 19,
      receivedOnline: 19,
      receivedDirect: 0,
      receivedOld: 1,
      resolved: 20,
      resolvedOnline: 20,
      resolvedDirect: 0,
      resolvedEarly: 20,
      resolvedOnTime: 0,
      resolvedOverdue: 0,
      unresolved: 0,
      unresolvedOnTime: 0,
      unresolvedOverdue: 0,
      paused: 0,
      suspended: 0,
      cancelled: 0,
      agencyName: "Trung tâm Phục vụ hành chính công - Xã Giao Thủy",
    },
  ];

  // Calculate statistics
  const totalStats = procedures.reduce(
    (acc, proc) => ({
      received: acc.received + proc.received,
      resolved: acc.resolved + proc.resolved,
      unresolved: acc.unresolved + proc.unresolved,
      resolvedEarly: acc.resolvedEarly + proc.resolvedEarly,
      resolvedOnTime: acc.resolvedOnTime + proc.resolvedOnTime,
      resolvedOverdue: acc.resolvedOverdue + proc.resolvedOverdue,
    }),
    { received: 0, resolved: 0, unresolved: 0, resolvedEarly: 0, resolvedOnTime: 0, resolvedOverdue: 0 }
  );

  // Group by sector
  const sectorStats = procedures.reduce((acc, proc) => {
    const sector = proc.procedure.sector.name;
    if (!acc[sector]) {
      acc[sector] = { name: sector, received: 0, resolved: 0, unresolved: 0 };
    }
    acc[sector].received += proc.received;
    acc[sector].resolved += proc.resolved;
    acc[sector].unresolved += proc.unresolved;
    return acc;
  }, {});

  const sectorChartData = Object.values(sectorStats);

  // Get unique sectors for filter
  const sectors = [...new Set(procedures.map(p => p.procedure.sector.name))];

  // Filter procedures
  const filteredProcedures = procedures.filter(proc => {
    const matchSearch = proc.procedure.name.toLowerCase().includes(searchTerm.toLowerCase()) || proc.procedure.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchSector = selectedSector === "all" || proc.procedure.sector.name === selectedSector;
    return matchSearch && matchSector;
  });

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899", "#14B8A6", "#F97316"];

  const pieData = [
    { name: "Đã giải quyết", value: totalStats.resolved },
    { name: "Chưa giải quyết", value: totalStats.unresolved },
  ];

  const resolutionData = [
    { name: "Trước hạn", value: totalStats.resolvedEarly, color: "#10B981" },
    { name: "Đúng hạn", value: totalStats.resolvedOnTime, color: "#3B82F6" },
    { name: "Quá hạn", value: totalStats.resolvedOverdue, color: "#EF4444" },
  ];

  const completionRate = totalStats.received > 0 ? ((totalStats.resolved / totalStats.received) * 100).toFixed(1) : 0;

  return (
    <div className=" bg-gray-50 p-6">
      <div className="mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Thống kê Thủ tục Hành chính</h1>
          <p className="text-gray-600">Trung tâm Phục vụ hành chính công - Xã Giao Thủy, Ninh Bình</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 mb-8">
          <div className="bg-white rounded-lg shadow p-3">
            <div className="flex items-center justify-between mb-4">
              <div className="p-1 bg-blue-100 rounded-lg">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Tổng tiếp nhận</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">{totalStats.received}</div>
            <p className="text-sm text-gray-600 mt-2">Hồ sơ đã tiếp nhận</p>
          </div>

          <div className="bg-white rounded-lg shadow p-3">
            <div className="flex items-center justify-between mb-4">
              <div className=" bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Đã giải quyết</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">{totalStats.resolved}</div>
            <p className="text-sm text-gray-600 mt-2">Hồ sơ hoàn thành</p>
          </div>

          <div className="bg-white rounded-lg shadow p-3">
            <div className="flex items-center justify-between mb-4">
              <div className=" bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Đang xử lý</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">{totalStats.unresolved}</div>
            <p className="text-sm text-gray-600 mt-2">Hồ sơ chưa xử lý xong</p>
          </div>

          <div className="bg-white rounded-lg shadow p-3">
            <div className="flex items-center justify-between mb-4">
              <div className=" bg-purple-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">Tỷ lệ hoàn thành</span>
            </div>
            <div className="text-3xl font-bold text-gray-900">{completionRate}%</div>
            <p className="text-sm text-gray-600 mt-2">Hiệu suất giải quyết</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Pie Chart */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Tỷ lệ giải quyết hồ sơ</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" labelLine={false} label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`} outerRadius={100} fill="#8884d8" dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? "#10B981" : "#F59E0B"} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Resolution Quality */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Chất lượng giải quyết</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={resolutionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {resolutionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sector Statistics Chart */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Thống kê theo lĩnh vực</h2>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={sectorChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-15} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="received" name="Tiếp nhận" fill="#3B82F6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="resolved" name="Đã giải quyết" fill="#10B981" radius={[8, 8, 0, 0]} />
              <Bar dataKey="unresolved" name="Chưa giải quyết" fill="#F59E0B" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Tìm kiếm thủ tục theo tên hoặc mã..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="md:w-64">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  value={selectedSector}
                  onChange={e => setSelectedSector(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  <option value="all">Tất cả lĩnh vực</option>
                  {sectors.map(sector => (
                    <option key={sector} value={sector}>
                      {sector}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Procedures Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider">Mã thủ tục</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider">Tên thủ tục</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider">Lĩnh vực</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500  tracking-wider">Tiếp nhận</th>
                  <th className="text-center text-xs font-medium text-gray-500  tracking-wider">Đã giải quyết</th>
                  <th className="text-center text-xs font-medium text-gray-500  tracking-wider">Chưa giải quyết</th>
                  <th className="text-center text-xs font-medium text-gray-500  tracking-wider">Tỷ lệ hoàn thành</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProcedures.map((proc, index) => {
                  const rate = proc.received > 0 ? ((proc.resolved / proc.received) * 100).toFixed(0) : 0;
                  return (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{proc.procedure.code}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 max-w-md">
                        <div className="line-clamp-2">{proc.procedure.name}</div>
                        <span className="text-xs text-gray-500 mt-1 inline-block">{proc.procedureLevel.name}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">{proc.procedure.sector.name}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span className="text-sm font-semibold text-gray-900">{proc.received}</span>
                        <div className="text-xs text-gray-500">Online: {proc.receivedOnline}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span className="text-sm font-semibold text-green-600">{proc.resolved}</span>
                        <div className="text-xs text-gray-500">Sớm: {proc.resolvedEarly}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span className={`text-sm font-semibold ${proc.unresolved > 0 ? "text-yellow-600" : "text-gray-400"}`}>{proc.unresolved}</span>
                        {proc.unresolvedOverdue > 0 && <div className="text-xs text-red-600">Quá hạn: {proc.unresolvedOverdue}</div>}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <div className="flex items-center justify-center">
                          <div className="w-16">
                            <div className="text-sm font-semibold text-gray-900">{rate}%</div>
                            <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                              <div className={`h-2 rounded-full ${rate >= 90 ? "bg-green-500" : rate >= 70 ? "bg-yellow-500" : "bg-red-500"}`} style={{ width: `${rate}%` }}></div>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredProcedures.length === 0 && (
            <div className="text-center py-12">
              <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Không tìm thấy thủ tục nào phù hợp</p>
            </div>
          )}
        </div>

        {/* Pagination info */}
        {filteredProcedures.length > 0 && (
          <div className="mt-6 bg-white rounded-lg shadow px-6 py-4">
            <p className="text-sm text-gray-600 text-center">
              Hiển thị <span className="font-medium">{filteredProcedures.length}</span> thủ tục
            </p>
          </div>
        )}

        {/* Additional Statistics */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Resolution Speed */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg shadow p-6 border border-green-200">
            <h3 className="text-lg font-semibold text-green-900 mb-4">Tốc độ giải quyết</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-green-700">Trước hạn</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-green-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: `${totalStats.resolved > 0 ? (totalStats.resolvedEarly / totalStats.resolved) * 100 : 0}%` }}></div>
                  </div>
                  <span className="text-sm font-semibold text-green-900 w-12 text-right">{totalStats.resolvedEarly}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-700">Đúng hạn</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-blue-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${totalStats.resolved > 0 ? (totalStats.resolvedOnTime / totalStats.resolved) * 100 : 0}%` }}></div>
                  </div>
                  <span className="text-sm font-semibold text-blue-900 w-12 text-right">{totalStats.resolvedOnTime}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-red-700">Quá hạn</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-red-200 rounded-full h-2">
                    <div className="bg-red-600 h-2 rounded-full" style={{ width: `${totalStats.resolved > 0 ? (totalStats.resolvedOverdue / totalStats.resolved) * 100 : 0}%` }}></div>
                  </div>
                  <span className="text-sm font-semibold text-red-900 w-12 text-right">{totalStats.resolvedOverdue}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Online vs Direct */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg shadow p-6 border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Kênh tiếp nhận</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-blue-700">Trực tuyến</span>
                  <span className="text-2xl font-bold text-blue-900">{procedures.reduce((sum, p) => sum + p.receivedOnline, 0)}</span>
                </div>
                <div className="w-full bg-blue-200 rounded-full h-3">
                  <div className="bg-blue-600 h-3 rounded-full" style={{ width: "100%" }}></div>
                </div>
                <p className="text-xs text-blue-600 mt-1">{totalStats.received > 0 ? ((procedures.reduce((sum, p) => sum + p.receivedOnline, 0) / totalStats.received) * 100).toFixed(1) : 0}% tổng hồ sơ</p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Trực tiếp</span>
                  <span className="text-2xl font-bold text-gray-900">{procedures.reduce((sum, p) => sum + p.receivedDirect, 0)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-gray-600 h-3 rounded-full" style={{ width: `${totalStats.received > 0 ? (procedures.reduce((sum, p) => sum + p.receivedDirect, 0) / totalStats.received) * 100 : 0}%` }}></div>
                </div>
                <p className="text-xs text-gray-600 mt-1">{totalStats.received > 0 ? ((procedures.reduce((sum, p) => sum + p.receivedDirect, 0) / totalStats.received) * 100).toFixed(1) : 0}% tổng hồ sơ</p>
              </div>
            </div>
          </div>

          {/* Top Procedures */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg shadow p-6 border border-purple-200">
            <h3 className="text-lg font-semibold text-purple-900 mb-4">Top 5 thủ tục</h3>
            <div className="space-y-3">
              {[...procedures]
                .sort((a, b) => b.received - a.received)
                .slice(0, 5)
                .map((proc, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        idx === 0 ? "bg-yellow-400 text-yellow-900" : idx === 1 ? "bg-gray-300 text-gray-700" : idx === 2 ? "bg-orange-300 text-orange-900" : "bg-purple-200 text-purple-700"
                      }`}
                    >
                      {idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-purple-900 font-medium truncate">{proc.procedure.name}</p>
                      <p className="text-xs text-purple-600">{proc.received} hồ sơ</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Chỉ số hiệu suất theo lĩnh vực</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(sectorStats).map(([sector, stats]) => {
              const rate = stats.received > 0 ? ((stats.resolved / stats.received) * 100).toFixed(1) : 0;
              return (
                <div key={sector} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h4 className="font-semibold text-gray-900 mb-3 truncate">{sector}</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Tiếp nhận:</span>
                      <span className="font-semibold text-blue-600">{stats.received}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Đã giải quyết:</span>
                      <span className="font-semibold text-green-600">{stats.resolved}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Đang xử lý:</span>
                      <span className="font-semibold text-yellow-600">{stats.unresolved}</span>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-500">Tỷ lệ hoàn thành</span>
                        <span className="text-sm font-bold text-gray-900">{rate}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className={`h-2 rounded-full transition-all ${rate >= 90 ? "bg-green-500" : rate >= 70 ? "bg-yellow-500" : rate >= 50 ? "bg-orange-500" : "bg-red-500"}`} style={{ width: `${rate}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcedureStatistics;
