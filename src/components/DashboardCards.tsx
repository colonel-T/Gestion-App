import React from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';
import { School, People, Flight } from '@mui/icons-material';

interface CardData {
  title: string;
  content: string;
  icon: React.ReactNode;
  gradient: string;
}

const data: CardData[] = [
  { title: 'Students', content: '1,250 enrolled', icon: <People />, gradient: 'linear-gradient(135deg, #667eea, #764ba2)' },
  { title: 'Courses', content: '24 active courses', icon: <School />, gradient: 'linear-gradient(135deg, #f6d365, #fda085)' },
  { title: 'Flights', content: '12 upcoming flights', icon: <Flight />, gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)' },
  { title: 'Revenue', content: '$24,000 this month', icon: <People />, gradient: 'linear-gradient(135deg, #fa709a, #fee140)' },
  { title: 'Feedback', content: '89 reviews', icon: <School />, gradient: 'linear-gradient(135deg, #30cfd0, #330867)' },
  { title: 'Support', content: '15 open tickets', icon: <Flight />, gradient: 'linear-gradient(135deg, #ff9a9e, #fad0c4)' },
];

export default function Dashboard() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        p: 3,
        background: 'linear-gradient(-45deg, #667eea, #764ba2, #43e97b, #f6d365)',
        backgroundSize: '400% 400%',
        animation: 'gradientBG 15s ease infinite',
      }}
    >
      <Box
        display="flex"
        flexWrap="wrap"
        gap={3}
        justifyContent="center"
      >
        {data.map((item, index) => (
          <Box
            key={index}
            flex={{ xs: '100%', sm: '48%', md: '32%' }}
            sx={{
              opacity: 0,
              transform: 'translateY(20px)',
              animation: `fadeSlideIn 0.6s forwards`,
              animationDelay: `${index * 0.2}s`,
            }}
          >
            <Card
              sx={{
                borderRadius: 3,
                color: '#fff',
                background: item.gradient,
                backdropFilter: 'blur(10px)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                transition: '0.3s',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
                },
              }}
            >
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ fontSize: 40 }}>{item.icon}</Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2">{item.content}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      <style>
        {`
          @keyframes gradientBG {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          @keyframes fadeSlideIn {
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </Box>
  );
}