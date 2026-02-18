import axios from 'axios'
import React, { useState } from 'react'

export const Apidemo2 = () => {

        const [message, setmessage] = useState("")
        const [users, setusers] = useState([])

    const getUsers = async()=>{

        //get function Promise
        const response = await axios.get("https://node5.onrender.com/user/user/")
        console.log(response) //axios object //AxiosResponse
        console.log(response.data) //api response.
        console.log(response.data.message)
        setmessage(response.data.message)
        console.log(response.data.data) //array
        setusers(response.data.data)
        get()
    }


  return (
    <div style={{textAlign:"center"}}>
      
        <h1>API DEMO2</h1>
      <button onClick={getUsers}>get</button>
        <p>{message}</p>
          <table border="1" style={{textAlign:'center',margin:"auto"}}>
        <thead>
            <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>Email</th>
                <th>Age</th>
            </tr>
        </thead>
        <tbody>
            {
                users.map((u)=>(
                     <tr key={u._id}>
                        <td>{u._id}</td>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.age}</td>
                    </tr>
                ))
            }
        </tbody>
      </table>
    </div>
  )
}