import { NavLink } from "react-router-dom"
import lightMode from "../assets/lightMode.svg";
import darkModeIcon from "../assets/darkMode.svg";
import lightHomeIcon from "../assets/homeLight.svg";
import darkHomeIcon from "../assets/homeDark.svg";
import menuDarkIcon from "../assets/menuDarkIcon.svg";
import dashboardIcon from "../assets/dashboardgrid.svg";
import gridLightIcon from "../assets/gridLight.svg";
import menuIcon from "../assets/menuicon.svg";
import settingsIcon from "../assets/settingsLightIcon.svg";
import settingsDarkIcon from "../assets/settingsDarkIcon.svg";
import { useState } from "react"
import type { SidebarProps } from "../types";

function DashboardSidebar({ isOpen, setIsOpen }: SidebarProps) {

    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem("darkMode");
        return saved === "dark" || document.documentElement.classList.contains("dark");
      });

    return (
        <div className={`sidebar-root ${isOpen ? "open" : "closed"}`}>

                <button id="sidebar-menuButton" onClick={() => setIsOpen(!isOpen)}>
                    {darkMode ? <img src={menuDarkIcon} alt="Lightmode" id="ikona"/> : <img src={menuIcon} alt="Darkmode" id="ikona"/>}
                    {isOpen &&
                        <span className="sidebar-btntxt">Menu panel</span>}
                </button>

                <br></br>

                <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                    isActive ? "sidebar-link active" : "sidebar-link"
                }>
                
                {darkMode ? 
                    <img src={gridLightIcon}
                        alt="dashboardgrid"
                        id="ikona" /> : <img src={dashboardIcon} alt="gridAlt" id="ikona"/>}
                        {isOpen && 
                    <span className="sidebar-btntxt">Dashboard</span>} 
                
                </NavLink>

                <br></br>

                <h3>Your latest workouts</h3>
                <NavLink
                to="/workouts"
                className={({ isActive }) =>
                    isActive ? "sidebar-link active" : "sidebar-link"
                }>
                    <i id="ikona" className="fa-solid fa-person-running" 
                    style={{ color: darkMode ? "white" : "black" }}></i>
                        { isOpen &&
                        <span className="sidebar-btntxt">Workouts</span>}
                
                </NavLink>

                <br></br>

                <h3>View Router</h3>
                
                <NavLink
                to="/"
                className={({ isActive }) => 
                    isActive ? "sidebar-link active" : "sidebar-link"}> 
                    {darkMode ? (
                        <>
                            <img src={darkHomeIcon} alt="altDarkHome" id="ikona"/>

                        </>
                    ) : (
                        <>
                            <img src={lightHomeIcon} alt="altLightHome" id="ikona"/>
                        </>
                    )}
                    {isOpen && 
                    <span className="sidebar-btntxt">Home</span>}

                </NavLink>

                <br></br>

                <div className="sidebar-settings">

                    <NavLink to="/user/settings"
                    className={({ isActive }) =>
                        isActive ? "sidebar-link active" : "sidebar-link"}>
                            {darkMode ? (
                                <>
                                    <img src={settingsIcon} alt="altDarkSettings" id="ikona"/>
                                </>
                            ) : (
                                <>
                                    <img src={settingsDarkIcon} alt="altLightSettings" id="ikona"/>
                                </>
                            )}
                            {isOpen &&
                            <span className="sidebar-btntxt"> Settings </span>}
                        
                    </NavLink>

                    <br></br>

                    <button className="sidebar-Darkmode" onClick={() => {
                        const isDark = document.documentElement.classList.toggle("dark");
                        setDarkMode(isDark);
                    }}>
                        
                        {darkMode ? (
                            <>
                                <img src={lightMode} alt="Lightmode" id="ikona"/> 
                                    {isOpen && 
                                    <span className="sidebar-btntxt"> Light mode</span>}
                            </>
                        ) : (
                            <>
                                <img src={darkModeIcon} alt="Darkmode" id="ikona"/>
                                    {isOpen &&
                                    <span className="sidebar-btntxt"> Dark mode</span>}
                            </>
                        )
                    
                    }
                        
                    </button>

                </div>

                
            </div>
    )
}

export default DashboardSidebar