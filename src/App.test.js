// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders NeuralConsensusKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/NeuralConsensusKit/i);
    expect(titleElement).toBeInTheDocument();
});
