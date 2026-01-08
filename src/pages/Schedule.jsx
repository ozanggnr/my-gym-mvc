import { useProgramStore } from '../store/program.store';
import DayCard from '../components/schedule/DayCard';
import { useNavigate } from 'react-router-dom';
import { exportScheduleToExcel } from '../utils/csvExport';
import './Schedule.css';

export default function Schedule() {
    const { weeklySchedule, programType, removeExerciseFromDay } = useProgramStore();
    const navigate = useNavigate();

    const handleRemoveExercise = (dayIndex, exerciseId) => {
        removeExerciseFromDay(dayIndex, exerciseId);
    };

    const handleAddExercise = (dayIndex) => {
        navigate(`/exercises?dayIndex=${dayIndex}`);
    };

    const handleExport = () => {
        exportScheduleToExcel(weeklySchedule, programType || 'Workout');
    };

    return (
        <div className="schedule-page">
            <div className="schedule-header">
                <div className="schedule-header-content">
                    <div>
                        <h1>Weekly Schedule</h1>
                        <p className="schedule-subtitle">Your personalized workout plan</p>
                    </div>
                    <button className="btn-export" onClick={handleExport}>
                        📊 Export Schedule
                    </button>
                </div>
            </div>

            <div className="schedule-grid">
                {weeklySchedule.map((day, index) => (
                    <DayCard
                        key={day.day}
                        day={day.day}
                        dayType={day.dayType}
                        exercises={day.exercises}
                        onAddExercise={() => handleAddExercise(index)}
                        onRemoveExercise={(exerciseId) => handleRemoveExercise(index, exerciseId)}
                    />
                ))}
            </div>
        </div>
    );
}
