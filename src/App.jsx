import React, { useState, useEffect } from "react"

function App() {
  const [amount, setAmount] = useState(1)
  const [fromCurrency, setFromCurrency] = useState("USD")
  const [toCurrency, setToCurrency] = useState("BRL")
  const [result, setResult] = useState(null)
  const [currencies, setCurrencies] = useState({})
  const [openFrom, setOpenFrom] = useState(false)
  const [openTo, setOpenTo] = useState(false)


  function handleConvert() {
    fetch(`https://api.frankfurter.app/latest?base=${fromCurrency}&symbols=${toCurrency}`)
      .then((resp) => resp.json())
      .then((data) => {
        const convertedAmount = amount * data.rates[toCurrency]
        setResult(convertedAmount)
      })
      .catch((err) => console.error(err))
  }

  useEffect(() => {
    fetch("https://api.frankfurter.app/currencies")
      .then((res) => res.json())
      .then((data) => setCurrencies(data))
      .catch((err) => console.error(err))
  }, [])

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-300">
      <div className="bg-white p-6 rounded-2xl w-[350px] shadow-lg flex flex-col gap-6">
        <h1 className="text-2xl mb-4 font-bold text-gray-800 text-center">Conversão de moeda</h1>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-yellow-400 rounded-full flex justify-center items-center text-white font-bold border-2 border-yellow-600">
            $
          </div>
          <div className="flex flex-col flex-1">
            <label className="text-sm text-gray-600">Moeda Origem</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => {
                setAmount(Number(e.target.value))
                setResult(0)
              }}

              placeholder="Digite um valor"
              className="border-b border-gray-300 p-1 focus:outline-none w-[100px]"
            />
          </div>
          <div className="relative w-32">
            <div
              className="border p-1 rounded cursor-pointer"
              onClick={() => setOpenFrom(!openFrom)}
            >
              {fromCurrency}
            </div>
            {openFrom && (
              <ul className="absolute top-full left-0 bg-white border w-[250px] z-10 max-h-40 overflow-auto rounded-md">
                {Object.keys(currencies).map((code) => (
                  <li
                    key={code}
                    className="p-1 hover:bg-blue-50 cursor-pointer rounded-md px-3 py-1.5"
                    onClick={() => {
                      setFromCurrency(code)
                      setOpenFrom(false)
                      setResult(0)
                    }}
                  >
                    {code} - {currencies[code]}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-yellow-400 rounded-full flex justify-center items-center text-white font-bold border-2 border-yellow-600">
            $
          </div>
          <div className="flex flex-col flex-1">
            <label className="text-sm text-gray-600">Moeda Destino</label>
            <div className="border-b border-gray-300 p-1 text-gray-700">
              {result !== null ? result.toFixed(2) : "0.00"}
            </div>
          </div>
          <div className="relative w-32">
            <div
              className="border p-1 rounded cursor-pointer"
              onClick={() => setOpenTo(!openTo)}
            >
              {toCurrency}
            </div>
            {openTo && (
              <ul className="absolute top-full left-0 bg-white border w-[250px] z-10 max-h-40 overflow-auto rounded-md">
                {Object.keys(currencies).map((code) => (
                  <li
                    key={code}
                    className="p-1 hover:bg-blue-50 cursor-pointer rounded-md px-3 py-1.5"
                    onClick={() => {
                      setToCurrency(code)
                      setOpenTo(false)
                      setResult(0)
                    }}
                  >
                    {code} - {currencies[code]}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <button
          onClick={handleConvert}
          className="mt-2 p-2 bg-blue-500 hover:bg-blue-600 transition-all duration-300 cursor-pointer text-white rounded-2xl w-full"
        >
          Converter
        </button>
      </div>
    </div>
  )
}

export default App