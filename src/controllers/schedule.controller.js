// Generate weekly schedule structure based on program type
export const generateWeeklySchedule = (programType) => {
    switch (programType) {
        case "PPL":
            return [
                { day: 'Monday', dayType: 'Push', exercises: [] },
                { day: 'Tuesday', dayType: 'Pull', exercises: [] },
                { day: 'Wednesday', dayType: 'Legs', exercises: [] },
                { day: 'Thursday', dayType: 'Rest', exercises: [] },
                { day: 'Friday', dayType: 'Push', exercises: [] },
                { day: 'Saturday', dayType: 'Pull', exercises: [] },
                { day: 'Sunday', dayType: 'Legs', exercises: [] },
            ];
        case "UPPER_LOWER":
            return [
                { day: 'Monday', dayType: 'Upper', exercises: [] },
                { day: 'Tuesday', dayType: 'Lower', exercises: [] },
                { day: 'Wednesday', dayType: 'Rest', exercises: [] },
                { day: 'Thursday', dayType: 'Upper', exercises: [] },
                { day: 'Friday', dayType: 'Lower', exercises: [] },
                { day: 'Saturday', dayType: 'Rest', exercises: [] },
                { day: 'Sunday', dayType: 'Rest', exercises: [] },
            ];
        case "FULL_BODY":
            return [
                { day: 'Monday', dayType: 'Full Body', exercises: [] },
                { day: 'Tuesday', dayType: 'Rest', exercises: [] },
                { day: 'Wednesday', dayType: 'Full Body', exercises: [] },
                { day: 'Thursday', dayType: 'Rest', exercises: [] },
                { day: 'Friday', dayType: 'Full Body', exercises: [] },
                { day: 'Saturday', dayType: 'Rest', exercises: [] },
                { day: 'Sunday', dayType: 'Rest', exercises: [] },
            ];
        default:
            return [
                { day: 'Monday', dayType: '', exercises: [] },
                { day: 'Tuesday', dayType: '', exercises: [] },
                { day: 'Wednesday', dayType: '', exercises: [] },
                { day: 'Thursday', dayType: '', exercises: [] },
                { day: 'Friday', dayType: '', exercises: [] },
                { day: 'Saturday', dayType: '', exercises: [] },
                { day: 'Sunday', dayType: '', exercises: [] },
            ];
    }
};

// Validate weekly schedule
export const validateSchedule = (schedule) => {
    if (!Array.isArray(schedule) || schedule.length !== 7) {
        return false;
    }
    return schedule.every(day =>
        day.day &&
        typeof day.dayType === 'string' &&
        Array.isArray(day.exercises)
    );
};

// Export schedule as JSON
export const exportSchedule = (schedule) => {
    return JSON.stringify(schedule, null, 2);
};

// Get total exercise count for the week
export const getTotalExerciseCount = (schedule) => {
    return schedule.reduce((total, day) => total + day.exercises.length, 0);
};

// Get workout days count
export const getWorkoutDaysCount = (schedule) => {
    return schedule.filter(day => day.dayType !== 'Rest' && day.exercises.length > 0).length;
};
