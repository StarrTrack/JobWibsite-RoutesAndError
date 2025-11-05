import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { ErrorPage } from '../ErrorPage';
import { vi } from 'vitest';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('ErrorPage', () => {
  const renderComponent = () => {
    return render(
      <BrowserRouter>
        <MantineProvider>
          <ErrorPage />
        </MantineProvider>
      </BrowserRouter>
    );
  };

  it('renders error message correctly', () => {
    renderComponent();

    expect(
      screen.getByText('Упс! Такой страницы не существует')
    ).toBeInTheDocument();
    expect(screen.getByText('Давайте перейдём к началу.')).toBeInTheDocument();
    expect(screen.getByText('На главную')).toBeInTheDocument();
  });

  it('navigates to home when button is clicked', () => {
    renderComponent();

    const button = screen.getByText('На главную');
    fireEvent.click(button);

    expect(mockNavigate).toHaveBeenCalledWith('/');
  });
});
