// Export schedule as CSV
export const exportScheduleToCSV = (schedule) => {
    // CSV header
    const headers = ['Day', 'Workout Type', 'Exercise Name', 'Body Part', 'Target Muscle', 'Equipment'];

    // Convert schedule to CSV rows
    const rows = [];

    schedule.forEach((day) => {
        if (day.exercises && day.exercises.length > 0) {
            day.exercises.forEach((exercise) => {
                rows.push([
                    day.day,
                    day.dayType || 'N/A',
                    exercise.name || 'Unknown',
                    exercise.bodyPart || 'N/A',
                    exercise.target || 'N/A',
                    exercise.equipment || 'N/A'
                ]);
            });
        } else {
            // Add row for rest days or empty days
            rows.push([
                day.day,
                day.dayType || 'Empty',
                'No exercises',
                '-',
                '-',
                '-'
            ]);
        }
    });

    // Combine headers and rows
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    return csvContent;
};

// Download CSV file
export const downloadCSV = (csvContent, filename = 'workout-schedule.csv') => {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');

    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
};

// Export schedule as CSV and download
export const exportAndDownloadSchedule = (schedule, programType = 'workout') => {
    const csvContent = exportScheduleToCSV(schedule);
    const timestamp = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    const filename = `${programType.toLowerCase().replace(/[^a-z0-9]/g, '-')}-schedule-${timestamp}.csv`;
    downloadCSV(csvContent, filename);
};
