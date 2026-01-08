import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getExercises, getExercisesByBodyPart, getBodyPartList } from '../api/exercise.api';
import { useProgramStore } from '../store/program.store';
import ExerciseCard from '../components/exercise/ExerciseCard';
import './ExerciseBrowser.css';

export default function ExerciseBrowser() {
    const [exercises, setExercises] = useState([]);
    const [bodyParts, setBodyParts] = useState([]);
    const [selectedBodyPart, setSelectedBodyPart] = useState('');
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const location = useLocation();
    const navigate = useNavigate();
    const { addExerciseToDay } = useProgramStore();

    // Get dayIndex from URL params
    const params = new URLSearchParams(location.search);
    const dayIndex = params.get('dayIndex');

    useEffect(() => {
        loadBodyParts();
        loadExercises();
    }, []);

    const loadBodyParts = async () => {
        try {
            const parts = await getBodyPartList();
            setBodyParts(parts);
        } catch (error) {
            console.error('Error loading body parts:', error);
        }
    };

    const loadExercises = async (bodyPart = '') => {
        setLoading(true);
        try {
            let data;
            if (bodyPart) {
                data = await getExercisesByBodyPart(bodyPart);
            } else {
                data = await getExercises(100, 0);
            }
            setExercises(data);
        } catch (error) {
            console.error('Error loading exercises:', error);
            setExercises([]);
        } finally {
            setLoading(false);
        }
    };

    const handleBodyPartChange = (e) => {
        const bodyPart = e.target.value;
        setSelectedBodyPart(bodyPart);
        loadExercises(bodyPart);
    };

    const handleAddToDay = (index, exercise) => {
        addExerciseToDay(index, exercise);
        alert(`Added "${exercise.name}" to day ${index + 1}`);
    };

    const handleAddAndReturn = (exercise) => {
        if (dayIndex !== null) {
            addExerciseToDay(parseInt(dayIndex), exercise);
            navigate('/schedule');
        }
    };

    const filteredExercises = exercises.filter(ex =>
        ex.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="exercise-browser-page">
            <div className="browser-header">
                <h1>Exercise Library</h1>
                <p className="browser-subtitle">Browse and add exercises to your schedule</p>
            </div>

            <div className="filter-panel">
                <div className="filter-group">
                    <label htmlFor="search">Search</label>
                    <input
                        id="search"
                        type="text"
                        placeholder="Search exercises..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="filter-input"
                    />
                </div>

                <div className="filter-group">
                    <label htmlFor="bodyPart">Body Part</label>
                    <select
                        id="bodyPart"
                        value={selectedBodyPart}
                        onChange={handleBodyPartChange}
                        className="filter-select"
                    >
                        <option value="">All Body Parts</option>
                        {bodyParts.map(part => (
                            <option key={part} value={part}>
                                {part.charAt(0).toUpperCase() + part.slice(1)}
                            </option>
                        ))}
                    </select>
                </div>

                {selectedBodyPart && (
                    <button
                        className="btn-clear-filters"
                        onClick={() => {
                            setSelectedBodyPart('');
                            setSearchTerm('');
                            loadExercises();
                        }}
                    >
                        Clear Filters
                    </button>
                )}
            </div>

            {loading ? (
                <div className="loading-state">
                    <div className="loader"></div>
                    <p>Loading exercises...</p>
                </div>
            ) : (
                <div className="exercises-grid">
                    {filteredExercises.length === 0 ? (
                        <div className="empty-exercises">
                            <p>No exercises found</p>
                        </div>
                    ) : (
                        filteredExercises.map(exercise => (
                            <ExerciseCard
                                key={exercise.id}
                                exercise={exercise}
                                onAddToDay={dayIndex !== null ? handleAddAndReturn : handleAddToDay}
                            />
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
