# Java Typing Speed App

Minimal, dependency-free typing speed test built in pure Java with a clean, focused UI. It displays a random text passage, tracks time and WPM in real time, and shows accuracy with per-character feedback.

## Description

This application serves a simple static web UI using Java's built-in `HttpServer`. The UI presents a random passage to type, a live timer, real-time WPM calculation, and accuracy highlights. The design is intentionally minimal—ideal for learners, educators, and developers who want a straightforward benchmark without framework overhead.

### Key Features
- Random passage selection for varied practice
- Real-time timer and WPM updates (5 chars = 1 word)
- Accuracy percentage with per-character highlighting
- Clean UI: text display, input field, stats, and restart button
- Pure Java server using built-in `HttpServer` (no external dependencies)

## Installation

### Prerequisites
- Java 17+ (or any version that includes `com.sun.net.httpserver`)

### Clone and Build
```sh
git clone https://github.com/MbengeniMuano/java-type-speed-app.git
cd java-type-speed-app
javac src/Main.java
```

## Usage

Start the server and open the local URL printed in the terminal.
```sh
java -cp src Main
```

Once the page loads:
- Begin typing in the input field; the timer starts on your first keystroke.
- WPM is updated in real time using the standard formula (`typedChars/5` per minute).
- Accuracy is displayed as a percentage with per-character feedback (green = correct, red underline = incorrect).
- Click "Restart" to load a new random passage.

### Customization
- Passages: edit the `passages` array in `public/app.js`.
- Port: change `int port = 0` to a fixed port (e.g., `8080`) in `src/Main.java`.

## Contributing

Contributions are welcome! To contribute:
- Open an issue to propose changes or report bugs.
- Fork the repo and create a feature branch.
- Keep changes minimal and focused; follow the existing style and structure.
- Submit a pull request with a clear description and rationale.

Suggested contributions include more passages, new modes (e.g., countdown), enhanced statistics, accessibility improvements, or theming.

## License

This project is licensed under the MIT License.

Copyright (c) 2025 `mbengeni muano`

See the `LICENSE` file for the full text.