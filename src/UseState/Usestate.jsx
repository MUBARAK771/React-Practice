import React from 'react';
import { useState } from 'react';

const Usestate = () => {
  const [plus, Useplus] = useState(0);
  const [increamentValue, setIncreamentValue] = useState("");
  const handleInputChange = (event) => {
    setIncreamentValue(event.target.value);
  };
  const add = () => Useplus(plus + parseFloat(increamentValue));
  const sub = () => Useplus(plus - parseFloat(increamentValue));
  const [Add, setadd]= useState(0);
   const Addbtn =()=> setadd(Add + 1)
   const Subtract =()=> setadd(Add - 1)
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <input
          type="text"
          onChange={handleInputChange}
          value={increamentValue}
          placeholder="Enter Number"
        />
        <button onClick={add}>+</button>
        <p>{plus}</p>
        <button onClick={sub}>-</button>
      </div>
      <HandleUserInput />
      <button onClick={Addbtn}>Plus</button>
      <button onclick={Subtract}>Subtract</button>
      <p>{Add}</p>
    </>
  );
}

export default Usestate


const HandleUserInput = () => {
  const [firstname, setName]= useState('')
  const Name = (e)=>{setName(e.target.value)}
  const [secondName, setlastname] = useState('')
  const [Password, usePassword] = useState ('')
  const EnterPass = (e)=>{usePassword(e.target.value)}
  const lastName = (e)=>{setlastname(e.target.value)}
  const [Passkey, setPassword] = useState('')
  const passcode = (e)=>{setPassword(e.target.value);}
  const [TotalText, Submitbtn] = useState("");
  const Button = ()=> {Submitbtn(firstname +" "+ secondName  + "" + Password + " " + "is your name and"  +" your password is " + Passkey);}
  const [Image, setImage] = useState ('')
    const showImage = (e) => {
      const file = e.target.file[0];
      if (file) {
        const imageURL = URL.createObjectURL(file);
        setImage(imageURL);
      }
    };
  return(
    <div>

<input type="text" value={Password} onChange={EnterPass} placeholder='Enter password'/>
        <input type="text" placeholder='firstname' value={firstname} onChange={Name} style={{border: '1px solid black'}} />
        <input type="text" placeholder='lastname' value={secondName} onChange={lastName} style={{border: '1px solid black'}}/>
        <input type="password" placeholder='password' value={Passkey} onChange={passcode} style={{border: '1px solid black'}}/>
        <button onClick={Button}style={{padding: "20px", border:"none",width:"30%",background:"#ff5500", color:"#ffff", fontWeight:"700", fontSize:"20px",margin:"30px"}}>Submit</button>
        <p style={{textAlign:"center",margin:"20px",}}>{TotalText}</p>
        <input type="file" name="" id=""   onChange={showImage}/>
        {Image && <img src={Image}/>}
        <p>Email:{firstname}</p>
    </div>
  )
}
