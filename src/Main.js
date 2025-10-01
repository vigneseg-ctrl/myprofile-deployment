import Profile_summary from "./Profile_summary";
import Skills from "./Skills";
import {BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom';
import Experience from "./Experience";
import Projects from "./Project";
import Education from "./Education";
import "./index.css"
function Main() {
    return (
        <div id="Body">
        <div id="Header">
            <h1>Welcome to your profile 👨‍🎓</h1>
            </div>
            <div id="Options">
                <h2>Click on below options </h2>
                </div>
                <div id="Navigation_menu">
                <Router>
                    <ul>
                        <li>
                        <Link to = "/profile">Profile_summary</Link></li>
                        <li><Link to="/Skills">Key_Skils</Link></li>
                        <li><Link to="/Experience">Experience</Link></li>
                        <li><Link to="/Projects">Projects</Link></li>
                        <li><Link to="/Education">Education</Link></li>
                    </ul>
                    <div id="page-container">
                    <div id="Components">
                    <Routes>
                        
                        <Route element={<Profile_summary/>} path="/profile"></Route>
                        <Route element={<Skills/>} path="/Skills"></Route>
                        <Route element={<Experience/>} path="/Experience"></Route>
                        <Route element={<Projects/>} path="/Projects"></Route>
                        <Route element={<Education/>} path="/Education"></Route>
                       
                    </Routes>
                     </div>
                     </div>
                     
                </Router>
                
            </div>

        </div>
        
    )
    
}
export default Main;