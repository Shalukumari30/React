import { useMemo, useState } from "react"
import "./Lottery.css"

function LotteryGame(){

  

   let [number, setNumber] = useState({num1 :0,num2 : 0, num3:0})
   let [GivenNum, setGivenNum] = useState(0)

 function generateNumber() {
    return Math.floor(Math.random() * 10) + 1;
}

   function generateLottery(){
      setNumber(()=>{
         return{
            num1: generateNumber(),
         num2: generateNumber(),
         num3: generateNumber()
         }
      })
      setGivenNum((prev)=>prev)

   }

   let Lottery = useMemo (()=>{
     
      let sum = 
       number.num1 +
      number.num2 +
      number.num3;

       if (number.num1 === 0 ||
       number.num2 === 0 ||
       number.num3 === 0) {
      return ""
   }
      if(sum ===15){
         return "You are a winner, Your lucky number is 15"
      }
      else {
        return "Next Time, Try your luck"
      }
},[GivenNum,number])

 return(
    <div className="lottery-container">
    <h1 style={{textDecoration:"underline"}}>✧ Lottery Game ✧</h1>
    
       <h1>{number.num1}</h1>
            <h1>{number.num2}</h1>
            <h1>{number.num3}</h1>
    <button onClick={generateLottery}>
            Generate Lucky Numbers
         </button>

    <h1 className="heading">{Lottery}</h1>

    </div>
 )

} 

export default LotteryGame