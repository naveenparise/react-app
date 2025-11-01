import { useState } from "react";

export function EMIcalculator() {
    const [amount, setAmount] = useState(100000);
    const [years, setYears] = useState(1);
    const [rate, setRate] = useState(10.45);
    const [emi, setEmi] = useState('null');
    const [toggleResult, setToggleResult] = useState("d-none");

    function handleAmountChange(e) {

        setAmount(e.target.value);

    }

    function handleYearsChange(e) {

        setYears(e.target.value);

    }

    function handleRateChange(e) {

        setRate(e.target.value);

    }

    function handleCalculateClick() {

        var P = parseInt(amount);

        var N = parseInt(years) * 12;

        var R = parseFloat(rate) / 12 / 100;

        var EMI = P * R * (Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);

        setEmi(EMI);

        setToggleResult("d-block");

    }





    return (
        <div className="container-fluid">
            <div className="p-4 border border-2 mt-4">
                <h4 className="text-center"> Personal Lone  EMI Calculator</h4>
                <div className="row-4 ">
                    <div className="col">
                        Amount you need on  &#8377;<input onChange={handleAmountChange} type="text" value={amount} size="10" />

                    </div>
                    <div className="col">
                        for <input type="text" onChange={handleYearsChange} value={years} size="10" />years

                    </div>
                    <div className="col">
                        interset rate <input type="text" onChange={handleRateChange} value={rate} size="10" />

                    </div>
                </div>
                <div className="my-4 row">
                    <div className="col">
                        <input type="range" onChange={handleAmountChange} className="form-range" value={amount} step="10000" min="100000" max="1000000" />
                        <div>
                            <span>&#8377; 1,00,000/-</span>
                            <span className="float-end">&#8377; 10,00,000/-</span>
                        </div>



                    </div>
                    <div className="col">
                        <input type="range" onChange={handleYearsChange} className="form-range" value={years} step="1" min="1" max="5" />


                        <div>
                            <span>1Year</span>
                            <span className="float-end">5Year</span>
                        </div>

                    </div>
                    <div className="col">
                        <input type="range" onChange={handleRateChange} className="form-range" value={rate} step="1" min="10.45" max="18.45" />


                        <div>
                            <span>10.45%</span>
                            <span className="float-end">18.45%</span>
                        </div>

                    </div>
                </div>
                <div className="row my-4">
                    <div className="col text-end">
                        <button onClick={handleCalculateClick} className="btn btn-primary" >calculate</button>
                    </div>
                </div>
                <div className={`row mt-5 ${toggleResult}`}>
                    <div className="col">
                        <div className="text-center fs-4">
                            Your EMI amount is <span className="fw-bold">{emi.toLocaleString('en-in', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> for next {years * 12} months.

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}