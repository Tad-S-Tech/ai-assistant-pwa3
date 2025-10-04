import React from 'react';
import Calendar from './components/Calendar';
import TodoList from './components/TodoList';
import GoogleFocusButton from './components/GoogleFocusButton';
import CompanyDatabase from './components/CompanyDatabase';
import NewsAndCharts from './components/NewsAndCharts';
import Notes from './components/Notes';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Asystent AI Tadeusza</h1>
      <GoogleFocusButton />
      <Calendar />
      <TodoList />
      <CompanyDatabase />
      <NewsAndCharts />
      <Notes />
    </div>
  );
}

export default App;