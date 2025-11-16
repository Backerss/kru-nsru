const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// ตั้งค่า EJS เป็น view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ใช้ static files
app.use(express.static(path.join(__dirname, 'public')));

// Route หน้าแรก
app.get('/', (req, res) => {
    res.render('index', {
        title: 'หน้าแรก - KRU NSRU',
        message: 'ยินดีต้อนรับสู่ระบบ KRU NSRU'
    });
});

// เริ่มต้น Server
app.listen(PORT, () => {
    console.log(`Server กำลังทำงานที่ http://localhost:${PORT}`);
});
