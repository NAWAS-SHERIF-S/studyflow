import { createContext, useState, useContext, useEffect } from 'react';
import { addDays, format, differenceInDays } from 'date-fns';
import axios from 'axios';
import { useAuth } from './AuthContext';

const StudyContext = createContext();

export const StudyProvider = ({ children }) => {
    const { user } = useAuth();
    const [studyData, setStudyData] = useState({
        subjects: [],
        examDate: '',
        studyHours: 4,
        weakSubjects: [],
        learningStyle: 'Visual',
    });

    const [studyPlan, setStudyPlan] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch data when user logs in
    useEffect(() => {
        if (user) {
            const fetchData = async () => {
                setLoading(true);
                try {
                    const [dataRes, planRes] = await Promise.all([
                        axios.get('/study/data'),
                        axios.get('/study/plan')
                    ]);

                    if (dataRes.data && Object.keys(dataRes.data).length > 0) {
                        setStudyData({
                            subjects: dataRes.data.subjects || [],
                            examDate: dataRes.data.exam_date || '',
                            studyHours: dataRes.data.study_hours || 4,
                            weakSubjects: dataRes.data.weak_subjects || [],
                            learningStyle: dataRes.data.learning_style || 'Visual',
                        });
                    }

                    if (planRes.data && planRes.data.length > 0) {
                        setStudyPlan(planRes.data);
                    }
                } catch (error) {
                    console.error('Error fetching study data:', error);
                } finally {
                    setLoading(false);
                }
            };
            fetchData();
        } else {
            // Reset when user logs out
            setStudyData({
                subjects: [], examDate: '', studyHours: 4, weakSubjects: [], learningStyle: 'Visual',
            });
            setStudyPlan([]);
        }
    }, [user]);

    const updateStudyData = async (data) => {
        const newData = { ...studyData, ...data };
        setStudyData(newData);

        if (user) {
            try {
                await axios.post('/study/data', {
                    subjects: newData.subjects,
                    exam_date: newData.examDate,
                    study_hours: newData.studyHours,
                    weak_subjects: newData.weakSubjects,
                    learning_style: newData.learningStyle
                });
            } catch (error) {
                console.error('Error saving study data:', error);
            }
        }
    };

    const generatePlan = async () => {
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

        if (user) {
            try {
                await axios.post('/study/plan', { plan_data: plan });
            } catch (error) {
                console.error('Error saving study plan:', error);
            }
        }

        return plan;
    };

    const toggleTaskCompletion = async (dayId, taskIndex) => {
        const updatedPlan = studyPlan.map(day => {
            if (day.id === dayId) {
                const newTasks = [...day.tasks];
                newTasks[taskIndex].isDone = !newTasks[taskIndex].isDone;

                // Check if all tasks are done for the day
                const allDone = newTasks.every(t => t.isDone);
                return { ...day, tasks: newTasks, completed: allDone };
            }
            return day;
        });

        setStudyPlan(updatedPlan);

        if (user) {
            try {
                // Throttle this in a real app, but for now we'll just save it
                await axios.post('/study/plan', { plan_data: updatedPlan });
            } catch (error) {
                console.error('Error updating task completion:', error);
            }
        }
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
