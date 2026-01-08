import './DayCard.css';

export default function DayCard({ day, exercises = [], dayType, onAddExercise, onRemoveExercise }) {
    const handleAddExercise = () => {
        if (onAddExercise) {
            onAddExercise();
        }
    };

    return (
        <div className="day-card">
            <div className="day-header">
                <h3 className="day-name">{day}</h3>
                {dayType && (
                    <span className={`day-type ${dayType.toLowerCase().replace(' ', '-')}`}>
                        {dayType}
                    </span>
                )}
            </div>

            <div className="exercise-list">
                {exercises.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">💪</div>
                        <p>No exercises yet</p>
                    </div>
                ) : (
                    exercises.map((exercise) => (
                        <div key={exercise.id} className="exercise-item">
                            <div className="exercise-info">
                                <span className="exercise-item-name">{exercise.name}</span>
                                {exercise.target && (
                                    <span className="exercise-item-target">{exercise.target}</span>
                                )}
                            </div>
                            {onRemoveExercise && (
                                <button
                                    className="btn-remove"
                                    onClick={() => onRemoveExercise(exercise.id)}
                                    aria-label="Remove exercise"
                                >
                                    ×
                                </button>
                            )}
                        </div>
                    ))
                )}
            </div>

            {onAddExercise && (
                <button className="btn-add-exercise" onClick={handleAddExercise}>
                    + Add Exercise
                </button>
            )}
        </div>
    );
}
