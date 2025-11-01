import { useState } from "react"

export function EMIcalculators (){
    const[ amount, setAmount] = useState(10000)
    const[years, setYears] = useState(1)
    const[rate, setRate] = useState(2)
    const[emi, setEmi] = useState()
    const[toogle, setToogle] = useState('d-none')

    function HandleAmount (e){
setAmount(e.target.value);
    }

    function HandleYear(e){
        setYears(e.target.value)

    }
    function HandleRate(e){
        setRate(e.target.value)
    }

    function HandleSubmit(){
         var P = parseInt(amount);

        var N = parseInt(years) * 12;

        var R = parseFloat(rate)/12/100;

        var EMI = P * R * (Math.pow(1+R,N)) / (Math.pow(1+R,N)-1);
        setEmi(EMI);
        setToogle("d-block")
    }



    return(
       <div >
        <input type="text" onChange={HandleAmount} value={amount} />
        <input type="text" onChange={HandleYear} value={years} />
        <input type="text" onChange={HandleRate} value={rate} />
        <button onClick={HandleSubmit}>Calculate</button>
        <input type="range" onChange={HandleAmount} className="form-range" value={amount} step="10000" min="100000" max="1000000"/>
        <input type="range" onChange={HandleYear} className="from-range" value={years} step="1" min="1" max="5"/>
        <input type="range" onChange={HandleRate} className="from-range" value={rate} step="1" min="10.45" max="18.45"/>
        <p>{emi}</p>
        <p>{toogle}</p>
       </div>
    )
}