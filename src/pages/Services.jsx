import React, { useMemo, useState, useEffect } from "react";
import { FileText, CheckCircle } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { fetchServices } from "../store/slices/serviceSlice";
import { toVND } from "../utils/format";

const SERVICES_PER_PAGE = 6;

// Parse an toàn: nhận array, JSON string, hoặc null/undefined
const toArray = val => {
  if (Array.isArray(val)) return val;
  if (typeof val === "string" && val.trim()) {
    try {
      return JSON.parse(val);
    } catch {
      return [];
    }
  }
  return [];
};

function Services() {
  const dispatch = useDispatch();
  const { services, loading, error, searchResults, isSearching, searchKeyword } = useSelector(state => state.services);

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedService, setSelectedService] = useState(null);

  const sourceList = isSearching ? searchResults : services;

  useEffect(() => {
    setCurrentPage(1);
  }, [isSearching, searchKeyword, sourceList?.length]);

  const { totalPages, currentServices } = useMemo(() => {
    const total = Math.max(1, Math.ceil((sourceList?.length || 0) / SERVICES_PER_PAGE));
    const page = Math.min(currentPage, total);
    const start = (page - 1) * SERVICES_PER_PAGE;
    return {
      totalPages: total,
      currentServices: sourceList?.slice(start, start + SERVICES_PER_PAGE) || [],
    };
  }, [sourceList, currentPage]);

  const goToPage = p =>
    setCurrentPage(prev => {
      if (p < 1) return 1;
      if (p > totalPages) return totalPages;
      return p;
    });

  return (
    <div className="h-[900px] space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Dịch vụ hành chính</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">Thực hiện các thủ tục hành chính nhanh chóng, tiện lợi ngay tại nhà</p>
      </div>

      {!loading && !error && currentServices?.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-4">
          {currentServices.map(service => {
            const docs = toArray(service.required_documents);
            const key = service.id || service._id || service.slug;
            return (
              <div key={key} className="bg-white rounded-lg shadow border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold text-gray-800">{service.title || service.name || "Không có tiêu đề"}</h3>
                      <p className="text-sm text-gray-600">{service.description || "Không có mô tả."}</p>
                    </div>
                    <FileText className="w-6 h-6 text-blue-600 ml-3" />
                  </div>

                  <div className="space-y-2 mt-3">
                    <div>
                      <p className="font-medium text-gray-700 text-sm mb-1">Giấy tờ cần thiết:</p>
                      {docs.length > 0 ? (
                        <ul className="text-sm text-gray-600 space-y-1">
                          {docs.map((doc, idx) => (
                            <li key={idx} className="flex items-center">
                              <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                              {doc}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-gray-500">Không có dữ liệu.</p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm pt-2">
                      <div>
                        <span className="font-medium text-gray-700">Thời gian: </span>
                        <span className="text-blue-600 font-medium">{service.work_days ?? "—"}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Phí: </span>
                        <span className="text-green-600 font-medium">{toVND(service.price) ?? "—"}</span>
                      </div>
                    </div>

                    <button onClick={() => setSelectedService(service)} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium transition-colors duration-300 mt-3 text-sm">
                      Bắt đầu làm thủ tục
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex min-h-[600px] items-center justify-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
        </div>
      )}

      {/* Pagination */}
      {!loading && !error && totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-6">
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="px-3 py-1 rounded bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed">
            Trang trước
          </button>
          <span className="text-gray-700">
            Trang {currentPage} / {totalPages}
          </span>
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="px-3 py-1 rounded bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed">
            Trang sau
          </button>
        </div>
      )}

      {selectedService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="text-xl font-bold text-gray-800 mb-3">{selectedService.title || selectedService.name}</h3>
            <p className="text-gray-600 mb-5 text-sm">Để tiếp tục, vui lòng chuẩn bị đầy đủ giấy tờ và thông tin cần thiết.</p>
            <div className="flex gap-3">
              <button onClick={() => setSelectedService(null)} className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-50 transition">
                Hủy
              </button>
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition">Tiếp tục</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Services;
