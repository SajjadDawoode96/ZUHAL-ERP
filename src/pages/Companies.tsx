import DataGrid from "../components/DataGrid";
import { companies } from "../data/companies";

const columns = [
  {
    key: "name",
    title: "اسم الشركة",
  },
  {
    key: "owner",
    title: "المالك",
  },
  {
    key: "phone",
    title: "الهاتف",
  },
  {
    key: "subscription",
    title: "الاشتراك",
  },
  {
    key: "status",
    title: "الحالة",
  },
];

export default function Companies() {
  return (
    <div className="page-container">

      <div className="dashboard-header">
        <h1 className="page-title">
          إدارة الشركات
        </h1>

        <p className="page-subtitle">
          إدارة جميع الشركات المسجلة في المنصة.
        </p>
      </div>
<div className="companies-toolbar">

  <div className="companies-filters">

    <input
      type="text"
      placeholder="🔍 ابحث عن شركة..."
      className="company-search"
    />

    <select className="company-select">
      <option>كل الحالات</option>
    </select>

    <select className="company-select">
      <option>كل الاشتراكات</option>
    </select>

  </div>

  <button className="add-company-btn">
    + إضافة شركة
  </button>

</div>
      <DataGrid
        columns={columns}
        rows={companies}
      />
      <div className="companies-footer">

  <span>
    عرض 1 - 3 من أصل 3 شركات
  </span>

  <div className="pagination">

    <button>{"<"}</button>

    <button className="active">
      1
    </button>

    <button>{">"}</button>

  </div>

</div>

    </div>
  );
}