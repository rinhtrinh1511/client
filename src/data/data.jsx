// data/mockData.js
export const heroSlides = [
  {
    title: "Chào mừng đến với UBND Xã Giao Thủy",
    subtitle:
      "Phục vụ nhân dân tận tâm - Xây dựng quê hương văn minh, hiện đại",
    image: "bg-gradient-to-r from-blue-600 via-blue-700 to-green-600",
  },
  {
    title: "Xã Nông Thôn Mới Kiểu Mẫu 2025",
    subtitle:
      "Đạt 19/19 tiêu chí nông thôn mới nâng cao - Hướng tới xã văn minh đô thị",
    image: "bg-gradient-to-r from-green-600 via-emerald-700 to-blue-600",
  },
  {
    title: "Chính Quyền Điện Tử - Dịch Vụ Số",
    subtitle:
      "100% thủ tục hành chính được số hóa - Phục vụ 24/7 mọi lúc mọi nơi",
    image: "bg-gradient-to-r from-purple-600 via-indigo-700 to-blue-600",
  },
];

export const quickStats = [
  {
    icon: "Users",
    label: "Dân số",
    value: "12,543",
    unit: "người",
    color: "blue",
    trend: "+2.3%",
  },
  {
    icon: "Home",
    label: "Hộ gia đình",
    value: "4,231",
    unit: "hộ",
    color: "green",
    trend: "+1.8%",
  },
  {
    icon: "FileText",
    label: "Hồ sơ xử lý",
    value: "847",
    unit: "tháng 9",
    color: "purple",
    trend: "+15%",
  },
  {
    icon: "TrendingUp",
    label: "Tỷ lệ hài lòng",
    value: "98.5",
    unit: "%",
    color: "orange",
    trend: "+0.5%",
  },
];

export const services = [
  {
    id: 1,
    title: "Cấp Giấy Chứng Nhận Hộ Khẩu",
    description:
      "Dịch vụ cấp giấy chứng nhận hộ khẩu thường trú, tạm trú cho công dân",
    time: "2-3 ngày làm việc",
    fee: "50,000 VNĐ",
    icon: "Users",
    category: "Hộ tịch",
    documents: ["CMND/CCCD", "Sổ hộ khẩu", "Đơn đề nghị"],
    process: "Nộp hồ sơ → Thẩm định → Phê duyệt → Trả kết quả",
    rating: 4.8,
    completedThisMonth: 234,
  },
  {
    id: 2,
    title: "Cấp Giấy Chứng Sinh",
    description:
      "Đăng ký khai sinh cho trẻ em dưới 60 ngày tuổi theo quy định pháp luật",
    time: "1 ngày làm việc",
    fee: "Miễn phí",
    icon: "Heart",
    category: "Hộ tịch",
    documents: ["Giấy ra viện", "CMND/CCCD bố mẹ", "Giấy đăng ký kết hôn"],
    process: "Nộp hồ sơ → Kiểm tra → Cấp giấy",
    rating: 4.9,
    completedThisMonth: 45,
  },
  {
    id: 3,
    title: "Cấp Giấy Chứng Tử",
    description: "Đăng ký khai tử trong vòng 3 ngày kể từ ngày tử vong",
    time: "1 ngày làm việc",
    fee: "Miễn phí",
    icon: "FileText",
    category: "Hộ tịch",
    documents: ["Giấy báo tử", "CMND/CCCD", "Sổ hộ khẩu"],
    process: "Nộp hồ sơ → Xác minh → Cấp giấy",
    rating: 4.7,
    completedThisMonth: 12,
  },
  {
    id: 4,
    title: "Xác Nhận Độc Thân",
    description:
      "Cấp giấy xác nhận tình trạng hôn nhân cho các giao dịch dân sự",
    time: "1-2 ngày làm việc",
    fee: "20,000 VNĐ",
    icon: "CheckCircle",
    category: "Xác nhận",
    documents: ["CMND/CCCD", "Đơn đề nghị", "Sổ hộ khẩu"],
    process: "Nộp hồ sơ → Xác minh → Phê duyệt → Trả kết quả",
    rating: 4.6,
    completedThisMonth: 89,
  },
  {
    id: 5,
    title: "Cấp Giấy Phép Xây Dựng",
    description: "Thủ tục cấp phép xây dựng nhà ở riêng lẻ trong khu dân cư",
    time: "15-20 ngày làm việc",
    fee: "200,000 VNĐ",
    icon: "Building",
    category: "Xây dựng",
    documents: [
      "Giấy chứng nhận quyền sử dụng đất",
      "Bản vẽ thiết kế",
      "Đơn đề nghị",
    ],
    process: "Nộp hồ sơ → Thẩm định → Khảo sát → Phê duyệt",
    rating: 4.5,
    completedThisMonth: 23,
  },
  {
    id: 6,
    title: "Đăng Ký Kinh Doanh Hộ Cá Thể",
    description:
      "Hỗ trợ đăng ký giấy phép kinh doanh cho hộ cá thể tại địa phương",
    time: "3-5 ngày làm việc",
    fee: "100,000 VNĐ",
    icon: "Briefcase",
    category: "Kinh doanh",
    documents: [
      "CMND/CCCD",
      "Giấy chứng nhận sức khỏe",
      "Hợp đồng thuê mặt bằng",
    ],
    process: "Nộp hồ sơ → Thẩm định → Kiểm tra → Cấp phép",
    rating: 4.4,
    completedThisMonth: 67,
  },
];

