import React, {useEffect, useState} from 'react';
import './App.css';
import Backlog from './components/Backlog';
import TaskBlock from './components/TaskBlock';
import { Routes, Route } from 'react-router-dom';
import TaskDetail from './components/TaskDetail';
import { Task, Lists } from './types';
import { initialData, blocksConfig } from './data';
import Layout from './components/Layout';
import UserMenu from './components/UserMenu';

const App: React.FC = () => {

  const [data, setData] = useState<Lists>(() => {
    const storedData = localStorage.getItem('tasksData');
    return storedData ? JSON.parse(storedData) : initialData;
  });

// Эффект для сохранения в localStorage при изменениях
  useEffect(() => {
    localStorage.setItem('tasksData', JSON.stringify(data));
  }, [data]);

  // Backlog
  const [isAddingBacklog, setIsAddingBacklog] = useState(false);
  const [newBacklogTask, setNewBacklogTask] = useState('');

  // Dropdowns
  const [showDropdown, setShowDropdown] = useState<null | 'ready' | 'inProgress' | 'finished'>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  // Обработчики для добавления задач в backlog
  const handleAddBacklogClick = () => {
    setIsAddingBacklog(true);
  };

  const handleBacklogInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewBacklogTask(e.target.value);
  };

  const handleBacklogSubmit = () => {
    if (newBacklogTask.trim() !== '') {
      const newTask: Task = {
        id: Date.now().toString(),
        name: newBacklogTask.trim(),
      };
      setData(prev => ({
        ...prev,
        backlog: [...prev.backlog, newTask],
      }));
    }
    setNewBacklogTask('');
    setIsAddingBacklog(false);
  };

  const handleCloseBacklog = () => {
    setIsAddingBacklog(false);
  };

  const handleShowDropdown = (block: 'ready' | 'inProgress' | 'finished') => {
    setShowDropdown(block);
    setSelectedTaskId(null);
  };

  const handleSelectTask = (
      taskId: string,
      currentBlock: 'backlog' | 'ready' | 'inProgress' | 'finished',
      targetBlock: 'ready' | 'inProgress' | 'finished'
  ) => {
    let task: Task | undefined;

    setData(prev => {
      const newData = { ...prev };

      // Удаление задачи из текущего блока
      switch (currentBlock) {
        case 'backlog':
          task = newData.backlog.find(t => t.id === taskId);
          newData.backlog = newData.backlog.filter(t => t.id !== taskId);
          break;
        case 'ready':
          task = newData.ready.find(t => t.id === taskId);
          newData.ready = newData.ready.filter(t => t.id !== taskId);
          break;
        case 'inProgress':
          task = newData.inProgress.find(t => t.id === taskId);
          newData.inProgress = newData.inProgress.filter(t => t.id !== taskId);
          break;
        case 'finished':
          task = newData.finished.find(t => t.id === taskId);
          newData.finished = newData.finished.filter(t => t.id !== taskId);
          break;
      }

      // Добавление в целевой блок
      if (task) {
        switch (targetBlock) {
          case 'ready':
            newData.ready = [...newData.ready, task];
            break;
          case 'inProgress':
            newData.inProgress = [...newData.inProgress, task];
            break;
          case 'finished':
            newData.finished = [...newData.finished, task];
            break;
        }
      }
      return newData;
    });

    setShowDropdown(null);
    setSelectedTaskId(null);
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setData(prev => {
      const newLists = { ...prev };
      for (const listKey of Object.keys(newLists) as (keyof Lists)[]) {
        newLists[listKey] = newLists[listKey].map(task =>
            task.id === updatedTask.id ? { ...task, description: updatedTask.description } : task
        );
      }
      return newLists;
    });
  };

  return (
      <Routes>
        <Route path="/" element={
          <div>

        <header>
          <h1>Kanban Board</h1>
          <UserMenu />
        </header>

        <main className="main-container">
          {/* Backlog */}
          <Backlog
              title={'Backlog'}
              tasks={data.backlog}
              isAdding={isAddingBacklog}
              newTaskName={newBacklogTask}
              onAddClick={handleAddBacklogClick}
              onInputChange={handleBacklogInputChange}
              onSubmit={handleBacklogSubmit}
              onClose={handleCloseBacklog}
          />

          {/* Остальные блоки */}
          {blocksConfig.map((block) => {
            const tasks = data[block.tasksKey];
            const prevTasks = data[block.prevTasksKey];
            const canAdd = prevTasks.length > 0;
            const isDropdownOpen = showDropdown === block.tasksKey;

            return (
                <TaskBlock
                    key={block.tasksKey}
                    title={block.title}
                    tasks={tasks}
                    canAdd={canAdd}
                    onShowDropdown={() => {
                      if (block.tasksKey !== 'backlog') {
                        handleShowDropdown(block.tasksKey);
                      }
                    }}
                    showDropdown={isDropdownOpen}
                >
                  {isDropdownOpen && canAdd && (
                      <>
                        {prevTasks.length > 0 ? (
                            <>
                              <select
                                  value={selectedTaskId || ''}
                                  onChange={(e) => setSelectedTaskId(e.target.value)}
                              >
                                <option value="">Select a task</option>
                                {prevTasks.map((task) => (
                                    <option key={task.id} value={task.id}>
                                      {task.name}
                                    </option>
                                ))}
                              </select>
                              <button
                                  disabled={!selectedTaskId}
                                  className={`btn move-btn ${!selectedTaskId ? 'disabled' : ''}`}
                                  onClick={() => {
                                    if (selectedTaskId && showDropdown) {
                                      handleSelectTask(selectedTaskId, block.prevTasksKey, showDropdown);
                                    }
                                  }}
                              >
                                Move
                              </button>
                            </>
                        ) : (
                            <div>No tasks in {block.title}</div>
                        )}
                        <button className="btn close-btn" onClick={() => setShowDropdown(null)}>
                          Close
                        </button>
                      </>
                  )}
                </TaskBlock>
            );
          })}
        </main>
        <footer className={"fixed-footer"}>
          <div>Active tasks: {data.backlog.length} </div>
          <div>Finished tasks: {data.finished.length}</div>
        </footer>

      </div>
        } />
        <Route path="/tasks/:id" element={
          <Layout activeCount={data.backlog.length} finishedCount={data.finished.length}>
            <TaskDetail tasks={data} onUpdateTask={handleUpdateTask} />
          </Layout>
        }/>
      </Routes>
  );
};

export default App;