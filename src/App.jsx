import pnLogo from "./assets/pn-logo.png";
import Header from "./components/Header";
import Score from "./components/Score";

import { JAVA_RESULTS } from "./data";
import { PYTHON_RESULTS } from "./data";
import { HTML_RESULTS} from "./data";


function App() {
  return (
    <>
      <Header src = {pnLogo} batchName = "Batch||| "/>
      <div className="scores-container">

      
      <Score courseName= "JAVA" studentList ={JAVA_RESULTS}/>
      <Score courseName= "PYTHON" studentList ={PYTHON_RESULTS}/>
      <Score courseName= "HTML" studentList ={HTML_RESULTS}/>
      </div>
    </>
  );
} 



export default App;
