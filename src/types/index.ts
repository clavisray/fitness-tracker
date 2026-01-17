export type MuscleGroup = {
    id: string;
    name: string;
}

export type Workout = {
    id: string;
    groupId: string;
    title: string;
    createdAt: string;
    type: "biegowy" | "siłowy"; 
    bpm: number; 
    duration: number;
  };
  

export type CreateWorkoutInput = {
    title: string;
    type: "biegowy" | "siłowy";
    bpm: number;
    duration: number;
}

export type SidebarProps = {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}