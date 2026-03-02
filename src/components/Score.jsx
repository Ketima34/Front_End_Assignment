
import React from "react"; 
import Statistic from "./Statistic";

function Score (props){
    const list = props.studentList;
    const isFailing = (score =>
            score < 50
    ) 
    return (
       <>
          <div className="scores">
                <h1>{props.courseName}</h1>
                <table>
                    <thead>
                        <tr>
                            <th>First name</th>
                            <th>Last name</th>
                            <th>Score</th>
                        </tr>
                    </thead>
                    <tbody>
                        {list.map(student => (
                        
                            <tr key={student.firstName + student.lastName}>
                                <td>{student.firstName}</td>
                                <td>{student.lastName}</td>
                                 {isFailing(student.score) ? <td className="warning">{student.score}</td> : <td>{student.score}</td>}                             
                            </tr>
                        ))}
                    </tbody>
                       
                </table>
                <Statistic studentList = {list}/>
            </div>
        </> 
    )
   
}
export default Score;