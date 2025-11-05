import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Text,
  Group,
  Badge,
  Button,
  Stack,
  Loader,
  Center,
  Divider,
} from '@mantine/core';
import { MapPin, ArrowLeft } from 'lucide-react';
import { Vacancy } from '../types/vacancy';

interface VacancyDetail extends Vacancy {
  snippet: {
    requirement?: string;
    responsibility?: string;
  };
  description: string;
  key_skills: Array<{ name: string }>;
}

export function VacancyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vacancy, setVacancy] = useState<VacancyDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchVacancy = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://api.hh.ru/vacancies/${id}`);

        if (!response.ok) {
          throw new Error('Failed to fetch vacancy');
        }

        const data: VacancyDetail = await response.json();
        setVacancy(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchVacancy();
  }, [id]);

  const handleBack = () => {
    navigate(-1);
  };

  const formatSalary = () => {
    if (!vacancy?.salary) return 'Зарплата не указана';

    const { from, to, currency } = vacancy.salary;
    const currencySymbol = currency === 'RUR' ? '₽' : currency;

    if (from && to) {
      return `${from.toLocaleString('ru-RU')} – ${to.toLocaleString(
        'ru-RU'
      )} ${currencySymbol}`;
    } else if (from) {
      return `от ${from.toLocaleString('ru-RU')} ${currencySymbol}`;
    } else if (to) {
      return `до ${to.toLocaleString('ru-RU')} ${currencySymbol}`;
    }

    return 'Зарплата не указана';
  };

  const getScheduleBadge = () => {
    if (!vacancy) return '';
    const scheduleId = vacancy.schedule.id;
    if (scheduleId === 'remote') return 'Удалённая работа';
    if (scheduleId === 'fullDay') return 'Полный день';
    if (scheduleId === 'flexible') return 'Гибкий график';
    return vacancy.schedule.name;
  };

  if (loading) {
    return (
      <Center h={400}>
        <Loader color="blue" size="lg" />
      </Center>
    );
  }

  if (error) {
    return (
      <Center h={400}>
        <Text c="red">{error}</Text>
      </Center>
    );
  }

  if (!vacancy) {
    return (
      <Center h={400}>
        <Text>Вакансия не найдена</Text>
      </Center>
    );
  }

  return (
    <Box style={{ backgroundColor: '#F7F8FA', minHeight: '100vh' }}>
      <Container size="xl" py={40}>
        <Button
          variant="subtle"
          leftSection={<ArrowLeft size={16} />}
          onClick={handleBack}
          styles={{
            root: {
              color: '#ACADB9',
              padding: 0,
              marginBottom: 20,
              '&:hover': {
                backgroundColor: 'transparent',
                color: '#5E96FC',
              },
            },
          }}
        >
          Назад к результатам поиска
        </Button>

        <Box
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #EAEBED',
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '20px',
          }}
        >
          <Stack gap={24}>
            <Group justify="space-between" align="flex-start">
              <Stack gap={16} style={{ flex: 1 }}>
                <Text
                  size="xl"
                  fw={700}
                  c="#232134"
                  style={{ fontSize: '28px', lineHeight: '34px' }}
                >
                  {vacancy.name}
                </Text>

                <Group gap={12} align="center">
                  <Text
                    size="lg"
                    fw={600}
                    c="#232134"
                    style={{ fontSize: '20px' }}
                  >
                    {formatSalary()}
                  </Text>
                  <Text size="md" c="#ACADB9" style={{ fontSize: '16px' }}>
                    {vacancy.experience.name}
                  </Text>
                </Group>

                <Group gap={8} align="center">
                  <Badge
                    variant="light"
                    styles={{
                      root: {
                        backgroundColor: '#DEECFF',
                        color: '#3B7CD3',
                        fontSize: '14px',
                        fontWeight: 500,
                        padding: '8px 12px',
                        height: 'auto',
                      },
                    }}
                  >
                    {getScheduleBadge()}
                  </Badge>
                  <Group gap={4}>
                    <MapPin size={16} color="#ACADB9" />
                    <Text size="md" c="#232134">
                      {vacancy.area.name}
                    </Text>
                  </Group>
                </Group>
              </Stack>

              <Button
                component="a"
                href={vacancy.alternate_url}
                target="_blank"
                rel="noopener noreferrer"
                styles={{
                  root: {
                    backgroundColor: '#5E96FC',
                    borderRadius: '8px',
                    height: '48px',
                    fontSize: '14px',
                    fontWeight: 500,
                    paddingLeft: '24px',
                    paddingRight: '24px',
                    '&:hover': {
                      backgroundColor: '#3B7BD9',
                    },
                  },
                }}
              >
                Откликнуться
              </Button>
            </Group>

            <Stack gap={20}>
              {vacancy.snippet?.requirement && (
                <div>
                  <Text
                    fw={600}
                    c="#232134"
                    mb={12}
                    style={{ fontSize: '20px' }}
                  >
                    Требования
                  </Text>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: vacancy.snippet.requirement,
                    }}
                    style={{
                      fontSize: '16px',
                      lineHeight: '22px',
                      color: '#232134',
                    }}
                  />
                </div>
              )}

              {vacancy.snippet?.responsibility && (
                <div>
                  <Text
                    fw={600}
                    c="#232134"
                    mb={12}
                    style={{ fontSize: '20px' }}
                  >
                    Обязанности
                  </Text>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: vacancy.snippet.responsibility,
                    }}
                    style={{
                      fontSize: '16px',
                      lineHeight: '22px',
                      color: '#232134',
                    }}
                  />
                </div>
              )}

              {vacancy.description && (
                <div>
                  <Text
                    fw={600}
                    c="#232134"
                    mb={12}
                    style={{ fontSize: '20px' }}
                  >
                    Описание
                  </Text>
                  <div
                    dangerouslySetInnerHTML={{ __html: vacancy.description }}
                    style={{
                      fontSize: '16px',
                      lineHeight: '22px',
                      color: '#232134',
                    }}
                  />
                </div>
              )}
            </Stack>
          </Stack>
        </Box>

        {vacancy.key_skills && vacancy.key_skills.length > 0 && (
          <Box
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #EAEBED',
              borderRadius: '12px',
              padding: '24px',
            }}
          >
            <Text fw={600} c="#232134" mb={16} style={{ fontSize: '20px' }}>
              Ключевые навыки
            </Text>
            <Group gap={8}>
              {vacancy.key_skills.map((skill, index) => (
                <Badge
                  key={index}
                  variant="light"
                  styles={{
                    root: {
                      backgroundColor: '#DEECFF',
                      color: '#3B7CD3',
                      fontSize: '14px',
                      fontWeight: 500,
                      padding: '8px 12px',
                      height: 'auto',
                    },
                  }}
                >
                  {skill.name}
                </Badge>
              ))}
            </Group>
          </Box>
        )}
      </Container>
    </Box>
  );
}
