import { createContext, useState, useContext, useEffect } from 'react';
import { addDays, format, differenceInDays } from 'date-fns';

const StudyContext = createContext();

export const StudyProvider = ({ children }) => {
    const [studyData, setStudyData] = useState(() => {
        const saved = localStorage.getItem('studyData');
        return saved ? JSON.parse(saved) : {
            subjects: [],
            examDate: '',
            studyHours: 4,
            weakSubjects: [],
            learningStyle: 'Visual',
        };
    });

    const [studyPlan, setStudyPlan] = useState(() => {
        const saved = localStorage.getItem('studyPlan');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('studyData', JSON.stringify(studyData));
    }, [studyData]);

    useEffect(() => {
        localStorage.setItem('studyPlan', JSON.stringify(studyPlan));
    }, [studyPlan]);

    const updateStudyData = (data) => {
        setStudyData(prev => ({ ...prev, ...data }));
    };

    const generatePlan = () => {
        if (!studyData.subjects.length || !studyData.examDate) return;

        const today = new Date();
        const examDate = new Date(studyData.examDate);
        const daysUntilExam = differenceInDays(examDate, today);

        if (daysUntilExam <= 0) return;

        const plan = [];
        const subjects = studyData.subjects;
        let subjectIndex = 0;

        for (let i = 0; i < daysUntilExam; i++) {
            const date = addDays(today, i);
            const daySubjects = [];

            // Simple algorithm: 2 subjects per day
            // Give more weight to weak subjects? For now, round robin.
            for (let j = 0; j < 2; j++) {
                daySubjects.push(subjects[subjectIndex % subjects.length]);
                subjectIndex++;
            }

            plan.push({
                id: i,
                date: format(date, 'yyyy-MM-dd'),
                dayName: format(date, 'EEEE'),
                subjects: daySubjects,
                completed: false,
                tasks: daySubjects.map(sub => ({
                    subject: sub,
                    topic: `Topic ${Math.floor(Math.random() * 5) + 1} for ${sub}`, // Mock topic
                    isDone: false
                }))
            });
        }

        setStudyPlan(plan);
        return plan;
    };

    const toggleTaskCompletion = (dayId, taskIndex) => {
        setStudyPlan(prev => prev.map(day => {
            if (day.id === dayId) {
                const newTasks = [...day.tasks];
                newTasks[taskIndex].isDone = !newTasks[taskIndex].isDone;

                // Check if all tasks are done for the day
                const allDone = newTasks.every(t => t.isDone);
                return { ...day, tasks: newTasks, completed: allDone };
            }
            return day;
        }));
    };

    return (
        <StudyContext.Provider value={{
            studyData,
            studyPlan,
            updateStudyData,
            generatePlan,
            toggleTaskCompletion
        }}>
            {children}
        </StudyContext.Provider>
    );
};

export const useStudy = () => useContext(StudyContext);
