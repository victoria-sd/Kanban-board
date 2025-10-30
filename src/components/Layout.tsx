import React from 'react';
import UserMenu from "./UserMenu";
import {LayoutProps} from "../types";

// Футер и хэдер для TaskDetail
const Layout: React.FC<LayoutProps> = ({ children, activeCount, finishedCount }) => {
    return (
        <div className="layout-container">
            <header>
                <h1>Kanban Board</h1>
                <UserMenu />
            </header>
            <main>{children}</main>
            <footer className={"fixed-footer"}>
                <div>Active tasks: {activeCount}</div>
                <div>Finished tasks: {finishedCount}</div>
            </footer>
        </div>
    );
};

export default Layout;