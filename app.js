class BreathingExerciseApp {
    constructor() {
        this.currentExercise = null;
        this.isRunning = false;
        this.currentPhase = 'ready';
        this.cycleCount = 0;
        this.timer = null;
        this.phaseTimer = null;
        this.transitionTimer = null;
        this.currentStep = 0;
        
        // Routine state management
        this.isRoutineMode = false;
        this.routineExercises = [1, 2, 3, 4, 5]; // Exercise IDs for complete routine
        this.currentRoutineIndex = 0;
        this.routineStartTime = null;
        
        // Settings
        this.settings = {
            audioEnabled: true,
            vibrationEnabled: true,
            voiceEnabled: true,
            volume: 0.7
        };
        
        // Audio elements for breathing sounds
        this.audioElements = {
            inhale: null,
            exhale: null
        };
        this.initAudio();
        
        // Exercise data
        this.exercises = {
            1: {
                title: "Exercise 1: Yawning & Flower Breathing",
                description: "Deep breathing with yawning and imaginary flower scents",
                instructions: [
                    "Get into semi-supine position (lying on back, knees bent)",
                    "Allow yourself to yawn naturally - breathe deeply through nose until you feel like yawning",
                    "Open mouth wide, stretch lip muscles like a lion, let air flood out",
                    "Don't worry about making noise - this helps you relax and energize",
                    "Picture an exotic flower in front of you",
                    "Breathe slowly through nose, smelling the exquisite perfume",
                    "Gently blow air out through pursed lips, imagine dispersing pollen grains",
                    "Be very gentle - don't ruin the flower's beauty"
                ],
                type: 'guided',
                recommendedCycles: 4,
                phases: [
                    { name: 'Prepare', duration: 3000, instruction: 'Get comfortable and prepare to yawn' },
                    { name: 'Inhale deeply', duration: 4000, instruction: 'Breathe in deeply through nose' },
                    { name: 'Yawn', duration: 3000, instruction: 'Let yourself yawn - open wide!' },
                    { name: 'Exhale', duration: 5000, instruction: 'Let air flood out naturally' },
                    { name: 'Rest', duration: 2000, instruction: 'Feel more relaxed and energized' },
                    { name: 'Flower - Inhale', duration: 4000, instruction: 'Smell the exotic flower' },
                    { name: 'Flower - Exhale', duration: 4000, instruction: 'Gently blow out through pursed lips' }
                ]
            },
            2: {
                title: "Exercise 2: Beach Wave Breathing",
                description: "Mirror wave movements with 'sshh' sounds",
                instructions: [
                    "Lie comfortably and imagine yourself on a beach",
                    "You're warm, relaxed, close to the water's edge",
                    "Listen to waves lapping gently on smooth sand",
                    "Mirror the wave movement with your breathing",
                    "Breathe in silently through open, relaxed mouth as waves ebb",
                    "Breathe out with continuous 'sshh' sound as waves flow",
                    "Use your lips to focus the breath forward",
                    "No two waves are the same - let imagination run free",
                    "Choose your beach: Mediterranean? Barbados? Thailand?"
                ],
                type: 'wave',
                recommendedCycles: 8,
                inhaleTime: 4000,
                exhaleTime: 6000,
                sound: 'wave'
            },
            3: {
                title: "Exercise 3: Diaphragm Awareness",
                description: "Hand placement to feel abdominal movement",
                instructions: [
                    "Place both hands palms down on abdomen, just under rib-cage",
                    "Lower fingers should be over belly button",
                    "Keep elbows spread and resting on floor",
                    "Cough gently and laugh - feel the muscle movement",
                    "This is your abdominal muscles and diaphragm working",
                    "As you breathe IN: hands rise toward ceiling (muscles relax, diaphragm descends)",
                    "As you breathe OUT: hands drop back down (muscles contract, diaphragm rises)",
                    "Try to minimize upper chest movement",
                    "Breathe in through nose, out through mouth"
                ],
                type: 'awareness',
                recommendedCycles: 6,
                inhaleTime: 4000,
                exhaleTime: 4000,
                focusArea: 'diaphragm'
            },
            4: {
                title: "Exercise 4: Timed Breathing",
                description: "3 seconds in, 10 seconds out with 'sshh'",
                instructions: [
                    "Maintain diaphragm breathing from Exercise 3",
                    "Keep hands on abdomen if helpful",
                    "Breathe IN through nose for exactly 3 seconds",
                    "Breathe OUT through mouth for exactly 10 seconds with 'sshh' sound",
                    "Use mental counting to keep timing",
                    "Focus on free airflow like a ship's funnel",
                    "The wider the funnel, the freer the airflow"
                ],
                type: 'timed',
                recommendedCycles: 5,
                inhaleTime: 3000,
                exhaleTime: 10000,
                sound: 'sshh'
            },
            5: {
                title: "Exercise 5: Counting Breaths",
                description: "Progressive counting from 2 to 10",
                instructions: [
                    "Breathe IN for 2 seconds through nose",
                    "Breathe OUT counting numbers with slightly voiced tone",
                    "Start with counting to 2, then 3, then 4, etc. up to 10",
                    "Gradually add more voice - speak to someone 3 feet away",
                    "Can substitute: days of week, months, horoscope signs, shopping list",
                    "Eventually use speech you're preparing - break into breath phrases",
                    "Speak quietly, let meaning carry the breath",
                    "Pause at phrase end to breathe in for 3 seconds"
                ],
                type: 'counting',
                recommendedCycles: 9,
                inhaleTime: 2000,
                startCount: 2,
                maxCount: 10,
                countItems: ['numbers', 'days', 'months', 'shopping']
            },
            6: {
                title: "Exercise 6: Advanced Practice",
                description: "Sitting and standing variations",
                instructions: [
                    "Can be done sitting or standing once mastered lying down",
                    "SITTING: Keep bottom back in chair, spine supported",
                    "Both feet on ground, hip-width apart - positive sitting",
                    "Don't cross legs - throws center weight off balance",
                    "One hand on diaphragm, other on front-side of lower ribs",
                    "STANDING: Go through posture breakdown first",
                    "Keep feet firmly on ground, avoid shifting weight",
                    "Imagine blowing up rubber ring around waist for all-round expansion",
                    "Old habits return when supporting body - be patient!"
                ],
                type: 'advanced',
                recommendedCycles: 7,
                positions: ['sitting', 'standing'],
                inhaleTime: 4000,
                exhaleTime: 6000
            }
        };
        
        this.initializeApp();
    }
    
    async initAudio() {
        try {
            // Create audio directory structure: ./sounds/
            // Download and place these files in your project:
            
            // Load breathing sounds
            this.audioElements.inhale = new Audio('./sounds/inhale.mp3');
            this.audioElements.exhale = new Audio('./sounds/exhale.mp3');
            
            // Option 2: Use free online resources (may have CORS issues)
            // this.audioElements.inhale = new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.wav');
            
            // Set properties for all audio elements
            Object.values(this.audioElements).forEach(audio => {
                if (audio) {
                    audio.volume = this.settings.volume * 0.3;
                    audio.preload = 'auto';
                    // Handle loading errors gracefully
                    audio.addEventListener('error', (e) => {
                        console.log('Audio file failed to load:', audio.src, e);
                        // Disable this audio element to prevent further errors
                        if (audio === this.audioElements.inhale) this.audioElements.inhale = null;
                        if (audio === this.audioElements.exhale) this.audioElements.exhale = null;
                    });
                    
                    // Log when audio loads successfully
                    audio.addEventListener('canplaythrough', () => {
                        console.log('Audio loaded successfully:', audio.src);
                    });
                }
            });
            
            console.log('Audio initialized - inhale.mp3 and exhale.mp3 loaded');
        } catch (e) {
            console.log('Audio initialization failed:', e);
        }
    }
    
    initializeApp() {
        this.loadSettings();
        this.bindEvents();
        this.showScreen('exercise-list');
    }
    
    bindEvents() {
        // Routine selection
        document.getElementById('start-routine-card').addEventListener('click', () => {
            this.startRoutine();
        });
        
        // Exercise selection
        document.querySelectorAll('.exercise-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const exerciseId = parseInt(e.currentTarget.dataset.exercise);
                this.selectExercise(exerciseId);
            });
        });
        
        // Navigation
        document.getElementById('back-btn').addEventListener('click', () => {
            this.stopExercise();
            this.showScreen('exercise-list');
        });
        
        document.getElementById('settings-back-btn').addEventListener('click', () => {
            this.showScreen('exercise-screen');
        });
        
        // Controls
        document.getElementById('start-btn').addEventListener('click', () => {
            this.startExercise();
        });
        
        document.getElementById('stop-btn').addEventListener('click', () => {
            this.stopExercise();
        });
        
        document.getElementById('exit-routine-btn').addEventListener('click', () => {
            this.exitRoutine();
        });
        
        // Transition screen controls
        document.getElementById('skip-transition-btn').addEventListener('click', () => {
            this.skipTransition();
        });
        
        document.getElementById('exit-routine-transition-btn').addEventListener('click', () => {
            this.exitRoutine();
        });
        
        document.getElementById('settings-btn').addEventListener('click', () => {
            this.showScreen('settings-screen');
        });
        
        // Settings
        document.getElementById('audio-enabled').addEventListener('change', (e) => {
            this.settings.audioEnabled = e.target.checked;
            this.saveSettings();
        });
        
        document.getElementById('vibration-enabled').addEventListener('change', (e) => {
            this.settings.vibrationEnabled = e.target.checked;
            this.saveSettings();
        });
        
        document.getElementById('voice-enabled').addEventListener('change', (e) => {
            this.settings.voiceEnabled = e.target.checked;
            this.saveSettings();
        });
        
        document.getElementById('volume-slider').addEventListener('input', (e) => {
            this.settings.volume = e.target.value / 100;
            this.saveSettings();
        });
    }
    
    selectExercise(exerciseId) {
        this.currentExercise = this.exercises[exerciseId];
        // Update title to show routine progress if in routine mode
        if (this.isRoutineMode) {
            const routineProgress = `Exercise ${this.currentRoutineIndex + 1} of ${this.routineExercises.length}`;
            document.getElementById('exercise-title').textContent = `${routineProgress}: ${this.currentExercise.title.replace(/^Exercise \d+: /, '')}`;
        } else {
            document.getElementById('exercise-title').textContent = this.currentExercise.title;
        }
        
        // Create instructions HTML
        const instructionsHtml = this.currentExercise.instructions
            .map(instruction => `<p>${instruction}</p>`)
            .join('');
        document.getElementById('exercise-instructions').innerHTML = instructionsHtml;
        
        this.resetExercise();
        
        // Show/hide exit routine button based on routine mode
        const exitRoutineBtn = document.getElementById('exit-routine-btn');
        if (this.isRoutineMode) {
            exitRoutineBtn.style.display = 'inline-block';
        } else {
            exitRoutineBtn.style.display = 'none';
        }
        
        this.showScreen('exercise-screen');
    }
    
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
    
    resetExercise() {
        this.isRunning = false;
        this.currentPhase = 'ready';
        this.cycleCount = 0;
        this.currentStep = 0;
        
        document.getElementById('breathing-text').textContent = 'Ready';
        document.getElementById('progress-text').textContent = 'Tap Start to begin';
        
        // Show cycle format if exercise is selected, otherwise show simple format
        if (this.currentExercise && this.currentExercise.recommendedCycles) {
            document.getElementById('cycle-counter').textContent = `Cycle: 0 of ${this.currentExercise.recommendedCycles}`;
        } else {
            document.getElementById('cycle-counter').textContent = 'Cycle: 0';
        }
        document.getElementById('start-btn').style.display = 'inline-block';
        document.getElementById('stop-btn').style.display = 'none';
        document.getElementById('start-btn').textContent = 'Start Exercise';
        
        // Reset exit routine button onclick if it was modified
        document.getElementById('start-btn').onclick = null;
        
        const circle = document.getElementById('breathing-circle');
        circle.classList.remove('inhale', 'exhale');
    }
    
    completeExercise() {
        this.isRunning = false;
        
        if (this.timer) {
            clearTimeout(this.timer);
            this.timer = null;
        }
        
        if (this.phaseTimer) {
            clearInterval(this.phaseTimer);
            this.phaseTimer = null;
        }
        
        // Reset visual state
        const circle = document.getElementById('breathing-circle');
        circle.classList.remove('inhale', 'exhale');
        
        // Show completion message
        document.getElementById('breathing-text').textContent = '🎉 Exercise Complete!';
        document.getElementById('progress-text').textContent = `Congratulations! You completed ${this.cycleCount} cycles.`;
        
        // Update button states
        document.getElementById('start-btn').textContent = 'Restart Exercise';
        document.getElementById('start-btn').style.display = 'inline-block';
        document.getElementById('stop-btn').style.display = 'none';
        
        // Add completion celebration
        this.vibrate(300);
        this.playCompletionSound();
        
        // Check if we're in routine mode and should advance to next exercise
        if (this.isRoutineMode) {
            setTimeout(() => {
                this.showTransition();
            }, 2000); // Wait 2 seconds before showing transition
        }
    }
    
    // Routine Management Methods
    startRoutine() {
        this.isRoutineMode = true;
        this.currentRoutineIndex = 0;
        this.routineStartTime = Date.now();
        
        // Start with first exercise in routine
        const firstExerciseId = this.routineExercises[0];
        this.selectExercise(firstExerciseId);
    }
    
    nextExerciseInRoutine() {
        this.currentRoutineIndex++;
        
        // Check if routine is complete
        if (this.currentRoutineIndex >= this.routineExercises.length) {
            this.completeRoutine();
            return;
        }
        
        // Move to next exercise
        const nextExerciseId = this.routineExercises[this.currentRoutineIndex];
        this.selectExercise(nextExerciseId);
    }
    
    completeRoutine() {
        this.isRoutineMode = false;
        const totalTime = Math.round((Date.now() - this.routineStartTime) / 1000 / 60); // minutes
        
        // Show routine completion message
        document.getElementById('breathing-text').textContent = '🎉 Routine Complete!';
        document.getElementById('progress-text').textContent = `Amazing! You completed all 5 exercises in ${totalTime} minutes.`;
        
        // Reset button
        document.getElementById('start-btn').textContent = 'Return to Menu';
        document.getElementById('start-btn').onclick = () => {
            this.resetExercise();
            this.showScreen('exercise-list');
        };
        
        // Enhanced celebration for routine completion
        this.vibrate([300, 100, 300, 100, 300]);
        this.playRoutineCompletionSound();
    }
    
    exitRoutine() {
        this.isRoutineMode = false;
        this.clearTransitionTimer();
        this.stopExercise();
        this.showScreen('exercise-list');
    }
    
    showTransition() {
        // Check if routine is complete
        if (this.currentRoutineIndex + 1 >= this.routineExercises.length) {
            this.completeRoutine();
            return;
        }
        
        // Setup next exercise preview
        const nextExerciseId = this.routineExercises[this.currentRoutineIndex + 1];
        const nextExercise = this.exercises[nextExerciseId];
        
        document.getElementById('next-exercise-title').textContent = `Next: ${nextExercise.title.replace(/^Exercise \d+: /, '')}`;
        document.getElementById('next-exercise-description').textContent = nextExercise.description;
        
        // Start countdown
        this.startTransitionCountdown();
        this.showScreen('transition-screen');
    }
    
    startTransitionCountdown() {
        let countdown = 15;
        document.getElementById('countdown-display').textContent = countdown;
        
        this.transitionTimer = setInterval(() => {
            countdown--;
            document.getElementById('countdown-display').textContent = countdown;
            
            if (countdown <= 0) {
                this.clearTransitionTimer();
                this.nextExerciseInRoutine();
            }
        }, 1000);
    }
    
    clearTransitionTimer() {
        if (this.transitionTimer) {
            clearInterval(this.transitionTimer);
            this.transitionTimer = null;
        }
    }
    
    skipTransition() {
        this.clearTransitionTimer();
        this.nextExerciseInRoutine();
    }
    
    startExercise() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        document.getElementById('start-btn').style.display = 'none';
        document.getElementById('stop-btn').style.display = 'inline-block';
        
        
        this.runExercise();
    }
    
    stopExercise() {
        this.isRunning = false;
        
        if (this.timer) {
            clearTimeout(this.timer);
            this.timer = null;
        }
        
        if (this.phaseTimer) {
            clearInterval(this.phaseTimer);
            this.phaseTimer = null;
        }
        
        this.resetExercise();
    }
    
    runExercise() {
        if (!this.isRunning) return;
        
        const exercise = this.currentExercise;
        
        switch (exercise.type) {
            case 'guided':
                this.runGuidedExercise();
                break;
            case 'wave':
                this.runWaveExercise();
                break;
            case 'awareness':
                this.runAwarenessExercise();
                break;
            case 'timed':
                this.runTimedExercise();
                break;
            case 'counting':
                this.runCountingExercise();
                break;
            case 'advanced':
                this.runAdvancedExercise();
                break;
        }
    }
    
    runGuidedExercise() {
        const phases = this.currentExercise.phases;
        
        if (this.currentStep >= phases.length) {
            this.cycleCount++;
            this.currentStep = 0;
            document.getElementById('cycle-counter').textContent = `Cycle: ${this.cycleCount} of ${this.currentExercise.recommendedCycles}`;
            
            // Check if we've completed the recommended cycles
            if (this.cycleCount >= this.currentExercise.recommendedCycles) {
                this.completeExercise();
                return;
            }
        }
        
        const phase = phases[this.currentStep];
        this.currentPhase = phase.name.toLowerCase();
        
        document.getElementById('breathing-text').textContent = phase.instruction;
        document.getElementById('progress-text').textContent = `${phase.name} (${phase.duration/1000}s)`;
        
        // Visual feedback
        const circle = document.getElementById('breathing-circle');
        circle.classList.remove('inhale', 'exhale');
        
        if (phase.name.toLowerCase().includes('inhale')) {
            circle.classList.add('inhale');
            this.playSound('inhale');
            this.vibrate(100);
        } else if (phase.name.toLowerCase().includes('exhale')) {
            circle.classList.add('exhale');
            this.playSound('exhale');
            this.vibrate(200);
        }
        
        this.timer = setTimeout(() => {
            this.currentStep++;
            this.runExercise();
        }, phase.duration);
    }
    
    runWaveExercise() {
        const inhaleTime = this.currentExercise.inhaleTime;
        const exhaleTime = this.currentExercise.exhaleTime;
        
        // Inhale phase
        this.currentPhase = 'inhale';
        document.getElementById('breathing-text').textContent = 'Breathe in like waves ebbing';
        document.getElementById('progress-text').textContent = `Inhale (${inhaleTime/1000}s)`;
        
        const circle = document.getElementById('breathing-circle');
        circle.classList.remove('exhale');
        circle.classList.add('inhale');
        
        this.playSound('wave-inhale');
        this.vibrate(100);
        
        this.timer = setTimeout(() => {
            if (!this.isRunning) return;
            
            // Exhale phase
            this.currentPhase = 'exhale';
            document.getElementById('breathing-text').textContent = 'Breathe out with "sshh" like waves flowing';
            document.getElementById('progress-text').textContent = `Exhale (${exhaleTime/1000}s)`;
            
            circle.classList.remove('inhale');
            circle.classList.add('exhale');
            
            this.playSound('wave-exhale');
            this.vibrate(200);
            
            this.timer = setTimeout(() => {
                this.cycleCount++;
                document.getElementById('cycle-counter').textContent = `Cycle: ${this.cycleCount} of ${this.currentExercise.recommendedCycles}`;
                
                // Check if we've completed the recommended cycles
                if (this.cycleCount >= this.currentExercise.recommendedCycles) {
                    this.completeExercise();
                    return;
                }
                
                this.runExercise();
            }, exhaleTime);
            
        }, inhaleTime);
    }
    
    runAwarenessExercise() {
        this.runBasicBreathing(this.currentExercise.inhaleTime, this.currentExercise.exhaleTime, 'Feel your hands rise and fall');
    }
    
    runTimedExercise() {
        this.runBasicBreathing(this.currentExercise.inhaleTime, this.currentExercise.exhaleTime, 'Count: 3 seconds in, 10 seconds out');
    }
    
    runCountingExercise() {
        const inhaleTime = this.currentExercise.inhaleTime;
        const currentCount = Math.min(this.currentExercise.startCount + this.cycleCount, this.currentExercise.maxCount);
        const exhaleTime = currentCount * 1000;
        
        // Inhale phase
        this.currentPhase = 'inhale';
        document.getElementById('breathing-text').textContent = 'Breathe in (2 seconds)';
        document.getElementById('progress-text').textContent = `Inhale (${inhaleTime/1000}s)`;
        
        const circle = document.getElementById('breathing-circle');
        circle.classList.remove('exhale');
        circle.classList.add('inhale');
        
        this.playSound('inhale');
        this.vibrate(100);
        
        this.timer = setTimeout(() => {
            if (!this.isRunning) return;
            
            // Exhale phase with counting
            this.currentPhase = 'exhale';
            document.getElementById('breathing-text').textContent = `Count out loud: 1 to ${currentCount}`;
            document.getElementById('progress-text').textContent = `Exhale & Count (${exhaleTime/1000}s)`;
            
            circle.classList.remove('inhale');
            circle.classList.add('exhale');
            
            this.playSound('exhale');
            this.vibrate(200);
            
            // Show counting progress
            let countProgress = 0;
            const countInterval = setInterval(() => {
                if (!this.isRunning) {
                    clearInterval(countInterval);
                    return;
                }
                countProgress++;
                if (countProgress <= currentCount) {
                    document.getElementById('breathing-text').textContent = `Count: ${countProgress}`;
                }
                if (countProgress >= currentCount) {
                    clearInterval(countInterval);
                }
            }, exhaleTime / currentCount);
            
            this.timer = setTimeout(() => {
                this.cycleCount++;
                document.getElementById('cycle-counter').textContent = `Cycle: ${this.cycleCount} of ${this.currentExercise.recommendedCycles}`;
                
                // Check if we've completed the recommended cycles
                if (this.cycleCount >= this.currentExercise.recommendedCycles) {
                    this.completeExercise();
                    return;
                }
                
                this.runExercise();
            }, exhaleTime);
            
        }, inhaleTime);
    }
    
    runAdvancedExercise() {
        this.runBasicBreathing(this.currentExercise.inhaleTime, this.currentExercise.exhaleTime, 'Practice sitting or standing');
    }
    
    runBasicBreathing(inhaleTime, exhaleTime, instruction) {
        // Inhale phase
        this.currentPhase = 'inhale';
        document.getElementById('breathing-text').textContent = 'Breathe in through nose';
        document.getElementById('progress-text').textContent = `${instruction} - Inhale (${inhaleTime/1000}s)`;
        
        const circle = document.getElementById('breathing-circle');
        circle.classList.remove('exhale');
        circle.classList.add('inhale');
        
        this.playSound('inhale');
        this.vibrate(100);
        
        this.timer = setTimeout(() => {
            if (!this.isRunning) return;
            
            // Exhale phase
            this.currentPhase = 'exhale';
            document.getElementById('breathing-text').textContent = 'Breathe out through mouth';
            document.getElementById('progress-text').textContent = `${instruction} - Exhale (${exhaleTime/1000}s)`;
            
            circle.classList.remove('inhale');
            circle.classList.add('exhale');
            
            this.playSound('exhale');
            this.vibrate(200);
            
            this.timer = setTimeout(() => {
                this.cycleCount++;
                document.getElementById('cycle-counter').textContent = `Cycle: ${this.cycleCount} of ${this.currentExercise.recommendedCycles}`;
                
                // Check if we've completed the recommended cycles
                if (this.cycleCount >= this.currentExercise.recommendedCycles) {
                    this.completeExercise();
                    return;
                }
                
                this.runExercise();
            }, exhaleTime);
            
        }, inhaleTime);
    }
    
    // Settings management
    loadSettings() {
        try {
            const saved = localStorage.getItem('breathing-app-settings');
            if (saved) {
                const settings = JSON.parse(saved);
                this.settings = { ...this.settings, ...settings };
            }
        } catch (e) {
            console.log('Failed to load settings:', e);
        }
        
        // Update UI elements
        document.getElementById('audio-enabled').checked = this.settings.audioEnabled;
        document.getElementById('vibration-enabled').checked = this.settings.vibrationEnabled;
        document.getElementById('voice-enabled').checked = this.settings.voiceEnabled;
        document.getElementById('volume-slider').value = this.settings.volume * 100;
    }
    
    saveSettings() {
        try {
            localStorage.setItem('breathing-app-settings', JSON.stringify(this.settings));
        } catch (e) {
            console.log('Failed to save settings:', e);
        }
    }
    
    playSound(type) {
        if (!this.settings.audioEnabled) return;
        
        try {
            let audio;
            let volumeMultiplier;
            
            switch (type) {
                case 'inhale':
                case 'wave-inhale':
                    audio = this.audioElements.inhale;
                    volumeMultiplier = 0.6; // Louder for inhale
                    break;
                case 'exhale':
                case 'wave-exhale':
                    audio = this.audioElements.exhale;
                    volumeMultiplier = 0.2; // Softer for exhale
                    break;
                default:
                    return;
            }
            
            if (audio) {
                audio.currentTime = 0; // Reset to beginning
                audio.volume = this.settings.volume * volumeMultiplier;
                audio.play().catch(e => {
                    console.log('Audio play failed - make sure files exist in ./sounds/ directory:', e);
                });
            }
        } catch (e) {
            console.log('Error playing sound:', e);
        }
    }
    
    playCompletionSound() {
        // No completion sound - just rely on visual feedback and vibration
        console.log('Exercise completed');
    }

    playRoutineCompletionSound() {
        // No routine completion sound - just rely on visual feedback and vibration
        console.log('Routine completed');
    }
    
    // Vibration feedback
    vibrate(duration) {
        if (!this.settings.vibrationEnabled || !navigator.vibrate) return;
        
        try {
            navigator.vibrate(duration);
        } catch (e) {
            console.log('Vibration not supported');
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.breathingApp = new BreathingExerciseApp();
});
