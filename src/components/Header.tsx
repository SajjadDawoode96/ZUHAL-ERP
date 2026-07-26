export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b h-16 flex items-center justify-between px-6">
      <h1 className="text-xl font-semibold text-gray-700">لوحة التحكم</h1>
      
      <div className="flex items-center gap-3">
        <span className="font-medium text-gray-600">سجاد</span>
        <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
          S
        </div>
      </div>
    </header>
  );
}