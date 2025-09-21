// this example is the perfect example to understand state lifitng up, prop, child prop, controlled element and derived state
import { useState } from "react";
import "./styles.css";
export default function App() {
  return (
    <div>
      <TipCalculator />
    </div>
  );
}

function TipCalculator() {
  const [bill, setBill] = useState("");
  const [percentage1, setPercentage1] = useState(0);
  const [percentage2, setPercentage2] = useState(0);
  const tip = (bill * (percentage1 + percentage2)) / 2 / 100;
  function handleReset() {
    setBill(0);
    setPercentage1(0);
    setPercentage2(0);
  }
  return (
    <div>
      <BillInput bill={bill} onSetBill={setBill} />
      <SelectPercentage percentage={percentage1} onSelect={setPercentage1}>
        HOW DID YOU LIKE THE SERVICE?
      </SelectPercentage>
      <SelectPercentage percentage={percentage2} onSelect={setPercentage2}>
        HOW DID YOUR FRIEND LIKE THE SERVICE?
      </SelectPercentage>
      {bill > 0 && (
        <>
          <Output bill={bill} tip={tip} />
          <Reset onReset={handleReset} />
        </>
      )}
    </div>
  );
}
function BillInput({ bill, onSetBill }) {
  return (
    <div>
      <label>HOW MUCH WAS THE BILL?</label>
      <input
        type="text"
        placeholder="BILL VALUE"
        value={bill}
        onChange={(e) => onSetBill(Number(e.target.value))}
      />
    </div>
  );
}
function SelectPercentage({ children, percentage, onSelect }) {
  return (
    <div>
      <label>{children}</label>
      <select
        value={percentage}
        onChange={(e) => onSelect(Number(e.target.value))}
      >
        <option value="0">DISSATISFIED (0%)</option>
        <option value="5">IT WAS OKAY (5%)</option>
        <option value="10">IT WAS GOOD (10%)</option>
        <option value="20">ABSOLUTELY AMAZING! (20%)</option>
      </select>
    </div>
  );
}
function Output({ bill, tip }) {
  return (
    <h3>
      YOU PAY {bill + tip} (${bill} + ${tip})
    </h3>
  );
}
function Reset({ onReset }) {
  return <button onClick={onReset}>RESET</button>;
}
