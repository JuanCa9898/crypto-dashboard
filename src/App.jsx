import { useState , useEffect } from 'react';
import Header from "./components/Header";
import CryptoGrid from "./components/CryptoGrid";

function App() {

  const [cryptos, setCryptos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const filteredCryptos = cryptos.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  function fetchCryptos() {
    setLoading(true);
    fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&sparkline=true"
    )
      .then((res) => res.json())
      .then((data) => {
        setCryptos(data.slice(0, 12));
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchCryptos();
  }, []);

  if (loading) {
    return (<h2 style={{textAlign:"center", marginTop: "100px"}}>Loading crypto prices...</h2>)
  };

  return (
    <div className="container">

      <Header />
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
