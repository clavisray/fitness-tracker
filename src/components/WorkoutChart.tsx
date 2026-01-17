import { getAllWorkouts } from "../services/api"
import type { Workout } from "../types/index"
import { useState, useEffect } from "react";
import Wykres from "./Wykres"
import './components.css'

function WorkoutChart() {
    const [workouts, setWorkouts] = useState<Workout[]>([]);

    useEffect(() => {
        getAllWorkouts().then(setWorkouts)
    }, [])

    return (
        <div className="chart-chart">
            <Wykres />
            {workouts.length === 0 ? (
                <p>Brak treningów</p>
            ) : (
                <div className="chart-workoutList"> 
                <label id="searchbar">
                    <input placeholder="Wyszukaj trening">
                    </input>
                </label>

                <h3>Your latest workouts</h3>
                    <ul>
                    {workouts.slice(0, 5).map((w) => (
                        <li className="chart-listRecord" key={w.id} tabIndex={0}>
                        {w.title} ({w.groupId}) {w.bpm} {w.duration} –{" "}
                        {new Date(w.createdAt).toLocaleDateString()}
                        </li>
                    ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default WorkoutChart