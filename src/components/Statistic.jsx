import React from "react";

function Statistic(props) {
    const list = props.studentList;
    const totalStudents = list.length;
    const averageScore = list.reduce((acc, student) => acc + student.score, 0) / totalStudents;
    const highestScore = Math.max(...list.map(student => student.score));
    const lowestScore = Math.min(...list.map(student => student.score));
    return(
        <div className="statistic" style={{  borderRadius : "10px", backgroundColor: "#f0f0f0", }}> 
            <h3> Average  {averageScore.toFixed(2)}</h3>
            <h3>  min  {lowestScore}</h3>
            <h3>   max  {highestScore}</h3>
        
        </div>
        
    );
}
export default Statistic;