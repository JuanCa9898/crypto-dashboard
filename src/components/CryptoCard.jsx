import {LineChart, Line} from "recharts";

function CryptoCard({coin}) {
    
    const change = coin.price_change_percentage_24h;
    const changeColor = change > 0 ? "green" : "red";
    const arrow = change > 0 ? "▲" : "▼";

    const chartData = coin.sparkline_in_7d.price.map((price, index) => ({
        price,
        index
    }));
    
    return(
        <div className="crypto-card">
            
            <img src={coin.image} alt={coin.name} width="40" />
            <h2>{coin.name}</h2>
            <p className="price">
                ${coin.current_price}
            </p>

            <p className={changeColor}>
                {arrow} {change.toFixed(2)}%
            </p>

            <LineChart width={200} height={60} data={chartData}>
                <Line
                    type="monotone"
                    dataKey="price"
                    stroke={change > 0 ? "green" : "red"}
                    dot={false}
                    strokewidth={2}
                />
            </LineChart>

        </div>
    );
}

export default CryptoCard;