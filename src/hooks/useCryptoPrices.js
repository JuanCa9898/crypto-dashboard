import {useState, useEffect} from "react";

function useCryptoPrices() {

    const [cryptos, setCryptos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    function fetchCryptos() {

        setLoading(true);
        setError(null);

        fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&sparkline=true")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("API error");
                }
                return res.json();
            })
            .then((data) => {
                setCryptos(data.slice(0, 12));
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setError("Failed to load crypto data");
                setLoading(false);
            });

    }

    useEffect(() => {
        fetchCryptos();
    }, []);

    return {
        cryptos,
        loading,
        error,
        fetchCryptos
    };

}

export default useCryptoPrices;