const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'database.json');

// ===================== MIDDLEWARE =====================
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ===================== DEFAULT PRODUCTS =====================
const DEFAULT_PRODUCTS = [
  // خضروات وفاكهة
  {id:1,name:'طماطم طازجة',cat:'veg',price:8,old:12,unit:'كيلو',rating:4.8,rev:312,img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdeOrIBacYDpi-829ecYdXqCVg-Yp2ccB4QA&s',badge:'طازج',disc:33,fresh:true},
  {id:2,name:'موز أصفر',cat:'veg',price:15,old:20,unit:'كيلو',rating:4.9,rev:189,img:'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=350&q=80',badge:'عرض',disc:25,fresh:true},
  {id:3,name:'خيار طازج',cat:'veg',price:6,old:8,unit:'كيلو',rating:4.7,rev:145,img:'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=350&q=80',badge:'طازج',disc:25,fresh:true},
  {id:4,name:'تفاح أحمر فاخر',cat:'veg',price:22,old:30,unit:'كيلو',rating:4.8,rev:220,img:'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=350&q=80',badge:'موسمي',disc:27,fresh:true},
  {id:5,name:'فراولة طازجة',cat:'veg',price:25,old:35,unit:'كيلو',rating:4.9,rev:98,img:'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=350&q=80',badge:'موسمي',disc:29,fresh:true},
  {id:6,name:'برتقال بلدي',cat:'veg',price:12,old:16,unit:'كيلو',rating:4.7,rev:167,img:'https://images.unsplash.com/photo-1547514701-42782101795e?w=350&q=80',badge:'طازج',disc:25,fresh:true},
  {id:7,name:'بطاطس مصرية',cat:'veg',price:7,old:10,unit:'كيلو',rating:4.6,rev:234,img:'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=350&q=80',badge:'طازج',disc:30,fresh:true},
  {id:8,name:'بصل أبيض',cat:'veg',price:5,old:7,unit:'كيلو',rating:4.5,rev:189,img:'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=350&q=80',badge:'',disc:28,fresh:false},
  {id:9,name:'ثوم مصري',cat:'veg',price:30,old:40,unit:'كيلو',rating:4.8,rev:112,img:'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=350&q=80',badge:'طازج',disc:25,fresh:false},
  {id:10,name:'فلفل ملون مشكل',cat:'veg',price:20,old:28,unit:'كيلو',rating:4.7,rev:88,img:'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=350&q=80',badge:'طازج',disc:28,fresh:true},
  {id:11,name:'عنب أحمر',cat:'veg',price:28,old:38,unit:'كيلو',rating:4.9,rev:76,img:'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=350&q=80',badge:'موسمي',disc:26,fresh:true},
  {id:12,name:'مانجو فاخرة',cat:'veg',price:35,old:50,unit:'كيلو',rating:5.0,rev:143,img:'https://images.unsplash.com/photo-1553279768-865429fa0078?w=350&q=80',badge:'موسمي',disc:30,fresh:true},
  {id:13,name:'ليمون بلدي',cat:'veg',price:15,old:20,unit:'كيلو',rating:4.6,rev:201,img:'https://images.unsplash.com/photo-1590502593747-42a996133562?w=350&q=80',badge:'طازج',disc:25,fresh:false},
  {id:14,name:'بروكلي طازج',cat:'veg',price:18,old:25,unit:'كيلو',rating:4.7,rev:65,img:'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=350&q=80',badge:'طازج',disc:28,fresh:true},
  {id:15,name:'جزر طازج',cat:'veg',price:8,old:12,unit:'كيلو',rating:4.6,rev:178,img:'https://images.unsplash.com/photo-1447175008436-054170c2e979?w=350&q=80',badge:'طازج',disc:33,fresh:true},
  // لحوم ودواجن
  {id:16,name:'دجاج طازج كامل',cat:'meat',price:55,old:70,unit:'كيلو',rating:4.8,rev:289,img:'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=350&q=80',badge:'طازج',disc:21,fresh:true},
  {id:17,name:'لحم بقري طازج',cat:'meat',price:120,old:150,unit:'كيلو',rating:4.9,rev:167,img:'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=350&q=80',badge:'طازج',disc:20,fresh:true},
  {id:18,name:'صدر دجاج مفلط',cat:'meat',price:70,old:90,unit:'كيلو',rating:4.8,rev:212,img:'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=350&q=80',badge:'طازج',disc:22,fresh:true},
  {id:19,name:'لحم ضأن طازج',cat:'meat',price:180,old:220,unit:'كيلو',rating:4.9,rev:98,img:'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=350&q=80',badge:'طازج',disc:18,fresh:true},
  {id:20,name:'كبدة بلدي',cat:'meat',price:45,old:60,unit:'كيلو',rating:4.6,rev:134,img:'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=350&q=80',badge:'طازج',disc:25,fresh:true},
  {id:21,name:'أسماك بلطي طازج',cat:'meat',price:50,old:70,unit:'كيلو',rating:4.7,rev:156,img:'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=350&q=80',badge:'طازج',disc:28,fresh:true},
  {id:22,name:'جمبري كبير طازج',cat:'meat',price:160,old:200,unit:'كيلو',rating:4.9,rev:78,img:'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=350&q=80',badge:'طازج',disc:20,fresh:true},
  // ألبان وأجبان
  {id:23,name:'لبن كاملة الدسم',cat:'dairy',price:22,old:28,unit:'لتر',rating:4.7,rev:345,img:'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=350&q=80',badge:'طازج',disc:21,fresh:true},
  {id:24,name:'بيض بلدي 30 حبة',cat:'dairy',price:72,old:90,unit:'كرتونة',rating:4.9,rev:512,img:'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=350&q=80',badge:'عرض',disc:20,fresh:true},
  {id:25,name:'جبنة بيضاء مصرية',cat:'dairy',price:38,old:50,unit:'250 جم',rating:4.8,rev:267,img:'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=350&q=80',badge:'',disc:24,fresh:true},
  {id:26,name:'زبادي طازج',cat:'dairy',price:6,old:8,unit:'كوب',rating:4.7,rev:398,img:'https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=350&q=80',badge:'طازج',disc:25,fresh:true},
  {id:27,name:'جبنة رومي',cat:'dairy',price:90,old:110,unit:'كيلو',rating:4.9,rev:178,img:'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=350&q=80',badge:'',disc:18,fresh:false},
  {id:28,name:'قشطة طازجة',cat:'dairy',price:15,old:20,unit:'كوب',rating:4.8,rev:145,img:'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=350&q=80',badge:'طازج',disc:25,fresh:true},
  {id:29,name:'زبدة غير مملحة',cat:'dairy',price:28,old:35,unit:'200 جم',rating:4.7,rev:201,img:'https://images.unsplash.com/photo-1589985270958-bf087b26b91a?w=350&q=80',badge:'',disc:20,fresh:false},
  // مخبوزات
  {id:30,name:'عيش بلدي طازج',cat:'bakery',price:1,old:null,unit:'رغيف',rating:4.9,rev:789,img:'https://images.unsplash.com/photo-1549931319-a545dcf3bc7b?w=350&q=80',badge:'طازج',disc:0,fresh:true},
  {id:31,name:'كيكة إسفنجية',cat:'bakery',price:45,old:60,unit:'قطعة',rating:4.8,rev:167,img:'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=350&q=80',badge:'',disc:25,fresh:false},
  {id:32,name:'كعك بالسمسم',cat:'bakery',price:25,old:32,unit:'كيلو',rating:4.7,rev:234,img:'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=350&q=80',badge:'',disc:22,fresh:false},
  {id:33,name:'بسكويت بتي فور',cat:'bakery',price:35,old:45,unit:'علبة',rating:4.6,rev:178,img:'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=350&q=80',badge:'',disc:22,fresh:false},
  {id:34,name:'شوكولاتة ريتز كاكاو',cat:'bakery',price:18,old:24,unit:'علبة',rating:4.8,rev:312,img:'https://images.unsplash.com/photo-1511381939415-e44015466834?w=350&q=80',badge:'عرض',disc:25,fresh:false},
  {id:35,name:'حلاوة طحينية',cat:'bakery',price:28,old:35,unit:'250 جم',rating:4.7,rev:145,img:'https://images.unsplash.com/photo-1606836576983-8b458e75221d?w=350&q=80',badge:'',disc:20,fresh:false},
  // بقالة
  {id:36,name:'أرز مصري بسمتي',cat:'grocery',price:28,old:38,unit:'كيلو',rating:4.7,rev:456,img:'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=350&q=80',badge:'',disc:26,fresh:false},
  {id:37,name:'زيت عباد الشمس',cat:'grocery',price:85,old:110,unit:'لتر',rating:4.6,rev:312,img:'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=350&q=80',badge:'عرض',disc:23,fresh:false},
  {id:38,name:'سكر أبيض',cat:'grocery',price:35,old:45,unit:'كيلو',rating:4.7,rev:389,img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=350&q=80',badge:'',disc:22,fresh:false},
  {id:39,name:'مكرونة سباغيتي',cat:'grocery',price:12,old:16,unit:'500 جم',rating:4.6,rev:267,img:'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=350&q=80',badge:'',disc:25,fresh:false},
  {id:40,name:'عدس أحمر',cat:'grocery',price:20,old:28,unit:'كيلو',rating:4.7,rev:178,img:'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=350&q=80',badge:'',disc:28,fresh:false},
  {id:41,name:'فول مدمس معلب',cat:'grocery',price:8,old:10,unit:'علبة',rating:4.8,rev:456,img:'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=350&q=80',badge:'',disc:20,fresh:false},
  {id:42,name:'طحينة فاخرة',cat:'grocery',price:32,old:42,unit:'250 جم',rating:4.8,rev:198,img:'https://images.unsplash.com/photo-1604423043492-41ce0f03a3c8?w=350&q=80',badge:'',disc:24,fresh:false},
  {id:43,name:'ملح بحري',cat:'grocery',price:5,old:7,unit:'كيلو',rating:4.5,rev:234,img:'https://images.unsplash.com/photo-1566978666573-1a73eee13b72?w=350&q=80',badge:'',disc:28,fresh:false},
  {id:44,name:'صلصة طماطم',cat:'grocery',price:10,old:14,unit:'500 جم',rating:4.6,rev:312,img:'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=350&q=80',badge:'',disc:28,fresh:false},
  {id:45,name:'خل أبيض',cat:'grocery',price:8,old:12,unit:'لتر',rating:4.5,rev:145,img:'https://images.unsplash.com/photo-1558642891-54be180ea339?w=350&q=80',badge:'',disc:33,fresh:false},
  // منظفات
  {id:46,name:'مسحوق تايد 3 كيلو',cat:'cleaning',price:90,old:120,unit:'علبة',rating:4.8,rev:289,img:'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=350&q=80',badge:'عرض',disc:25,fresh:false},
  {id:47,name:'سائل جلي فيري',cat:'cleaning',price:22,old:30,unit:'لتر',rating:4.7,rev:345,img:'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=350&q=80',badge:'',disc:27,fresh:false},
  {id:48,name:'ديتول منظف',cat:'cleaning',price:18,old:25,unit:'500 مل',rating:4.8,rev:201,img:'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=350&q=80',badge:'',disc:28,fresh:false},
  // مشروبات
  {id:49,name:'مياه معدنية برقان',cat:'beverages',price:5,old:7,unit:'1.5 لتر',rating:4.6,rev:456,img:'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=350&q=80',badge:'',disc:28,fresh:false},
  {id:50,name:'عصير مانجو ركبي',cat:'beverages',price:12,old:16,unit:'250 مل',rating:4.7,rev:312,img:'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=350&q=80',badge:'',disc:25,fresh:false},
  // سناكس
  {id:51,name:'شيبس ليز أوريجينال',cat:'snacks',price:18,old:24,unit:'علبة',rating:4.7,rev:389,img:'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=350&q=80',badge:'',disc:25,fresh:false},
  {id:52,name:'شوكولاتة كيت كات',cat:'snacks',price:12,old:16,unit:'قطعة',rating:4.8,rev:267,img:'https://images.unsplash.com/photo-1511381939415-e44015466834?w=350&q=80',badge:'',disc:25,fresh:false},
  {id:53,name:'بسكويت أوريو',cat:'snacks',price:14,old:18,unit:'علبة',rating:4.8,rev:312,img:'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=350&q=80',badge:'',disc:22,fresh:false},
  {id:54,name:'لوز مملح',cat:'snacks',price:45,old:60,unit:'250 جم',rating:4.7,rev:145,img:'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=350&q=80',badge:'',disc:25,fresh:false},
  // مجمدات
  {id:55,name:'بازلاء مجمدة',cat:'frozen',price:20,old:28,unit:'500 جم',rating:4.6,rev:156,img:'https://images.unsplash.com/photo-1621149437156-9e9d57b0b8e4?w=350&q=80',badge:'',disc:28,fresh:false},
  {id:56,name:'فراخ مجمدة',cat:'frozen',price:48,old:65,unit:'كيلو',rating:4.7,rev:201,img:'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=350&q=80',badge:'',disc:26,fresh:false},
  {id:57,name:'أصابع سمك',cat:'frozen',price:38,old:50,unit:'400 جم',rating:4.6,rev:134,img:'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=350&q=80',badge:'',disc:24,fresh:false},
  // أطفال
  {id:58,name:'حفاضات باميرز',cat:'baby',price:85,old:110,unit:'علبة',rating:4.9,rev:345,img:'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=350&q=80',badge:'عرض',disc:23,fresh:false},
  {id:59,name:'شامبو جونسون للأطفال',cat:'baby',price:35,old:45,unit:'200 مل',rating:4.8,rev:267,img:'https://images.unsplash.com/photo-1556228578-dd539282b964?w=350&q=80',badge:'',disc:22,fresh:false},
  // عناية شخصية
  {id:60,name:'صابون لوكس',cat:'personal',price:12,old:16,unit:'قطعة',rating:4.7,rev:389,img:'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=350&q=80',badge:'',disc:25,fresh:false},
  {id:61,name:'شامبو هيد آند شولدرز',cat:'personal',price:55,old:72,unit:'400 مل',rating:4.8,rev:312,img:'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=350&q=80',badge:'',disc:24,fresh:false},
  {id:62,name:'كريم نيفيا',cat:'personal',price:28,old:38,unit:'150 مل',rating:4.7,rev:234,img:'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=350&q=80',badge:'',disc:26,fresh:false},
];

// ===================== DATABASE (JSON FILE) =====================
function readDB() {
  try {
    if (fs.existsSync(DB_FILE)) {
      return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    }
  } catch(e) {}
  return { products: [], nextId: 1 };
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function seedIfEmpty() {
  const data = readDB();
  if (!data.products || data.products.length === 0) {
    const maxId = Math.max(...DEFAULT_PRODUCTS.map(p => p.id), 0);
    writeDB({ products: DEFAULT_PRODUCTS, nextId: maxId + 1 });
    console.log(`✅ تم إضافة ${DEFAULT_PRODUCTS.length} منتج افتراضي إلى قاعدة البيانات`);
  }
}

seedIfEmpty();

// ===================== API ROUTES =====================

// GET كل المنتجات
app.get('/api/products', (req, res) => {
  const { products } = readDB();
  res.json(products);
});

// POST - إضافة منتج جديد
app.post('/api/products', (req, res) => {
  const { name, cat, price, old, unit, badge, disc, rating, rev, img, fresh } = req.body;
  if (!name || !cat || !price || !unit || !img) {
    return res.status(400).json({ error: 'بيانات ناقصة' });
  }
  const data = readDB();
  const newProduct = {
    id: data.nextId,
    name, cat,
    price: parseFloat(price),
    old: old ? parseFloat(old) : null,
    unit, badge: badge || '',
    disc: parseInt(disc) || 0,
    rating: parseFloat(rating) || 4.5,
    rev: parseInt(rev) || 50,
    img,
    fresh: !!fresh
  };
  data.products.unshift(newProduct);
  data.nextId++;
  writeDB(data);
  console.log(`➕ منتج جديد: ${name}`);
  res.json(newProduct);
});

// PUT - تعديل منتج
app.put('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, cat, price, old, unit, badge, disc, rating, rev, img, fresh } = req.body;
  if (!name || !cat || !price || !unit || !img) {
    return res.status(400).json({ error: 'بيانات ناقصة' });
  }
  const data = readDB();
  const idx = data.products.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'المنتج مش موجود' });
  
  data.products[idx] = {
    ...data.products[idx],
    name, cat,
    price: parseFloat(price),
    old: old ? parseFloat(old) : null,
    unit, badge: badge || '',
    disc: parseInt(disc) || 0,
    rating: parseFloat(rating) || 4.5,
    rev: data.products[idx].rev,
    img,
    fresh: !!fresh
  };
  writeDB(data);
  console.log(`✏️ تعديل منتج: ${name}`);
  res.json(data.products[idx]);
});

// DELETE - حذف منتج
app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const data = readDB();
  const before = data.products.length;
  data.products = data.products.filter(p => p.id !== id);
  writeDB(data);
  console.log(`🗑️ حذف منتج ID: ${id}`);
  res.json({ success: true, deleted: before - data.products.length });
});

// POST /api/products/reset - استعادة المنتجات الافتراضية
app.post('/api/products/reset', (req, res) => {
  const maxId = Math.max(...DEFAULT_PRODUCTS.map(p => p.id), 0);
  writeDB({ products: DEFAULT_PRODUCTS, nextId: maxId + 1 });
  console.log('🔄 تمت استعادة المنتجات الافتراضية');
  res.json(DEFAULT_PRODUCTS);
});

// ===================== PAGES =====================
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// ===================== START SERVER =====================
app.listen(PORT, () => {
  console.log(`\n🚀 هايبر وماركت تاليا شغال على: http://localhost:${PORT}`);
  console.log(`📦 قاعدة البيانات: database.json`);
  console.log(`⚙️  لوحة الإدارة: http://localhost:${PORT}/admin`);
  console.log(`🔑 كلمة المرور: talia2025`);
  console.log(`🛑 لإيقاف السيرفر: Ctrl + C\n`);
});
