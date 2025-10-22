import { User, Mail, Phone, MapPin, Calendar, Shield, Key, CreditCard } from "lucide-react";
import { useSelector } from "react-redux";

const UserProfilePage = () => {
  const { info, loading } = useSelector(s => s.auth);
  const parseJsonString = str => {
    try {
      const parsed = JSON.parse(str);
      return Array.isArray(parsed) ? parsed[0]?.value : str;
    } catch {
      return str;
    }
  };

  const formatDate = dateStr => {
    try {
      return new Date(dateStr).toLocaleDateString("vi-VN", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  const getRoleDisplayName = role => {
    const roleMap = {
      IGATE_MOT_CUA: "Một cửa",
      IGATE_XU_LY_HO_SO: "Xử lý hồ sơ",
      storage4Adm: "Quản trị lưu trữ",
      storage4Emp: "Nhân viên lưu trữ",
      IGATE_BAO_CAO_CV: "Báo cáo công việc",
      CSDL_DAN_CU: "Cơ sở dữ liệu dân cư",
      chungThucAccepter: "Chứng thực",
      ACTIVITI_ADMIN: "Quản trị Activiti",
      ACTIVITI_USER: "Người dùng Activiti",
      ACTIVITI_PROCESS: "Xử lý quy trình",
      trungtamdieuhanh: "Trung tâm điều hành",
    };
    return roleMap[role] || role;
  };

  if (!info || !info.data || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Đang tải thông tin...</p>
        </div>
      </div>
    );
  }

  const data = info.data;

  if (!data.attributes) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Không có dữ liệu người dùng</p>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Tải lại trang
          </button>
        </div>
      </div>
    );
  }

  const attr = data.attributes;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                <User className="w-12 h-12 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">{attr.fullname?.[0] || data.firstName || "Người dùng"}</h1>
                <p className="text-blue-100 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  {data.username}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Thông tin cá nhân */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <User className="w-6 h-6 text-blue-600" />
              Thông tin cá nhân
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <CreditCard className="w-5 h-5 text-gray-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Số CMND</p>
                  <p className="font-semibold text-gray-800">{attr.SoCMND?.[0] || "N/A"}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <CreditCard className="w-5 h-5 text-gray-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Số định danh</p>
                  <p className="font-semibold text-gray-800">{attr.SoDinhDanh?.[0] || attr.identity_number?.[0] || "N/A"}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <CreditCard className="w-5 h-5 text-gray-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Số công dân</p>
                  <p className="font-semibold text-gray-800">{attr.citizen_number?.[0] || "N/A"}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <User className="w-5 h-5 text-gray-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Giới tính</p>
                  <p className="font-semibold text-gray-800">{attr.gender?.[0] === "1" ? "Nữ" : attr.gender?.[0] === "0" ? "Nam" : "N/A"}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <Phone className="w-5 h-5 text-gray-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Số điện thoại</p>
                  <p className="font-semibold text-gray-800">{parseJsonString(attr.phoneNumber?.[0]) || "N/A"}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <Mail className="w-5 h-5 text-gray-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-semibold text-gray-800">{attr.emailFirst?.[0] || parseJsonString(data.email) || "N/A"}</p>
                  <div className="mt-1">
                    {data.emailVerified ? <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Đã xác thực</span> : <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">Chưa xác thực</span>}
                  </div>
                </div>
              </div>

              {attr.address?.[0] && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <MapPin className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Địa chỉ</p>
                    <p className="font-semibold text-gray-800">{attr.address[0]}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Thông tin bảo mật */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Shield className="w-6 h-6 text-blue-600" />
              Thông tin bảo mật
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <Key className="w-5 h-5 text-gray-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Tên đăng nhập</p>
                  <p className="font-semibold text-gray-800">{data.username}</p>
                </div>
              </div>

              {attr.passwordLastUpdatedDate?.[0] && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Lần đổi mật khẩu cuối</p>
                    <p className="font-semibold text-gray-800">{formatDate(attr.passwordLastUpdatedDate[0])}</p>
                  </div>
                </div>
              )}

              {attr.account_id?.[0] && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <CreditCard className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">ID tài khoản</p>
                    <p className="font-mono text-sm text-gray-600 break-all">{attr.account_id[0]}</p>
                  </div>
                </div>
              )}

              {attr.user_id?.[0] && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <CreditCard className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">User ID</p>
                    <p className="font-mono text-sm text-gray-600 break-all">{attr.user_id[0]}</p>
                  </div>
                </div>
              )}

              {attr.type?.[0] && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <Shield className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Loại tài khoản</p>
                    <p className="font-semibold text-gray-800">Type {attr.type[0]}</p>
                  </div>
                </div>
              )}

              {attr.experience?.[0] && (
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <Shield className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Kinh nghiệm</p>
                    <p className="font-mono text-xs text-gray-600 break-all">{attr.experience[0]}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Vai trò và quyền */}
          <div className="bg-white rounded-2xl shadow-lg p-6 lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Shield className="w-6 h-6 text-blue-600" />
              Vai trò và nhóm
            </h2>

            {attr.groups && attr.groups.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {attr.groups
                    .filter(g => g.startsWith("role/"))
                    .map((role, index) => {
                      const roleName = role.replace("role/", "");
                      return (
                        <div key={index} className="flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg border border-blue-200">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">{getRoleDisplayName(roleName)}</span>
                        </div>
                      );
                    })}
                </div>

                {attr.groups.filter(g => !g.startsWith("role/")).length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-sm font-semibold text-gray-600 mb-3">Nhóm khác</h3>
                    <div className="flex flex-wrap gap-2">
                      {attr.groups
                        .filter(g => !g.startsWith("role/"))
                        .map((group, index) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-300">
                            {group}
                          </span>
                        ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <p className="text-gray-500 text-center py-8">Không có vai trò nào</p>
            )}
          </div>

          {/* Quyền hạn - Optional */}
          {attr.permissions && (
            <div className="bg-white rounded-2xl shadow-lg p-6 lg:col-span-2">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Key className="w-6 h-6 text-blue-600" />
                Quyền hạn ({JSON.parse(attr.permissions[0]).length} quyền)
              </h2>
              <div className="max-h-60 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {JSON.parse(attr.permissions[0]).map((perm, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded text-xs">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700">{perm.permission.code}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
