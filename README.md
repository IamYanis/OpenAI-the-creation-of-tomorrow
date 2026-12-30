# The Creation of Tomorrow

*The Creation of Tomorrow* is a 2027 vision board in the form of a browser game. Players guide a small knight through a museum with six paintings and a central collage.

**[Play the game](https://iamyanis.github.io/OpenAI-the-creation-of-tomorrow/)** · [View the collage](https://iamyanis.github.io/OpenAI-the-creation-of-tomorrow/board.html) · [Open the puzzle](https://iamyanis.github.io/OpenAI-the-creation-of-tomorrow/board.html#puzzle)

[![The central hall with the year 2027 framed by the hands of Adam and God](./hall2.jpg)](https://iamyanis.github.io/OpenAI-the-creation-of-tomorrow/)

## Exploring the museum

The knight starts at the entrance, facing the collage. The left aisle looks back at the past, while the right explores possible futures. Players can walk freely, choose a painting from the navigation bar or select **Guided walk** to visit all six in sequence.

Opening a painting reveals its artistic influences, a goal for 2027 and a conversation between museum visitors. In 3D, players can also select a visitor to read the conversation.

| Action | Controls |
| --- | --- |
| Move the knight | WASD, arrow keys, touch joystick or a tap on the floor |
| Look around in 3D | Drag the view |
| Inspect a painting | Select the painting or press **E** nearby |
| See the stained-glass window behind the knight | Select **View entrance** |
| Close a painting | Press **Esc** or select **×** |

## Collecting fragments and solving the puzzle

Each painting offers two fragments. After collecting all 12, players can open **Collage** to unlock a downloadable bonus poster.

The collage and puzzle are available from the start. In the puzzle, players swap two pieces by dragging one onto another or selecting them in turn. Gold borders mark correctly placed pieces. **Show reference** reveals the finished image, and **Place one piece** moves a piece into position.

## How it runs

The museum uses JavaScript and Three.js to render the 3D scene in WebGL. If WebGL is unavailable, the game loads a playable 2D version. Both modes share the same paintings, conversations and puzzle.

GitHub Pages serves the files directly. [`index.html`](./index.html) opens the museum, [`game.js`](./game.js) handles movement and interactions, and [`viewer.js`](./viewer.js) runs the collage viewer, 48-second tour and puzzle.

## Running locally

The following commands require Git and Python 3. No build step or API key is needed.

```sh
git clone https://github.com/IamYanis/OpenAI-the-creation-of-tomorrow.git
cd OpenAI-the-creation-of-tomorrow
python3 -m http.server 8000 --bind 127.0.0.1
```

The museum is then available at [http://127.0.0.1:8000](http://127.0.0.1:8000). Running a local server lets the browser load the 3D models correctly.