export const news = [
  {
    id: 1,
    title: "Triển khai Chương trình Chuyển đổi số cấp xã 2025",
    date: "15/09/2025",
    category: "Chính sách",
    summary:
      "UBND xã sẽ triển khai hệ thống dịch vụ công trực tuyến mới để phục vụ nhân dân tốt hơn, tiết kiệm thời gian và chi phí.",
    content:
      "Chương trình chuyển đổi số được triển khai nhằm hiện đại hóa quy trình làm việc...",
    image: "tech",
    views: 1234,
    likes: 89,
    featured: true,
  },
  {
    id: 2,
    title: "Khai mạc Festival Văn hóa - Ẩm thực địa phương 2025",
    date: "12/09/2025",
    category: "Văn hóa",
    summary:
      "Lễ hội quy tụ hơn 50 gian hàng đặc sản và nhiều hoạt động văn nghệ hấp dẫn, thu hút hàng nghìn du khách.",
    content:
      "Festival năm nay với chủ đề 'Hương vị quê hương' sẽ diễn ra trong 3 ngày...",
    image: "festival",
    views: 2156,
    likes: 156,
    featured: true,
  },
  {
    id: 3,
    title: "Thông báo lịch nghỉ Tết Trung Thu 2025",
    date: "10/09/2025",
    category: "Thông báo",
    summary:
      "UBND xã thông báo lịch nghỉ Tết Trung Thu và thời gian làm việc bù cho các phòng ban.",
    content: "Căn cứ Nghị định số... về việc nghỉ Tết Trung Thu...",
    image: "announcement",
    views: 856,
    likes: 34,
    featured: false,
  },
  {
    id: 4,
    title: "Kế hoạch xây dựng nông thôn mới nâng cao giai đoạn 2025-2027",
    date: "05/09/2025",
    category: "Phát triển",
    summary:
      "Xã đặt mục tiêu đạt chuẩn nông thôn mới nâng cao vào cuối năm 2025 với 19/19 tiêu chí.",
    content: "Theo kế hoạch, xã sẽ tập trung đầu tư nâng cấp hạ tầng...",
    image: "development",
    views: 1456,
    likes: 78,
    featured: false,
  },
  {
    id: 5,
    title: "Lễ tuyên dương điển hình tiên tiến năm 2025",
    date: "01/09/2025",
    category: "Tuyên dương",
    summary:
      "Vinh danh 50 cá nhân, tập thể có thành tích xuất sắc trong công tác và đời sống xã hội.",
    content: "Lễ tuyên dương nhằm ghi nhận những đóng góp tích cực...",
    image: "award",
    views: 987,
    likes: 67,
    featured: false,
  },
];

export const infrastructure = [
  {
    icon: "TreePine",
    name: "Công viên xanh",
    value: "15 ha",
    status: "Hoàn thành",
  },
  { icon: "Droplets", name: "Nước sạch", value: "100%", status: "Phủ sóng" },
  { icon: "Zap", name: "Điện lưới", value: "100%", status: "Phủ sóng" },
  { icon: "Wifi", name: "Internet", value: "95%", status: "Phủ sóng" },
  { icon: "Bus", name: "Giao thông", value: "98%", status: "Đường cứng" },
  { icon: "GraduationCap", name: "Trường học", value: "8", status: "Trường" },
  {
    icon: "Hospital",
    name: "Y tế",
    value: "1 TYT + 3 THP",
    status: "Hoạt động",
  },
];

export const achievements = [
  {
    title: "Xã Văn Hóa",
    year: "2024",
    icon: "Award",
    description: "Đạt danh hiệu Xã Văn hóa cấp tỉnh 5 năm liên tiếp",
  },
  {
    title: "Nông Thôn Mới",
    year: "2023",
    icon: "Star",
    description: "Hoàn thành 19/19 tiêu chí nông thôn mới nâng cao",
  },
  {
    title: "An Toàn Giao Thông",
    year: "2024",
    icon: "Shield",
    description: "Không có tai nạn giao thông nghiêm trọng",
  },
  {
    title: "Môi Trường Xanh",
    year: "2024",
    icon: "TreePine",
    description: "Đạt chuẩn xã môi trường xanh - sạch - đẹp",
  },
];

export const leadershipTeam = [
  {
    name: "Nguyễn Văn A",
    position: "Chủ tịch UBND Xã",
    phone: "0912.345.678",
    email: "chutich@xa.gov.vn",
    experience: "15 năm",
    education: "Thạc sĩ Quản lý Công",
  },
  {
    name: "Trần Thị B",
    position: "Phó Chủ tịch UBND Xã",
    phone: "0912.345.679",
    email: "phochutich1@xa.gov.vn",
    experience: "12 năm",
    education: "Cử nhân Kinh tế",
  },
  {
    name: "Lê Văn C",
    position: "Phó Chủ tịch UBND Xã",
    phone: "0912.345.680",
    email: "phochutich2@xa.gov.vn",
    experience: "10 năm",
    education: "Cử nhân Luật",
  },
];
