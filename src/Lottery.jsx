import { useMemo, useState } from "react"
import "./Lottery.css"

function LotteryGame(){

   let [number, setNumber] = useState({num1 : "",num2 : "", num3:""})
   let [GivenNum, setGivenNum] = useState({num1 : "",num2 : "", num3:""})

   function handelChange(e){
      let {name,value} = e.target 
      setNumber((prev)=>{
        return {
         ...prev,
         [name]:value
        }
      })
   }

   function handelSubmit(e){
      e.preventDefault()
      setGivenNum(()=>{
         return{
            num1: number.num1,
            num2: number.num2,
            num3: number.num3
         }
      })

      setNumber({
        num1: "",
        num2: "",
        num3: ""
    });

   }

   let Lottery = useMemo (()=>{
     
      if(GivenNum.num1 === "" || 
         GivenNum.num2 === "" ||
         GivenNum.num3 ===""){
         return ""
      } 
      let sum = 
       Number(GivenNum.num1) +
      Number(GivenNum.num2) +
      Number(GivenNum.num3);

      if(sum ===15){
         return "You are a winner, Your lucky number is 15"
      }
      else {
        return "Next Time, Try your luck"
      }
},[GivenNum])

 return(
    <div className="lottery-container">
    <h1 style={{textDecoration:"underline"}}>✧ Lottery Game ✧</h1>
    <form onSubmit={(e)=>{handelSubmit(e)}}>
      <h1>Enter random number's :</h1> <br />
     <input type="number" value={number.num1} name="num1"  onChange={handelChange}/>
     <input type="number"  value={number.num2} name="num2"  onChange={handelChange}/>
     <input type="number" value={number.num3} name="num3"  onChange={handelChange}/> <br /> <br />
   <button type="submit">calculate</button>
    </form>
    <h1 className="heading">{Lottery}</h1>
    </div>
 )

} 

export default LotteryGame