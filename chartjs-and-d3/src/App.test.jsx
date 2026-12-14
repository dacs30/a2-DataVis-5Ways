import { render, screen } from '@testing-library/react';
import App from './App';

// jsdom has no canvas, so stub out the Chart.js React wrapper
vi.mock('react-chartjs-2', () => ({ Scatter: () => null }));

beforeEach(() => {
  // Keep d3.csv from fetching the data file in jsdom
  vi.stubGlobal('fetch', () => new Promise(() => {}));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test('renders the charts page', () => {
  render(<App />);
  expect(screen.getAllByText(/Chart JS/i).length).toBeGreaterThan(0);
});
