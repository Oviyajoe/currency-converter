import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import backgroundImage from './assets/bgImg.jpg'
import './App.css'
import UseCurrencyInfo from './hooks/UseCurrencyInfo'
import { InputBox } from './components/index.js'

function App() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("USD"); 
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [to, setTo] = useState("EUR");

  const currencyInfo = UseCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
    
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])
  }

  return (
        <div
        className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
        style={{
            backgroundImage: `url(${backgroundImage})`,
        }}
    >
      <div className="w-full">
            <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
            <form 
            onSubmit={(e) => {
              e.preventDefault()
              convert()
              }}>
                <div className="w-full mb-1">
                  <InputBox
                  label = "From"
                  amount = {amount}
                  currency = {options}
                  amountChange = {(amount) => setAmount(amount)}
                  currencyChange = {(curr) => setFrom(curr)}
                  selectedCurrency = {from}
                  /></div>
                <div className="relative w-full h-0.5">
                  <button className='absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5'
                  onClick={swap}>Swap</button>
                </div>
                <div  className="w-full mt-1 mb-4">
                 <InputBox
                  label = "To"
                  currency = {options}
                  amount={convertedAmount}
                  amountDisabled
                  currencyChange = {(curr) => setTo(curr)}
                  selectedCurrency = {to}
                  /></div>
                  <button
                  type='submit'
                  className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                    Convert {from.toUpperCase()} to {to.toUpperCase()}

                  </button>
                  
              </form>
              </div>
              </div>
          

    </div>

  )
}

export default App
