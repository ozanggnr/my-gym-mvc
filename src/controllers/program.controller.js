import { getExercisesByBodyPart } from "../api/exercise.api";

// Build PPL (Push/Pull/Legs) Program
export const buildPPLProgram = async () => {
    try {
        // Fetch exercises for each body part
        const [chestEx, shouldersEx, backEx, legsEx] = await Promise.all([
            getExercisesByBodyPart("chest"),
            getExercisesByBodyPart("shoulders"),
            getExercisesByBodyPart("back"),
            getExercisesByBodyPart("upper legs"),
        ]);

        // Select exercises for each day
        const pushExercises = [
            ...chestEx.slice(0, 4),
            ...shouldersEx.slice(0, 3),
        ];
        const pullExercises = backEx.slice(0, 6);
        const legsExercises = legsEx.slice(0, 6);

        // Create weekly schedule
        return [
            { day: 'Monday', dayType: 'Push', exercises: pushExercises },
            { day: 'Tuesday', dayType: 'Pull', exercises: pullExercises },
            { day: 'Wednesday', dayType: 'Legs', exercises: legsExercises },
            { day: 'Thursday', dayType: 'Rest', exercises: [] },
            { day: 'Friday', dayType: 'Push', exercises: pushExercises },
            { day: 'Saturday', dayType: 'Pull', exercises: pullExercises },
            { day: 'Sunday', dayType: 'Legs', exercises: legsExercises },
        ];
    } catch (error) {
        console.error('Error building PPL program:', error);
        throw error;
    }
};

// Build Upper/Lower Program
export const buildUpperLowerProgram = async () => {
    try {
        // Fetch exercises
        const [chestEx, backEx, shouldersEx, upperLegsEx] = await Promise.all([
            getExercisesByBodyPart("chest"),
            getExercisesByBodyPart("back"),
            getExercisesByBodyPart("shoulders"),
            getExercisesByBodyPart("upper legs"),
        ]);

        // Combine upper body exercises
        const upperExercises = [
            ...chestEx.slice(0, 3),
            ...backEx.slice(0, 3),
            ...shouldersEx.slice(0, 2),
        ];

        const lowerExercises = upperLegsEx.slice(0, 6);

        return [
            { day: 'Monday', dayType: 'Upper', exercises: upperExercises },
            { day: 'Tuesday', dayType: 'Lower', exercises: lowerExercises },
            { day: 'Wednesday', dayType: 'Rest', exercises: [] },
            { day: 'Thursday', dayType: 'Upper', exercises: upperExercises },
            { day: 'Friday', dayType: 'Lower', exercises: lowerExercises },
            { day: 'Saturday', dayType: 'Rest', exercises: [] },
            { day: 'Sunday', dayType: 'Rest', exercises: [] },
        ];
    } catch (error) {
        console.error('Error building Upper/Lower program:', error);
        throw error;
    }
};

// Build Full Body Program
export const buildFullBodyProgram = async () => {
    try {
        const [chestEx, backEx, legsEx] = await Promise.all([
            getExercisesByBodyPart("chest"),
            getExercisesByBodyPart("back"),
            getExercisesByBodyPart("upper legs"),
        ]);

        // Mix exercises for full body
        const fullBodyExercises = [
            ...chestEx.slice(0, 2),
            ...backEx.slice(0, 2),
            ...legsEx.slice(0, 2),
        ];

        return [
            { day: 'Monday', dayType: 'Full Body', exercises: fullBodyExercises },
            { day: 'Tuesday', dayType: 'Rest', exercises: [] },
            { day: 'Wednesday', dayType: 'Full Body', exercises: fullBodyExercises },
            { day: 'Thursday', dayType: 'Rest', exercises: [] },
            { day: 'Friday', dayType: 'Full Body', exercises: fullBodyExercises },
            { day: 'Saturday', dayType: 'Rest', exercises: [] },
            { day: 'Sunday', dayType: 'Rest', exercises: [] },
        ];
    } catch (error) {
        console.error('Error building Full Body program:', error);
        throw error;
    }
};
