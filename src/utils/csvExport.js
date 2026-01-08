import * as XLSX from 'xlsx';

// Export schedule as formatted Excel file with merged cells and wrap text
export const exportScheduleToExcel = (schedule, programType = 'Workout') => {
    // Create a new workbook
    const workbook = XLSX.utils.book_new();

    // Prepare data for Excel
    const data = [];

    // Add title row
    data.push([`${programType} - Weekly Schedule`]);
    data.push([]); // Empty row for spacing

    // Process each day
    schedule.forEach((day, dayIndex) => {
        // Add day header (this row will be merged and styled)
        const dayHeader = [day.day, day.dayType || 'Rest', '', '', '', ''];
        data.push(dayHeader);

        // Add column headers for exercises
        if (day.exercises && day.exercises.length > 0) {
            data.push(['', 'Exercise Name', 'Body Part', 'Target Muscle', 'Equipment', 'Notes']);

            // Add exercises
            day.exercises.forEach((exercise, exIndex) => {
                data.push([
                    '', // Empty first column for day (merged above)
                    exercise.name || 'Unknown',
                    exercise.bodyPart || 'N/A',
                    exercise.target || 'N/A',
                    exercise.equipment || 'N/A',
                    '' // Notes column for user to fill
                ]);
            });
        } else {
            data.push(['', 'No exercises scheduled', '', '', '', '']);
        }

        // Add spacing between days
        data.push([]);
    });

    // Create worksheet from data
    const worksheet = XLSX.utils.aoa_to_sheet(data);

    // Set column widths
    worksheet['!cols'] = [
        { wch: 12 },  // Day column
        { wch: 30 },  // Exercise name
        { wch: 15 },  // Body part
        { wch: 15 },  // Target
        { wch: 18 },  // Equipment
        { wch: 20 }   // Notes
    ];

    // Define merge ranges for day headers
    const merges = [];
    let currentRow = 3; // Start after title and empty row

    schedule.forEach((day) => {
        // Merge day name across first two columns
        merges.push({
            s: { r: currentRow, c: 0 },
            e: { r: currentRow, c: 1 }
        });

        currentRow += 1; // Header row

        if (day.exercises && day.exercises.length > 0) {
            currentRow += day.exercises.length + 1; // Exercises + column header
        } else {
            currentRow += 2; // No exercises message + column header
        }

        currentRow += 1; // Empty spacing row
    });

    // Merge title across all columns
    merges.push({
        s: { r: 0, c: 0 },
        e: { r: 0, c: 5 }
    });

    worksheet['!merges'] = merges;

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Weekly Schedule');

    // Generate Excel file and download
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `${programType.toLowerCase().replace(/[^a-z0-9]/g, '-')}-schedule-${timestamp}.xlsx`;

    XLSX.writeFile(workbook, filename);
};

// Keep existing CSV functions for backward compatibility
export const exportScheduleToCSV = (schedule) => {
    const headers = ['Day', 'Workout Type', 'Exercise Name', 'Body Part', 'Target Muscle', 'Equipment'];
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

    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    return csvContent;
};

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

export const exportAndDownloadSchedule = (schedule, programType = 'workout') => {
    const csvContent = exportScheduleToCSV(schedule);
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `${programType.toLowerCase().replace(/[^a-z0-9]/g, '-')}-schedule-${timestamp}.csv`;
    downloadCSV(csvContent, filename);
};
