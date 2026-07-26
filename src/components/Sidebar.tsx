export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white h-screen flex flex-col p-4">
      <div className="border-b border-gray-700 pb-4 mb-4">
        <h2 className="text-2xl font-bold text-center text-blue-400">
          ZUHAL ERP
        </h2>
      </div>
      
      <nav className="flex flex-col gap-2">
        <a href="#" className="p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition font-medium">الرئيسية</a>
        <a href="#" className="p-3 rounded-lg hover:bg-gray-700 transition text-gray-300">المخازن</a>
        <a href="#" className="p-3 rounded-lg hover:bg-gray-700 transition text-gray-300">المبيعات</a>
        <a href="#" className="p-3 rounded-lg hover:bg-gray-700 transition text-gray-300">التقارير</a>
      </nav>
    </aside>
  );
}