import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginThunk } from "../store/slices/authSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Login() {
  const dispatch = useDispatch();
  const { data } = useSelector(s => s.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();
  const validateEmail = value => /[^\s@]+@[^\s@]+\.[^\s@]+/.test(value);

  const handleSubmit = async () => {
    setErr(null);
    setMessage(null);

    if (!validateEmail(email)) {
      setErr("Email không hợp lệ.");
      return; // Thêm return để dừng
    }

    try {
      setLoading(true);
      await dispatch(loginThunk({ email, password, navigate, remember })).unwrap();
      // Đăng nhập thành công, sẽ navigate trong thunk
    } catch (err) {
      // Lỗi sẽ được catch ở đây
      setErr(typeof err === "string" ? err : err?.message || "Đăng nhập thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[840px] bg-gradient-to-br rounded-2xl from-indigo-100 via-white to-indigo-50 flex items-center justify-center p-4 text-slate-700">
      <div className="w-full max-w-md">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
          <div className="px-8 pt-8 pb-4 text-center">
            <div className="mx-auto h-12 w-12 rounded-xl bg-indigo-100 grid place-items-center">
              <span className="text-xl font-bold text-indigo-600">PT</span>
            </div>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-800">Đăng nhập</h1>
            <p className="mt-1 text-sm text-slate-500">Chào mừng trở lại! Vui lòng nhập thông tin để tiếp tục.</p>
            <p className="mt-1 text-center text-xs text-red-400">Đăng nhập bằng tài khoản dịch vụ công của xã</p>
          </div>

          <form className="px-8 pb-8 space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you.giaothuy@ninhbinh.gov.vn"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-4 focus:ring-indigo-200 focus:border-indigo-400 placeholder:text-slate-400"
                autoComplete="email"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                  Mật khẩu
                </label>
                <button type="button" onClick={() => setShowPwd(s => !s)} className="text-xs text-indigo-600 hover:text-indigo-500 cursor-pointer">
                  {showPwd ? "Ẩn" : "Hiện"} mật khẩu
                </button>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-10 outline-none focus:ring-4 focus:ring-indigo-200 focus:border-indigo-400 placeholder:text-slate-400"
                  autoComplete="current-password"
                  required
                />
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path
                      fillRule="evenodd"
                      d="M12 1.5a4.5 4.5 0 00-4.5 4.5v3H6.75A2.25 2.25 0 004.5 11.25v7.5A2.25 2.25 0 006.75 21h10.5A2.25 2.25 0 0019.5 18.75v-7.5A2.25 2.25 0 0017.25 9H16.5V6A4.5 4.5 0 0012 1.5zm-3 6V6a3 3 0 116 0v1.5h-6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="inline-flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                Ghi nhớ tôi
              </label>
              <a href="#" className="text-sm text-indigo-600 hover:text-indigo-500">
                Quên mật khẩu?
              </a>
            </div>

            {err && <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-600">{err}</div>}
            {message && <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-600">{message}</div>}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-medium text-white shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:opacity-60"
            >
              {loading ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>

            <p className="text-center text-sm text-slate-500 pt-2">
              Chưa có tài khoản?{" "}
              <a href="#" className="text-indigo-600 hover:text-indigo-500">
                Kệ bạn
              </a>
            </p>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">© {new Date().getFullYear()} — Made With GiaoThuy</p>
      </div>
    </div>
  );
}
