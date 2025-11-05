import { useState, KeyboardEvent } from 'react';
import {
  Box,
  Stack,
  Text,
  TextInput,
  Select,
  Pill,
  Group,
} from '@mantine/core';
import { MapPin, Plus } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  setAreaFilter,
  addSkill,
  removeSkill,
  setPage,
  fetchVacancies,
} from '../store/vacanciesSlice';

export function VacancyFilters() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.vacancies.filters);
  const [skillInput, setSkillInput] = useState('');

  const handleAreaChange = (value: string | null) => {
    dispatch(setAreaFilter(value || ''));
    dispatch(setPage(0));
  };

  const handleAddSkill = () => {
    const trimmedSkill = skillInput.trim();
    if (trimmedSkill && !filters.skillSet.includes(trimmedSkill)) {
      dispatch(addSkill(trimmedSkill));
      setSkillInput('');
      dispatch(setPage(0));
    }
  };

  const handleRemoveSkill = (skill: string) => {
    dispatch(removeSkill(skill));
    dispatch(setPage(0));
  };

  const handleSkillInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleAddSkill();
    }
  };

  return (
    <Stack gap={20}>
      <Box
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #EAEBED',
          borderRadius: '12px',
          padding: '20px',
        }}
      >
        <Text size="sm" fw={700} c="#232134" mb={20}>
          Ключевые навыки
        </Text>

        <Stack gap={8}>
          <Group gap={8}>
            <TextInput
              placeholder="Добавить навык"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleSkillInputKeyDown}
              styles={{
                root: { flex: 1 },
                input: {
                  border: '1px solid #EAEBED',
                  borderRadius: '8px',
                  height: '32px',
                  fontSize: '14px',
                },
              }}
            />
            <Box
              onClick={handleAddSkill}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: '#5E96FC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <Plus size={16} color="white" />
            </Box>
          </Group>

          {filters.skillSet.length > 0 && (
            <Group gap={8} style={{ marginTop: '10px', flexWrap: 'wrap' }}>
              {filters.skillSet.map((skill) => (
                <Pill
                  key={skill}
                  size="md"
                  withRemoveButton
                  onRemove={() => handleRemoveSkill(skill)}
                >
                  {skill}
                </Pill>
              ))}
            </Group>
          )}
        </Stack>
      </Box>

      {/* <Box
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #EAEBED',
          borderRadius: '12px',
          padding: '20px',
        }}
      >
        <Select
          leftSection={<MapPin size={16} color="#ACADB9" />}
          placeholder="Все города"
          data={[
            { value: '', label: 'Все города' },
            { value: '1', label: 'Москва' },
            { value: '2', label: 'Санкт-Петербург' },
            // { value: '3', label: 'Екатеринбург' },
            // { value: '4', label: 'Новосибирск' },
            // { value: '88', label: 'Казань' },
          ]}
          value={filters.area}
          onChange={handleAreaChange}
          styles={{
            input: {
              border: '1px solid #EAEBED',
              borderRadius: '8px',
              height: '42px',
              color: '#232134',
            },
          }}
        />
      </Box> */}
    </Stack>
  );
}
