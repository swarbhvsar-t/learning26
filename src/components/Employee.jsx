import React from 'react'
import { Employeelist } from './Employeelist';

export const Employee = () => {
     var title = "EMPLOYEE APP";

  var compnay = {
    name: "TCS",
    year: 2026,
  };

  var employees = [
    { id: 101, name: "parth", age: 23 },
    { id: 102, name: "jay", age: 24 },
    { id: 103, name: "raj", age: 25 },
    { id: 104, name: "ajay", age: 23 },
  ];

  return (
    <div style={{textAlign:'center'}}>
        <h1>Employee</h1>
        <Employeelist title={title} company={compnay} employees = {employees}></Employeelist>

    </div>
  )
}
