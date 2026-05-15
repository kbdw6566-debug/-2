const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_WHATSAPP_FROM;
const toNumber = process.env.OWNER_WHATSAPP_TO;

const client = require('twilio')(accountSid, authToken);
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post('/api/order', async (req, res) => {
  const { name, phone, playerId, paymentMethod, currency, pack, amount } = req.body;

  if (!name || !phone || !playerId || !paymentMethod || !currency || !pack || !amount) {
    return res.status(400).json({ success: false, message: 'الرجاء تعبئة جميع الحقول.' });
  }

  if (!accountSid || !authToken || !fromNumber || !toNumber) {
    return res.status(500).json({ success: false, message: 'لم يتم إعداد متغيرات بيئة WhatsApp بعد.' });
  }

  const body = `طلب جديد:\nالاسم: ${name}\nالهاتف: ${phone}\nآيدي اللاعب: ${playerId}\nطريقة الدفع: ${paymentMethod}\nالعملة: ${currency}\nالباقة: ${pack}\nالسعر: ${amount}`;

  try {
    await client.messages.create({
      from: `whatsapp:${fromNumber}`,
      to: `whatsapp:${toNumber}`,
      body,
    });

    return res.json({ success: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'فشل إرسال الطلب.' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
