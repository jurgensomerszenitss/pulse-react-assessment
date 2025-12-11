import { useEffect, useState } from "react";
import PortfolioSummaryCard from "../components/dashboard/PortfolioSummaryCard";
import TopGainersLosersCard from "../components/dashboard/TopGainersLosersCard";
import ActiveAlertsCard from "../components/dashboard/ActiveAlertsCard";
import RecentNewsCard from "../components/dashboard/RecentNewsCard";

import { getDashboard } from "../services/api";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getDashboard();
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-600">Error: {error}</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="text-gray-600 grid grid-cols-6 gap-4">
          <div className="col-span-2 h-full">
            <PortfolioSummaryCard className="col-span-1"></PortfolioSummaryCard>
          </div>
          <div className="col-span-4 h-full">
            <TopGainersLosersCard data={data?.data}></TopGainersLosersCard>{" "}
          </div>
          <div className="col-span-3 h-full">
            <ActiveAlertsCard data={data?.data}></ActiveAlertsCard>
          </div>
          <div className="col-span-3 h-full">
            <RecentNewsCard data={data?.data}></RecentNewsCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
