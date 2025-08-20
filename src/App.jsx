import { useCallback, useEffect, useState,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const[length,setLength] = useState(12)
  const[numbersAllowed,setNumbersAllowed] = useState(false)
  const[charAllowed,setCharAllowed] = useState(false)
  const[password,setPassword] = useState('')
  const[copyStatus,setCopyStatus] = useState('Copy')

  const passRef = useRef(null) // useRef hook use ,ref naam ka attribye sab html tag mein present hota hai bs wha set kardo isko ab dono ek dusre se baat krney lgenegy

  const copyToClipBoard =()=>{
    window.navigator.clipboard.writeText(password)
    passRef.current?.select() //select all the portion , we can select particiualr portion too
   
    // below is a BAD apporach nevrer use doc.getElem,by Id n all in REACT always use use State varibles to update things always remerver
    // Direct DOM manipulation (getElementById, .innerHTML, .style) bypasses React’s Virtual DOM and can cause UI inconsistencies in bigger apps.
    // It makes the code harder to maintain and test, because UI changes are scattered instead of controlled by React state.
    // const copyButton  = document.getElementById('copy')
    // copyButton.innerHTML='Copied!'
    // copyButton.style.backgroundColor='green'
    // setTimeout(()=>{
    //    copyButton.innerHTML='Copy'
    // copyButton.style.backgroundColor='blue'

    // },1000)

    //uesing react way more good and BEST WAY
    setCopyStatus('Copied!')

    setTimeout(()=>{
    setCopyStatus('Copy')


    },1000)
  }


  const generatePassword = ()=>{
    let pass=''
    let str ='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'

    if(numbersAllowed) str+='1234567890'
    if(charAllowed) str+='!@#$%^&*(){}[]'

    for(let i=0 ;i<length;i++){

      // const rand = Math.floor(Math.random()*str.length +1) // 1 to length(both inc) 
      const randNum = Math.floor(Math.random()*str.length )  //0 to length(length exc)
      pass +=str[randNum]


    }
    setPassword(pass)
    // console.log(pass);
    // console.log(password); // not getting prointe in console coz setPassword(pass) does not update password immediately. // React schedules the state update, but the variable password will still hold the old value until the next render.
    // console.log("hi");
    


  }
  // generatePassword() // can't do not allowed calling directly inside the component body. In React, every time you call setPassword() inside generatePassword(), it triggers a re-render.
// But since you call generatePassword() during render, it runs again → sets state again → re-renders again → infinite loop.
// You should run generatePassword() only: 1)When the component first mounts, or 2)When certain dependencies change (length, numbersAllowed, charAllowed). || For that, use useEffect.

// useCallback hook used for  optimzation as it meomorise the fucntion in its cache provinfg it some depedmecy array , without using useCallback is aslo ok 
  const generatePasswordOptimized =useCallback(()=>{
    let pass=''
    let str ='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'

    if(numbersAllowed) str+='1234567890'
    if(charAllowed) str+='!@#$%^&*(){}[]'

    for(let i=0 ;i<length;i++){

      // const rand = Math.floor(Math.random()*str.length +1) // 1 to length(both inc) 
      const randNum = Math.floor(Math.random()*str.length )  //0 to length(length exc)
      pass +=str[randNum]


    }
    setPassword(pass)
    // console.log(pass);
    // console.log(password); // not getting prointe in console coz setPassword(pass) does not update password immediately. // React schedules the state update, but the variable password will still hold the old value until the next render.
    // console.log("hi");
    


  },[length,numbersAllowed,charAllowed])


//The callback function //Runs after React updates the DOM(actual/browser) /first time when compoent redners/loaded in the DOM.
// [] → Run only once after the first render (component mount).
//  [a, b] → Run whenever a or b changes.
useEffect(()=>{ 
// generatePassword()  // Code to run after render  

generatePasswordOptimized() // more oprimzied , optional bina useCallback ke use bina bhi kaam ho skta tha bs ye optimize krney ke liye hai hook 


},[length,numbersAllowed,charAllowed]) // the whatver returns in array if any change the the whatver retruns inside useeffetc callback will run gain(after every change in any variable listed in its dependency array.) + first time toh run hota hi h always after comoennet rdner/mounts 

// 1. No dependency array ->pass -> Runs after every render, including the first one.
// 2 .Empty dependency array -> pass - >Runs only once (on mount).
// 3 .With dependencies ->pass -> On mount (first render) + Every time varible changes.

//  Think of useEffect as:  "Run this code after React has updated the DOM, and re-run it whenever these dependencies change."

// flow of useEffect :
// React re-renders the component → updates its Virtual DOM (in memory).

// React compares the new Virtual DOM with the old one (diffing).

// React applies only the necessary changes to the real browser DOM (called reconciliation).

// After the browser DOM is updated, React runs your useEffect callback.






  return (
    <>
    <div id="main">
      <h1 style={{textAlign:'center'}}>PassWord Generator</h1>
      <div id="input">
      <input style={{padding:'10px',fontSize:"1.5rem" }} type="text" readOnly placeholder='password' value={password} ref={passRef} />
      <button id='copy' style={{padding:'10px',fontSize:"1.5rem",backgroundColor: copyStatus==='Copy' ?'blue' :'green',color:'#fff',borderRadius:"10px"}} onClick={copyToClipBoard}>{copyStatus}</button>
      </div>
      <div id="para">
        <input type='range' min={6} max={100} value={length} onChange={(e)=>setLength(e.target.value)}/>
        <label >Length : <span style={{color:"#FFC838"}}>{length}</span></label>
        <input type="checkbox" value={numbersAllowed} onChange={()=>setNumbersAllowed(prev=>!prev)} />
        <label >Numbers  </label>
        <input type="checkbox" value={charAllowed} onChange={()=>setCharAllowed(prev=>!prev)} />
        <label >Characters  </label>
      </div>


      </div>
    </>
  )
}

export default App
