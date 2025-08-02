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
        
        // Audio elements for MP3 files
        this.audioElements = {
            inhale: null,
            exhale: null,
            completion: null,
            routineComplete: null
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
            
            // Audio files - supports MP3, WAV, AIFF, etc.
            this.audioElements.inhale = new Audio('./sounds/inhale.mp3');
            this.audioElements.exhale = new Audio('./sounds/exhale.mp3');
            this.audioElements.completion = new Audio('./sounds/completion.mp3');
            this.audioElements.routineComplete = new Audio('./sounds/routine-complete.mp3');
            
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
                        if (audio === this.audioElements.completion) this.audioElements.completion = null;
                        if (audio === this.audioElements.routineComplete) this.audioElements.routineComplete = null;
                    });
                    
                    // Log when audio loads successfully
                    audio.addEventListener('canplaythrough', () => {
                        console.log('Audio loaded successfully:', audio.src);
                    });
                }
            });
            
            console.log('Audio initialized - place MP3 files in ./sounds/ directory');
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
        
        // Resume audio context if needed
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
        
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
    
    // Natural breath sound generation methods
    createNoiseBuffer(duration = 1, type = 'white') {
        const sampleRate = this.audioContext.sampleRate;
        const frameCount = sampleRate * duration;
        const buffer = this.audioContext.createBuffer(1, frameCount, sampleRate);
        const output = buffer.getChannelData(0);
        
        if (type === 'pink') {
            // Pink noise for more natural breath texture
            let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
            for (let i = 0; i < frameCount; i++) {
                const white = Math.random() * 2 - 1;
                b0 = 0.99886 * b0 + white * 0.0555179;
                b1 = 0.99332 * b1 + white * 0.0750759;
                b2 = 0.96900 * b2 + white * 0.1538520;
                b3 = 0.86650 * b3 + white * 0.3104856;
                b4 = 0.55000 * b4 + white * 0.5329522;
                b5 = -0.7616 * b5 - white * 0.0168980;
                output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
                b6 = white * 0.115926;
            }
        } else {
            // White noise fallback
            for (let i = 0; i < frameCount; i++) {
                output[i] = Math.random() * 2 - 1;
            }
        }
        
        return buffer;
    }
    
    createBreathFilter(frequency, q = 1) {
        const filter = this.audioContext.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = frequency;
        filter.Q.value = q;
        return filter;
    }
    
    createReverbEffect(roomSize = 0.3, decay = 2) {
        const convolver = this.audioContext.createConvolver();
        const length = this.audioContext.sampleRate * decay;
        const impulse = this.audioContext.createBuffer(2, length, this.audioContext.sampleRate);
        
        for (let channel = 0; channel < 2; channel++) {
            const channelData = impulse.getChannelData(channel);
            for (let i = 0; i < length; i++) {
                const n = length - i;
                channelData[i] = (Math.random() * 2 - 1) * Math.pow(n / length, roomSize);
            }
        }
        
        convolver.buffer = impulse;
        return convolver;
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
        if (!this.settings.audioEnabled) return;
        
        try {
            const audio = this.audioElements.completion;
            if (audio) {
                audio.currentTime = 0;
                audio.volume = this.settings.volume * 0.4;
                audio.play().catch(e => {
                    console.log('Completion audio play failed - make sure completion.mp3 exists in ./sounds/ directory:', e);
                });
            }
        } catch (e) {
            console.log('Error playing completion sound:', e);
        }
    }

    playRoutineCompletionSound() {
        if (!this.settings.audioEnabled) return;
        
        try {
            const audio = this.audioElements.routineComplete;
            if (audio) {
                audio.currentTime = 0;
                audio.volume = this.settings.volume * 0.5;
                audio.play().catch(e => {
                    console.log('Routine completion audio play failed - make sure routine-complete.mp3 exists in ./sounds/ directory:', e);
                });
            }
        } catch (e) {
            console.log('Error playing routine completion sound:', e);
        }
    }
    
    // Legacy method kept for compatibility
    playNaturalInhale(startTime, baseVolume) {
        const duration = 2.0;
        
        // Layer 1: Soft breath foundation with filtered noise
        const noiseBuffer = this.createNoiseBuffer(duration, 'pink');
        const noiseSource = this.audioContext.createBufferSource();
        noiseSource.buffer = noiseBuffer;
        
        const breathFilter = this.createBreathFilter(800, 3);
        const noiseGain = this.audioContext.createGain();
        
        noiseSource.connect(breathFilter);
        breathFilter.connect(noiseGain);
        noiseGain.connect(this.audioContext.destination);
        
        // Gentle inhale envelope - gradually rising
        noiseGain.gain.setValueAtTime(0, startTime);
        noiseGain.gain.exponentialRampToValueAtTime(baseVolume * 0.4, startTime + 0.4);
        noiseGain.gain.exponentialRampToValueAtTime(baseVolume * 0.6, startTime + 1.2);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        // Filter sweep for breath-like quality
        breathFilter.frequency.setValueAtTime(400, startTime);
        breathFilter.frequency.exponentialRampToValueAtTime(1200, startTime + duration);
        
        noiseSource.start(startTime);
        noiseSource.stop(startTime + duration);
        
        // Layer 2: Warm harmonic foundation
        const harmonic = this.audioContext.createOscillator();
        const harmonicGain = this.audioContext.createGain();
        const harmonicFilter = this.audioContext.createBiquadFilter();
        
        harmonicFilter.type = 'lowpass';
        harmonicFilter.frequency.value = 800;
        harmonicFilter.Q.value = 0.5;
        
        harmonic.connect(harmonicFilter);
        harmonicFilter.connect(harmonicGain);
        harmonicGain.connect(this.audioContext.destination);
        
        harmonic.type = 'sine';
        harmonic.frequency.setValueAtTime(120, startTime);
        harmonic.frequency.exponentialRampToValueAtTime(180, startTime + duration);
        
        harmonicGain.gain.setValueAtTime(0, startTime);
        harmonicGain.gain.exponentialRampToValueAtTime(baseVolume * 0.3, startTime + 0.5);
        harmonicGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        harmonic.start(startTime);
        harmonic.stop(startTime + duration);
    }
    
    playNaturalExhale(startTime, baseVolume) {
        const duration = 2.5;
        
        // Layer 1: Breath noise with natural texture
        const noiseBuffer = this.createNoiseBuffer(duration, 'pink');
        const noiseSource = this.audioContext.createBufferSource();
        noiseSource.buffer = noiseBuffer;
        
        const breathFilter = this.createBreathFilter(600, 2);
        const noiseGain = this.audioContext.createGain();
        
        noiseSource.connect(breathFilter);
        breathFilter.connect(noiseGain);
        noiseGain.connect(this.audioContext.destination);
        
        // Exhale envelope - strong start, gentle fade
        noiseGain.gain.setValueAtTime(0, startTime);
        noiseGain.gain.exponentialRampToValueAtTime(baseVolume * 0.7, startTime + 0.2);
        noiseGain.gain.exponentialRampToValueAtTime(baseVolume * 0.4, startTime + 1.0);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        // Filter sweep for natural breath release
        breathFilter.frequency.setValueAtTime(800, startTime);
        breathFilter.frequency.exponentialRampToValueAtTime(300, startTime + duration);
        
        noiseSource.start(startTime);
        noiseSource.stop(startTime + duration);
        
        // Layer 2: Warm, descending harmonic
        const harmonic = this.audioContext.createOscillator();
        const harmonicGain = this.audioContext.createGain();
        const harmonicFilter = this.audioContext.createBiquadFilter();
        
        harmonicFilter.type = 'lowpass';
        harmonicFilter.frequency.value = 600;
        harmonicFilter.Q.value = 0.8;
        
        harmonic.connect(harmonicFilter);
        harmonicFilter.connect(harmonicGain);
        harmonicGain.connect(this.audioContext.destination);
        
        harmonic.type = 'triangle';
        harmonic.frequency.setValueAtTime(200, startTime);
        harmonic.frequency.exponentialRampToValueAtTime(120, startTime + duration);
        
        harmonicGain.gain.setValueAtTime(0, startTime);
        harmonicGain.gain.exponentialRampToValueAtTime(baseVolume * 0.25, startTime + 0.3);
        harmonicGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        harmonic.start(startTime);
        harmonic.stop(startTime + duration);
    }
    
    playWaveInhale(startTime, baseVolume) {
        const duration = 2.2;
        
        // Ocean-like texture with multiple noise layers
        const noiseBuffer = this.createNoiseBuffer(duration, 'pink');
        const noiseSource = this.audioContext.createBufferSource();
        noiseSource.buffer = noiseBuffer;
        
        // Create wave-like filtering
        const waveFilter1 = this.createBreathFilter(300, 1.5);
        const waveFilter2 = this.createBreathFilter(150, 2);
        const waveGain = this.audioContext.createGain();
        
        noiseSource.connect(waveFilter1);
        waveFilter1.connect(waveFilter2);
        waveFilter2.connect(waveGain);
        waveGain.connect(this.audioContext.destination);
        
        // Wave receding envelope
        waveGain.gain.setValueAtTime(0, startTime);
        waveGain.gain.exponentialRampToValueAtTime(baseVolume * 0.5, startTime + 0.6);
        waveGain.gain.exponentialRampToValueAtTime(baseVolume * 0.8, startTime + 1.4);
        waveGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        // Simulate wave recession with filter modulation
        waveFilter1.frequency.setValueAtTime(200, startTime);
        waveFilter1.frequency.exponentialRampToValueAtTime(500, startTime + duration);
        waveFilter2.frequency.setValueAtTime(100, startTime);
        waveFilter2.frequency.exponentialRampToValueAtTime(250, startTime + duration);
        
        noiseSource.start(startTime);
        noiseSource.stop(startTime + duration);
        
        // Subtle wave harmonics
        const waveHarmonic = this.audioContext.createOscillator();
        const waveHarmonicGain = this.audioContext.createGain();
        
        waveHarmonic.connect(waveHarmonicGain);
        waveHarmonicGain.connect(this.audioContext.destination);
        
        waveHarmonic.type = 'sine';
        waveHarmonic.frequency.setValueAtTime(80, startTime);
        waveHarmonic.frequency.exponentialRampToValueAtTime(120, startTime + duration);
        
        waveHarmonicGain.gain.setValueAtTime(0, startTime);
        waveHarmonicGain.gain.exponentialRampToValueAtTime(baseVolume * 0.15, startTime + 0.8);
        waveHarmonicGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        waveHarmonic.start(startTime);
        waveHarmonic.stop(startTime + duration);
    }
    
    playWaveExhale(startTime, baseVolume) {
        const duration = 3.0;
        
        // Rich "sshh" texture with multiple layers
        const noiseBuffer = this.createNoiseBuffer(duration, 'white');
        const noiseSource = this.audioContext.createBufferSource();
        noiseSource.buffer = noiseBuffer;
        
        // High-frequency emphasis for "sshh" sound
        const sshFilter1 = this.audioContext.createBiquadFilter();
        sshFilter1.type = 'highpass';
        sshFilter1.frequency.value = 2000;
        sshFilter1.Q.value = 0.7;
        
        const sshFilter2 = this.audioContext.createBiquadFilter();
        sshFilter2.type = 'peaking';
        sshFilter2.frequency.value = 4000;
        sshFilter2.Q.value = 2;
        sshFilter2.gain.value = 6;
        
        const waveGain = this.audioContext.createGain();
        
        noiseSource.connect(sshFilter1);
        sshFilter1.connect(sshFilter2);
        sshFilter2.connect(waveGain);
        waveGain.connect(this.audioContext.destination);
        
        // Wave rushing envelope - strong start, natural decay
        waveGain.gain.setValueAtTime(0, startTime);
        waveGain.gain.exponentialRampToValueAtTime(baseVolume * 0.8, startTime + 0.1);
        waveGain.gain.exponentialRampToValueAtTime(baseVolume * 0.6, startTime + 0.8);
        waveGain.gain.exponentialRampToValueAtTime(baseVolume * 0.3, startTime + 2.0);
        waveGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        // Dynamic filtering for wave movement
        sshFilter1.frequency.setValueAtTime(3000, startTime);
        sshFilter1.frequency.exponentialRampToValueAtTime(1500, startTime + duration);
        sshFilter2.frequency.setValueAtTime(5000, startTime);
        sshFilter2.frequency.exponentialRampToValueAtTime(3000, startTime + duration);
        
        noiseSource.start(startTime);
        noiseSource.stop(startTime + duration);
        
        // Lower frequency wave rumble
        const rumbleBuffer = this.createNoiseBuffer(duration, 'pink');
        const rumbleSource = this.audioContext.createBufferSource();
        rumbleSource.buffer = rumbleBuffer;
        
        const rumbleFilter = this.audioContext.createBiquadFilter();
        rumbleFilter.type = 'lowpass';
        rumbleFilter.frequency.value = 200;
        rumbleFilter.Q.value = 2;
        
        const rumbleGain = this.audioContext.createGain();
        
        rumbleSource.connect(rumbleFilter);
        rumbleFilter.connect(rumbleGain);
        rumbleGain.connect(this.audioContext.destination);
        
        rumbleGain.gain.setValueAtTime(0, startTime);
        rumbleGain.gain.exponentialRampToValueAtTime(baseVolume * 0.3, startTime + 0.2);
        rumbleGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        
        rumbleSource.start(startTime);
        rumbleSource.stop(startTime + duration);
    }
    
    playCompletionSound() {
        if (!this.settings.audioEnabled || !this.audioContext) return;
        
        try {
            const baseVolume = this.settings.volume * 0.12;
            
            // Gentle singing bowl-like completion sound
            const frequencies = [261.63, 329.63, 392.00]; // C-E-G harmonious triad
            
            frequencies.forEach((freq, index) => {
                setTimeout(() => {
                    // Primary tone
                    const osc = this.audioContext.createOscillator();
                    const gain = this.audioContext.createGain();
                    const filter = this.audioContext.createBiquadFilter();
                    
                    // Warm, bell-like filtering
                    filter.type = 'lowpass';
                    filter.frequency.value = freq * 2;
                    filter.Q.value = 1;
                    
                    osc.connect(filter);
                    filter.connect(gain);
                    gain.connect(this.audioContext.destination);
                    
                    osc.frequency.setValueAtTime(freq, this.audioContext.currentTime);
                    osc.type = 'sine';
                    
                    // Gentle attack and long decay like a singing bowl
                    gain.gain.setValueAtTime(0, this.audioContext.currentTime);
                    gain.gain.exponentialRampToValueAtTime(baseVolume, this.audioContext.currentTime + 0.1);
                    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 2.0);
                    
                    osc.start(this.audioContext.currentTime);
                    osc.stop(this.audioContext.currentTime + 2.0);
                    
                    // Subtle harmonic overtone
                    const harmonicOsc = this.audioContext.createOscillator();
                    const harmonicGain = this.audioContext.createGain();
                    
                    harmonicOsc.connect(harmonicGain);
                    harmonicGain.connect(this.audioContext.destination);
                    
                    harmonicOsc.frequency.setValueAtTime(freq * 2, this.audioContext.currentTime);
                    harmonicOsc.type = 'sine';
                    
                    harmonicGain.gain.setValueAtTime(0, this.audioContext.currentTime);
                    harmonicGain.gain.exponentialRampToValueAtTime(baseVolume * 0.3, this.audioContext.currentTime + 0.2);
                    harmonicGain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 1.5);
                    
                    harmonicOsc.start(this.audioContext.currentTime);
                    harmonicOsc.stop(this.audioContext.currentTime + 1.5);
                    
                }, index * 200);
            });
            
        } catch (e) {
            console.log('Error playing completion sound:', e);
        }
    }
    
    playRoutineCompletionSound() {
        if (!this.settings.audioEnabled || !this.audioContext) return;
        
        try {
            const baseVolume = this.settings.volume * 0.15;
            
            // Extended celebration with healing frequencies - like temple bells
            const phrases = [
                [261.63, 329.63, 392.00], // C-E-G ascending
                [392.00, 329.63, 261.63], // G-E-C descending  
                [523.25, 659.25, 783.99]  // C-E-G octave higher
            ];
            
            phrases.forEach((phrase, phraseIndex) => {
                phrase.forEach((freq, noteIndex) => {
                    setTimeout(() => {
                        // Primary singing bowl tone
                        const osc = this.audioContext.createOscillator();
                        const gain = this.audioContext.createGain();
                        const filter = this.audioContext.createBiquadFilter();
                        const reverb = this.createReverbEffect(0.4, 3);
                        
                        // Warm, resonant filtering
                        filter.type = 'lowpass';
                        filter.frequency.value = freq * 3;
                        filter.Q.value = 1.5;
                        
                        osc.connect(filter);
                        filter.connect(gain);
                        gain.connect(reverb);
                        reverb.connect(this.audioContext.destination);
                        
                        osc.frequency.setValueAtTime(freq, this.audioContext.currentTime);
                        osc.type = 'sine';
                        
                        // Ceremonial bell-like envelope
                        const attack = 0.05;
                        const decay = 2.5;
                        gain.gain.setValueAtTime(0, this.audioContext.currentTime);
                        gain.gain.exponentialRampToValueAtTime(baseVolume, this.audioContext.currentTime + attack);
                        gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + decay);
                        
                        osc.start(this.audioContext.currentTime);
                        osc.stop(this.audioContext.currentTime + decay);
                        
                        // Rich harmonic overtones for depth
                        [2, 3, 4].forEach((harmonic) => {
                            const harmonicOsc = this.audioContext.createOscillator();
                            const harmonicGain = this.audioContext.createGain();
                            
                            harmonicOsc.connect(harmonicGain);
                            harmonicGain.connect(reverb);
                            
                            harmonicOsc.frequency.setValueAtTime(freq * harmonic, this.audioContext.currentTime);
                            harmonicOsc.type = 'sine';
                            
                            const harmonicVolume = baseVolume * (0.4 / (harmonic + 1));
                            harmonicGain.gain.setValueAtTime(0, this.audioContext.currentTime);
                            harmonicGain.gain.exponentialRampToValueAtTime(harmonicVolume, this.audioContext.currentTime + attack * 2);
                            harmonicGain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + decay * 0.8);
                            
                            harmonicOsc.start(this.audioContext.currentTime);
                            harmonicOsc.stop(this.audioContext.currentTime + decay * 0.8);
                        });
                        
                    }, (phraseIndex * 1000) + (noteIndex * 300));
                });
            });
            
            // Final sustained resonance
            setTimeout(() => {
                const finalOsc = this.audioContext.createOscillator();
                const finalGain = this.audioContext.createGain();
                const finalReverb = this.createReverbEffect(0.6, 4);
                
                finalOsc.connect(finalGain);
                finalGain.connect(finalReverb);
                finalReverb.connect(this.audioContext.destination);
                
                finalOsc.frequency.setValueAtTime(130.81, this.audioContext.currentTime); // Low C
                finalOsc.type = 'sine';
                
                finalGain.gain.setValueAtTime(0, this.audioContext.currentTime);
                finalGain.gain.exponentialRampToValueAtTime(baseVolume * 0.6, this.audioContext.currentTime + 0.3);
                finalGain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 4.0);
                
                finalOsc.start(this.audioContext.currentTime);
                finalOsc.stop(this.audioContext.currentTime + 4.0);
            }, 3000);
            
        } catch (e) {
            console.log('Error playing routine completion sound:', e);
        }
    }
    
    vibrate(duration) {
        if (!this.settings.vibrationEnabled || !navigator.vibrate) return;
        
        try {
            navigator.vibrate(duration);
        } catch (e) {
            console.log('Vibration not supported');
        }
    }
    
    loadSettings() {
        try {
            const saved = localStorage.getItem('breathing-exercise-settings');
            if (saved) {
                this.settings = { ...this.settings, ...JSON.parse(saved) };
            }
        } catch (e) {
            console.log('Error loading settings');
        }
        
        // Update UI
        document.getElementById('audio-enabled').checked = this.settings.audioEnabled;
        document.getElementById('vibration-enabled').checked = this.settings.vibrationEnabled;
        document.getElementById('voice-enabled').checked = this.settings.voiceEnabled;
        document.getElementById('volume-slider').value = this.settings.volume * 100;
    }
    
    saveSettings() {
        try {
            localStorage.setItem('breathing-exercise-settings', JSON.stringify(this.settings));
        } catch (e) {
            console.log('Error saving settings');
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BreathingExerciseApp();
});

// Handle visibility change to pause/resume audio context
document.addEventListener('visibilitychange', () => {
    if (document.hidden && window.app && window.app.audioContext) {
        window.app.audioContext.suspend();
    }
});