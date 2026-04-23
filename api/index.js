const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

// ========== In-memory database (simulates SQLite for Vercel serverless) ==========
let DB = {
  children: [
    { id:1, name:'张小朵', class:'小班A', gender:'女', age:'3岁2月', avatar:'👧', disc:'I', attention:25, traits:['活泼','善于表达','爱社交'], intel:{lang:4,social:5,music:3,sport:3,space:3,self:3,nature:2,math:3}, emotions:['😊','😊','😢','😊','☺️','😊','😊'] },
    { id:2, name:'王明轩', class:'小班A', gender:'男', age:'3岁5月', avatar:'👦', disc:'D', attention:20, traits:['果断','喜欢领导','精力充沛'], intel:{lang:3,social:4,music:2,sport:4,space:5,self:3,nature:2,math:4}, emotions:['😊','😠','😊','😊','😊','😊','😐'] },
    { id:3, name:'李思琪', class:'小班A', gender:'女', age:'3岁1月', avatar:'👧', disc:'S', attention:28, traits:['温和','耐心','善于倾听'], intel:{lang:4,social:4,music:5,sport:2,space:3,self:4,nature:3,math:2}, emotions:['😊','😊','😊','😠','😊','😊','😊'] },
    { id:4, name:'刘一诺', class:'小班A', gender:'男', age:'3岁8月', avatar:'👦', disc:'C', attention:30, traits:['细心','认真','喜欢秩序'], intel:{lang:3,social:2,music:2,sport:2,space:4,self:5,nature:4,math:5}, emotions:['😔','😔','😐','😊','😔','😐','😔'] },
    { id:5, name:'陈雨萱', class:'小班A', gender:'女', age:'3岁4月', avatar:'👧', disc:'I', attention:18, traits:['热情','爱笑','敏感'], intel:{lang:5,social:4,music:4,sport:3,space:2,self:2,nature:3,math:2}, emotions:['😊','😊','😰','😰','😐','😊','😊'] },
    { id:6, name:'赵子豪', class:'小班A', gender:'男', age:'3岁6月', avatar:'👦', disc:'D', attention:22, traits:['勇敢','好动','爱探索'], intel:{lang:2,social:3,music:2,sport:5,space:4,self:3,nature:4,math:3}, emotions:['😊','😊','😊','😊','😊','😊','😊'] },
    { id:7, name:'周子墨', class:'乳儿班', gender:'男', age:'10月', avatar:'👶', disc:'S', attention:8, traits:['安静','好奇'], intel:{lang:1,social:2,music:2,sport:1,space:2,self:1,nature:2,math:1}, emotions:['😢','😢','😢','👶','😊','😢','😢'] },
    { id:8, name:'林小雨', class:'小班A', gender:'女', age:'3岁3月', avatar:'👧', disc:'S', attention:26, traits:['专注','安静','爱画画'], intel:{lang:3,social:3,music:3,sport:2,space:4,self:4,nature:3,math:3}, emotions:['😊','😊','😊','😊','😊','😊','😊'] },
    { id:9, name:'孙浩然', class:'小班B', gender:'男', age:'3岁7月', avatar:'👦', disc:'I', attention:19, traits:['幽默','爱说话','友善'], intel:{lang:4,social:5,music:3,sport:3,space:3,self:2,nature:2,math:3}, emotions:['😊','😊','😊','😐','😊','😊','😊'] },
    { id:10, name:'杨思远', class:'小班B', gender:'男', age:'4岁0月', avatar:'👦', disc:'C', attention:32, traits:['认真','好奇','爱问为什么'], intel:{lang:3,social:3,music:2,sport:3,space:4,self:3,nature:5,math:4}, emotions:['😊','😊','😊','😊','😊','😊','😊'] },
    { id:11, name:'吴欣怡', class:'小班B', gender:'女', age:'3岁9月', avatar:'👧', disc:'I', attention:21, traits:['爱笑','爱唱歌','乐于助人'], intel:{lang:4,social:4,music:5,sport:3,space:2,self:3,nature:3,math:2}, emotions:['😊','☺️','😊','😊','😊','😊','😊'] },
    { id:12, name:'黄子涵', class:'小班B', gender:'男', age:'4岁1月', avatar:'👦', disc:'D', attention:24, traits:['自信','爱运动','喜欢竞争'], intel:{lang:2,social:3,music:2,sport:5,space:3,self:3,nature:3,math:4}, emotions:['😊','😊','😊','😊','😊','😊','😊'] },
    { id:13, name:'马一鸣', class:'中班A', gender:'男', age:'4岁8月', avatar:'👦', disc:'C', attention:35, traits:['专注','爱科学实验','观察力强'], intel:{lang:3,social:2,music:2,sport:2,space:5,self:3,nature:5,math:5}, emotions:['😊','😊','😊','😊','😊','😊','😊'] },
    { id:14, name:'朱芷晴', class:'中班A', gender:'女', age:'4岁6月', avatar:'👧', disc:'S', attention:30, traits:['内省','爱写日记','善良'], intel:{lang:5,social:3,music:3,sport:2,space:2,self:5,nature:3,math:3}, emotions:['😊','😊','😊','😊','😊','😊','😊'] },
    { id:15, name:'何雨桐', class:'中班B', gender:'女', age:'4岁10月', avatar:'👧', disc:'I', attention:23, traits:['爱跳舞','表现力强','朋友多'], intel:{lang:4,social:5,music:5,sport:4,space:3,self:3,nature:2,math:2}, emotions:['😊','😊','😊','😊','😊','😊','😊'] },
  ],
  observations: [],
  alerts: [
    { id:1, childId:4, childName:'刘一诺', type:'emotion', level:'warning', message:'刘一诺持续情绪低落，建议关注', time: new Date(Date.now()-300000).toISOString(), status:'active' },
    { id:2, childId:7, childName:'周子墨', type:'cry', level:'urgent', message:'乳儿班周子墨哭闹超过5分钟', time: new Date(Date.now()-120000).toISOString(), status:'active' },
    { id:3, childId:5, childName:'陈雨萱', type:'anxiety', level:'info', message:'陈雨萱出现焦虑情绪，建议安抚', time: new Date(Date.now()-600000).toISOString(), status:'active' },
  ],
  teachers: [
    { id:1, name:'王老师', class:'小班A', battery:85, status:'在线', lastAlert:'2分钟前提醒：张小朵哭泣' },
    { id:2, name:'李老师', class:'小班B', battery:72, status:'在线', lastAlert:'5分钟前提醒：户外安全' },
    { id:3, name:'张老师', class:'中班A', battery:91, status:'在线', lastAlert:'暂无告警' },
    { id:4, name:'赵老师', class:'乳儿班', battery:45, status:'充电中', lastAlert:'18分钟前提醒：周子墨哭闹' },
    { id:5, name:'陈老师', class:'中班B', battery:63, status:'在线', lastAlert:'10分钟前提醒：活动转换' },
  ],
  artworkAnalysis: [],
  nextId: { children:16, observations:1, alerts:4, artworkAnalysis:1 }
};

