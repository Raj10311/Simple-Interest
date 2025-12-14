import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HookCounter from './HookCounter'

function App() {
const [rupees,setRupees]=useState("")
const [interest,setInterest]=useState("")

const [submit,setSubmit]=useState(0)
const [time,setTime]=useState("")
const [totalAmount,setTotalAmount]=useState(0)

function handleSubmit(){
  const si=(rupees*interest*time)/100

  setSubmit(si)
  setTotalAmount(rupees+si)
}
  return (
    <>
    <div>
      <div className='App'>
        <HookCounter/>
      </div>
      
       
      <input type="number"
      value={rupees}
      onChange={(e)=>setRupees(Number(e.target.value))}
      placeholder='enter your money'/>
      <input type="number"
      value={interest}
      onChange={(e)=>setInterest(e.target.value)}
      placeholder='enter  interest rate'/>
      <input type="number"
      value={time}
      onChange={(e)=>setTime(e.target.value)}
      placeholder='enter  timePeriod'/>




    </div>
    <button onClick={handleSubmit}>Submit</button>
    {submit && (<><p>Form submitted</p> 
    <p>Simple Interest:{submit}</p>
    <p>Total:{totalAmount}</p>
    
    
    </>)

    }
    

      
    </>
  )
}

export default App
