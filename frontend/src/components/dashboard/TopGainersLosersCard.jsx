const TopGainersLosersCard = ({ data }) => {
  return (
    <div className="border border-gray-300 rounded-lg p-4 m-2 w-full h-full flex flex-col">
      <h1 className="font-bold">Top gainers/losers</h1>
      {data?.topGainers?.slice(0, 3).map((gainer) => (
        <div key={gainer.symbol} className="grid grid-cols-4 text-green-600">
          <div>{gainer.symbol}</div>
          <div>{gainer.name} </div>
          <div className="text-right">${gainer.currentPrice.toFixed(2)} </div>
          <div className="text-right">{gainer.changePercent}%</div>
        </div>
      ))}

      {data?.topLosers?.map((loser) => (
        <div key={loser.symbol} className="grid grid-cols-4 text-red-600">
          <div>{loser.symbol}</div>
          <div>{loser.name} </div>
          <div className="text-right">${loser.currentPrice.toFixed(2)} </div>
          <div className="text-right">{loser.changePercent}%</div>
        </div>
      ))}
    </div>
  );
};

export default TopGainersLosersCard;
