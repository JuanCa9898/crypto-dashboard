import { useState , useEffect } from 'react';
import Header from "./components/Header";
import CryptoGrid from "./components/CryptoGrid";
import useCryptoPrices from "./hooks/useCryptoPrices";

function App() {

  const {cryptos, loading, error, fetchCryptos} = useCryptoPrices();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("price");

  const filteredCryptos = cryptos.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  )
    .sort((a, b) => {
      if (sortBy === "price") {
        return b.current_price - a.current_price;
      }
      if (sortBy === "change") {
        return b.price_change_percentage_24h - a.price_change_percentage_24h;
      }
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
    });

  if (loading) {
    return (<h2 style={{textAlign:"center", marginTop: "100px"}}>Loading crypto prices...</h2>)
  };

  if (error) {
    return (
      <div style={{textAlign: "center", marginTop: "100px"}}>
        <h2>{error}</h2>
        <button onClick={fetchCryptos}>Retry</button>
      </div>
    )
  }

  return (
    <div className="container">

      <Header />

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="sort"
      >
        <option value="price">Sort by Price</option>
        <option value="change">Sort by Change</option>
        <option value="name">Sort by Name</option>
      </select>

      <input 
        type="text"
        placeholder="Search crypto..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />
      <button onClick={fetchCryptos} className="refresh">
        Refresh Prices
      </button>

      <CryptoGrid cryptos={filteredCryptos} />

    </div>
  );
}

export default App
