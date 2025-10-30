import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BacklogProps } from '../types';

const Backlog: React.FC<BacklogProps> = ({   title,
                                             tasks,
                                             isAdding,
                                             newTaskName,
                                             onAddClick,
                                             onInputChange,
                                             onSubmit,
                                             onClose,
                                         }) => {
    const navigate = useNavigate();
    return (
        <div className="board backlog">
            <h3>{title}</h3>
            {tasks.map(task => (
                <div key={task.id} className="task" onClick={() => navigate(`/tasks/${task.id}`)}>
                    {task.name}
                </div>
            ))}
            {isAdding ? (
                <div className="backlog-input-container">
                    <input
                        type="text"
                        value={newTaskName}
                        onChange={onInputChange}
                        className="input-field"
                        autoFocus
                    />
                    <button className="btn submit-btn" onClick={onSubmit}>Submit</button>
                    <button className="btn close-btn" onClick={onClose}>Close</button>
                </div>
            ) : (
                <button className="btn add-card-btn" onClick={onAddClick}>+ Add card</button>
            )}
        </div>
    );
};

export default Backlog;