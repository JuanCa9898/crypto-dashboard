import CryptoCard from "./CryptoCard";

function CryptoGrid({cryptos}) {
    return (
        <div className = "crypto-grid">
            {cryptos.map((coin) => (
                <CryptoCard key={coin.id} coin={coin} />
            ))}
        </div>
    );
}

export default CryptoGrid;