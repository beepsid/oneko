# Oneko Desktop Pet 🐱

A cute desktop cat that follows your cursor around the screen! This is an Electron app that creates a transparent, always-on-top window with an animated pixel cat that chases your mouse cursor with various adorable behaviors.

## Features

- **Cursor Following**: The cat follows your mouse cursor around the screen
- **Multiple Animations**: Idle, walking, sleeping, scratching, grooming, and stretching animations
- **Interactive Behaviors**: The cat reacts to sudden cursor movements with pounce animations
- **Transparent Window**: Click-through transparent window that doesn't interfere with your work
- **Always On Top**: Stays visible above all other applications
- **Pixel Art Style**: Classic retro pixel art aesthetic

## Installation

1. Clone this repository:
   ```bash
   git clone <your-repo-url>
   cd oneko
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

Start the desktop pet:
```bash
npm start
```

The cat will appear on your screen and start following your cursor. To close the application, you can:
- Use Ctrl+C in the terminal where you started it
- Close it from your system's task manager
- Use Alt+F4 (Windows) or Cmd+Q (Mac) when the app is focused

## How It Works

- **main.js**: Electron main process that creates a transparent, frameless window
- **oneko.html**: Simple HTML container for the cat
- **oneko.js**: Contains all the cat logic, animations, and cursor-following behavior
- **oneko.gif**: Sprite sheet containing all the cat animation frames

## Customization

You can modify the cat's behavior by editing `oneko.js`:

- `nekoSpeed`: Adjust how fast the cat moves (default: 14)
- `followStopDistance`: Distance at which the cat stops following (default: 16)
- Animation probabilities and timing in the `idle()` function
- Add new sprite animations by extending the `spriteSets` object

## Technical Details

- Built with Electron for cross-platform desktop support
- Uses a transparent, click-through window that stays on top
- Implements smooth cursor following with directional animations
- Features idle behaviors that trigger randomly when the cat reaches the cursor

## Requirements

- Node.js (version 14 or higher recommended)
- npm or yarn package manager

## License

ISC License - see LICENSE file for details

## Contributing

Feel free to submit issues and pull requests! Some ideas for contributions:
- Additional cat animations or behaviors
- Sound effects
- Multiple cat support
- Customizable cat sprites
- Settings panel for speed/behavior adjustments

---

*Enjoy your new desktop companion! 🐾*