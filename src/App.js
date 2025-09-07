import './App.css';
import {useState} from 'react';


function App()
{
  let flag = 0;
  const [num,setNum] = useState("");
  const [submittedNum,setSubmittedNum] = useState(null);

  function updateNum(e)
  {
    setNum(e.target.value);
  }

  function checkNum(e)
  {
    e.preventDefault();
    setSubmittedNum(num);
  }

  if(submittedNum!==null&&submittedNum!=="")
  {
    let testsum = 0;
    //I need to perform the armstrong number check here and if my testvar is indeed an armstrong number, I'll set my flag variable to 1.
    let digitnum = submittedNum.length;
    for(const digit of submittedNum)
    {
      testsum+=Number(digit)**digitnum;
    }
    if(testsum===Number(submittedNum))
    {
      flag = 1;
    }
  }

  return(
    <div className="App">
      <h3>Armstrong Number Checker</h3>
      <span><strong>Please enter a number to be verified: </strong></span>
      <form onSubmit={checkNum}>
        <input type="number" min="1" value={num} onChange={updateNum}/>
        <button type="submit">Check Number</button>
      </form>
      {
       flag>0?<p>Given number is an Armstrong number</p>:submittedNum!==""&&submittedNum!==null?<p>Given number is not an armstrong number</p>:submittedNum===""?<p>Please enter a valid number to verify</p>:<p></p>
      }
    </div>
  );
};

export default App;