import { useParams, useNavigate } from 'react-router-dom';
import React, {useEffect, useState} from 'react';
import { TaskDetailProps } from "../types";

const TaskDetail: React.FC<TaskDetailProps> = ({ tasks, onUpdateTask }) => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const allTasks = [
        ...tasks.backlog,
        ...tasks.ready,
        ...tasks.inProgress,
        ...tasks.finished,
    ];

    const task = allTasks.find(t => t.id === id);
    const [description, setDescription] = useState<string>('');
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (task) {
            setDescription(task.description || '');
        }
    }, [task]);

    if (!task) {
        return (
            <div>
                <button onClick={() => navigate('/')}>Back</button>
                <h2>Task not found</h2>
            </div>
        );
    }

    const handleSave = () => {
        onUpdateTask({ ...task, description });
        setIsEditing(false);
    };

    const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setDescription(e.target.value);
    };

    console.log('Task:', task);

    return (
        <div className="task-detail-container">
            <button className={'close-details'}
                onClick={() => navigate('/')}
            >
                ✖
            </button>
            <h2 className="task-title">{task.name}</h2>
            {isEditing ? (
                <div>
                  <textarea
                      value={description}
                      onChange={handleDescriptionChange}
                      rows={4}
                      cols={50}
                  />
                    <br />
                    <button onClick={handleSave}>Save</button>
                </div>
            ) : (
                <div className="task-description" onClick={() => setIsEditing(true)} style={{ cursor: 'pointer', border: '1px solid #ccc', padding: '10px' }}>
                    {task.description || 'This task has no description'}
                </div>
            )}
            <p className={'help-text'}>Чтобы изменить описание, кликните по нему</p>
        </div>
    );
};

export default TaskDetail;