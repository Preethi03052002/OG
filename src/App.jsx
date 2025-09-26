// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  let name = "Preethi"
  let altmag = "someting went wrong please give me the internet"
  let emp ={
    empName : "Harathi",
    empSal : "50000",
    empDesignation : "software"

  }

  let fruits =["mango","apple","banana"];
  let num = 30; //num value and double value should change

  //array of objects
  let students = [
    {
      stdName : "smith",
      id: 101,
      stdMarks :{
        science : 70,
        maths : 50,
        english : 60
       
      } 
    },
    {
      stdName : "mera",
      id : 102,
      stdMarks: {
        science : 60,
        maths : 80,
        english : 50
       
      }

    },
    {
      stdName : "john",
      id : 103,
      stdMarks: {
        science : 90,
        maths : 99,
        english : 89
        
      }
    },
  ]

  // let [{students:stdName1,id:id1,stuMarks{hindi,telugu,english,science,scoial},}]


  let Stu= [
    {
    name : "Preethi",
    id : 100,
    total : {
      tel : 20,
      eng : 50,
      hin : 40

    }
    },
    {
    name : "harathi",
    id : 101,
    total : {
      tel : 20,
      eng : 50,
      hin : 40

    }
  },
  ]

  



  return (
    <div>
    <h1>hello {name}</h1>
    <p className="para1">i am a paragraph</p>
    <img src="jdhwe.jpg" alt={altmag} />

    <table border={5}>
       <thead>       
        <th>Name</th>
        <th>SAL</th>
        <th>Designation</th>
      </thead>
      <tbody>
        <tr>
          <td>{emp.empName}</td>
          <td>{emp.empSal}</td>
          <td>{emp.empDesignation}</td>
        </tr>
      </tbody>
    </table>
    <ul>
      {/* <li>{fruits[0]}</li>
      <li>{fruits[1]}</li>
      <li></li>
      <li></li>
      <li></li> */}

      {/* map method  accepts one call back fun  (multiple 1000 meanns)*/}

        {fruits.map((ele)=>{
          return  <li>{ele}</li>
        })}


        {fruits.map((e)=>{
          return <li>{e}</li>
        })}
    </ul>
    



    <p>The given number is {num} and its double value is {num*2}</p>
    <p> the given number is {num} and its double value is {20*20}</p>

    {/* not working <table border={5}>
      <thead>
        <th>Name</th>
        <th>Id</th>
        <th>Marks</th>
        <th>hindi</th>
        <th>telugu</th>
        <th>english</th>
        
        
      </thead>
      <tbody>
        <tr>
          <td>{stuName}</td>
          <td>{id}</td>
          <td>{stuMarks}</td>
        </tr>
        <tr>
          <td>{}</td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <td></td>
          <td></td>
          <td></td>
        </tr>
      </tbody>

    </table> */}







     <table border={2}>
      <thead>
        <tr>
          <th rowSpan={2}>Name</th>
          <th rowSpan={2}>Id</th>
          <th colSpan={3}>Marks</th>
        </tr>
        <tr>
          <th>science</th>
          <th>maths</th>
          <th>english</th>
        </tr>
      </thead>

      <tbody>
        {students.map((obj)=>{
           let {stdName,id,stdMarks:{science,maths,english}} = obj
          return (
          <tr>
            <td>{stdName}</td>
            <td>{id}</td>
          
            <td>{science}</td>
            <td>{maths}</td>
            <td>{english}</td>
            </tr>
        )})}
      </tbody>
    </table> 



    <table border={3}>
      <thead>
        <tr>
        <th rowSpan={2}>Name</th>
        <th rowSpan={2}>ID</th>
        <th colSpan={3}>Total</th>
        </tr>
        <tr>
          <th>teluguu</th>
          <th>englishhh</th>
          <th>hindiii</th>
        </tr>
        {/* <tr>
          <th>snmd</th>
          <th>ksdnk</th>
          <th>qkwndk</th>
          <th>jndaj</th>
          <th colSpan={3}>wjedij</th>
        </tr> */}
      </thead>
      <tbody>
        {Stu.map((e)=>{
          return (
            <tr>
              <td>{e.name}</td>
              <td>{e.id}</td>
              <td>{e.total.tel}</td>
              <td>{e.total.eng}</td>
              <td>{e.total.hin}</td>
            </tr>
          )
        })}
      </tbody>


    </table>

<br />

<button className= "btn-primary">click me</button>

<br />

<label htmlFor="Name">Name:</label>
<input type="Name" name="name" id="" placeholder='give your name' />








      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </div>
  );
}

export default App
