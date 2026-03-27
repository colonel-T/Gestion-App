// src/pages/AdminDashboard.tsx
import React, { useEffect, useState } from 'react';
import { Box, Button, Typography, LinearProgress, Grid, Paper } from '@mui/material';
import axios from 'axios';

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  entryMode: string;
  paymentStatus: 'pending' | 'paid' | 'failed';
  files: Record<string, { name: string; url: string; progress: number }>;
}

const requiredDocs = [
  'Lettre de motivation',
  'Diplôme légalisé',
  'CNI / Carte de séjour',
  '2 photos 4x4',
  'Curriculum Vitae',
];

const AdminDashboard: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    // Initial fetch
    axios.get('/api/students/all').then(res => setStudents(res.data));

    // WebSocket setup for live updates
    const ws = new WebSocket('ws://localhost:5002/ws');

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'update_student') {
        setStudents(prev => prev.map(s => s.id === data.student.id ? data.student : s));
      }
    };

    return () => ws.close();
  }, []);

  const downloadPdf = async (student: Student) => {
    const res = await axios.get(`/api/students/${student.id}/download-pdf`, { responseType: 'blob' });
    const blob = new Blob([res.data], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Inscription_${student.firstName}_${student.lastName}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" mb={3}>Admin Dashboard - Students Overview</Typography>
      <Grid container spacing={2}>
        {students.map(student => (
          <Grid
            key={student.id}
            sx={{
              width: { xs: '100%', md: '50%' },
              ml: { md: 1 },
            }}
          >
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6">{student.firstName} {student.lastName}</Typography>
              <Typography>Email: {student.email}</Typography>
              <Typography>Country: {student.country}</Typography>
              <Typography>Entry Mode: {student.entryMode}</Typography>
              <Typography>
                Payment: {student.paymentStatus === 'paid' ? '✅ Paid' : student.paymentStatus === 'failed' ? '❌ Failed' : 'Pending'}
              </Typography>

              <Box mt={1}>
                <Typography fontWeight="bold">Documents:</Typography>
                {requiredDocs.map(doc => {
                  const file = student.files[doc];
                  return (
                    <Box key={doc} sx={{ mb: 1 }}>
                      <Typography>
                        {doc}: {file ? `✅ ${file.name}` : '❌ Missing'}
                      </Typography>
                      {file && file.progress < 100 && <LinearProgress variant="determinate" value={file.progress} />}
                      {file && file.progress === 100 && (
                        <Button size="small" onClick={() => window.open(file.url, '_blank')}>Preview</Button>
                      )}
                    </Box>
                  );
                })}
              </Box>

              <Button variant="contained" sx={{ mt: 2 }} onClick={() => downloadPdf(student)}>Download PDF</Button>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AdminDashboard;