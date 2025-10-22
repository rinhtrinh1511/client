export default function Sitemap() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Sơ đồ trang web</h1>

      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-semibold mb-3">Trang chính</h2>
          <ul className="space-y-2 ml-4">
            <li>
              <a href="/" className="text-blue-600 hover:underline">
                Trang chủ
              </a>
            </li>
            <li>
              <a href="/gioi-thieu" className="text-blue-600 hover:underline">
                Giới thiệu
              </a>
            </li>
            <li>
              <a href="/lien-he" className="text-blue-600 hover:underline">
                Liên hệ
              </a>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Dịch vụ</h2>
          <ul className="space-y-2 ml-4">
            <li>
              <a href="/dich-vu" className="text-blue-600 hover:underline">
                Danh sách dịch vụ
              </a>
            </li>
            <li>
              <a href="/dich-vu/hanh-chinh" className="text-blue-600 hover:underline">
                Thủ tục hành chính
              </a>
            </li>
            <li>
              <a href="/dich-vu/truc-tuyen" className="text-blue-600 hover:underline">
                Dịch vụ công trực tuyến
              </a>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Thông tin</h2>
          <ul className="space-y-2 ml-4">
            <li>
              <a href="/tin-tuc" className="text-blue-600 hover:underline">
                Tin tức
              </a>
            </li>
            <li>
              <a href="/van-ban" className="text-blue-600 hover:underline">
                Văn bản
              </a>
            </li>
            <li>
              <a href="/thong-ke" className="text-blue-600 hover:underline">
                Thống kê
              </a>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
