# 🧪 Code Experiments & Modifications

Use these examples to understand the code better by experimenting!

---

## 🔬 Experiment 1: Add Console Logging to Understand Flow

**Objective:** See exactly when functions run and state changes

**Add this to your App.tsx** (inside the component, after state definitions):

```typescript
// Add logging to see when things happen
useEffect(() => {
  console.log('✅ Component mounted')
  return () => console.log('🧹 Component cleanup')
}, [])

useEffect(() => {
  console.log(`⏱️ Timer state changed: isRunning=${isRunning}, seconds=${totalSeconds}`)
  
  let interval: NodeJS.Timeout | null = null

  if (isRunning && totalSeconds > 0) {
    console.log('🎬 Starting interval')
    interval = setInterval(() => {
      setTotalSeconds((prevSeconds) => {
        const newSeconds = prevSeconds - 1
        console.log(`📉 Seconds: ${prevSeconds} → ${newSeconds}`)
        
        if (newSeconds <= 0) {
          console.log('🛑 Timer finished!')
          setIsRunning(false)
        }
        return newSeconds
      })
    }, 1000)
  }

  return () => {
    if (interval) {
      console.log('🧹 Clearing interval')
      clearInterval(interval)
    }
  }
}, [isRunning, totalSeconds])
```

**What to observe:**
- Click Start and watch console logs
- See "Starting interval" message
- Watch seconds count down with 📉 logs
- See "Clearing interval" when timer stops

---

## 🔬 Experiment 2: Add a Manual Timer (Start from 0, Count Up)

**Objective:** Understand how to reverse the timer logic

**Replace the setTotalSeconds in useEffect** with:

```typescript
if (isRunning) {
  interval = setInterval(() => {
    setTotalSeconds((prevSeconds) => {
      // COUNT UP instead of down
      const newSeconds = prevSeconds + 1
      return newSeconds
    })
  }, 1000)
}
```

**What changes:**
- Timer counts UP from 00:00 instead of down
- No automatic stop at 0 (counts forever)
- Good for understanding the countdown logic

**To add a stop condition after 5 minutes:**
```typescript
if (isRunning) {
  interval = setInterval(() => {
    setTotalSeconds((prevSeconds) => {
      const newSeconds = prevSeconds + 1
      
      // Stop after 5 minutes (300 seconds)
      if (newSeconds >= 300) {
        setIsRunning(false)
        return 300
      }
      
      return newSeconds
    })
  }, 1000)
}
```

---

## 🔬 Experiment 3: Add Display of Raw Seconds

**Objective:** See both formatted time and raw seconds

**In your JSX**, modify the display:

```jsx
<div className="display">
  <p className="time-display">{formatTime(totalSeconds)}</p>
  {/* Add this line */}
  <p style={{ fontSize: '1.5em', color: 'white', marginTop: '10px' }}>
    Raw seconds: {totalSeconds}
  </p>
</div>
```

**What you'll see:**
- Display shows "02:05" and "125" at same time
- Understand the conversion happening
- See both representations

---

## 🔬 Experiment 4: Add Sound When Timer Ends

**Objective:** React to timer completion event

**Add this function**:

```typescript
const playSound = (): void => {
  // Create a simple beep sound
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
  const oscillator = audioContext.createOscillator()
  const gainNode = audioContext.createGain()
  
  oscillator.connect(gainNode)
  gainNode.connect(audioContext.destination)
  
  oscillator.frequency.value = 800 // Frequency in Hz
  oscillator.type = 'sine' // Wave type
  
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)
  
  oscillator.start(audioContext.currentTime)
  oscillator.stop(audioContext.currentTime + 0.5)
}
```

**Then modify the timer logic**:

```typescript
if (prevSeconds <= 1) {
  playSound()  // 🔊 Play sound when finished
  setIsRunning(false)
  return 0
}
```

**What happens:**
- When timer reaches 0, plays a beep sound
- Real-world feature of actual timers

---

## 🔬 Experiment 5: Add Lap Timer Feature

**Objective:** Track multiple times

**Add state for laps**:

```typescript
const [laps, setLaps] = useState<number[]>([])

const handleLap = (): void => {
  if (isRunning) {
    setLaps([...laps, totalSeconds])
  }
}
```

**Add button to JSX**:

```jsx
<button className="btn" onClick={handleLap} disabled={!isRunning}>
  📍 Lap
</button>

{laps.length > 0 && (
  <div style={{ marginTop: '20px', textAlign: 'left' }}>
    <h3>Laps:</h3>
    {laps.map((lapTime, index) => (
      <p key={index}>
        Lap {index + 1}: {formatTime(lapTime)}
      </p>
    ))}
  </div>
)}
```

**What happens:**
- Click Lap button while timer running
- Saves current time
- Shows all lap times

---

## 🔬 Experiment 6: Add Color Changes Based on Time

**Objective:** Dynamic UI based on state

**Modify the display styling**:

```jsx
<div className="display" style={{
  background: totalSeconds > 60 ? '#667eea' : 
              totalSeconds > 30 ? '#FFA500' :
              totalSeconds > 10 ? '#FF6347' :
              totalSeconds > 0 ? '#DC143C' :
              '#4CAF50',
  transition: 'background 0.3s ease'
}}>
  <p className="time-display">{formatTime(totalSeconds)}</p>
</div>
```

**What happens:**
- Display color changes as time runs out
- Purple (plenty of time) → Red (running out) → Green (done)

