import './ExerciseCard.css';

export default function ExerciseCard({ exercise, onAddToDay, showAddButton = true }) {
    const handleAddClick = () => {
        if (onAddToDay) {
            const dayIndex = parseInt(prompt("Which day? (0=Monday, 1=Tuesday, ..., 6=Sunday)", "0"));
            if (dayIndex >= 0 && dayIndex <= 6) {
                onAddToDay(dayIndex, exercise);
            }
        }
    };

    return (
        <div className="exercise-card">
            {exercise.gifUrl && (
                <div className="exercise-image">
                    <img src={exercise.gifUrl} alt={exercise.name} />
                </div>
            )}
            <div className="exercise-content">
                <h3 className="exercise-name">{exercise.name}</h3>
                <div className="exercise-tags">
                    {exercise.bodyPart && (
                        <span className="tag tag-body">{exercise.bodyPart}</span>
                    )}
                    {exercise.target && (
                        <span className="tag tag-target">{exercise.target}</span>
                    )}
                    {exercise.equipment && (
                        <span className="tag tag-equipment">{exercise.equipment}</span>
                    )}
                </div>
                {showAddButton && (
                    <button className="btn-add" onClick={handleAddClick}>
                        Add to Schedule
                    </button>
                )}
            </div>
        </div>
    );
}
