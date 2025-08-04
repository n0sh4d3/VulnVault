const express = require('express');
const app = express();

app.use(express.json());

app.use(express.static('.'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.get('/submissions', (req, res) => {
    res.sendFile(__dirname + '/submissions.html');
});

app.get('/reports', (req, res) => {
    res.sendFile(__dirname + '/reports.html');
});

app.get('/payouts', (req, res) => {
    res.sendFile(__dirname + '/payouts.html');
});

app.get('/communications', (req, res) => {
    res.sendFile(__dirname + '/communications.html');
});

app.post('/process', (req, res) => {
    const name = req.body.name;
    const email = req.body.email;

    console.log(`Server var name:  ${name} rizz!`);
    console.log(`Server var email: ${email} rizz!`);

    
    res.json({
        status: 'success',
        message: message
    });
})

const port = 3000;
app.listen(port, () => {
    console.log(`Bug Bounty Tracker server started on port ${port}`);
});
