const ActiveAlertsCard = ({ data }) => {
  const getTextColor = (severity) => {
    switch (severity) {
      case "critical":
        return "text-red-500";
      case "high":
        return "text-yellow-600";

      default:
        return "";
    }
  };

  const getIcon = (severity) => {
    switch (severity) {
      case "critical":
        return "🔥";
      case "high":
        return "❗";
      case "medium":
        return "⚠️";
      default:
        return "";
    }
  };

  return (
    <div className="border border-gray-300 rounded-lg p-4 m-2 w-full h-full flex flex-col">
      <h1 className="font-bold">Active alerts</h1>
      <ul>
        {data?.activeAlerts?.slice(0, 5).map((alert) => (
          <div key={alert.id} className="flex flex-col">
            <div
              className={`"flex flex-row gap-x-2 ${getTextColor(
                alert.severity
              )}`}
            >
              <p>
                {getIcon(alert.severity)}{" "}
                {new Date(alert.timestamp).toLocaleDateString()} :{" "}
                {alert.message}
              </p>
            </div>
          </div>
        ))}
      </ul>
    </div>
  );
};

export default ActiveAlertsCard;
