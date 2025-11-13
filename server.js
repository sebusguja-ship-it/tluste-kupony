const express = require('express');
const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch');

const app = express();
app.use(express.json());
const DATA_FILE = path.join(__dirname, 'coupons.json');
const CONFIG_FILE = path.join(__dirname, 'config.json');

function loadCoupons(){
  if(!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, JSON.stringify([]));
  return JSON.parse(fs.readFileSync(DATA_FILE));
}
function saveCoupons(list){ fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2)); }

app.get('/coupons', (req, res) => {
  const list = loadCoupons();
  res.json(list);
});

app.post('/add-coupon', async (req, res) => {
  const { title, tag='public', expires } = req.body;
  if(!title) return res.status(400).json({ error: 'title required' });
  const list = loadCoupons();
  const id = Date.now();
  const item = { id, title, tag, expires: expires || null, createdAt: new Date().toISOString() };
  list.unshift(item);
  saveCoupons(list);

  if(fs.existsSync(CONFIG_FILE)){
    const cfg = JSON.parse(fs.readFileSync(CONFIG_FILE));
    if(cfg.webhookUrl){
      try{
        await fetch(cfg.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ content: `Nowy kupon: **${item.title}** (${item.tag}) — ważny do: ${item.expires || 'brak'}` })
        });
      }catch(e){
        console.error('Webhook error', e);
      }
    }
  }

  res.json({ ok: true, item });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server running on port', PORT));
