import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
const port = 5000;
const SALESFORCE_ENDPOINT = 'https://gsquaregroup.my.salesforce-sites.com/services/apexrest/LeadGenerate';

app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));

app.post('/send-email', async (req, res) => {
  const { fullName, email, mobile, project, salesforcePayload } = req.body;
  console.log(`[Lead Received] ${project} - Name: ${fullName}, Mobile: ${mobile}, Email: ${email || 'N/A'}`);

  if (salesforcePayload) {
    try {
      const sfRes = await fetch(SALESFORCE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(salesforcePayload)
      });
      const sfText = await sfRes.text();
      console.log(`[Salesforce Sync] Status: ${sfRes.status}`, sfText);
    } catch (err) {
      console.error('[Salesforce Sync Error]', err.message);
    }
  }

  return res.json({ success: true, message: 'Lead captured successfully' });
});

app.listen(port, () => {
  console.log(`G Square API Server running on port ${port}`);
});
