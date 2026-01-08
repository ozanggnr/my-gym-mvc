import { http } from "./http";

// Get all exercises (paginated)
export const getExercises = async (limit = 50, offset = 0) => {
    try {
        const res = await http.get(`/exercises?limit=${limit}&offset=${offset}`);
        return res.data;
    } catch (error) {
        console.error('Error fetching exercises:', error);
        throw error;
    }
};

// Get exercises by body part (e.g., chest, back, legs)
export const getExercisesByBodyPart = async (bodyPart) => {
    try {
        const res = await http.get(`/exercises/bodyPart/${bodyPart}`);
        return res.data;
    } catch (error) {
        console.error(`Error fetching exercises for body part ${bodyPart}:`, error);
        throw error;
    }
};

// Get exercises by target muscle
export const getExercisesByTarget = async (target) => {
    try {
        const res = await http.get(`/exercises/target/${target}`);
        return res.data;
    } catch (error) {
        console.error(`Error fetching exercises for target ${target}:`, error);
        throw error;
    }
};

// Get exercises by equipment
export const getExercisesByEquipment = async (equipment) => {
    try {
        const res = await http.get(`/exercises/equipment/${equipment}`);
        return res.data;
    } catch (error) {
        console.error(`Error fetching exercises for equipment ${equipment}:`, error);
        throw error;
    }
};

// Get single exercise by ID
export const getExerciseById = async (id) => {
    try {
        const res = await http.get(`/exercises/exercise/${id}`);
        return res.data;
    } catch (error) {
        console.error(`Error fetching exercise ${id}:`, error);
        throw error;
    }
};

// Get list of all body parts
export const getBodyPartList = async () => {
    try {
        const res = await http.get('/exercises/bodyPartList');
        return res.data;
    } catch (error) {
        console.error('Error fetching body part list:', error);
        return ['back', 'cardio', 'chest', 'lower arms', 'lower legs', 'neck', 'shoulders', 'upper arms', 'upper legs', 'waist'];
    }
};

// Get list of all target muscles
export const getTargetList = async () => {
    try {
        const res = await http.get('/exercises/targetList');
        return res.data;
    } catch (error) {
        console.error('Error fetching target list:', error);
        return [];
    }
};

// Get list of all equipment
export const getEquipmentList = async () => {
    try {
        const res = await http.get('/exercises/equipmentList');
        return res.data;
    } catch (error) {
        console.error('Error fetching equipment list:', error);
        return ['assisted', 'band', 'barbell', 'body weight', 'bosu ball', 'cable', 'dumbbell', 'ez barbell', 'hammer', 'kettlebell', 'leverage machine', 'medicine ball', 'olympic barbell', 'roller', 'rope', 'sled machine', 'smith machine', 'stability ball', 'stationary bike', 'stepmill machine', 'tire', 'trap bar', 'upper body ergometer', 'weighted', 'wheel roller'];
    }
};
