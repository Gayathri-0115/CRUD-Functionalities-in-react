import React, { useState } from 'react'
import { v4 as uuid } from 'uuid';
import './App.css'

const App = () => {
  const [users, setUsers] = useState([]);

  const [buttonState, setButtonState] = useState("add")

  const [userInfo, setUserInfo] = useState({
    id: uuid(),
    name: "",
    age: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInfo((currInfo) => {
      return {
        ...currInfo,
        [name]: value,
      }
    })
  }
  const addData = () => {
    setUsers((curr) => {
      return [...curr, userInfo];
    });
    setUserInfo({
      id: uuid(),
      name: "",
      age: "",
      email: "",
      phone: "",
    });
  }

  const deleteData = (id) => {
    setUsers((curr) => {
      return curr.filter((user) => {
        return user.id !== id;
      })
    })
  }

  const editField = (user) => {
    setUserInfo(user);
    setButtonState("edit");
  }

  const cancelEdit = () => {
    setUserInfo(
      {
        name: "",
        age: "",
        email: "",
        phone: "",
      }
    )
    setButtonState("add");
  }

  const updateData = () => {
    setUsers((currUsers) => {
      return currUsers.map((user) => {
        return user.id === userInfo.id ? userInfo : user;
      })
    })
    cancelEdit();
  }

  return (
    <div>
      <div className="container">
        <input type="text" placeholder='Enter your Name' name='name' value={userInfo.name} onChange={handleChange} />
        <input type="number" placeholder='Enter your Age' name='age' value={userInfo.age} onChange={handleChange} />
        <input type="email" placeholder='Enter your Email' name='email' value={userInfo.email} onChange={handleChange} />
        <input type="number" placeholder='Enter your Phno' name='phone' value={userInfo.phone} onChange={handleChange} />
        {
          buttonState === "add" ? <button onClick={addData}>Add</button> : <div>
            <button onClick={updateData}>Update</button>
            <button onClick={cancelEdit}>Cancel</button>
          </div>
        }

      </div>
      <div className="table">
        <table>
          <thead>
            <tr>
              {
                ["Name", "Age", "Email", "Phone", "Actions"].map((heading) => {
                  return <th key={heading}>{heading}</th>
                })
              }
            </tr>
          </thead>
          <tbody>
            {
              users.map((user, index) => {
                return <tr key={index}>
                  <td>{user.name}</td>
                  <td>{user.age}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>
                    <button onClick={() => editField(user)}>Edit</button>
                    <button onClick={() => deleteData(user.id)}>Delete</button>
                  </td>
                </tr>
              })
            }

          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App