import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TaskBlockProps } from '../types';

const TaskBlock: React.FC<TaskBlockProps> = ({
                                                 title,
                                                 tasks,
                                                 canAdd,
                                                 onShowDropdown,
                                                 showDropdown,
                                                 children,
                                                 className,
                                             }) => {
    const navigate = useNavigate();
    return (
        <div className={`board block ${className || ''}`}>
            <h3>{title}</h3>
            {tasks.map(task => (
                <div key={task.id} className="task" onClick={() => navigate(`/tasks/${task.id}`)}>
                    {task.name}
                </div>
            ))}
            <button
                disabled={!canAdd}
                className={`btn add-card-btn ${!canAdd ? 'disabled' : ''}`}
                onClick={onShowDropdown}
            >
                + Add card
            </button>
            {showDropdown && (
                <div className="dropdown">
                    {children}
                </div>
            )}
        </div>
    );
};

export default TaskBlock;