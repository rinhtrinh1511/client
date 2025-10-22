import { Calendar, ChevronRight, ChevronRightIcon, ChevronsRight, Database, FileCheck, FileText, Search, TrendingUp, User, Users, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { getData, getDataStatistical, resetData } from "../store/slices/dataSlice";
import { checkSign } from "../store/slices/signSlice";
import { formatDate } from "../utils/format";
import { formatDateTime } from "../utils/formatTime";
import { getAllDossiList, getDueSoon } from "../store/slices/dataSlice2";
import DueSoon from "../component/abc";
import ShowPoint from "../component/ShowPoint";
import { useParams } from "react-router-dom";
import AgencyStatsTable from "../component/3";
import WorkListTable from "../component/4";
import StatisticsTabs from "../component/4";
import StatisticsButtons from "../component/4";

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-lg shadow-sm p-4 border border-slate-200">
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-xs text-slate-600">{label}</p>
        <p className="text-xl font-bold text-slate-900">{value}</p>
      </div>
    </div>
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white p-3 rounded-lg shadow-lg border border-slate-200">
      <p className="font-semibold text-slate-900 text-sm mb-2">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
          <span className="text-slate-600">{entry.name}:</span>
          <span className="font-semibold">{entry.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

const DossierModal = ({ isOpen, onClose, dossiers, loading }) => {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDossier, setSelectedDossier] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [methodFilter, setMethodFilter] = useState("all");
  const [thuTuc, setThuTuc] = useState("all");
  const itemsPerPage = 10;
  const filtered = useMemo(() => {
    let result = dossiers.filter(d => d.code?.toLowerCase().includes(search.toLowerCase()) || d.fullname?.toLowerCase().includes(search.toLowerCase()) || d.phoneNumber?.includes(search));

    // Lọc theo trạng thái
    if (statusFilter !== "all") {
      result = result.filter(d => {
        const statusName = d.status || "";

        return statusName === statusFilter;
      });
    }

    // Lọc theo hình thức
    if (methodFilter !== "all") {
      result = result.filter(d => {
        const methodName = d.applyMethod2 === "Gửi hồ sơ thông qua VNPost" ? "VNPost" : d.applyMethod2 || "";
        return methodName === methodFilter;
      });
    }

    if (thuTuc !== "all") {
      result = result.filter(d => {
        const methodName = d.receivingKind || "";
        return methodName === thuTuc;
      });
    }

    return result;
  }, [dossiers, search, statusFilter, methodFilter, thuTuc]);

  useEffect(() => {
    if (selectedDossier == undefined) return;
    dispatch(
      checkSign({
        id: selectedDossier.id,
        name: selectedDossier?.receivingKind,
      })
    );
  });
  // Reset về trang 1 khi search hoặc filter
  const handleSearch = value => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleStatusFilter = value => {
    setStatusFilter(value);
    setCurrentPage(1);
  };
  const handleStatus = value => {
    setMethodFilter(value);
    setCurrentPage(1);
  };

  const handleThutuc = value => {
    setThuTuc(value);
    setCurrentPage(1);
  };

  // Lấy danh sách trạng thái unique
  const statusOptions = useMemo(() => {
    const statuses = new Set();
    dossiers.forEach(d => {
      const statusName = d.status;
      if (statusName) statuses.add(statusName);
    });
    return Array.from(statuses);
  }, [dossiers]);

  const statusOptions2 = useMemo(() => {
    const statuses = new Set();
    dossiers.forEach(d => {
      const statusName = d.applyMethod2 === "Gửi hồ sơ thông qua VNPost" ? "VNPost" : d.applyMethod2 || "";
      if (statusName) statuses.add(statusName);
    });
    return Array.from(statuses);
  }, [dossiers]);

  const statusOptions3 = useMemo(() => {
    const statuses = new Set();
    dossiers.forEach(d => {
      const statusName = d.receivingKind;
      if (statusName) statuses.add(statusName);
    });
    return Array.from(statuses);
  }, [dossiers]);

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  if (!isOpen) return null;

  // Detail Modal
  if (selectedDossier) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-auto">
          {/* Header */}
          <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between sticky top-0">
            <div className="flex items-center gap-4">
              {/* Mã hồ sơ */}
              <span>Chi tiết hồ sơ</span>
              <h2 className="text-sm font-mono text-slate-900">{selectedDossier.code}</h2>

              {/* Ký thành phần */}
              <div className="flex items-center gap-1">
                <span className="text-xs text-slate-600">Ký thành phần:</span>
                {selectedDossier.kyThanhPhan === "Y" ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-green-700">
                    <FileCheck className="w-3 h-3 text-green-600" />
                    Đã ký
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-gray-600">
                    <X className="w-3 h-3 text-red-600" />
                    Chưa ký
                  </span>
                )}
              </div>

              {/* Ký kết quả */}
              <div className="flex items-center gap-1">
                <span className="text-xs text-slate-600">Ký kết quả:</span>
                {selectedDossier.kyKetQua === "Y" ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-green-700">
                    <FileCheck className="w-3 h-3 text-green-600" />
                    Đã ký
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-gray-600">
                    <X className="w-3 h-3 text-red-600" />
                    Chưa ký
                  </span>
                )}
              </div>
            </div>

            {/* Nút đóng */}
            <button onClick={() => setSelectedDossier(null)} className="p-2 hover:bg-slate-200 rounded-lg transition">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Thông tin người nộp */}
            <section>
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <User className="w-4 h-4" />
                Thông tin người nộp
              </h3>
              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg">
                <div>
                  <span className="text-xs text-slate-600">Họ và tên: </span>
                  <span className="text-xs font-semibold text-slate-900">{selectedDossier.fullname}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-600">Số điện thoại: </span>
                  <span className="text-xs font-semibold text-slate-900">{selectedDossier.phoneNumber}</span>
                </div>
              </div>
            </section>

            {/* Thông tin thủ tục */}
            <section>
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <FileCheck className="w-4 h-4" />
                Thông tin thủ tục
              </h3>
              <div className="space-y-2 bg-slate-50 p-4 rounded-lg">
                <div>
                  <span className="text-xs text-slate-600">Tên thủ tục: </span>
                  <span className="text-sm text-slate-900">{selectedDossier.procedureName || "-"}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-slate-600">Mã thủ tục: </span>
                    <span className="text-sm font-mono text-slate-900">{selectedDossier.procedureCode || "-"}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-600">Lĩnh vực: </span>
                    <span className="text-sm text-slate-900">{selectedDossier.receivingKind || "-"}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Trạng thái xử lý */}
            <section>
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Trạng thái xử lý
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-lg">
                  <span className="text-xs text-slate-600">Trạng thái: </span>
                  <span className="inline-flex px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">{selectedDossier.status || "-"}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg">
                  <span className="text-xs text-slate-600">Hình thức nộp: </span>
                  <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${selectedDossier.applyMethod === "Trực tuyến" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"}`}>
                    {selectedDossier.applyMethod || "-"}
                  </span>
                </div>
              </div>
            </section>

            {/* Tình trạng số hóa */}
            <section>
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <Database className="w-4 h-4" />
                Tình trạng số hóa
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { key: "tp", label: "Thành phần hồ sơ" },
                  { key: "kq", label: "Kết quả xử lý" },
                  { key: "digitizingStatus", label: "Lưu kho" },
                ].map(({ key, label }) => (
                  <div key={key} className="bg-slate-50 p-4 rounded-lg text-center">
                    <p className="text-xs text-slate-600 mb-2">{label}</p>
                    <div className="flex items-center justify-center mb-2">
                      {selectedDossier[key] === "Y" ? (
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <FileCheck className="w-4 h-4 text-green-600" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                          <X className="w-4 h-4 text-red-600" />
                        </div>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-slate-900">{getStatusText(selectedDossier[key], key)}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Thời gian xử lý */}
            <section>
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Thời gian xử lý
              </h3>
              <div className="grid grid-cols-3 gap-4 bg-slate-50 p-4 rounded-lg">
                {[
                  { label: "Ngày tiếp nhận", date: selectedDossier.acceptedDate },
                  { label: "Ngày hẹn trả", date: selectedDossier.appointmentDate },
                  { label: "Ngày có kết quả", date: selectedDossier.completedDate },
                ].map(({ label, date }) => (
                  <div key={label}>
                    <span className="text-xs text-slate-600">{label}: </span>
                    <span className="text-sm font-semibold text-slate-900">{formatDateTime(date)}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Tốc độ xử lý */}
            <section>
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Tốc độ xử lý
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-lg">
                  <p className="text-xs text-slate-600 mb-1">Thời gian xử lý thực tế</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {(() => {
                      if (!selectedDossier.acceptedDate || !selectedDossier.completedDate) return "-";
                      const start = new Date(selectedDossier.acceptedDate);
                      const end = new Date(selectedDossier.completedDate);
                      const diffMs = end - start;
                      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
                      const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

                      if (diffHours > 24) {
                        const days = Math.floor(diffHours / 24);
                        const hours = diffHours % 24;
                        return `${days} ngày ${hours}h`;
                      } else if (diffHours > 0) {
                        return `${diffHours}h ${diffMins}m`;
                      } else {
                        return `${diffMins} phút`;
                      }
                    })()}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Từ tiếp nhận đến hoàn thành</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg">
                  <p className="text-xs text-slate-600 mb-1">So với hạn hẹn</p>
                  <p
                    className={`text-2xl font-bold ${(() => {
                      if (!selectedDossier.appointmentDate || !selectedDossier.completedDate) return "text-slate-600";
                      const appointment = new Date(selectedDossier.appointmentDate);
                      const completed = new Date(selectedDossier.completedDate);
                      return completed <= appointment ? "text-green-600" : "text-red-600";
                    })()}`}
                  >
                    {(() => {
                      if (!selectedDossier.appointmentDate || !selectedDossier.completedDate) return "-";
                      const appointment = new Date(selectedDossier.appointmentDate);
                      const completed = new Date(selectedDossier.completedDate);
                      const diffMs = completed - appointment;
                      const diffHours = Math.floor(Math.abs(diffMs) / (1000 * 60 * 60));
                      const diffMinutes = Math.floor((Math.abs(diffMs) % (1000 * 60 * 60)) / (1000 * 60));

                      const isEarly = diffMs < 0;
                      const prefix = isEarly ? "Sớm" : "Trễ";

                      if (diffHours >= 24) {
                        const days = Math.floor(diffHours / 24);
                        const remainingHours = diffHours % 24;
                        return remainingHours > 0 ? `${prefix} ${days} ngày ${remainingHours}h` : `${prefix} ${days} ngày`;
                      } else if (diffHours > 0) {
                        return diffMinutes > 0 ? `${prefix} ${diffHours}h ${diffMinutes}ph` : `${prefix} ${diffHours}h`;
                      } else if (diffMinutes > 0) {
                        return `${prefix} ${diffMinutes}ph`;
                      } else {
                        return "Đúng hẹn";
                      }
                    })()}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {(() => {
                      if (!selectedDossier.appointmentDate || !selectedDossier.completedDate) return "";
                      const appointment = new Date(selectedDossier.appointmentDate);
                      const completed = new Date(selectedDossier.completedDate);
                      return completed <= appointment ? "Trả trước hạn" : "Trả trễ hạn";
                    })()}
                  </p>
                </div>
              </div>
            </section>

            {/* Tình trạng lưu kho */}
            <section>
              <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <Database className="w-4 h-4" />
                Tình trạng lưu kho
              </h3>
              <div className="bg-slate-50 p-4 rounded-lg text-center">
                <div className="flex items-center justify-center mb-2">
                  {selectedDossier.tp === "Y" && selectedDossier.kq === "Y" && selectedDossier.digitizingStatus === "Y" ? (
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Database className="w-6 h-6 text-green-600" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                      <X className="w-6 h-6 text-red-600" />
                    </div>
                  )}
                </div>
                <p className="text-lg font-semibold text-slate-900">{selectedDossier.tp === "Y" && selectedDossier.kq === "Y" && selectedDossier.digitizingStatus === "Y" ? "Đã lưu kho" : "Chưa lưu kho"}</p>
                <p className="text-xs text-slate-600 mt-1">{selectedDossier.tp === "Y" && selectedDossier.kq === "Y" && selectedDossier.digitizingStatus === "Y" ? "Hồ sơ đã được lưu trữ vào kho" : "Hồ sơ chưa được lưu vào kho lưu trữ"}</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Danh sách hồ sơ</h2>
            <p className="text-sm text-slate-600">Tổng số: {dossiers.length} hồ sơ</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-lg transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-slate-200">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={e => handleSearch(e.target.value)}
                placeholder="Tìm theo mã hồ sơ, họ tên, số điện thoại..."
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select value={thuTuc} onChange={e => handleThutuc(e.target.value)} className="p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option value="all">Tất cả lĩnh vực</option>
              {statusOptions3.map(status => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={e => handleStatusFilter(e.target.value)}
              className="px-3 py-2 bg-white text-gray-700 text-sm border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400 transition-all duration-200 cursor-pointer"
            >
              <option value="all" className="text-gray-500">
                Tất cả trạng thái
              </option>
              {statusOptions.map(status => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <select value={methodFilter} onChange={e => handleStatus(e.target.value)} className="p-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option value="all">Tất cả hình thức</option>
              {statusOptions2.map(status => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto p-8">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 sticky top-0">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Mã hồ sơ</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Họ tên</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">SĐT</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Thủ tục</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Trạng thái</th>
                <th className="px-4 py-3 text-center font-semibold text-slate-700">Hình thức nhận K/Q</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Ngày nộp</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((d, i) => (
                <tr key={d.id} className={`border-t border-slate-100 hover:bg-blue-50 cursor-pointer ${i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}`} onClick={() => setSelectedDossier(d)}>
                  <td className="px-4 py-3 font-mono text-xs text-blue-600">{d.code}</td>
                  <td className="px-4 py-3 font-medium">{d.fullname}</td>
                  <td className="px-4 py-3 text-slate-600">{d.phoneNumber}</td>
                  <td className="px-4 py-3 text-slate-700 max-w-xs truncate" title={d.procedureName}>
                    {d.procedureName || "-"}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">{d.status || "-"}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${d.applyMethod2 === "Nhận trực tuyến" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"}`}>
                      {d.applyMethod2 === "Gửi hồ sơ thông qua VNPost" ? "VNPost" : d.applyMethod2 || "--"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{formatDate(d.acceptedDate)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {paginatedData.length === 0 && <div className="text-center py-12 text-slate-500">Không tìm thấy hồ sơ nào</div>}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filtered.length)} / {filtered.length}
            </p>
            <div className="flex items-center gap-2">
              <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1} className="px-3 py-1 border border-slate-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition">
                ««
              </button>
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 border border-slate-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition"
              >
                «
              </button>

              {/* Page numbers */}
              <div className="flex gap-1">
                {(() => {
                  const pages = [];
                  const maxVisible = 5;
                  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
                  let endPage = Math.min(totalPages, startPage + maxVisible - 1);

                  // Điều chỉnh startPage nếu endPage chạm đỉnh
                  if (endPage - startPage + 1 < maxVisible) {
                    startPage = Math.max(1, endPage - maxVisible + 1);
                  }

                  // Chỉ hiển thị trang 1 và ... nếu startPage > 1
                  if (startPage > 1) {
                    pages.push(
                      <button key={1} onClick={() => setCurrentPage(1)} className="px-3 py-1 border border-slate-300 rounded-lg text-sm hover:bg-slate-50 transition">
                        1
                      </button>
                    );
                    if (startPage > 2) {
                      pages.push(
                        <span key="dots1" className="px-2 text-slate-400">
                          ...
                        </span>
                      );
                    }
                  }

                  // Hiển thị các trang từ startPage đến endPage
                  for (let i = startPage; i <= endPage; i++) {
                    // Không hiển thị trang 1 và totalPages lại lần nữa
                    if (i === 1 && startPage > 1) continue;
                    if (i === totalPages && endPage < totalPages) continue;

                    pages.push(
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i)}
                        className={`px-3 py-1 border rounded-lg text-sm transition ${currentPage === i ? "bg-blue-600 text-white border-blue-600 font-semibold" : "border-slate-300 hover:bg-slate-50"}`}
                      >
                        {i}
                      </button>
                    );
                  }

                  // Chỉ hiển thị ... và trang cuối nếu endPage < totalPages
                  if (endPage < totalPages) {
                    if (endPage < totalPages - 1) {
                      pages.push(
                        <span key="dots2" className="px-2 text-slate-400">
                          ...
                        </span>
                      );
                    }
                    pages.push(
                      <button key={totalPages} onClick={() => setCurrentPage(totalPages)} className="px-3 py-1 border border-slate-300 rounded-lg text-sm hover:bg-slate-50 transition">
                        {totalPages}
                      </button>
                    );
                  }

                  return pages;
                })()}
              </div>

              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border border-slate-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition"
              >
                »
              </button>
              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border border-slate-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition"
              >
                »»
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const processTableData = dossiers => {
  const procedures = dossiers.filter(item => item.receivingKind);

  const grouped = procedures.reduce((acc, item) => {
    const kind = item.receivingKind;

    if (!acc[kind]) {
      acc[kind] = {
        name: kind,
        soLuong: 0,
        nhanTrucTiep: 0,
        traTrucTiep: 0,
        nhanTrucTuyen: 0,
        traTrucTuyen: 0,
        luuKho: 0,
        kyso: 0,
      };
    }

    acc[kind].soLuong += 1;

    // Phân loại nhận hồ sơ
    if (item.applyMethod === "Trực tuyến") {
      acc[kind].nhanTrucTuyen += 1;
    } else {
      acc[kind].nhanTrucTiep += 1;
    }

    // Phân loại trả kết quả (chỉ tính khi đã trả kết quả)
    if (item.status === "Đã trả kết quả") {
      if (item.applyMethod2 === "Nhận trực tuyến") {
        acc[kind].traTrucTuyen += 1;
      } else {
        acc[kind].traTrucTiep += 1;
      }
    }

    // Đếm số lượng lưu kho
    if (item.digitizingStatus === "Y") {
      acc[kind].luuKho += 1;
    }

    // Đếm số lượng ký số
    if (item.tp === "Y" && item.kq === "Y") {
      acc[kind].kyso += 1;
    }

    return acc;
  }, {});

  return Object.values(grouped);
};

export default function AgencyStatisticsPage({ monthsCount = 10 }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [dossiers, setDossiers] = useState([]);
  const [agencies, setAgencies] = useState([]);
  const [data, setData] = useState([]);
  const [duesoon, setDueSoon] = useState([]);
  const { dataHoSo, loading, statistical, loadingData, loadingStatis } = useSelector(state => state.statistics);
  const { data2 } = useSelector(state => state.data2);
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const { id } = useParams();
  const monthss = [
    { value: 0, label: "Tất cả" },
    { value: 12, label: "Tháng 12" },
    { value: 11, label: "Tháng 11" },
    { value: 10, label: "Tháng 10" },
    { value: 9, label: "Tháng 9" },
    { value: 8, label: "Tháng 8" },
    { value: 7, label: "Tháng 7" },
    { value: 6, label: "Tháng 6" },
    { value: 5, label: "Tháng 5" },
    { value: 4, label: "Tháng 4" },
    { value: 3, label: "Tháng 3" },
    { value: 2, label: "Tháng 2" },
    { value: 1, label: "Tháng 1" },
  ];
  const dispatch = useDispatch();
  useEffect(() => {
    setAgencies([]);
    setDossiers([]);
    dispatch(resetData());
    dispatch(getData(selectedMonth));
    dispatch(getDueSoon(selectedMonth));
  }, [dispatch, selectedMonth]);

  useEffect(() => {
    async function GetStatis() {
      await dispatch(getDataStatistical());
      await dispatch(getAllDossiList(10, "1"));
    }

    GetStatis();
  }, [dispatch, selectedMonth]);

  useEffect(() => {
    if (!statistical) return;
    setData(statistical);
  }, [statistical]);

  useEffect(() => {
    if (!data2) return;
    setDueSoon(data2.data);
  }, [data2]);

  useEffect(() => {
    if (dataHoSo && dataHoSo.length > 0) {
      setAgencies(dataHoSo[0]);
      setDossiers(dataHoSo.slice(1));
    }
  }, [dataHoSo]);

  const tableData = processTableData(dossiers);
  const monthlyData = useMemo(() => {
    if (!Array.isArray(data) || data.length === 0) return [];

    // map qua 12 tháng
    return data.map((monthData, index) => {
      if (!Array.isArray(monthData) || monthData.length === 0) {
        return {
          month: `Tháng ${index + 1}`,
          trucTuyen: 0,
          trucTiep: 0,
          tongXuLy: 0,
        };
      }

      // Tính tổng cho từng loại
      const tongXuLy = monthData.reduce((sum, a) => sum + (Number(a.tongXuLy) || 0), 0);
      const trucTiep = monthData.reduce((sum, a) => sum + (Number(a.trucTiep) || 0), 0);
      const trucTuyen = monthData.reduce((sum, a) => sum + (Number(a.trucTuyen) || 0), 0);

      return {
        month: `Tháng ${index + 1}`,
        trucTuyen,
        trucTiep,
        tongXuLy,
      };
    });
  }, [data]);

  const stats = useMemo(
    () => ({
      totalXuLy: agencies.tongXuLy,
      totalTrucTuyen: agencies.trucTuyen,
      totalTrucTiep: agencies.trucTiep,
      totalLuuKho: agencies.luuKho,
    }),
    [agencies]
  );
  const [showUnstored, setShowUnstored] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // Tính số hồ sơ chưa lưu kho
  const unstoredDossiers = useMemo(() => {
    return dossiers.filter(d => d.status === "Đã trả kết quả" && (d.tp != "Y" || d.kq != "Y" || d.digitizingStatus != "Y"));
  }, [dossiers]);
  const resultDossiers = useMemo(() => {
    return dossiers.filter(d => d.status === "Có kết quả");
  }, [dossiers]);

  return (
    <>
      <div className="bg-gradient-to-br rounded-2xl from-slate-50 to-slate-100 p-4 lg:p-6">
        <div className="max-w-7xl mx-auto space-y-6 mt-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Báo cáo thống kê tháng đã xử lý</h1>
              <span className="text-sm text-slate-600 mt-1">Tổng quan và phân tích hồ sơ</span>
              <select value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)} className="text-sm outline-none cursor-pointer p-1 rounded bg-white">
                {monthss.map(month => (
                  <option key={month.value} value={month.value}>
                    {month.label}
                  </option>
                ))}
              </select>
            </div>

            <button onClick={() => setModalOpen(true)} className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">
              <FileCheck className="w-4 h-4" />
              Xem tất cả hồ sơ
            </button>
          </div>
          <StatisticsButtons />
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {loading ? (
              Array(4)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="rounded-xl p-4 bg-white shadow-sm border border-slate-200 animate-pulse">
                    <div className="h-10 w-10 bg-slate-200 rounded-full mb-3"></div>
                    <div className="h-4 bg-slate-200 rounded w-2/3 mb-2"></div>
                    <div className="h-6 bg-slate-300 rounded w-1/2"></div>
                  </div>
                ))
            ) : (
              <>
                <StatCard icon={TrendingUp} label="Tổng xử lý" value={stats.totalXuLy || 0} color="bg-blue-600" />
                <StatCard icon={FileText} label="Trực tuyến" value={stats.totalTrucTuyen || 0} color="bg-emerald-600" />
                <StatCard icon={Users} label="Trực tiếp" value={stats.totalTrucTiep || 0} color="bg-amber-600" />
                <StatCard icon={Database} label="Lưu kho" value={stats.totalLuuKho || 0} color="bg-purple-600" />
              </>
            )}
          </div>
          <ShowPoint id={id} />

          {/* Chart */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-4">
            <h2 className="font-semibold text-slate-900 mb-4">Biểu đồ xu hướng</h2>

            {loading ? (
              <div className="w-full h-[300px] flex flex-col justify-center items-center animate-pulse">
                <div className="w-5/6 h-40 bg-slate-200 rounded mb-4"></div>
                <div className="w-2/3 h-4 bg-slate-200 rounded mb-2"></div>
                <div className="w-1/2 h-4 bg-slate-200 rounded"></div>
              </div>
            ) : (
              <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer>
                  <ComposedChart data={monthlyData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }} style={{ cursor: "pointer" }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend iconType="circle" iconSize={8} />
                    <Bar dataKey="trucTuyen" name="Trực tuyến" fill="#10b981" radius={[3, 3, 0, 0]} barSize={16} />
                    <Bar dataKey="trucTiep" name="Trực tiếp" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={16} />
                    <Line type="monotone" dataKey="tongXuLy" stroke="#2563eb" strokeWidth={1} dot={{ r: 4 }} name="Tổng xử lý" />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Agencies Table */}
          {loading ? (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 text-center">
              <div className="flex justify-center mb-3">
                <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <span className="text-slate-600 text-sm">Đang tải dữ liệu đơn vị...</span>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-slate-900">Đơn vị</h2>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-slate-600">
                      Tổng hồ sơ: <span className="font-semibold text-slate-900">{dossiers.length.toLocaleString()}</span>
                    </span>
                    <span className="text-amber-600">
                      Chưa trả kết quả:{" "}
                      <span className="font-semibold text-amber-600">
                        <button onClick={() => setShowResult(true)} className="ml-1 font-semibold text-amber-600 hover:text-amber-700 hover:underline cursor-pointer transition">
                          {resultDossiers.length}
                        </button>
                      </span>
                    </span>
                    <span className="text-red-600">
                      Chưa lưu kho:{" "}
                      <span className="font-semibold">
                        <button onClick={() => setShowUnstored(true)} className="ml-1 font-semibold text-red-600 hover:text-red-700 hover:underline cursor-pointer transition">
                          {unstoredDossiers.length}
                        </button>
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-slate-700">Tên đơn vị</th>
                      <th className="px-4 py-3 text-center font-semibold text-slate-700">Trực tiếp</th>
                      <th className="px-4 py-3 text-center font-semibold text-slate-700">Trực tuyến</th>
                      <th className="px-4 py-3 text-center font-semibold text-slate-700">Trễ hạn</th>
                      <th className="px-4 py-3 text-center font-semibold text-slate-700">Tổng xử lý</th>
                      <th className="px-4 py-3 text-center font-semibold text-slate-700">Lưu kho</th>
                      <th className="px-4 py-3 text-center font-semibold text-slate-700">Cấp</th>
                    </tr>
                  </thead>
                  <tbody>
                    {!loadingData ? (
                      <tr key={agencies.agencyId} className={`border-t hover:bg-slate-50 bg-slate-50/50}`}>
                        <td className="px-4 py-3 font-medium text-slate-900">{agencies.names}</td>
                        <td className="px-4 py-3 text-center text-slate-700">{(agencies.trucTiep ?? 0).toLocaleString()}</td>
                        <td className="px-4 py-3 text-center text-slate-700">{(agencies.trucTuyen ?? 0).toLocaleString()}</td>
                        <td className="px-4 py-3 text-center text-slate-700">0</td>
                        <td className="px-4 py-3 text-center font-semibold text-blue-600">{(agencies.tongXuLy ?? 0).toLocaleString()}</td>
                        <td className="px-4 py-3 text-center text-slate-700">{(agencies.luuKho ?? 0).toLocaleString()}</td>
                        <td className="px-4 py-3 text-center">
                          <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-slate-100 text-slate-700 text-xs font-medium">{agencies.level ?? "-"}</span>
                        </td>
                      </tr>
                    ) : (
                      <tr>
                        <td colSpan="7">
                          <div className="bg-white rounded-xl shadow-lg flex flex-col items-center justify-center min-h-[84px]">
                            <div className="relative w-8 h-8 mb-2 animate-spin">
                              <div className="absolute top-0 left-1/2 w-2 h-2 bg-blue-500 rounded-full -translate-x-1/2"></div>
                              <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-blue-500 rounded-full -translate-x-1/2"></div>
                              <div className="absolute left-0 top-1/2 w-2 h-2 bg-blue-500 rounded-full -translate-y-1/2"></div>
                              <div className="absolute right-0 top-1/2 w-2 h-2 bg-blue-500 rounded-full -translate-y-1/2"></div>
                            </div>
                            <p className="text-slate-600 text-sm font-medium">Đang tải dữ liệu ...</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          <DueSoon duesoon={duesoon} />
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
              <h2 className="font-semibold text-slate-900">Thống kê tất cả hồ sơ</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Tên thủ tục</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">Số lượng</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">Nhận T.tiếp/T.Tuyến</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">Trả T.tiếp (khác)/T.Tuyến</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">Lưu kho</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">ký số</th>
                    <th className="px-4 py-3 text-center font-semibold text-slate-700">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, index) => {
                    if (row.name === "Thành lập và hoạt động doanh nghiệp (hộ kinh doanh)") {
                      row.name = "ĐKTLH kinh doanh";
                    }
                    return (
                      <tr key={index} className="border-t hover:bg-blue-50 bg-slate-50/50 cursor-pointer">
                        <td className="px-4 py-3 font-medium text-slate-900">{row.name}</td>
                        <td className="px-4 py-3 text-center text-slate-700">{row.soLuong.toLocaleString()}</td>
                        <td className="px-4 py-3 text-center text-slate-700">
                          {row.nhanTrucTiep} / {row.nhanTrucTuyen}
                        </td>
                        <td className="px-4 py-3 text-center font-semibold text-blue-600">
                          {row.traTrucTiep} / {row.traTrucTuyen}
                        </td>
                        <td className="px-4 py-3 text-center text-slate-700">{row.luuKho.toLocaleString()}</td>
                        <td className="px-4 py-3 text-center">Update sau</td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-shadow-2xs hover:text-blue-600">Chi tiết</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <DossierModal isOpen={modalOpen} onClose={() => setModalOpen(false)} dossiers={dossiers} loading={loading} />
      <DossierModal isOpen={showUnstored} onClose={() => setShowUnstored(false)} dossiers={unstoredDossiers} loading={loading} />
      <DossierModal isOpen={showResult} onClose={() => setShowResult(false)} dossiers={resultDossiers} loading={loading} />
    </>
  );
}

const getStatusText = (value, key) => {
  if (key === "digitizingStatus") {
    return value === "Y" ? "Hoàn tất" : "Chưa số hóa";
  }

  if (key === "kq") {
    return value === "Y" ? "Có kết quả xử lý" : "Chưa có kết quả";
  }

  if (key === "tp") {
    return value === "Y" ? "Có thành phần" : "Chưa có thành phần";
  }

  return value || "Chưa có dữ liệu";
};
