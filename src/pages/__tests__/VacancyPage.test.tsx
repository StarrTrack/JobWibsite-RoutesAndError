import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MantineProvider } from '@mantine/core';
import { VacancyPage } from '../VacancyPage';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useParams: () => ({ id: '123' }),
    useNavigate: () => vi.fn(),
  };
});

global.fetch = vi.fn();

describe('VacancyPage', () => {
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        vacancies: () => ({
          data: null,
          filters: {},
          loading: false,
          error: null,
        }),
      },
    });
    vi.clearAllMocks();
  });

  const mockVacancy = {
    id: '123',
    name: 'Senior Frontend Developer',
    salary: {
      from: 150000,
      to: 300000,
      currency: 'RUR',
    },
    experience: { name: 'От 3 лет' },
    schedule: { id: 'fullDay', name: 'Полный день' },
    area: { name: 'Москва' },
    alternate_url: 'https://hh.ru/vacancy/123',
    snippet: {
      requirement: '<p>Требования: React, TypeScript</p>',
      responsibility: '<p>Обязанности: разработка интерфейсов</p>',
    },
    description: '<p>Описание вакансии</p>',
    key_skills: [{ name: 'React' }, { name: 'TypeScript' }],
  };

  const renderWithProviders = (component: React.ReactElement) => {
    return render(
      <MantineProvider>
        <Provider store={store}>
          <BrowserRouter>{component}</BrowserRouter>
        </Provider>
      </MantineProvider>
    );
  };

  it('should render vacancy details', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => mockVacancy,
    } as Response);

    renderWithProviders(<VacancyPage />);

    await waitFor(() => {
      expect(screen.getByText('Senior Frontend Developer')).toBeInTheDocument();
      expect(screen.getByText('150 000 – 300 000 ₽')).toBeInTheDocument();
      expect(screen.getByText('Москва')).toBeInTheDocument();
    });
  });

  it('should render vacancy description and snippets', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: true,
      json: async () => mockVacancy,
    } as Response);

    renderWithProviders(<VacancyPage />);

    await waitFor(() => {
      expect(screen.getByText('Требования')).toBeInTheDocument();
      expect(screen.getByText('Обязанности')).toBeInTheDocument();
      expect(screen.getByText('Описание')).toBeInTheDocument();
    });
  });

  it('should display error when vacancy not found', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({
      ok: false,
      status: 404,
    } as Response);

    renderWithProviders(<VacancyPage />);

    await waitFor(() => {
      expect(
        screen.getByText(/Failed to fetch vacancy|Вакансия не найдена/)
      ).toBeInTheDocument();
    });
  });
});

export { VacancyPage };