function getNextId(type) { return DB.nextId[type]++; }

// ========== API ROUTES ==========

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status:'ok', time: new Date().toISOString(), children: DB.children.length, observations: DB.observations.length, alerts: DB.alerts.filter(a=>a.status==='active').length });
});

// ---- Children ----
app.get('/api/children', (req, res) => {
  const { class: cls, search } = req.query;
  let result = DB.children;
  if (cls) result = result.filter(c => c.class === cls);
  if (search) result = result.filter(c => c.name.includes(search));
  res.json({ success:true, data:result });
});

app.get('/api/children/:id', (req, res) => {
  const child = DB.children.find(c => c.id === +req.params.id);
  if (!child) return res.status(404).json({ success:false, message:'幼儿不存在' });
  res.json({ success:true, data:child });
});

app.post('/api/children', (req, res) => {
  const c = { id: getNextId('children'), ...req.body, emotions:['😊','😊','😊','😊','😊','😊','😊'] };
  DB.children.push(c);
  res.json({ success:true, data:c });
});

app.put('/api/children/:id', (req, res) => {
  const idx = DB.children.findIndex(c => c.id === +req.params.id);
  if (idx === -1) return res.status(404).json({ success:false, message:'幼儿不存在' });
  DB.children[idx] = { ...DB.children[idx], ...req.body };
  res.json({ success:true, data:DB.children[idx] });
});

