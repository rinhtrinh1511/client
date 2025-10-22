import { BookOpen, Briefcase, ChartNoAxesCombined, ChevronDown, Home, LogIn, LogOut, Menu, MessageCircle, User, UserStar, X } from "lucide-react";
import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/imgs/logo.png";
import { checkAuth, clearAuth, resetInfo } from "../store/slices/authSlice";
import { resetData } from "../store/slices/dataSlice";
import { getAllDossiList } from "../store/slices/dataSlice2";

const isActive = (activePath, itemLink) => {
  const path = activePath.replace(/^\/+/, "");
  const link = itemLink.replace(/^\/+/, "");
  if (link === "") return path === "";
  return path.startsWith(link);
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(false);
  const [userName, setUserName] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { info, loading } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const activePath = location.pathname;
  const userMenuRef = useRef(null);

  // Memoized authentication check
  const authStatus = useMemo(() => {
    const isOK = localStorage.getItem("isOK");
    const isAuthenticated = isOK === "true";
    const shouldCheckAuth = isAuthenticated && !info?.data && !loading && !isLoggingOut;

    return {
      isAuthenticated,
      shouldCheckAuth,
    };
  }, [info?.data, loading, isLoggingOut]);

  // Optimized authentication effect
  useEffect(() => {
    setIsLogin(authStatus.isAuthenticated);
    if (authStatus.shouldCheckAuth) {
      dispatch(checkAuth());
    }
  }, [authStatus, dispatch]);

  useEffect(() => {
    if (loading) {
      setUserName("Đang tải...");
    } else if (info?.data?.firstName) {
      setUserName(info.data.firstName);
    }
  }, [info, loading]);

  // Memoized click outside handler
  const handleClickOutside = useCallback(event => {
    if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
      setIsUserMenuOpen(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [handleClickOutside]);

  // Optimized logout handler
  const handleLogout = useCallback(async () => {
    setIsLoggingOut(true);

    try {
      // Clear localStorage first to prevent checkAuth from being triggered
      localStorage.clear();
      setIsLogin(false);
      setUserName("");
      setIsUserMenuOpen(false);
      setIsMenuOpen(false);

      // Then dispatch actions to clear Redux state
      await dispatch(clearAuth()).unwrap();
      dispatch(resetInfo());
      dispatch(resetData());

      navigate("/signin", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
      // Even if API call fails, still clear local state
      localStorage.clear();
      setIsLogin(false);
      setUserName("");
      setIsUserMenuOpen(false);
      setIsMenuOpen(false);
      navigate("/signin", { replace: true });
    } finally {
      setIsLoggingOut(false);
    }
  }, [dispatch, navigate]);

  // Memoized menu items to prevent recreation
  const menuItems = useMemo(
    () => [
      { link: "/", label: "Trang chủ", icon: Home },
      { link: "/services", label: "Dịch vụ", icon: Briefcase },
      { link: "/about", label: "Giới thiệu", icon: BookOpen },
      { link: "/contact", label: "Liên hệ", icon: MessageCircle },
      { link: "/statistical", label: "Thông kê", icon: ChartNoAxesCombined },
    ],
    []
  );

  // Memoized event handlers
  const toggleUserMenu = useCallback(() => {
    setIsUserMenuOpen(prev => !prev);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  const closeUserMenu = useCallback(() => {
    setIsUserMenuOpen(false);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-40">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center">
                <img src={logo} alt="logo" />
              </div>
              <div className="ml-3">
                <h1 className="text-xl font-bold text-gray-800">Xã Giao Thủy</h1>
                <p className="text-xs text-gray-600">UBND Xã Giao Thủy - Tỉnh Nam Định</p>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <Link
                  key={index}
                  to={item.link}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${isActive(activePath, item.link) ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"}`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            {/* User Menu - Desktop */}
            {isLogin ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={toggleUserMenu}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg  transition-all duration-300  ${activePath === "/profile" ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"}`}
                >
                  <UserStar className="w-4 h-4" />
                  <span className="text-sm font-bold">{userName}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isUserMenuOpen ? "rotate-180" : ""}`} />
                </button>

                {/* Dropdown Menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 border border-gray-200">
                    <Link to="/profile" onClick={closeUserMenu} className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200">
                      <User className="w-4 h-4" />
                      <span>Thông tin cá nhân</span>
                    </Link>
                    <hr className="my-1 border-gray-200" />
                    <button onClick={handleLogout} className="flex items-center space-x-2 w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 transition-colors duration-200">
                      <LogOut className="w-4 h-4" />
                      <span>Đăng xuất</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/signin" className={`flex items-center space-x-2 px-3 py-2 rounded-lg  transition-all duration-300  ${activePath === "/signin" ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"}`}>
                <LogIn className="w-4 h-4" />
                <span>Đăng nhập</span>
              </Link>
            )}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={toggleMobileMenu} className="text-gray-600 hover:text-blue-600 p-2">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {menuItems.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={index}
                    to={item.link}
                    onClick={closeMobileMenu}
                    className={`flex items-center space-x-2 w-full px-3 py-2 rounded-lg text-left transition-all duration-300 ${
                      activePath === item.link ? "bg-blue-100 text-blue-700 font-medium" : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              {/* Mobile User Menu */}
              {isLogin ? (
                <>
                  <Link to="/profile" onClick={closeMobileMenu} className={"flex items-center space-x-2 w-full px-3 py-2 rounded-lg text-left text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"}>
                    <User className="w-4 h-4" />
                    <span>Thông tin cá nhân</span>
                  </Link>
                  <button onClick={handleLogout} className="bg-blue-100 font-medium flex items-center space-x-2 w-full px-3 py-2 rounded-lg text-left text-red-600 hover:bg-red-50 transition-all duration-300">
                    <LogOut className="w-4 h-4" />
                    <span>Đăng xuất</span>
                  </button>
                </>
              ) : (
                <Link to="/signin" onClick={closeMobileMenu} className="flex items-center space-x-2 w-full px-3 py-2 rounded-lg text-left text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300">
                  <LogIn className="w-4 h-4" />
                  <span>Đăng nhập</span>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
