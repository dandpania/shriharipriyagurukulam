# श्रीहरिप्रिया संस्कृत वैदिक गुरुकुलम् — नया वेबसाइट प्रारूप

## इस पैकेज में
- `index.html` — responsive multilingual public website
- `styles.css` — traditional maroon / cream / gold theme
- `app.js` — language switcher, mobile navigation, published events loader
- `admin.html`, `admin.js` — Supabase login and event/news management
- `config.js` — Supabase project configuration
- `supabase-schema.sql` — database schema and Row Level Security policies

## पहले स्थानीय रूप से देखें
`index.html` को browser में खोलें। Public page Supabase config के बिना भी खुलेगा; कार्यक्रम demo placeholder दिखेगा।

## Admin Panel चालू करने के चरण
1. Supabase पर free project बनाएँ: https://supabase.com
2. SQL Editor में `supabase-schema.sql` चलाएँ।
3. Authentication > Users में admin user बनाएँ।
4. उस user का UUID लेकर SQL में `site_admins` table में insert करें (README के SQL comment के अनुसार)।
5. Project Settings > API से Project URL और anon/publishable key लेकर `config.js` में भरें।
6. `admin.html` खोलकर admin email/password से लॉगिन करें।

**सुरक्षा:** `service_role` key कभी भी `config.js` या browser में न डालें। Admin access केवल `site_admins` में जोड़े गए user को दें। Public visitor केवल published events पढ़ सकता है।

## Free hosting
GitHub repository में इन files को upload/push करें और Vercel में उसी repository को import करें। Static HTML के लिए कोई build command नहीं चाहिए; output directory `.` रखें।

## महत्वपूर्ण अगला चरण
यह पहला working design scaffold है, अंतिम production migration नहीं। पुराने website की सभी सामग्री, फोटो, पुस्तकें, वास्तविक कार्यक्रम, trust details, donation details और social links को सत्यापित करके जोड़ना होगा। पुरानी साइट को तब तक हटाएँ नहीं जब तक नया संस्करण जाँचकर publish न हो जाए।
