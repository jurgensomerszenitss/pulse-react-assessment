import { formToJSON } from "axios";

const RecentNewsCard = ({ data }) => {
  return (
    <div className="border border-gray-300 rounded-lg p-4 m-2 w-full h-full flex flex-col">
      <h1 className="font-bold">Recent news</h1>
      {data?.recentNews?.slice(0, 5).map((news) => (
        <div key={news.id} className="flex flex-col">
          <div className="flex flex-row gap-x-2">
            <div className="border rounded-full border-gray-300 h-6 w-6 text-center justify-center items-center">
              {news.category == "market" ? <p>🏛️</p> : <p>₿</p>}
            </div>
            <p className="font-semibold">{news.title}</p>
            <p className="text-gray-600 italic">
              {new Date(news.timestamp).toLocaleDateString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-600 ml-8">{news.source}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentNewsCard;
