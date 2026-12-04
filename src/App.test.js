import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const getProduceNames = () => screen.getAllByRole('listitem').map((item) => item.textContent);

const selectCategory = (category) => {
    fireEvent.click(screen.getByRole('button', { name: 'Category' }));
    fireEvent.click(screen.getByRole('menuitem', { name: category }));
};

test('shows the Hello World heading', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Hello World!' })).toBeInTheDocument();
});

test('starts the counter at five and increments it', () => {
    render(<App />);

    expect(screen.getByText('5')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Increment' }));
    expect(screen.getByText('6')).toBeInTheDocument();
});

test('shows all six produce items with an empty search', () => {
    render(<App />);

    expect(getProduceNames()).toEqual([
        'Apple',
        'Banana',
        'Carrot',
        'Broccoli',
        'Orange',
        'Spinach'
    ]);
});

test('filters the list to fruit', () => {
    render(<App />);
    selectCategory('Fruit');

    expect(getProduceNames()).toEqual(['Apple', 'Banana', 'Orange']);
});

test('filters the list to vegetables', () => {
    render(<App />);
    selectCategory('Vegetables');

    expect(getProduceNames()).toEqual(['Carrot', 'Broccoli', 'Spinach']);
});

test('searching for app shows Apple in the All category', () => {
    render(<App />);
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search produce' }), {
        target: { value: 'app' }
    });

    expect(getProduceNames()).toEqual(['Apple']);
});

test('searching for app shows Apple in the Fruit category', () => {
    render(<App />);
    selectCategory('Fruit');
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search produce' }), {
        target: { value: 'app' }
    });

    expect(getProduceNames()).toEqual(['Apple']);
});

test('searching for app in the Vegetables category shows a friendly empty state', () => {
    render(<App />);
    selectCategory('Vegetables');
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search produce' }), {
        target: { value: 'app' }
    });

    expect(screen.getByRole('status')).toHaveTextContent(/no produce items match/i);
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
});

test('search ignores letter case and surrounding spaces', () => {
    render(<App />);
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search produce' }), {
        target: { value: '  aPp  ' }
    });

    expect(getProduceNames()).toEqual(['Apple']);
});

test('selecting All keeps the active search filter', () => {
    render(<App />);
    selectCategory('Vegetables');
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search produce' }), {
        target: { value: 'app' }
    });
    expect(screen.getByRole('status')).toHaveTextContent(/no produce items match/i);

    selectCategory('All');

    expect(getProduceNames()).toEqual(['Apple']);
});