// ---- Observations ----
app.get('/api/observations', (req, res) => {
  const { childId, class: cls, limit=50 } = req.query;
  let result = [...DB.observations].sort((a,b) => new Date(b.time)-new Date(a.time));
  if (childId) result = result.filter(o => o.childId === +childId);
  if (cls) result = result.filter(o => o.childClass === cls);
  res.json({ success:true, data:result.slice(0,+limit) });
});

app.post('/api/observations', (req, res) => {
  const o = { id: getNextId('observations'), time: new Date().toISOString(), ...req.body };
  DB.observations.push(o);
  res.json({ success:true, data:o });
});

// ---- Emotions (real-time) ----
app.get('/api/emotions', (req, res) => {
  const { class: cls } = req.query;
  let children = DB.children;
  if (cls) children = children.filter(c => c.class === cls);
  // Simulate slight emotion changes
  children.forEach(c => {
    const r = Math.random();
    if (r < 0.08) {
      const emIdx = Math.floor(Math.random() * c.emotions.length);
      c.emotions[emIdx] = ['😊','😐','😔','☺️','😰'][Math.floor(Math.random()*5)];
    }
  });
  const data = children.map(c => ({
    id: c.id, name: c.name, class: c.class, avatar: c.avatar,
    currentEmotion: c.emotions[c.emotions.length-1],
    emotionHistory: c.emotions,
    attention: c.attention + Math.floor(Math.random()*7)-3,
  }));
  res.json({ success:true, data, timestamp: new Date().toISOString() });
});

// ---- Alerts ----
app.get('/api/alerts', (req, res) => {
  const { status, level } = req.query;
  let result = [...DB.alerts].sort((a,b) => new Date(b.time)-new Date(a.time));
  if (status) result = result.filter(a => a.status === status);
  if (level) result = result.filter(a => a.level === level);
  res.json({ success:true, data:result });
});

app.put('/api/alerts/:id/dismiss', (req, res) => {
  const alert = DB.alerts.find(a => a.id === +req.params.id);
  if (!alert) return res.status(404).json({ success:false, message:'告警不存在' });
  alert.status = 'dismissed';
  res.json({ success:true, data:alert });
});

app.post('/api/alerts', (req, res) => {
  const a = { id: getNextId('alerts'), time: new Date().toISOString(), status:'active', ...req.body };
  DB.alerts.push(a);
  res.json({ success:true, data:a });
});

// ---- Teachers (AI Glasses) ----
app.get('/api/teachers', (req, res) => {
  res.json({ success:true, data:DB.teachers });
});

// ---- Talent Discovery ----
app.get('/api/talents', (req, res) => {
  const INTEL_LABELS = {lang:'语言智能',social:'人际智能',music:'音乐智能',sport:'运动智能',space:'空间智能',self:'自我认知',nature:'自然认知',math:'逻辑数学'};
  const talents = DB.children.map(c => {
    const scores = Object.entries(c.intel).map(([k,v]) => ({ key:k, label:INTEL_LABELS[k], value:v }));
    scores.sort((a,b) => b.value - a.value);
    const top2 = scores.slice(0,2);
    const avg = scores.reduce((s,d) => s+d.value, 0) / scores.length;
    return {
      childId: c.id, name: c.name, class: c.class, avatar: c.avatar,
      topTalents: top2.map(t => t.label),
      talentScore: Math.round(avg * 20),
      allScores: scores,
    };
  }).filter(t => t.talentScore >= 70);
  res.json({ success:true, data:talents });
});

