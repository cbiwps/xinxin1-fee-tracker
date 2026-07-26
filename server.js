const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_KEY = process.env.ADMIN_KEY || 'admin123';
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(express.json({ limit: '5mb' }));
app.use(express.static(path.join(__dirname, 'public')));

function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    }
  } catch(e) {}
  return getDefaultData();
}

function saveData(d) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(d, null, 2), 'utf-8');
}

function getDefaultData() {
  return {
    records: [
      {id:'1',name:'谭可歆',amount:2300,paid:false,paidAt:null,note:''},
      {id:'2',name:'黄俊程',amount:1600,paid:false,paidAt:null,note:''},
      {id:'3',name:'张雨桐',amount:1600,paid:true,paidAt:'2026-07-26',note:'已缴费'},
      {id:'4',name:'杨抒晗',amount:2300,paid:false,paidAt:null,note:''},
      {id:'5',name:'谢梓灵',amount:1500,paid:false,paidAt:null,note:''},
      {id:'6',name:'谢江宏',amount:1600,paid:false,paidAt:null,note:''},
      {id:'7',name:'杨意萱',amount:2300,paid:false,paidAt:null,note:''},
      {id:'8',name:'覃欣芮',amount:1300,paid:false,paidAt:null,note:''},
      {id:'9',name:'潘佳年',amount:2500,paid:false,paidAt:null,note:''},
      {id:'10',name:'杨馨菀',amount:2850,paid:false,paidAt:null,note:''},
      {id:'11',name:'谢亦可',amount:1000,paid:false,paidAt:null,note:''},
      {id:'12',name:'张嘉鑫',amount:700,paid:false,paidAt:null,note:''},
      {id:'13',name:'闫景程',amount:2700,paid:false,paidAt:null,note:''},
      {id:'14',name:'谢予阳',amount:1000,paid:false,paidAt:null,note:''},
      {id:'15',name:'吉思远',amount:1200,paid:false,paidAt:null,note:''},
      {id:'16',name:'邓深涵',amount:2300,paid:false,paidAt:null,note:''},
      {id:'17',name:'邓宇阳',amount:2700,paid:false,paidAt:null,note:''},
      {id:'18',name:'张雨宸',amount:2700,paid:false,paidAt:null,note:''},
      {id:'19',name:'潘佳亦',amount:2600,paid:false,paidAt:null,note:''},
      {id:'20',name:'冯雪然',amount:1600,paid:false,paidAt:null,note:''},
      {id:'21',name:'谢诗琪',amount:1600,paid:false,paidAt:null,note:''}
    ],
    paymentLog: [{name:'张雨桐',amount:1600,paidAt:'2026-07-26',operator:'系统录入'}]
  };
}

if (!fs.existsSync(DATA_FILE)) {
  saveData(getDefaultData());
  console.log('已创建初始数据: 21人, 总欠费 39950元');
}

app.get('/api/data', (req, res) => res.json(loadData()));

app.post('/api/verify', (req, res) => {
  if (req.body.password === ADMIN_KEY) res.json({ok:true});
  else res.status(401).json({error:'密码错误'});
});

app.post('/api/save', (req, res) => {
  const d = req.body;
  if (!d || !d.records || !d.paymentLog) return res.status(400).json({error:'格式错误'});
  saveData(d);
  res.json({ok:true});
});

app.post('/api/reset', (req, res) => {
  saveData(getDefaultData());
  res.json({ok:true});
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('新新幼儿园欠费追踪已启动');
  console.log('http://localhost:' + PORT);
});
