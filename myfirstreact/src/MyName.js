import {useState}from"react"

function Counter(){
    const[counter,setCounter]=useState(0)
    const increment =() =>{
        setCounter(counter + 1)
    }
    const decrement =()=>{
        setCounter(counter-1)
    }
    return<div>
        <p>counter is {counter}</p>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
    </div>
}
function AboutMe(){
    return <span>
        I'm a information science student
    </span>

}
function MyName() {
    const date=new Date()

    const [showAboutMe, setshowAboutMe]=useState(false)
    const greeting = date.getHours()>=12?
    'Afternoon':'Morning'
    const handleonClick=()=>{
        if(showAboutMe){
            setshowAboutMe(false)
    }else{
        setshowAboutMe(true)
    }
}
const buttonText = showAboutMe ? "Hide AboutMe" : "Show AboutMe"

  return <span>
   Hello DHANYA Good{greeting }
   <br/>
   <button onClick={handleonClick}>{buttonText}</button>
   <br/>
   {showAboutMe && <AboutMe/>}
   <Counter>s
   </Counter>
  </span>
}


export {MyName}