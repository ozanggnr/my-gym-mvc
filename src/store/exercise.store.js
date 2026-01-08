import { create } from "zustand";

export const useExerciseStore = create((set) => ({
    // Exercise data
    exercises: [],

    // Active filters
    filters: {
        bodyPart: '',
        target: '',
        equipment: '',
        search: '',
    },

    // UI state
    loading: false,
    error: null,

    // Lists for filter dropdowns
    bodyPartList: [],
    targetList: [],
    equipmentList: [],

    // Set exercises
    setExercises: (exercises) => set({ exercises }),

    // Update filters
    setFilters: (filters) => set((state) => ({
        filters: { ...state.filters, ...filters }
    })),

    // Clear all filters
    clearFilters: () => set({
        filters: {
            bodyPart: '',
            target: '',
            equipment: '',
            search: '',
        }
    }),

    // Set loading state
    setLoading: (loading) => set({ loading }),

    // Set error
    setError: (error) => set({ error }),

    // Set filter lists
    setBodyPartList: (list) => set({ bodyPartList: list }),
    setTargetList: (list) => set({ targetList: list }),
    setEquipmentList: (list) => set({ equipmentList: list }),
}));
