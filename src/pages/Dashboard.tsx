import StatCard from "../components/StatCard";

import { dashboardStats } from "../data/dashboard";

export default function Dashboard() {
  return (
    <div className="page-container">

      <div className="dashboard-header">

        <div>
          <h1 className="page-title">
            لوحة التحكم
          </h1>

          <p className="page-subtitle">
            مرحباً بك في لوحة إدارة منصة ZUHAL ERP
          </p>
        </div>

      </div>

      {/* Cards */}

      <div className="stats-grid">

        {dashboardStats.map((item) => {

          const Icon = item.icon;

          return (
            <StatCard
              key={item.id}
              title={item.title}
              value={item.value}
              icon={<Icon size={22} />}
            />
          );

        })}

      </div>


      {/* Bottom */}

      <div className="dashboard-bottom">

        <div className="recent-card">
          <h2>آخر العمليات</h2>

          <div className="activity-item">
            تم إنشاء شركة جديدة
          </div>

          <div className="activity-item">
            تم إضافة مستخدم
          </div>

          <div className="activity-item">
            تم تفعيل اشتراك
          </div>

          <div className="activity-item">
            تم تسجيل دفعة جديدة
          </div>

        </div>


        <div className="quick-card">

          <h2>إجراءات سريعة</h2>

          <button>➕ شركة جديدة</button>
          <button>👤 مستخدم جديد</button>
          <button>💳 اشتراك جديد</button>
          <button>📊 تقرير جديد</button>

        </div>

      </div>

    </div>
  );
}