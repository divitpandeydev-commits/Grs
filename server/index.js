const express = require('express')
const dotenv = require('dotenv')
const path = require('path')

dotenv.config({ path: path.join(__dirname, '.env') });

const mongoDB = require('./config/db')
const cors = require('cors')

const app = express()

const PORT = process.env.PORT || 5000

app.use(express.json())
app.use(cors())

mongoDB();

// =======================
// API Routes
// =======================

app.use('/api/admin', require('./routes/adminRoute'))
app.use('/api/college', require('./routes/collegeRoute'))
app.use('/api/session', require('./routes/sessionRoute'))
app.use('/api/complainttype', require('./routes/complainttypeRoute'))
app.use('/api/user', require('./routes/userRoute'))

// NEW
app.use('/api/complaint', require('./routes/complaintRoute'))
app.use("/api/forum", require("./routes/forumRoute"));

// =======================
// Server
// =======================

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
