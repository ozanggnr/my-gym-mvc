import { useEffect, useState } from "react";
import { getExercisesByMuscle } from "../api/exercise.api";

export const useExercises = (muscle) => {
    const [data, setData] = useState([]);

    useEffect(() => {
        if (!muscle) return;
        getExercisesByMuscle(muscle).then(setData);
    }, [muscle]);

    return data;
};
