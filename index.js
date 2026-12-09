// بوت واتساب تجريبي يحتوي على 50 أمرًا باللغة العربية.
// التشغيل: npm install whatsapp-web.js qrcode-terminal
// ثم: node index.js
// استخدمه بموافقة المشاركين، ولا ترسل رسائل جماعية أو مزعجة.

const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { headless: true },
});

const startedAt = Date.now();
const pick = (items) => items[Math.floor(Math.random() * items.length)];
const argText = (msg) => msg.body.trim().split(/\s+/).slice(1).join(' ');
const numberArg = (msg) => Number(argText(msg));
const formatNumber = (n) => Number.isFinite(n) ? String(Number(n.toFixed(4))) : 'الرجاء إدخال رقم صحيح.';

const commands = {
  'مساعدة': async () => `الأوامر (50):\n${Object.keys(commands).map((name) => `!${name}`).join('  ')}`,
  'نبض': async () => 'شغال ���',
  'بوت': async () => 'أنا بوت واتساب تجريبي 🤖',
  'الوقت': async () => `الوقت الآن: ${new Date().toLocaleTimeString('ar', { timeZone: 'Asia/Riyadh' })}`,
  'التاريخ': async () => `التاريخ: ${new Date().toLocaleDateString('ar')}`,
  'اليوم': async () => `اليوم: ${new Date().toLocaleDateString('ar', { weekday: 'long' })}`,
  'المدة': async () => `مدة التشغيل: ${Math.floor((Date.now() - startedAt) / 1000)} ثانية.`,
  'عشوائي': async () => `رقم عشوائي: ${Math.floor(Math.random() * 100) + 1}`,
  'نرد': async () => `🎲 ${Math.floor(Math.random() * 6) + 1}`,
  'عملة': async () => pick(['وجه 🪙', 'كتابة 🪙']),
  'اختر': async (msg) => {
    const choices = argText(msg).split('|').map((x) => x.trim()).filter(Boolean);
    return choices.length >= 2 ? `اختياري: ${pick(choices)}` : 'اكتب خيارين أو أكثر وافصل بينها بعلامة | مثال: !اختر شاي | قهوة';
  },
  'اقتباس': async () => pick(['ابدأ، فالبداية نصف الطريق.', 'التعلم رحلة لا تنتهي.', 'القليل المستمر خير من الكثير المنقطع.']),
  'نكتة': async () => pick(['مر�� واحد حب يتعلم البرمجة، قالوا له: ابدأ من الصفر! 😄', 'كمبيوتر دخل مطعم، طلب byte 🍽️', 'ليش الكتاب مبسوط؟ لأن عنده فصول كثيرة 📚']),
  'نصيحة': async () => pick(['خذ استراحة قصيرة إذا تعبت.', 'قسّم المهام الكبيرة إلى خطوات صغيرة.', 'احفظ نسخة احتياطية من ملفاتك المهمة.']),
  'حقيقة': async () => pick(['الأخطبوط لديه ثلاثة قلوب.', 'العسل الطبيعي يمكن أن يبقى صالحًا مدة طويلة عند حفظه جيدًا.', 'ضوء الشمس يستغرق نحو 8 دقائق ليصل إلى الأرض.']),
  'ترحيب': async () => 'أهلًا وسهلًا بالجميع 👋',
  'وداع': async () => 'إلى اللقاء، يومك سعيد 👋',
  'المالك': async () => 'مالك البوت: أضف اسمك هنا في ملف index.js.',
  'القواعد': async () => 'قواعد المجموعة: الاحترام، عدم الإزعاج، وعدم نشر معلومات الآخرين دون إذن.',
  'المجموعة': async (msg) => {
    const chat = await msg.getChat();
    return chat.isGroup ? `اسم المجموعة: ${chat.name}\nعدد الأعضا��: ${chat.participants.length}` : 'هذا الأمر يعمل داخل المجموعات فقط.';
  },
  'الأعضاء': async (msg) => {
    const chat = await msg.getChat();
    return chat.isGroup ? `عدد الأعضاء: ${chat.participants.length}` : 'هذا الأمر يعمل داخل المجموعات فقط.';
  },
  'المشرفون': async (msg) => {
    const chat = await msg.getChat();
    if (!chat.isGroup) return 'هذا الأمر يعمل داخل المجموعات فقط.';
    const admins = chat.participants.filter((p) => p.isAdmin || p.isSuperAdmin);
    return admins.length ? `مشرفو المجموعة (${admins.length}):\n${admins.map((p) => `• ${p.id.user}`).join('\n')}` : 'لم أتمكن من العثور على مشرفين.';
  },
  'الرابط': async (msg) => {
    const chat = await msg.getChat();
    if (!chat.isGroup) return 'هذا الأمر يعمل داخل المجموعات فقط.';
    const contact = await msg.getContact();
    const participant = chat.participants.find((p) => p.id._serialized === contact.id._serialized);
    if (!participant || (!participant.isAdmin && !participant.isSuperAdmin)) return 'هذا الأمر متاح لمشرفي المجموعة فقط.';
    return `رابط المجموعة: https://chat.whatsapp.com/${await chat.getInviteCode()}`;
  },
  'اعكس': async (msg) => argText(msg).split('').reverse().join('') || 'اكتب نصًا بعد الأمر.',
  'علوي': async (msg) => argText(msg).toLocaleUpperCase() || 'اكتب نصًا بعد الأمر.',
  'صغير': async (msg) => argText(msg).toLocaleLowerCase() || 'اكتب نصًا بعد الأمر.',
  'الطول': async (msg) => `عدد الأحرف: ${argText(msg).length}`,
  'الكلمات': async (msg) => `عدد الكلمات: ${argText(msg).trim() ? argText(msg).trim().split(/\s+/).length : 0}`,
  'كرر': async (msg) => {
    const parts = argText(msg).split('|');
    const text = (parts[0] || '').trim();
    const times = Math.min(5, Math.max(1, Number((parts[1] || '').trim()) || 1));
    return text ? Array(times).fill(text).join('\n') : 'مثال: !كرر مرحبًا | 3';
  },
  'رمز': async () => `رمز تجريبي: ${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
  'رقم': async (msg) => {
    const max = Number(argText(msg));
    return Number.isInteger(max) && max > 0 && max <= 1000000 ? `رقم عشوائي بين 1 و${max}: ${Math.floor(Math.random() * max) + 1}` : 'اكتب حدًا أعلى صحيحًا بين 1 و1000000.';
  },
  'زوجي': async (msg) => Number.isInteger(numberArg(msg)) ? (numberArg(msg) % 2 === 0 ? 'العدد زوجي.' : 'العدد فردي.') : 'اكتب عددًا صحيحًا.',
  'فردي': async (msg) => Number.isInteger(numberArg(msg)) ? (Math.abs(numberArg(msg) % 2) === 1 ? 'نعم، العدد فردي.' : 'لا، العدد زوجي.') : 'اكتب عددًا صحيحًا.',
  'مربع': async (msg) => Number.isFinite(numberArg(msg)) ? `المربع: ${formatNumber(numberArg(msg) ** 2)}` : 'اكتب رقمًا صحيحًا.',
  'جذر': async (msg) => Number.isFinite(numberArg(msg)) && numberArg(msg) >= 0 ? `الجذر التربيعي: ${formatNumber(Math.sqrt(numberArg(msg)))}` : 'اكتب رقمًا موجبًا أو صفرًا.',
  'لفهرنهايت': async (msg) => Number.isFinite(numberArg(msg)) ? `${formatNumber(numberArg(msg) * 9 / 5 + 32)} °F` : 'اكتب درجة الحرارة بالسيلسيوس.',
  'لسيلسيوس': async (msg) => Number.isFinite(numberArg(msg)) ? `${formatNumber((numberArg(msg) - 32) * 5 / 9)} °C` : 'اكتب درجة الحرارة بالفهرنهايت.',
  'لرطل': async (msg) => Number.isFinite(numberArg(msg)) ? `${formatNumber(numberArg(msg) * 2.20462)} رطل` : 'اكتب الوزن بالكيلوغرام.',
  'ل��يل': async (msg) => Number.isFinite(numberArg(msg)) ? `${formatNumber(numberArg(msg) * 0.621371)} ميل` : 'اكتب المسافة بالكيلومتر.',
  'لون': async () => `لون عشوائي: #${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0').toUpperCase()}`,
  'حظ': async () => pick(['حظك جميل اليوم 🍀', 'فرصة جديدة بانتظارك ✨', 'استمر، فأنت تتقدم خطوة خطوة 💪']),
  'سؤال': async () => pick(['ما هدفك لهذا الأسبوع؟', 'ما كتابك أو فيلمك المفضل؟', 'ما المهارة التي تحب تعلمها؟']),
  'شكر': async () => 'العفو، بالخدمة دائمًا 🌷',
  'سلام': async () => 'وعليكم السلام ورحمة الله وبركاته 🌹',
  'منأنا': async (msg) => {
    const contact = await msg.getContact();
    return `اسمك الظاهر: ${contact.pushname || contact.name || 'غير متاح'}`;
  },
  'معلومة': async () => 'يمكنك كتابة !مساعدة لعرض قائمة الأوامر.',
  'هجري': async () => `التاريخ الهجري: ${new Intl.DateTimeFormat('ar-SA-u-ca-islamic', { dateStyle: 'full' }).format(new Date())}`,
  'إلهام': async () => pick(['كل إنجاز كب��ر يبدأ بخطوة.', 'لا تقارن بدايتك بمنتصف طريق شخص آخر.', 'استمر في المحاولة، فالتقدم لا يشترط أن يكون سريعًا.']),
  'إيموجي': async () => pick(['🌟', '🎉', '😄', '🌿', '🚀', '💡']),
};

client.on('qr', (qr) => qrcode.generate(qr, { small: true }));
client.on('ready', () => console.log('البوت جاهز. اكتب !مساعدة في واتساب.'));
client.on('auth_failure', (message) => console.error('فشل تسجيل الدخول:', message));
client.on('disconnected', (reason) => console.log('تم قطع الاتصال:', reason));

client.on('message', async (msg) => {
  const body = msg.body.trim();
  if (!body.startsWith('!')) return;
  const commandName = body.slice(1).split(/\s+/)[0];
  const command = commands[commandName];
  if (!command) return;
  try {
    const response = await command(msg);
    if (response) await msg.reply(String(response));
  } catch (error) {
    console.error(`تعذر تنفيذ الأمر !${commandName}:`, error);
    await msg.reply('حدث خطأ أثناء تنفيذ الأمر. حاول مرة أخرى.');
  }
});

client.initialize();
