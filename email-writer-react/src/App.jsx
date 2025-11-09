import { useState } from 'react';
import {
  Box,
  TextField,
  Typography,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Button,
  CircularProgress,
} from '@mui/material';
import axios from 'axios';
function App() {
  const[emailContent, setEmailContent] = useState('');
  const[tone, setTone] = useState('');
  const[generatedReply, setGeneratedReply] = useState('');
  const[loading, setLoading] = useState(false);
  const[error, setError] = useState('');

  const handleSubmit = async() => {
     setLoading(true);
     setError('');
     try{
      const response = await axios.post("http://localhost:8080/api/email/generate", {
        emailContent,
        tone
      });
      setGeneratedReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data))
     }catch(error){
      setError('Failed to generate email reply. Please try again');
      console.error(error);
     }finally{
      setLoading(false);
     }
  };
 return (
    <Container maxWidth="lg" sx={{py:4 }}> 
     <Typography variant='h3' component="h1" gutterBottom align="center" >
      Email Reply Generator
     </Typography>

     <Box sx={{mx: 4 ,display: 'flex',justifyContent: 'center', width: '100%',  flexDirection: 'column', 
    alignItems: 'center', }}
    
     >
      <TextField
       fullWidth 
       multiline 
       rows={10} 
       variant='outlined'
       label="original Email content"
       value={emailContent || ''}
       onChange={(e)=> setEmailContent(e.target.value)} 
       sx={{mb:3 ,width: '90%'}}/>
        
      <FormControl fullWidth sx={{ mb : 3, width: '90%' }}>
        <InputLabel>Tone (Optional)</InputLabel>
        <Select
         value = {tone || ' '}
           label = {"Tone (Optional)"}
           onChange = {(e) => setTone(e.target.value)}
        >
          
           <MenuItem value="">None</MenuItem>
           <MenuItem value="professional">Professional</MenuItem>
           <MenuItem value="casual">Casual</MenuItem>
           <MenuItem value="frendly">Frendly</MenuItem>

        </Select>
      </FormControl>

      <Button
        variant='contained'
        onClick={handleSubmit}
        disabled={!emailContent || loading}
        sx={{mb:3 ,width: '90%'}}
      >
       
        {loading ? <CircularProgress size={24}/> : "Generate Reply"}
      </Button>
     </Box>

     {error && (
       <Typography color='error' align="center" sx={{ mb: 3}} >
      {error}
     </Typography>
     )}

    {generatedReply && (
      <Box sx={{ mt: 3}}>
        <Typography variant='h6' gutterBottom>
          Generated Reply:
        </Typography>

        <TextField
         fullWidth
         multiline
         rows={10}
         variant='outlined'
         value={generatedReply || ''}
         inputProps={{ readOnly:true}}   />

         <Button
           variant='outlined'
           sx={{mt:2}}
           onClick={()=> navigator.clipboard.writeText(generatedReply)}>
            Copy to Clipboard
           </Button>
       
        
     
      </Box>
    )}

    </Container>
  )
}

export default App
