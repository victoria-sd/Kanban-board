import { Lists } from './types';

export const initialData: Lists = {
    backlog: [
        { id: '1', name: 'Login page – performance issues', description: 'first' },
        { id: '2', name: 'Sprint bugfix', description: 'second' }
    ],
    ready: [
        { id: '3', name: 'Shop page – performance issues', description: 'third' },
        { id: '4', name: 'Checkout bugfix', description: 'fourth' },
        { id: '5', name: 'Shop bug1', description: 'fifth' }
    ],
    inProgress: [
        { id: '6', name: 'User page – performance issues', description: 'sixth' },
        { id: '7', name: 'Auth bugfix', description: 'seventh' },
    ],
    finished: [
        { id: '8', name: 'Main page – performance issues', description: 'eighth' },
        { id: '9', name: 'Main page bugfix', description: 'nineth' }
    ],
};

export const blocksConfig = [
    {
        title: 'Ready',
        tasksKey: 'ready' as keyof Lists,
        prevTasksKey: 'backlog' as keyof Lists,
    },
    {
        title: 'In Progress',
        tasksKey: 'inProgress' as keyof Lists,
        prevTasksKey: 'ready' as keyof Lists,
    },
    {
        title: 'Finished',
        tasksKey: 'finished' as keyof Lists,
        prevTasksKey: 'inProgress' as keyof Lists,
    },
];