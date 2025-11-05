import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { BrowserRouter } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { VacancyFilters } from '../VacancyFilters';

const mockVacanciesSlice = {
  vacancies: {
    data: null,
    filters: {
      text: '',
      area: '',
      skillSet: [],
      page: 0,
    },
    loading: false,
    error: null,
  },
};

describe('VacancyFilters', () => {
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        vacancies: () => mockVacanciesSlice.vacancies,
      },
    });
  });

  const renderWithProviders = (component: React.ReactElement) => {
    return render(
      <MantineProvider>
        <Provider store={store}>
          <BrowserRouter>{component}</BrowserRouter>
        </Provider>
      </MantineProvider>
    );
  };

  it('should render filter components', () => {
    renderWithProviders(<VacancyFilters />);

    expect(screen.getByPlaceholderText('Добавить навык')).toBeInTheDocument();
    expect(screen.getByText('Ключевые навыки')).toBeInTheDocument();
  });

  it('should add skill when pressing Enter', () => {
    renderWithProviders(<VacancyFilters />);

    const skillInput = screen.getByPlaceholderText('Добавить навык');

    fireEvent.change(skillInput, { target: { value: 'TypeScript' } });
    fireEvent.keyDown(skillInput, { key: 'Enter' });

    expect(skillInput).toHaveValue('');
  });
});
