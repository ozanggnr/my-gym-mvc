import { Link } from 'react-router-dom';
import { useProgramStore } from '../store/program.store';
import { getTotalExerciseCount, getWorkoutDaysCount } from '../controllers/schedule.controller';
import './Home.css';

export default function Home() {
    const { programType, weeklySchedule } = useProgramStore();

    const totalExercises = getTotalExerciseCount(weeklySchedule);
    const workoutDays = getWorkoutDaysCount(weeklySchedule);

    return (
        <div className="home-page">
            <div className="hero-section">
                <h1 className="hero-title">Welcome to MyProGym 💪</h1>
                <p className="hero-subtitle">Your personalized workout planning companion</p>
            </div>

            {programType ? (
                <div className="dashboard">
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon">📋</div>
                            <div className="stat-info">
                                <h3>Current Program</h3>
                                <p className="stat-value">{programType.replace('_', ' ')}</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">🏋️</div>
                            <div className="stat-info">
                                <h3>Total Exercises</h3>
                                <p className="stat-value">{totalExercises}</p>
                            </div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-icon">📅</div>
                            <div className="stat-info">
                                <h3>Workout Days</h3>
                                <p className="stat-value">{workoutDays} / 7</p>
                            </div>
                        </div>
                    </div>

                    <div className="quick-schedule">
                        <h2>This Week's Plan</h2>
                        <div className="week-overview">
                            {weeklySchedule.map((day, index) => (
                                <div key={index} className="day-preview">
                                    <div className="day-preview-name">{day.day.slice(0, 3)}</div>
                                    <div className={`day-preview-type ${day.dayType.toLowerCase().replace(' ', '-')}`}>
                                        {day.dayType || '—'}
                                    </div>
                                    <div className="day-preview-count">
                                        {day.exercises.length} {day.exercises.length === 1 ? 'ex' : 'exs'}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Link to="/schedule" className="btn-view-schedule">
                            View Full Schedule
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="getting-started">
                    <h2>Get Started</h2>
                    <p>Choose a program template to build your weekly workout schedule</p>
                    <Link to="/program-builder" className="btn-get-started">
                        Build Your Program
                    </Link>
                </div>
            )}

            <div className="quick-actions">
                <Link to="/program-builder" className="action-card">
                    <div className="action-icon">🎯</div>
                    <h3>Program Builder</h3>
                    <p>Create a new workout program</p>
                </Link>
                <Link to="/exercises" className="action-card">
                    <div className="action-icon">🔍</div>
                    <h3>Browse Exercises</h3>
                    <p>Explore exercise library</p>
                </Link>
                <Link to="/schedule" className="action-card">
                    <div className="action-icon">📆</div>
                    <h3>My Schedule</h3>
                    <p>View weekly workout plan</p>
                </Link>
            </div>
        </div>
    );
}
