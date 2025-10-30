import React from "react";

export type Task = {
    id: string;
    name: string;
    description?: string;
};

export type Lists = {
    backlog: Task[];
    ready: Task[];
    inProgress: Task[];
    finished: Task[];
};

export interface TaskBlockProps {
    title: string;
    tasks: { id: string; name: string }[];
    canAdd: boolean;
    onShowDropdown: () => void;
    showDropdown: boolean;
    children?: React.ReactNode;
    className?: string;
}

export interface BacklogProps {
    title: string;
    tasks: { id: string; name: string }[];
    isAdding: boolean;
    newTaskName: string;
    onAddClick: () => void;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSubmit: () => void;
    onClose: () => void; // добавляем обработчик для закрытия
}

export interface TaskDetailProps {
    tasks: {
        backlog: Task[];
        ready: Task[];
        inProgress: Task[];
        finished: Task[];
    };
    onUpdateTask: (updatedTask: Task) => void; // функция для обновления задачи
}

export interface LayoutProps {
    children: React.ReactNode;
    activeCount: number;
    finishedCount: number;
}