type StatCardProps = {
  title: string;
  value: string;
  icon?: React.ReactNode;
};

export default function StatCard({
  title,
  value,
  icon,
}: StatCardProps) {
  return (
    <div className="stat-card">

      <div className="stat-header">

        <div className="stat-title">
          {title}
        </div>

        {icon && (
          <div className="stat-icon">
            {icon}
          </div>
        )}

      </div>

      <div className="stat-number">
        {value}
      </div>

    </div>
  );
}