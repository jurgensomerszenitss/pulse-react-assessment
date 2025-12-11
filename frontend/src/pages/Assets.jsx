import { useEffect, useState } from "react";
import { getStocks, getCrypto } from "../services/api";

const Assets = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const [stocksResponse, cryptoResponse] = await Promise.all([
          getStocks(),
          getCrypto(),
        ]);

        const stocks = stocksResponse.data.map((stock) => ({
          ...stock,
          type: "stock",
        }));

        const crypto = cryptoResponse.data.map((coin) => ({
          ...coin,
          type: "crypto",
        }));

        setAssets([...stocks, ...crypto]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAssets();
  }, []);

  const filteredAssets = assets.filter((asset) => {
    if (filter === "stocks") return asset.type === "stock";
    if (filter === "crypto") return asset.type === "crypto";
    return true;
  });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const sortedAssets = [...filteredAssets].sort((a, b) => {
    if (!sortConfig.key) return 0;

    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (aValue == null || bValue == null) return 0;

    let comparison = 0;
    if (aValue > bValue) {
      comparison = 1;
    } else if (aValue < bValue) {
      comparison = -1;
    }

    return sortConfig.direction === "asc" ? comparison : -comparison;
  });

  const SortHeader = ({ label, sortKey }) => (
    <th
      className="text-right px-4 py-3 font-semibold text-gray-700 cursor-pointer hover:bg-gray-100"
      onClick={() => handleSort(sortKey)}
    >
      <div className="flex items-center justify-end gap-2">
        {label}
        {sortConfig.key === sortKey && (
          <span className="text-sm">
            {sortConfig.direction === "asc" ? "↑" : "↓"}
          </span>
        )}
      </div>
    </th>
  );

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-600">Error: {error}</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Assets</h1>

      <div className="bg-white p-6 rounded-lg shadow">
        <div className="mb-6 flex gap-3">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded ${
              filter === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            All Assets
          </button>
          <button
            onClick={() => setFilter("stocks")}
            className={`px-4 py-2 rounded ${
              filter === "stocks"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            Stocks Only
          </button>
          <button
            onClick={() => setFilter("crypto")}
            className={`px-4 py-2 rounded ${
              filter === "crypto"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            Crypto Only
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-300 bg-gray-50">
                <th className="text-left px-4 py-3 font-semibold text-gray-700">
                  Symbol
                </th>
                <th className="text-left px-4 py-3 font-semibold text-gray-700">
                  Name
                </th>
                <SortHeader label="Price" sortKey="currentPrice" />
                <SortHeader label="Change %" sortKey="changePercent" />
                <SortHeader label="Volume" sortKey="volume" />
                <th className="text-center px-4 py-3 font-semibold text-gray-700">
                  Type
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedAssets.map((asset) => (
                <tr
                  key={`${asset.type}-${asset.symbol}`}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-4 py-3 font-semibold text-gray-900">
                    {asset.symbol}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{asset.name}</td>
                  <td className="px-4 py-3 text-right text-gray-900">
                    ${asset.currentPrice?.toFixed(2) || "0.00"}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-semibold ${
                      asset.changePercent >= 0
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {asset.changePercent >= 0 ? "+" : ""}
                    {asset.changePercent?.toFixed(2) || "0.00"}%
                  </td>
                  <td className="px-4 py-3 text-right text-gray-600">
                    {asset.volume?.toLocaleString() || "0"}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        asset.type === "stock"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-purple-100 text-purple-800"
                      }`}
                    >
                      {asset.type === "stock" ? "Stock" : "Crypto"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sortedAssets.length === 0 && (
          <p className="text-center text-gray-600 py-8">No assets found</p>
        )}
      </div>
    </div>
  );
};

export default Assets;
