import "./components.css"
import WorkoutChart from "./WorkoutChart"
import DashboardSidebar from "./DashboardSidebar"
import { useState } from "react";

function Dashboard() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="Dashboard">

            <aside className={`dashboard-sidebar ${isOpen ? "open" : "closed"}`}>
                <DashboardSidebar isOpen={isOpen} setIsOpen={setIsOpen}/>
            </aside>

            <main className="dashboard-maincontent">
                <h2>Dashboard</h2>

                <div id="dash-workouts">
                    <h3>Overview</h3>
                    <WorkoutChart />

                </div>
            </main>
        </div>
    )
}

export default Dashboard