---

## 🔬 Experiment 7: Add localStorage Persistence

**Objective:** Save timer state so it survives refresh

**Add save effect**:

```typescript
// Save to localStorage whenever state changes
useEffect(() => {
  localStorage.setItem('stopwatchState', JSON.stringify({
    totalSeconds,
    selectedPreset
  }))
}, [totalSeconds, selectedPreset])

// Load from localStorage on mount
useEffect(() => {
  const saved = localStorage.getItem('stopwatchState')
  if (saved) {
    const { totalSeconds: savedSeconds, selectedPreset: savedPreset } = JSON.parse(saved)
    setTotalSeconds(savedSeconds)
    setSelectedPreset(savedPreset)
  }
}, [])
```

**What happens:**
- Close browser and reopen
- Timer state is restored
- Like bookmarking your timer

---

## 🔬 Experiment 8: Add Speed Controls

**Objective:** Test with different countdown speeds

**Add state**:

```typescript
const [speed, setSpeed] = useState<number>(1) // 1 = normal, 2 = 2x, 0.5 = 0.5x
```

**Modify interval**:

```typescript
interval = setInterval(() => {
  setTotalSeconds((prevSeconds) => {
    if (prevSeconds <= 1) {
      setIsRunning(false)
      return 0
    }
    return prevSeconds - 1
  })
}, 1000 / speed)  // Divide by speed!
```

**Add buttons to JSX**:

```jsx
<div>
  <button onClick={() => setSpeed(0.5)}>0.5x</button>
  <button onClick={() => setSpeed(1)}>1x</button>
  <button onClick={() => setSpeed(2)}>2x</button>
  <p>Speed: {speed}x</p>
</div>
```

**What happens:**
- 2x speed: Timer counts twice as fast
- 0.5x speed: Timer counts half as fast
- Great for testing!

---

## 🔬 Experiment 9: Add Time Input Field

**Objective:** Let user set custom time

**Add state**:

```typescript
const [customMinutes, setCustomMinutes] = useState<number>(1)
const [customSeconds, setCustomSeconds] = useState<number>(0)

const handleSetCustomTime = (): void => {
  const totalSecs = (customMinutes * 60) + customSeconds
  setTotalSeconds(totalSecs)
  setSelectedPreset(null)
}
```

**Add to JSX**:

```jsx
<div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0', borderRadius: '8px' }}>
  <h3>Custom Timer</h3>
  <input
    type="number"
    value={customMinutes}
    onChange={(e) => setCustomMinutes(Math.max(0, parseInt(e.target.value) || 0))}
    placeholder="Minutes"
    min="0"
  />
  <input
    type="number"
    value={customSeconds}
    onChange={(e) => setCustomSeconds(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
    placeholder="Seconds"
    min="0"
    max="59"
  />
  <button onClick={handleSetCustomTime}>Set</button>
</div>
```

**What happens:**
- User can enter custom minutes/seconds
- More flexible than presets

---

## 🔬 Experiment 10: Add Animation to Display

**Objective:** Make the timer more visual

**Add CSS to App.css**:

```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.time-display.warning {
  animation: shake 0.5s infinite;
  color: #FF6347;
}
```

**Modify JSX**:

```jsx
<p className={`time-display ${totalSeconds < 10 && totalSeconds > 0 ? 'warning' : ''}`}>
  {formatTime(totalSeconds)}
</p>
```

**What happens:**
- When timer has less than 10 seconds left
- Display shakes and turns red
- Creates urgency feeling

---

## 📋 Experiment Checklist

Try each experiment to deepen your understanding:

- [ ] **Exp 1**: Add console logging - understand flow
- [ ] **Exp 2**: Reverse timer (count up) - understand logic
- [ ] **Exp 3**: Show raw seconds - understand conversion
- [ ] **Exp 4**: Add sound - understand side effects
- [ ] **Exp 5**: Add lap feature - understand arrays
- [ ] **Exp 6**: Color changes - understand conditional styling
- [ ] **Exp 7**: localStorage - understand persistence
- [ ] **Exp 8**: Speed controls - understand interval logic
- [ ] **Exp 9**: Custom time input - understand state updates
- [ ] **Exp 10**: Add animation - understand CSS + state

---

## 🎯 Interview Tip

If interviewer asks "How would you add [feature]?", you can refer back to these experiments! For example:

> **Interviewer:** "How would you add sound when timer finishes?"
> **You:** "I would create a function using the Web Audio API, and call it in the useEffect when totalSeconds reaches 0. Here's how..."

This shows you can extend the code, not just understand it!

---

## 🚀 Advanced Challenges

Once you master the basics, try these:

1. **Multi-timer**: Have multiple timers running simultaneously
2. **Statistics**: Track total time spent on timers
3. **Notifications**: Browser notifications when done
4. **Dark mode**: Toggle between light/dark themes
5. **Themes**: Different color schemes
6. **Export data**: Save laps to CSV
7. **Cloud sync**: Save to cloud database
8. **Voice control**: Start timer by voice

---

## 📝 Notes Section

Use this space to write down:
- Concepts that were confusing
- Experiments you tried
- Insights you discovered
- Questions to ask interviewer

```
My notes:
- Learned that _____________
- Was confused about _____________
- Experiment X showed me _____________
- Question for interviewer: _____________
```

---

Happy experimenting! The best way to learn is by doing! 🎉

