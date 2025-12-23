import { useState, useEffect } from 'react'
import './App.css'

/**
 * STOPWATCH APPLICATION
 * 
 * This stopwatch has 3 main features:
 * 1. Manual stopwatch (Start/Stop/Reset buttons)
 * 2. Preset timers (1 min, 3 min, 5 min, 10 min, 30 min, 50 min)
 * 3. Display showing time in MM:SS format
 */

function App() {
  // ============ STATE VARIABLES (Data that changes over time) ============
  
  /**
   * totalSeconds: stores the current time in seconds
   * Example: 125 seconds = 2 minutes 5 seconds
   */
  const [totalSeconds, setTotalSeconds] = useState<number>(0)
  
  /**
   * isRunning: tracks whether the timer is currently active
   * true = timer is counting, false = timer is paused
   */
  const [isRunning, setIsRunning] = useState<boolean>(false)
  
  /**
   * selectedPreset: stores which preset timer user selected
   * Example: 60 means 1 minute timer is selected
   * null means no preset is active
   */
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null)

  // ============ useEffect HOOK (Runs side effects) ============
  
  /**
   * This effect handles the timer countdown
   * It runs every time 'isRunning' or 'totalSeconds' changes
   * 
   * How it works:
   * - If timer is running AND seconds > 0, decrease by 1 every 1000ms (1 second)
   * - If timer is running AND seconds = 0, automatically stop (timer finished)
   * - If timer is not running, this effect doesn't do anything
   */
  useEffect(() => {
    // Create a variable to store the interval ID
    let interval: NodeJS.Timeout | null = null

    if (isRunning) {
      // setInterval runs a function repeatedly every 1000 milliseconds (1 second)
      interval = setInterval(() => {
        setTotalSeconds((prevSeconds) => {
          // Check if this is a preset timer (counting DOWN)
          if (selectedPreset && prevSeconds > 0) {
            // PRESET MODE: Count DOWN
            if (prevSeconds <= 1) {
              // Stop the timer when it reaches 0
              setIsRunning(false)
              return 0
            }
            return prevSeconds - 1
          } else if (selectedPreset && prevSeconds <= 0) {
            // Preset finished
            setIsRunning(false)
            return 0
          } else {``
            // MANUAL MODE: Count UP indefinitely
            return prevSeconds + 1
          }
        })
      }, 1000) // 1000 milliseconds = 1 second
    }

    // CLEANUP FUNCTION (Important!)
    // This runs when:
    // 1. Component unmounts
    // 2. Before the effect runs again
    // We must clean up the interval to prevent memory leaks
    return () => {
      if (interval) {
        clearInterval(interval) // Stop the interval
      }
    }
  }, [isRunning, selectedPreset])

  // ============ HELPER FUNCTIONS ============

  /**
   * Converts seconds to MM:SS format
   * Example: 125 seconds → "02:05"
   * 
   * Math explanation:
   * - Math.floor(125 / 60) = 2 (minutes)
   * - 125 % 60 = 5 (remaining seconds after dividing by 60)
   * - padStart(2, '0') adds leading zero if needed: "05" instead of "5"
   */
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // ============ EVENT HANDLERS (Functions that run when user clicks buttons) ============

  /**
   * START BUTTON
   * Starts the timer by setting isRunning to true
   * Only works if timer is not already running
   */
  const handleStart = (): void => {
    if (!isRunning) {
      setIsRunning(true)
    }
  }

  /**
   * STOP BUTTON
   * Pauses the timer by setting isRunning to false
   * For manual stopwatch: The time stays the same (can resume)
   * For preset timer: The countdown pauses (can resume)
   */
  const handleStop = (): void => {
    if (isRunning) {
      setIsRunning(false)
    }
  }

  /**
   * RESET/END BUTTON
   * Resets everything to initial state
   * - Sets totalSeconds back to 0
   * - Stops the timer (isRunning = false)
   * - Clears the selected preset
   */
  const handleReset = (): void => {
    setTotalSeconds(0)
    setIsRunning(false)
    setSelectedPreset(null)
  }

  /**
   * PRESET TIMER BUTTON
   * When user clicks a preset (e.g., "1 min"), this function runs
   * 
   * @param seconds - the number of seconds for the selected preset
   */
  const handlePresetClick = (seconds: number): void => {
    // If timer is running, stop it first
    if (isRunning) {
      setIsRunning(false)
    }
    
    // Set the total seconds to the preset value
    setTotalSeconds(seconds)
    
    // Remember which preset was selected
    setSelectedPreset(seconds)
  }

  /**
   * START PRESET TIMER
   * Starts counting down from the selected preset
   */
  const handleStartPreset = (): void => {
    if (selectedPreset && totalSeconds > 0) {
      setIsRunning(true)
    }
  }

  // ============ PRESET OPTIONS ============
  
  /**
   * Array of preset timer options
   * Each object contains:
   * - label: what to display on the button (e.g., "1 min")
   * - seconds: actual seconds value (e.g., 60)
   */
  const presets = [
    { label: '1 min', seconds: 60 },
    { label: '3 min', seconds: 180 },
    { label: '5 min', seconds: 300 },
    { label: '10 min', seconds: 600 },
    { label: '30 min', seconds: 1800 },
    { label: '50 min', seconds: 3000 },
  ]

  // ============ JSX - THE UI (What the user sees) ============

  return (
    <div className="app-container">
      <h1>⏱️ STOPWATCH APPLICATION</h1>
      
      {/* ===== DISPLAY SECTION ===== */}
      {/* This shows the current time in MM:SS format */}
      <div className="display">
        <p className="time-display">{formatTime(totalSeconds)}</p>
      </div>

      {/* ===== MANUAL STOPWATCH SECTION ===== */}
      <div className="stopwatch-section">
        <h2>Manual Stopwatch</h2>
        
        {/* Buttons for Start, Stop, and Reset */}
        <div className="button-group">
          <button 
            className="btn btn-start" 
            onClick={handleStart}
            disabled={isRunning} // Disable if already running
          >
            ▶️ Start
          </button>
          
          <button 
            className="btn btn-stop" 
            onClick={handleStop}
            disabled={!isRunning} // Disable if not running
          >
            ⏸️ Stop
          </button>
          
          <button 
            className="btn btn-reset" 
            onClick={handleReset}
          >
            🔄 Reset
          </button>
        </div>
      </div>

      {/* ===== PRESET TIMER SECTION ===== */}
      <div className="preset-section">
        <h2>Quick Timers</h2>
        
        {/* Display message based on whether a preset is selected */}
        {selectedPreset ? (
          <p className="preset-status">
            ⏱️ Preset Selected: {formatTime(selectedPreset)}
          </p>
        ) : (
          <p className="preset-status">👉 Select a timer preset below</p>
        )}

        {/* Create buttons for each preset */}
        <div className="preset-buttons">
          {presets.map((preset) => (
            <button
              key={preset.seconds} // React needs a unique key for lists
              className={`btn btn-preset ${
                selectedPreset === preset.seconds ? 'btn-preset-active' : ''
              }`}
              onClick={() => handlePresetClick(preset.seconds)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Start button for preset timer */}
        {selectedPreset && (
          <button
            className="btn btn-start-preset"
            onClick={handleStartPreset}
            disabled={isRunning}
          >
            ▶️ Start Timer
          </button>
        )}
      </div>

      {/* ===== STATUS INDICATOR ===== */}
      {/* Shows whether the timer is running or paused */}
      <div className="status">
        {isRunning ? (
          <p className="status-running">🟢 Timer is Running...</p>
        ) : totalSeconds > 0 ? (
          <p className="status-paused">🟡 Timer is Paused</p>
        ) : (
          <p className="status-stopped">⚫ Timer is Stopped</p>
        )}
      </div>
    </div>
  )
}

export default App
