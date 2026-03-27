// src/pages/InscriptionPage.tsx
import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Grid,
  TextField,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  LinearProgress,
  Fade,
} from '@mui/material';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import Footer from '../components/Footer';
import HomeHeader from '../components/HomeHeader';
import UploadFileIcon from '@mui/icons-material/UploadFile';

interface UploadedFile {
  name: string;
  url: string;
}

const baseFee = 100;

const requiredDocs = [
  'Lettre de motivation',
  'Diplôme légalisé',
  'CNI / Carte de séjour',
  '2 photos 4x4',
  'Curriculum Vitae',
];

const InscriptionPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [studentInfo, setStudentInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: 'Cameroon',
    entryMode: 'dossier',
  });
  const [files, setFiles] = useState<Record<string, UploadedFile>>({});
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});
  const [fee, setFee] = useState(baseFee);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'paid' | 'failed'>('pending');
  const [pdfReady, setPdfReady] = useState(false);

  useEffect(() => {
    setFee(studentInfo.country.toLowerCase() !== 'cameroon' ? baseFee * 1.5 : baseFee);
  }, [studentInfo.country]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStudentInfo({ ...studentInfo, [e.target.name]: e.target.value });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, docType: string) => {
    if (!e.target.files) return;
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await axios.post(
        'http://localhost:5002/api/documents/upload',
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
          onUploadProgress: (progressEvent) => {
            if (progressEvent.total) {
              const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
              setUploadProgress((prev) => ({ ...prev, [docType]: percent }));
            }
          },
        }
      );
      setFiles((prev) => ({ ...prev, [docType]: { name: file.name, url: res.data.url } }));
    } catch (err) {
      console.error(err);
      alert(`Upload failed for ${docType}`);
    }
  };

  const handleDelete = (doc: string) => {
    const newFiles = { ...files };
    delete newFiles[doc];
    setFiles(newFiles);
    const newProgress = { ...uploadProgress };
    delete newProgress[doc];
    setUploadProgress(newProgress);
  };

  const DocumentUpload = ({ doc }: { doc: string }) => {
    const uploaded = files[doc];
    const progress = uploadProgress[doc] || 0;

    const { getRootProps, getInputProps } = useDropzone({
      onDrop: (acceptedFiles) => {
        const fakeEvent = { target: { files: acceptedFiles } } as unknown as React.ChangeEvent<HTMLInputElement>;
        handleFileUpload(fakeEvent, doc);
      },
      accept: { 'application/pdf': [] },
      multiple: false,
    });

    return (
      <Box
        {...getRootProps()}
        sx={{
          border: '2px dashed #1976d2',
          borderRadius: 2,
          p: 2,
          mb: 2,
          textAlign: 'center',
          backgroundColor: uploaded ? '#e8f5e9' : '#f3f6f9',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&:hover': { backgroundColor: '#e3f2fd' },
        }}
      >
        <input {...getInputProps()} />
        <UploadFileIcon fontSize="large" sx={{ mb: 1 }} />
        <Typography fontWeight="bold">{doc}</Typography>

        {!uploaded && <Typography variant="body2">Drag & drop or click to upload PDF</Typography>}

        {progress > 0 && progress < 100 && (
          <LinearProgress variant="determinate" value={progress} sx={{ mt: 1 }} />
        )}

        {uploaded && (
          <Fade in={!!uploaded}>
            <Box mt={1}>
              <Typography color="green">✅ {uploaded.name}</Typography>
              <Button size="small" onClick={(e) => { e.stopPropagation(); window.open(uploaded.url, '_blank'); }}>Preview</Button>
              <Button size="small" color="error" onClick={(e) => { e.stopPropagation(); handleDelete(doc); }}>Delete</Button>
            </Box>
          </Fade>
        )}
      </Box>
    );
  };

  const allDocsUploaded = requiredDocs.every((doc) => files[doc]);
  const totalProgress = requiredDocs.reduce((sum, doc) => sum + (uploadProgress[doc] || 0), 0) / requiredDocs.length;

  const handlePayment = async () => {
    const res = await axios.post('/api/payments/initiate', { studentId: 'temp', amount: fee });
    if (res.data.status === 'success') { setPaymentStatus('paid'); setStep(5); setPdfReady(true); }
    else { setPaymentStatus('failed'); alert('Payment failed'); }
  };

  const handlePdfDownload = async () => {
    const res = await axios.get(`/api/students/download-pdf`, { responseType: 'blob' });
    const blob = new Blob([res.data], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Inscription_${studentInfo.firstName}_${studentInfo.lastName}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <Fade in={step === 1}>
            <Box sx={{ maxWidth: 900, mx: 'auto', mt: 10, p: 2 }}>
              <Typography variant="h6">Step 1: Personal Info</Typography>
              <Grid container spacing={2} mt={1}>
                {['firstName', 'lastName', 'email', 'phone', 'country'].map((field) => (
                  <Grid key={field} sx={{ width: { xs: '100%', md: '45%' }, position: 'relative' }}>
                    <TextField label={field.charAt(0).toUpperCase() + field.slice(1)} name={field} fullWidth onChange={handleChange} />
                  </Grid>
                ))}
                <Grid sx={{ width: { xs: '100%', md: '45%' } }}>
                  <FormControl>
                    <FormLabel>Entry Mode</FormLabel>
                    <RadioGroup row name="entryMode" onChange={handleChange}>
                      <FormControlLabel value="dossier" control={<Radio />} label="Dossier" />
                      <FormControlLabel value="concours" control={<Radio />} label="Concours" />
                    </RadioGroup>
                  </FormControl>
                </Grid>
              </Grid>
              <Button sx={{ mt: 2 }} variant="contained" onClick={() => setStep(2)}>Next</Button>
            </Box>
          </Fade>
        );
      case 2:
        return (
          <Fade in={step === 2}>
            <Box sx={{ maxWidth: 900, mx: 'auto', mt: 10, p: 2 }}>
              <Typography variant="h6">Step 2: Upload Documents</Typography>
              <LinearProgress variant="determinate" value={totalProgress} sx={{ mb: 2 }} />
              {requiredDocs.map((doc) => <DocumentUpload key={doc} doc={doc} />)}
              <Button sx={{ mt: 2 }} variant="contained" disabled={!allDocsUploaded} onClick={() => setStep(3)}>Next</Button>
            </Box>
          </Fade>
        );
      case 3:
        return (
          <Fade in={step === 3}>
            <Box sx={{ maxWidth: 900, mx: 'auto', mt: 10, p: 2 }}>
              <Typography variant="h6">Step 3: Payment</Typography>
              <Typography>Total Fee: {fee} USD</Typography>
              <Button variant="contained" onClick={handlePayment}>Pay Online</Button>
            </Box>
          </Fade>
        );
      case 5:
        return (
          <Fade in={step === 5}>
            <Box sx={{ maxWidth: 900, mx: 'auto', mt: 10, p: 2, textAlign: 'center' }}>
              <Typography variant="h6" gutterBottom>Inscription Complete</Typography>
              {pdfReady && <Button variant="contained" onClick={handlePdfDownload} size="large">Download Your PDF</Button>}
            </Box>
          </Fade>
        );
      default: return null;
    }
  };

  return (
    <>
      <HomeHeader />
      {renderStepContent()}
      <Footer />
    </>
  );
};

export default InscriptionPage;