// ---- Artwork Analysis ----
app.post('/api/artwork/analyze', (req, res) => {
  const { childId, description } = req.body;
  const child = DB.children.find(c => c.id === +childId);
  // Simulate AI analysis result
  const result = {
    id: getNextId('artworkAnalysis'),
    childId, childName: child?.name || '未知',
    emotion: ['😊 积极愉悦','😐 平静淡然','😔 温和内敛'][Math.floor(Math.random()*3)],
    colorSense: ['🎨 暖色主导','🎨 冷色主导','🎨 多彩丰富'][Math.floor(Math.random()*3)],
    composition: ['📐 对称完整','📐 层次丰富','📐 自由奔放'][Math.floor(Math.random()*3)],
    motorSkill: ['✏️ 精细良好','✏️ 发展中','✏️ 需加强'][Math.floor(Math.random()*3)],
    theme: ['👨‍👩‍👧 家庭关系','🌳 自然探索','🎨 自我表达','🏠 生活场景'][Math.floor(Math.random()*4)],
    talentHint: ['⭐ 人际智能','⭐ 空间智能','⭐ 语言智能','⭐ 自然认知'][Math.floor(Math.random()*4)],
    suggestion: '建议根据幼儿当前表现，提供更多相关的创作材料和活动机会，促进其优势智能的进一步发展。',
    time: new Date().toISOString()
  };
  DB.artworkAnalysis.push(result);
  res.json({ success:true, data:result });
});

// ---- Dashboard Stats ----
app.get('/api/stats', (req, res) => {
  const activeAlerts = DB.alerts.filter(a => a.status === 'active');
  const urgentAlerts = activeAlerts.filter(a => a.level === 'urgent');
  const onlineTeachers = DB.teachers.filter(t => t.status === '在线');
  // Emotion stats per class
  const classes = [...new Set(DB.children.map(c => c.class))];
  const emotionStats = classes.map(cls => {
    const kids = DB.children.filter(c => c.class === cls);
    const happy = kids.filter(c => c.emotions[c.emotions.length-1] === '😊' || c.emotions[c.emotions.length-1] === '☺️').length;
    return { class: cls, total: kids.length, happyRate: Math.round(happy/kids.length*100) };
  });
  res.json({
    success:true,
    data: {
      totalChildren: DB.children.length,
      totalObservations: DB.observations.length,
      activeAlerts: activeAlerts.length,
      urgentAlerts: urgentAlerts.length,
      onlineTeachers: onlineTeachers.length,
      totalTeachers: DB.teachers.length,
      emotionStats,
      classes
    }
  });
});

// ---- Report ----
app.get('/api/report/:childId', (req, res) => {
  const child = DB.children.find(c => c.id === +req.params.childId);
  if (!child) return res.status(404).json({ success:false, message:'幼儿不存在' });
  const obs = DB.observations.filter(o => o.childId === child.id);
  const INTEL_LABELS = {lang:'语言智能',social:'人际智能',music:'音乐智能',sport:'运动智能',space:'空间智能',self:'自我认知',nature:'自然认知',math:'逻辑数学'};
  const INTEL_CAREER = {lang:['教师','作家','主持人'],social:['管理者','咨询师','社工'],music:['音乐家','作曲家','指挥'],sport:['运动员','舞蹈家','教练'],space:['建筑师','设计师','工程师'],self:['心理学家','哲学家','研究员'],nature:['生物学家','环保专家','农艺师'],math:['数学家','程序员','分析师']};
  const discMap = {D:'🦁 领导主导型',I:'🐬 社交影响型',S:'🐢 稳定支持型',C:'🦉 分析谨慎型'};
  const intelSorted = Object.entries(child.intel).map(([k,v]) => ({key:k,label:INTEL_LABELS[k],value:v})).sort((a,b)=>b.value-a.value);
  const topIntel = intelSorted[0];
  const careers = INTEL_CAREER[topIntel.key] || ['多领域发展'];

  res.json({
    success:true,
    data: {
      child,
      discLabel: discMap[child.disc] || '未评估',
      intelSorted,
      topIntelligence: topIntel,
      careerSuggestions: careers,
      attentionLevel: child.attention >= 25 ? '良好' : child.attention >= 15 ? '正常' : '需关注',
      observations: obs.slice(0,10),
      totalObservations: obs.length
    }
  });
});

// SPA fallback - serve index.html for unknown routes
app.get('*', (req, res) => {
  if (req.path.endsWith('.html') || req.path.includes('.')) {
    res.sendFile(path.join(__dirname, '..', req.path));
  } else {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
  }
});

// For Vercel serverless
if (require.main === module) {
  app.listen(PORT, () => console.log(`🚀 幼芽AI智慧观察系统后端运行在 http://localhost:${PORT}`));
}

module.exports = app;
