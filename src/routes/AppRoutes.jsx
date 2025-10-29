import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ToDoView from "../views/ToDoView.jsx";
import NotFoundView from "../views/NotFoundView.jsx";


const AppRoutes = () => {
    return (
        <Routes>
            {/* Публичные маршруты */}
            <Route path="/" element={<ToDoView />} />

            {/* Маршрут для 404 */}
            <Route path="*" element={<NotFoundView />} />
        </Routes>
    );
};

export default AppRoutes;