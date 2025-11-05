import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { VacanciesResponse, VacancyFilters } from '../types/vacancy';

interface VacanciesState {
  data: VacanciesResponse | null;
  filters: VacancyFilters;
  loading: boolean;
  error: string | null;
}

const INITIAL_SKILLS = [
  'JavaScript',
  'React',
  'Redux',
  'ReduxToolkit',
  'Nextjs',
];

const initialState: VacanciesState = {
  data: null,
  filters: {
    text: '',
    area: '',
    skillSet: INITIAL_SKILLS,
    page: 0,
  },
  loading: false,
  error: null,
};

export const fetchVacancies = createAsyncThunk(
  'vacancies/fetchVacancies',
  async (filters: VacancyFilters) => {
    const params = new URLSearchParams({
      industry: '7', // IT
      professional_role: '96', // Frontend разработчик
      per_page: '10',
      page: filters.page.toString(),
    });

    if (filters.text) {
      params.append('text', filters.text);
      params.append('search_field', 'name');
    }

    if (filters.area) {
      params.append('area', filters.area);
    }

    if (filters.skillSet.length > 0) {
      filters.skillSet.forEach((skill) => {
        params.append('skill', skill);
      });
    }

    const url = `https://api.hh.ru/vacancies?${params.toString()}`;
    console.log('API Request URL:', url);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Failed to fetch vacancies');
    }

    const data: VacanciesResponse = await response.json();
    console.log('API Response:', data);
    return data;
  }
);

const vacanciesSlice = createSlice({
  name: 'vacancies',
  initialState,
  reducers: {
    setTextFilter: (state, action: PayloadAction<string>) => {
      state.filters.text = action.payload;
    },
    setAreaFilter: (state, action: PayloadAction<string>) => {
      state.filters.area = action.payload;
    },
    addSkill: (state, action: PayloadAction<string>) => {
      const skill = action.payload.trim();
      if (skill && !state.filters.skillSet.includes(skill)) {
        state.filters.skillSet.push(skill);
      }
    },
    removeSkill: (state, action: PayloadAction<string>) => {
      state.filters.skillSet = state.filters.skillSet.filter(
        (skill) => skill !== action.payload
      );
    },
    setSkillSet: (state, action: PayloadAction<string[]>) => {
      state.filters.skillSet = action.payload;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.filters.page = action.payload;
    },
    resetFilters: (state) => {
      state.filters = {
        text: '',
        area: '',
        skillSet: INITIAL_SKILLS,
        page: 0,
      };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVacancies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVacancies.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchVacancies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch vacancies';
      });
  },
});

export const {
  setTextFilter,
  setAreaFilter,
  addSkill,
  removeSkill,
  setSkillSet,
  setPage,
  resetFilters,
} = vacanciesSlice.actions;
export default vacanciesSlice.reducer;
