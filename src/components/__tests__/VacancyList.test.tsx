import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { BrowserRouter } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { VacancyList } from '../VacancyList';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useSearchParams: () => [new URLSearchParams(), vi.fn()],
  };
});

vi.mock('../../store/vacanciesSlice', async () => {
  const actual = await vi.importActual('../../store/vacanciesSlice');
  return {
    ...actual,
    fetchVacancies: vi.fn(() => ({ type: 'vacancies/fetchVacancies/pending' })),
  };
});

const mockState = {
  vacancies: {
    data: {
      items: [
        {
          id: '1',
          name: 'Frontend Developer',
          salary: { from: 100000, to: 200000, currency: 'RUR' },
          employer: { name: 'Company A' },
          area: { name: 'Москва' },
          schedule: { name: 'Полный день' },
          experience: { name: 'От 1 года' },
          alternate_url: 'https://hh.ru/vacancy/1',
        },
      ],
      pages: 1,
      found: 1,
      page: 0,
      per_page: 10,
    },
    filters: {
      text: '',
      area: '',
      skillSet: ['JavaScript', 'React'],
      page: 0,
    },
    loading: false,
    error: null,
  },
};

describe('VacancyList', () => {
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        vacancies: (state = mockState.vacancies) => state,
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

  it('should render vacancy list with title', () => {
    renderWithProviders(<VacancyList />);

    expect(screen.getByText('Список вакансий')).toBeInTheDocument();
    expect(
      screen.getByText('по профессии Frontend-разработчик')
    ).toBeInTheDocument();
  });

  it('should render search input and button', () => {
    renderWithProviders(<VacancyList />);

    expect(
      screen.getByPlaceholderText('Должность или название компании')
    ).toBeInTheDocument();
    expect(screen.getByText('Найти')).toBeInTheDocument();
  });

  it('should render vacancies when data is available', () => {
    renderWithProviders(<VacancyList />);

    expect(screen.getByText('Frontend Developer')).toBeInTheDocument();
    expect(screen.getByText('Company A')).toBeInTheDocument();
  });
});
