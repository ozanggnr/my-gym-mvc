import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProgramStore } from '../store/program.store';
import { buildPPLProgram, buildUpperLowerProgram, buildFullBodyProgram } from '../controllers/program.controller';
import './ProgramBuilder.css';

export default function ProgramBuilder() {
    const [loading, setLoading] = useState(false);
    const [selectedProgram, setSelectedProgram] = useState(null);
    const { setProgramType, setWeeklySchedule } = useProgramStore();
    const navigate = useNavigate();

    const programs = [
        {
            type: 'PPL',
            name: 'Push Pull Legs',
            description: 'Classic 6-day split focusing on pushing muscles, pulling muscles, and legs',
            schedule: ['Push', 'Pull', 'Legs', 'Rest', 'Push', 'Pull', 'Legs'],
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        },
        {
            type: 'UPPER_LOWER',
            name: 'Upper/Lower Split',
            description: '4-day split alternating between upper and lower body workouts',
            schedule: ['Upper', 'Lower', 'Rest', 'Upper', 'Lower', 'Rest', 'Rest'],
            gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        },
        {
            type: 'FULL_BODY',
            name: 'Full Body',
            description: '3-day split hitting all major muscle groups each session',
            schedule: ['Full', 'Rest', 'Full', 'Rest', 'Full', 'Rest', 'Rest'],
            gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        },
    ];

    const handleGenerate = async (programType) => {
        setLoading(true);
        setSelectedProgram(programType);

        try {
            let schedule;

            switch (programType) {
                case 'PPL':
                    schedule = await buildPPLProgram();
                    break;
                case 'UPPER_LOWER':
                    schedule = await buildUpperLowerProgram();
                    break;
                case 'FULL_BODY':
                    schedule = await buildFullBodyProgram();
                    break;
                default:
                    throw new Error('Invalid program type');
            }

            setProgramType(programType);
            setWeeklySchedule(schedule);

            // Navigate to schedule after a short delay
            setTimeout(() => {
                navigate('/schedule');
            }, 500);
        } catch (error) {
            console.error('Error generating program:', error);
            alert('Failed to generate program. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="program-builder-page">
            <div className="builder-header">
                <h1>Program Builder</h1>
                <p className="builder-subtitle">Choose a program template to get started</p>
            </div>

            <div className="programs-grid">
                {programs.map((program) => (
                    <div key={program.type} className="program-card">
                        <div className="program-header" style={{ background: program.gradient }}>
                            <h2>{program.name}</h2>
                        </div>
                        <div className="program-content">
                            <p className="program-description">{program.description}</p>

                            <div className="program-schedule">
                                <h4>Weekly Schedule:</h4>
                                <div className="schedule-preview">
                                    {program.schedule.map((day, index) => (
                                        <span key={index} className={`day-badge ${day.toLowerCase()}`}>
                                            {day}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <button
                                className="btn-generate"
                                onClick={() => handleGenerate(program.type)}
                                disabled={loading && selectedProgram === program.type}
                            >
                                {loading && selectedProgram === program.type ? (
                                    'Generating...'
                                ) : (
                                    'Generate Program'
                                )}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
