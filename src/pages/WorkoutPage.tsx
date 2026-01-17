import { getMuscleGroups, getWorkoutsByGroup, createWorkout } from "../services/api";
import { useEffect, useState } from "react";
import type { MuscleGroup, Workout } from "../types/index"
import './pages.css'
import DashboardSidebar from '../components/DashboardSidebar'

  


function WorkoutPage() {
    const [groups, setGroups] = useState<MuscleGroup[]>([]);
    const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [title, setTitle] = useState("");
    const [type, setType] = useState<"biegowy" | "siłowy">("siłowy");
    const [bpm, setBpm] = useState<number>(0);
    const [duration, setDuration] = useState<number>(0);
    const [isOpen, setIsOpen] = useState<boolean>(true);
      
    useEffect(() => {
        getMuscleGroups().then(setGroups);
      }, []);
    
    useEffect(() => {
      if (!selectedGroupId) return;
      getWorkoutsByGroup(selectedGroupId).then(setWorkouts);
    }, [selectedGroupId]);
      
    async function handleAdd() {
      if (!selectedGroupId) return;
    
      await createWorkout(selectedGroupId, {
        title,
        type,
        bpm,
        duration,
      });
    
      setTitle("");
      setBpm(0);
      setDuration(0);
      setType("siłowy");
    
      const refreshed = await getWorkoutsByGroup(selectedGroupId);
      setWorkouts(refreshed);
    }

    return (
        <div>
            <aside className="dashboard-sidebar" style={{display: "flex"}}>
              <DashboardSidebar isOpen={isOpen} setIsOpen={setIsOpen}/>
            </aside>
            <h1>Workout Page</h1>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {groups.map((g) => (
                <button key={g.id} onClick={() => setSelectedGroupId(g.id)}>
                    
                {g.name}
                </button>
                ))}
            </div>

            {selectedGroupId && (
              <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8, maxWidth: 300 }}>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Nazwa treningu"
                />

                <select value={type} onChange={(e) => setType(e.target.value as "biegowy" | "siłowy")}>
                  <option value="siłowy">Siłowy</option>
                  <option value="biegowy">Biegowy</option>
                </select>

                <input
                  type="number"
                  value={bpm}
                  onChange={(e) => setBpm(Number(e.target.value))}
                  placeholder="Średnie tętno (BPM)"
                />
                <p>Średnie tętno (BPM)</p>
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  placeholder="Czas trwania (minuty)"
                />
                <p>Czas trwania</p>

                <button onClick={handleAdd}>Dodaj</button>
              </div>
            )}

            <ul>
        {workouts.map((w) => (
          <li key={w.id}>{w.title}</li>
        ))}
      </ul>
        </div>
    )
}

export default WorkoutPage