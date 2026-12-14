https://dacs30.github.io/chart-js-and-d3/

# Chart JS and D3

Hello! For this portion of the assignment, I decided to try Chart JS and D3 integration with React. The results were fair, but you will see that Chart JS integrates much easier with modern frameworks than D3.

## Chart JS
The integration was easy and smooth, Chart JS already comes with a responsivity and all I needed to make it work was about 200 lines of code.

## D3
The integration was hard, and I needed to create hooks for it so it would work. I also had to use conditional rendering to wait for the state of the data to change so I could call D3.

## Running locally

This app is built with [Vite](https://vite.dev/).

- `npm start` (or `npm run dev`): dev server at http://localhost:3000/a2-DataVis-5Ways/
- `npm test`: runs the tests with Vitest
- `npm run build`: production build into `build/`
- `npm run preview`: serves the production build locally
- `npm run deploy`: builds and publishes `build/` to this repo's `gh-pages` branch (https://dacs30.github.io/a2-DataVis-5Ways/)
