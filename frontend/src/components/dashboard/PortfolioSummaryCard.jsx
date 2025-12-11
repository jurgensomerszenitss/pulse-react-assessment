import { useEffect, useState } from "react";
import { getPortfolio } from "../../services/api";

const PortfolioSummaryCard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await getPortfolio();
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, []);

  if (loading) {
    return (
      <div className="border border-gray-300 rounded-lg p-4 m-2 h-full">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="border border-gray-300 rounded-lg p-4 m-2 h-full">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="border border-gray-300 rounded-lg p-4 m-2 flex flex-col w-full h-full">
      <h1 className="font-bold">Portfolio Summary</h1>
      <div className="flex flex-col text-lg ">
        <p className="font-semibold">Total value : </p>
        <p>{data.data.totalValue}$</p>
        <p className="font-semibold">Total change : </p>
        <p
          className={
            data.data.totalChange > 0 ? "text-green-500" : "text-red-800"
          }
        >
          {data.data.totalChange}$ ({data.data.totalChangePercent}%)
        </p>
      </div>
    </div>
  );
};

export default PortfolioSummaryCard;
