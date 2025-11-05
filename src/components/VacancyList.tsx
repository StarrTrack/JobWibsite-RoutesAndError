import { useEffect } from 'react';
import { useSearchParams, useLocation, useNavigate } from 'react-router-dom';
import {
  Container,
  Title,
  Stack,
  Loader,
  Center,
  Text,
  Pagination,
  Grid,
  Box,
  Group,
  Button,
  TextInput,
  Divider,
  Tabs,
} from '@mantine/core';
import { Search } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  fetchVacancies,
  setPage,
  setTextFilter,
  setAreaFilter,
  setSkillSet,
} from '../store/vacanciesSlice';
import { VacancyCard } from './VacancyCard';
import { VacancyFilters } from './VacancyFilters';

interface VacancyListProps {
  city?: string;
}

export function VacancyList({ city }: VacancyListProps) {
  const dispatch = useAppDispatch();
  const { data, filters, loading, error } = useAppSelector(
    (state) => state.vacancies
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const text = searchParams.get('text') || '';
    const area = searchParams.get('area') || '';
    const skillsParam = searchParams.get('skills');
    const skills = skillsParam
      ? skillsParam.split(',').filter((skill) => skill.trim() !== '')
      : [];
    const page = parseInt(searchParams.get('page') || '1') - 1;

    console.log('Initial URL Params:', { text, area, skills, page });

    if (text !== filters.text) {
      dispatch(setTextFilter(text));
    }
    if (area !== filters.area) {
      dispatch(setAreaFilter(area));
    }

    if (skills.length > 0) {
      dispatch(setSkillSet(skills));
    } else {
      dispatch(setSkillSet(filters.skillSet));
    }
    if (page !== filters.page) {
      dispatch(setPage(page));
    }
  }, []);

  useEffect(() => {
    const currentArea = getAreaFromPath(location.pathname);
    if (currentArea !== filters.area) {
      dispatch(setAreaFilter(currentArea));
    }
  }, [location.pathname, dispatch]);

  useEffect(() => {
    const params: Record<string, string> = {};

    if (filters.text) {
      params.text = filters.text;
    }
    if (filters.area) {
      params.area = filters.area;
    }
    if (filters.skillSet.length > 0) {
      params.skills = filters.skillSet.join(',');
    }
    if (filters.page > 0) {
      params.page = (filters.page + 1).toString();
    }

    console.log('Syncing to URL params:', params);
    setSearchParams(params, { replace: true });
  }, [filters, setSearchParams]);

  useEffect(() => {
    console.log('Fetching vacancies with filters:', filters);
    dispatch(fetchVacancies(filters));
  }, [
    dispatch,
    filters.area,
    filters.page,
    filters.text,
    JSON.stringify(filters.skillSet),
  ]);

  const getAreaFromPath = (path: string) => {
    if (path.includes('/petersburg')) return '2';
    if (path.includes('/moscow')) return '1';
    return '';
  };

  const getActiveTab = () => {
    if (location.pathname.includes('/petersburg')) return 'petersburg';
    if (location.pathname.includes('/moscow')) return 'moscow';
    return 'all';
  };

  const handleTabChange = (value: string | null) => {
    if (value === 'moscow') {
      navigate('/vacancies/moscow');
    } else if (value === 'petersburg') {
      navigate('/vacancies/petersburg');
    } else {
      navigate('/vacancies');
    }
  };

  const handlePageChange = (page: number) => {
    dispatch(setPage(page - 1));
  };

  const handleSearch = () => {
    dispatch(fetchVacancies({ ...filters, page: 0 }));
  };

  return (
    <Box
      style={{ backgroundColor: '#F7F8FA', minHeight: 'calc(100vh - 68px)' }}
    >
      <Container size="xl" py={40}>
        <Group justify="space-between" align="flex-end" mb={32}>
          <Box>
            <Title order={1} size={28} fw={700} c="#232134" mb={8}>
              Список вакансий
            </Title>
            <Text size="md" c="#ACADB9">
              по профессии Frontend-разработчик
            </Text>
          </Box>

          <Group gap={8} style={{ width: 'auto' }}>
            <TextInput
              placeholder="Должность или название компании"
              leftSection={<Search size={16} color="#ACADB9" />}
              value={filters.text}
              onChange={(e) => dispatch(setTextFilter(e.target.value))}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              styles={{
                root: { width: 400 },
                input: {
                  border: '1px solid #EAEBED',
                  borderRadius: '8px',
                  height: '42px',
                  backgroundColor: '#FFFFFF',
                },
              }}
            />
            <Button
              onClick={handleSearch}
              style={{
                backgroundColor: '#5E96FC',
                borderRadius: '8px',
                height: '42px',
                paddingLeft: '24px',
                paddingRight: '24px',
              }}
            >
              Найти
            </Button>
          </Group>
        </Group>

        <Divider my="md" />

        <Grid gutter={28}>
          <Grid.Col span={3}>
            <VacancyFilters />
          </Grid.Col>
          <Grid.Col span={9}>
            {loading ? (
              <Center h={400}>
                <Loader color="blue" size="lg" />
              </Center>
            ) : error ? (
              <Center h={400}>
                <Text c="red">{error}</Text>
              </Center>
            ) : (
              <>
                <Tabs value={getActiveTab()} onChange={handleTabChange} mb="md">
                  <Tabs.List>
                    <Tabs.Tab value="all">Все города</Tabs.Tab>
                    <Tabs.Tab value="moscow">Москва</Tabs.Tab>
                    <Tabs.Tab value="petersburg">Санкт-Петербург</Tabs.Tab>
                  </Tabs.List>
                </Tabs>
                <Stack gap={16}>
                  {data?.items.map((vacancy) => (
                    <VacancyCard key={vacancy.id} vacancy={vacancy} />
                  ))}
                </Stack>

                {data && data.pages > 1 && (
                  <Center mt={40}>
                    <Pagination
                      total={data.pages}
                      value={filters.page + 1}
                      onChange={handlePageChange}
                      color="blue"
                    />
                  </Center>
                )}
              </>
            )}
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
