import { Container, Title, Text, Button, Group } from '@mantine/core';
import { useNavigate } from 'react-router-dom';

export function ErrorPage() {
  const navigate = useNavigate();

  return (
    <Container size="md" style={{ textAlign: 'center', paddingTop: 100 }}>
      <Title order={1} size={28} fw={700} c="#232134" mb={16}>
        Упс! Такой страницы не существует
      </Title>
      <Text size="md" c="#ACADB9" mb={24}>
        Давайте перейдём к началу.
      </Text>
      <Group justify="center">
        <Button
          onClick={() => navigate('/')}
          styles={{
            root: {
              backgroundColor: '#5E96FC',
              borderRadius: '8px',
              height: '40px',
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
          На главную
        </Button>
      </Group>
    </Container>
  );
}