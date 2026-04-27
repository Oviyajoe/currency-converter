import { useEffect, useState } from "react";

function useCurrencyInfo(curr) {
    const [data, setData] = useState({}) //tate to hold the fetched currency data, not array but an object

    useEffect(() => {
        fetch(`https://open.er-api.com/v6/latest/${curr}`)

        .then((res) => res.json())
        .then((res) => setData(res.rates))

    }, [curr])
    console.log(data)

    return data;
    
}

export default useCurrencyInfo