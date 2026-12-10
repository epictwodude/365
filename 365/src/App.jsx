import { useState, useEffect, useMemo } from 'react'
import {todayStr, freshState, loadState, saveState} from './model/state.js'
import {taskRows, taskIdea, addTask, spinTask, deleteTask, updateRhythm} from './model/tasks.js'
import {toggleDone, nextDay} from './model/days.js'
import { pickSlices } from './model/ideas.js'

import TodayList from './components/TodayList.jsx'
import AddTaskForm from './components/AddTaskForm.jsx'
import SpinCard from './components/SpinCard.jsx'
import NextDay from './components/NextDay.jsx'

function App(){

  const [ appState, setAppState ] = useState(loadState)
  const today = appState.days.at(-1)
  const slices = useMemo(()=>pickSlices(appState), [today.dayId])
  const hasSpun = Boolean(today.spunTaskId)
  const spunName = hasSpun ? (taskIdea(appState, today.spunTaskId)?.name ?? "Unknown task") : null

  useEffect(()=>{
    saveState(appState)
  }, [appState])

  // SpinCard picks the winner (it needs to know it to animate), App records it
  function handleSpin(winnerId){
    setAppState((prev) => spinTask(prev, winnerId))
  }

  function handleToggleTask(id){
    setAppState((prev)=>toggleDone(prev, id))
  }

  function handleAddTask(data){
    setAppState((prev)=>addTask(prev, data))
  }

  function handleDeleteTask(id){
    setAppState((prev)=>deleteTask(prev, id))
  }

  function handleNextDay(){
    setAppState((prev)=>nextDay(prev))
  }

  function handleUpdateRhythm(taskId, rhythm){
    setAppState((prev)=>updateRhythm(prev, taskId, rhythm))
  }

  const doneCount = today.doneIds.length
  const totalCount = today.taskIds.length
  const percent = totalCount ? Math.round((doneCount / totalCount) * 100) : 0

  return (
    <div className="container py-4" style={{ maxWidth: 560 }}>
      <header className="d-flex justify-content-between align-items-end mb-2">
        <div>
          <h1 className="h3 mb-0 text-primary fw-bold">365</h1>
          <div className="small text-muted">{today.date}</div>
        </div>
        <div className="text-end">
          <div className="fs-5 fw-semibold">Day {today.dayNumber}</div>
          <div className="small text-muted">{doneCount} of {totalCount} done</div>
        </div>
      </header>

      <div className="progress mb-4" style={{ height: 8 }} role="progressbar" aria-label="Today's progress" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100">
        <div className="progress-bar" style={{ width: `${percent}%` }}></div>
      </div>

      <SpinCard slices={slices} hasSpun={hasSpun} spunName={spunName} onSpin={handleSpin} />

      <section className="card shadow-sm mb-3">
        <div className="card-body">
          <h2 className="h5 mb-3">Today</h2>
          <TodayList tasks={taskRows(appState, today)} doneIds = {today.doneIds} onToggleDone = {handleToggleTask} onDeleteTask = {handleDeleteTask} onUpdateRhythm={handleUpdateRhythm}/>
          <AddTaskForm onAddTask={handleAddTask}/>
        </div>
      </section>

      <NextDay dayNumber={today.dayNumber} onNextDay={handleNextDay}/>
    </div>
  )
}

export default App