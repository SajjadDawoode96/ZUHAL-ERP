import {
  Bell,
  Globe,
  Search,
  UserCircle2,
  House,
  LayoutDashboard,
  Users,
  Building2,
  Package,
  CreditCard,
  BarChart3,
  Bot,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

type MainLayoutProps = {
  children: React.ReactNode;
};

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="layout">

      {/* ========================= Header ========================= */}

      <header className="header">

        <div className="header-left">

          <div className="logo">

            <div className="logo-icon">
              Z
            </div>

            <div className="logo-text">
              <span>ZUHAL ERP</span>
              <small>OWNER PANEL</small>
            </div>

          </div>

          <div className="company-name">
            لوحة إدارة المنصة
          </div>

        </div>

        <div className="header-center">

          <div className="search-box">

            <Search size={18} />

            <input
              type="text"
              placeholder="ابحث داخل المنصة..."
            />

          </div>

        </div>

        <div className="header-right">

          <button className="header-icon">
            <Bell size={18} />
          </button>

          <button className="header-icon">
            <Globe size={18} />
          </button>

          <div className="user-box">

            <UserCircle2 size={36} />

            <div className="user-info">

              <p className="user-name">
                سجاد صلاح
              </p>

              <span className="user-role">
                مدير النظام
              </span>

            </div>

          </div>

        </div>

      </header>

      {/* ========================= Body ========================= */}

      <div className="body">

        <aside className="sidebar">

          {/* ===== عام ===== */}

          <div className="menu-section-title">
            عام
          </div>

<NavLink 
  to="/"
  className={({isActive}) =>
    isActive ? "menu-item active" : "menu-item"
  }
>
  <House size={18} />
  <span>الرئيسية</span>
</NavLink>


<NavLink 
  to="/"
  className={({isActive}) =>
    isActive ? "menu-item active" : "menu-item"
  }
>
  <LayoutDashboard size={18} />
  <span>لوحة المعلومات</span>
</NavLink>

          {/* ===== الإدارة ===== */}

          <div className="menu-section-title">
            الإدارة
          </div>

  <NavLink 
  to="/companies"
  className={({isActive}) =>
    isActive ? "menu-item active" : "menu-item"
  }
>
  <Building2 size={18} />
  <span>إدارة الشركات</span>
</NavLink>

          <div className="menu-item">
            <Users size={18} />
            <span>المستخدمون</span>
          </div>

          <div className="menu-item">
            <Package size={18} />
            <span>الاشتراكات</span>
          </div>

          <div className="menu-item">
            <CreditCard size={18} />
            <span>المدفوعات</span>
          </div>

          {/* ===== المنصة ===== */}

          <div className="menu-section-title">
            المنصة
          </div>

          <div className="menu-item">
            <BarChart3 size={18} />
            <span>التقارير والإحصائيات</span>
          </div>

          <div className="menu-item">
            <Bot size={18} />
            <span>الذكاء الاصطناعي</span>
          </div>

          <div className="menu-item">
            <Settings size={18} />
            <span>الإعدادات</span>
          </div>

          {/* ===== Footer ===== */}

          <div className="sidebar-footer">

            <div className="version">
              الإصدار 1.0.0
            </div>

            <div className="copyright">
              © ZUHAL ERP
            </div>

          </div>

        </aside>

        <main className="content">
          {children}
        </main>

      </div>

    </div>
  );
}