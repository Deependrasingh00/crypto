import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";
import {
  FaBitcoin,
  FaArrowUp,
  FaArrowDown,
  FaChartLine,
  FaGlobe,
  FaCoins,
} from "react-icons/fa";

const Graph = () => {
  const [marketData, setMarketData] = useState(null);
  const [topMovers, setTopMovers] = useState([]);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // GLOBAL DATA
        const res = await axios.get(
          "https://api.coingecko.com/api/v3/global"
        );

        setMarketData(res.data.data);

        // TOP MOVERS
        const moversRes = await axios.get(
          "https://api.coingecko.com/api/v3/coins/markets",
          {
            params: {
              vs_currency: "usd",
              order: "market_cap_desc",
              per_page: 10,
              page: 1,
              sparkline: false,
              price_change_percentage: "24h",
            },
          }
        );

        setTopMovers(moversRes.data.slice(0, 6));

        // BTC CHART
        const btcRes = await axios.get(
          "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart",
          {
            params: {
              vs_currency: "usd",
              days: 7,
            },
          }
        );

        setChartData({
          labels: btcRes.data.prices.map((price) =>
            new Date(price[0]).toLocaleDateString()
          ),

          datasets: [
            {
              label: "Bitcoin Price",
              data: btcRes.data.prices.map((price) => price[1]),
              borderColor: "#06B6D4",
              backgroundColor: "rgba(6,182,212,0.2)",
              tension: 0.4,
              fill: true,
            },
          ],
        });
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();

    const interval = setInterval(fetchData, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#020817] text-white min-h-screen overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative px-6 md:px-10 lg:px-20 pt-24 pb-24">
        {/* BLUR EFFECTS */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-8">
            <FaChartLine />
            LIVE MARKET ANALYTICS
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
            Explore Real-Time <br />
            <span className="text-cyan-400">
              Crypto Markets
            </span>
          </h1>

          <p className="text-gray-400 text-lg mt-8 max-w-3xl mx-auto leading-8">
            Analyze market trends, monitor Bitcoin performance and track the
            top-performing cryptocurrencies in real time.
          </p>
        </div>
      </section>

      {/* MARKET STATS */}
      {marketData && (
        <section className="px-6 md:px-10 lg:px-20 pb-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* CARD 1 */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg hover:border-cyan-400/30 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 text-2xl mb-6">
                <FaGlobe />
              </div>

              <h2 className="text-xl font-semibold mb-3">
                Total Market Cap
              </h2>

              <p className="text-3xl font-bold text-cyan-400">
                $
                {(
                  marketData.total_market_cap.usd / 1_000_000_000_000
                ).toFixed(2)}
                T
              </p>
            </div>

            {/* CARD 2 */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg hover:border-cyan-400/30 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 text-2xl mb-6">
                <FaCoins />
              </div>

              <h2 className="text-xl font-semibold mb-3">
                24h Trading Volume
              </h2>

              <p className="text-3xl font-bold text-cyan-400">
                $
                {(
                  marketData.total_volume.usd / 1_000_000_000
                ).toFixed(2)}
                B
              </p>
            </div>

            {/* CARD 3 */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg hover:border-cyan-400/30 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 text-2xl mb-6">
                <FaBitcoin />
              </div>

              <h2 className="text-xl font-semibold mb-3">
                BTC Dominance
              </h2>

              <p className="text-3xl font-bold text-cyan-400">
                {marketData.market_cap_percentage.btc.toFixed(2)}%
              </p>
            </div>
          </div>
        </section>
      )}

      {/* CHART + TOP MOVERS */}
      <section className="px-6 md:px-10 lg:px-20 pb-28">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">
          {/* CHART */}
          <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold">
                  Bitcoin Trend
                </h2>

                <p className="text-gray-400 mt-2">
                  Live BTC price analytics for the last 7 days
                </p>
              </div>

              <div className="hidden md:flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/20 px-4 py-2 rounded-xl text-cyan-400">
                <FaChartLine />
                LIVE
              </div>
            </div>

            <div className="bg-[#0B1120] rounded-2xl p-5">
              {chartData ? (
                <Line data={chartData} />
              ) : (
                <p className="text-gray-400">
                  Loading chart...
                </p>
              )}
            </div>
          </div>

          {/* TOP MOVERS */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg">
            <h2 className="text-3xl font-bold mb-2">
              Top Movers
            </h2>

            <p className="text-gray-400 mb-8">
              Best performing coins in last 24 hours
            </p>

            <div className="space-y-5">
              {topMovers.map((coin) => (
                <div
                  key={coin.id}
                  className="flex items-center justify-between bg-[#0B1120] border border-white/5 rounded-2xl p-4 hover:border-cyan-400/20 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={coin.image}
                      alt={coin.name}
                      className="w-12 h-12 rounded-full"
                    />

                    <div>
                      <h3 className="font-semibold">
                        {coin.name}
                      </h3>

                      <p className="text-gray-400 text-sm uppercase">
                        {coin.symbol}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`flex items-center gap-2 font-semibold ${
                      coin.price_change_percentage_24h > 0
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {coin.price_change_percentage_24h > 0 ? (
                      <FaArrowUp />
                    ) : (
                      <FaArrowDown />
                    )}

                    {coin.price_change_percentage_24h.toFixed(2)}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-10 lg:px-20 pb-28">
        <div className="max-w-6xl mx-auto bg-linear-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/20 rounded-[40px] p-10 md:p-16 text-center backdrop-blur-lg">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Start Trading <br />
            With Confidence
          </h2>

          <p className="text-gray-400 text-lg mt-6 max-w-3xl mx-auto leading-8">
            Join millions of traders and investors already using CryptoX for
            real-time market analysis and secure crypto trading.
          </p>

          <button className="mt-10 bg-cyan-500 hover:bg-cyan-400 px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg shadow-cyan-500/20">
            Explore Markets
          </button>
        </div>
      </section>
    </div>
  );
};

export default Graph;