
import { use, useState } from 'react';
import './App.css'
const data=fetch('http://localhost:3000/user').then(res=>res.json().then(data=>console.log(data)))
function App() {
    const info=use(data);
    console.log(info);
    const[users,setUsers]=useState(info)
  const handleSubmit=(e)=>{
    e.preventDefault();
    const name=e.target.name.value;
    const email=e.target.email.value;
    const pass=e.target.pass.value;
    console.log(name,email,pass);
     const user={name,email,pass}
    fetch('http://localhost:3000/user',{
      method:'POST',
      headers:{
        'content-Type':'application/json'
      },
      body:JSON.stringify(user)
    }).then(res=>res.json()).then(data=>{console.log(data)
      const newUsers=[...users,data]
      setUsers(newUsers)

    })
  }
 
  return (
    <>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Form</legend>
          <label htmlFor="">Name</label><br />
          <input type="text" name="name" id="" placeholder='write your name' /><br />
          <label htmlFor="">Email</label><br />
          <input type="email" name="email" id="" /><br />
          <label htmlFor="">Password</label><br />
          <input type="password" name='pass' /><br />
          <input type="submit" />
        </fieldset>
      </form>
     
    </>
  )
}

export default App
