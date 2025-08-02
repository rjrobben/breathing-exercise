# Breathing Exercise PWA

A Progressive Web App for practicing breathing exercises based on vocal training techniques. Designed to help improve speaking ability through proper diaphragm breathing with audio and vibration cues.

## Features

- 🫁 **6 Breathing Exercises** - From basic yawning to advanced diaphragm training
- 🔊 **Audio Cues** - Gentle tones guide inhale/exhale timing
- 📳 **Vibration Feedback** - Tactile cues for hands-free practice
- 📱 **PWA Support** - Install on mobile devices, works offline
- ⚙️ **Customizable Settings** - Adjust audio, vibration, and voice guidance
- 🎯 **No Screen Staring** - Designed for eyes-closed practice

## Exercises Included

1. **Yawning & Flower Breathing** - Natural yawning with imaginary flower scents
2. **Beach Wave Breathing** - Mirror ocean waves with 'sshh' sounds
3. **Diaphragm Awareness** - Hand placement to feel proper breathing
4. **Timed Breathing** - 3 seconds in, 10 seconds out with rhythm
5. **Counting Breaths** - Progressive counting from 2 to 10
6. **Advanced Practice** - Sitting and standing variations

## Usage

1. **Open the app** in your web browser
2. **Select an exercise** from the main menu
3. **Read the instructions** for proper positioning
4. **Adjust settings** for audio/vibration preferences
5. **Start the exercise** and follow the audio/visual cues
6. **Practice regularly** to improve your breathing technique

## Installation

### Local Setup
```bash
# Clone or download the files
# Serve using any HTTP server
python3 -m http.server 8000
# Or use Node.js
npx serve .
```

### PWA Installation
- **Mobile**: Open in browser, tap "Add to Home Screen"
- **Desktop**: Look for install icon in address bar
- **Offline**: Works without internet after first load

## Technical Details

- **Progressive Web App** with Service Worker for offline functionality
- **Web Audio API** for generating breathing cues
- **Vibration API** for tactile feedback
- **LocalStorage** for settings persistence
- **Responsive Design** optimized for mobile devices

## Browser Support

- Chrome/Edge 60+
- Firefox 55+
- Safari 11+
- Mobile browsers with PWA support

## Settings

- **Audio Cues**: Toggle breathing sounds on/off
- **Vibration**: Enable tactile feedback (mobile only)
- **Voice Guidance**: Toggle spoken instructions
- **Volume**: Adjust audio cue volume level

## Based On

These exercises are based on professional vocal training techniques for developing proper diaphragm breathing, which improves:
- Voice projection and clarity
- Breath control for speech
- Relaxation and stress reduction
- Overall respiratory health

## License

Free to use for personal practice and improvement of speaking abilities.