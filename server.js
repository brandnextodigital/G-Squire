import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

app.post('/send-email', (req, res) => {
  const { fullName, email, mobile, project, formType, notes } = req.body;
  console.log(`[Lead Received] ${project} - Name: ${fullName}, Mobile: ${mobile}, Email: ${email || 'N/A'}`);
  return res.json({ success: true, message: 'Lead captured successfully' });
});

app.listen(port, () => {
  console.log(`G Square API Server running on port ${port}`);
});
