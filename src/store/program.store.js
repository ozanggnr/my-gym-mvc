import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useProgramStore = create(
    persist(
        (set, get) => ({
            // Current program type: 'PPL', 'UPPER_LOWER', 'FULL_BODY', or null
            programType: null,

            // Weekly schedule: array of 7 days, each with exercises
            weeklySchedule: [
                { day: 'Monday', dayType: '', exercises: [] },
                { day: 'Tuesday', dayType: '', exercises: [] },
                { day: 'Wednesday', dayType: '', exercises: [] },
                { day: 'Thursday', dayType: '', exercises: [] },
                { day: 'Friday', dayType: '', exercises: [] },
                { day: 'Saturday', dayType: '', exercises: [] },
                { day: 'Sunday', dayType: '', exercises: [] },
            ],

            // Set program type
            setProgramType: (type) => set({ programType: type }),

            // Set the entire weekly schedule
            setWeeklySchedule: (schedule) => set({ weeklySchedule: schedule }),

            // Add exercise to specific day
            addExerciseToDay: (dayIndex, exercise) => set((state) => {
                const newSchedule = [...state.weeklySchedule];
                // Avoid duplicate exercises on the same day
                const exists = newSchedule[dayIndex].exercises.some(
                    (ex) => ex.id === exercise.id
                );
                if (!exists) {
                    newSchedule[dayIndex].exercises.push(exercise);
                }
                return { weeklySchedule: newSchedule };
            }),

            // Remove exercise from specific day
            removeExerciseFromDay: (dayIndex, exerciseId) => set((state) => {
                const newSchedule = [...state.weeklySchedule];
                newSchedule[dayIndex].exercises = newSchedule[dayIndex].exercises.filter(
                    (ex) => ex.id !== exerciseId
                );
                return { weeklySchedule: newSchedule };
            }),

            // Update day type (e.g., 'Push', 'Pull', 'Legs', 'Rest')
            setDayType: (dayIndex, dayType) => set((state) => {
                const newSchedule = [...state.weeklySchedule];
                newSchedule[dayIndex].dayType = dayType;
                return { weeklySchedule: newSchedule };
            }),

            // Clear the entire schedule
            clearSchedule: () => set({
                weeklySchedule: [
                    { day: 'Monday', dayType: '', exercises: [] },
                    { day: 'Tuesday', dayType: '', exercises: [] },
                    { day: 'Wednesday', dayType: '', exercises: [] },
                    { day: 'Thursday', dayType: '', exercises: [] },
                    { day: 'Friday', dayType: '', exercises: [] },
                    { day: 'Saturday', dayType: '', exercises: [] },
                    { day: 'Sunday', dayType: '', exercises: [] },
                ],
                programType: null,
            }),
        }),
        {
            name: "program-storage", // localStorage key
        }
    )
);
