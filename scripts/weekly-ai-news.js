const fs = require('fs');
const path = require('path');

const date = new Date().toISOString().split('T')[0];
const postsDir = path.join(process.cwd(), 'content', 'blog');

// Ensure directory exists
fs.mkdirSync(postsDir, { recursive: true });

const content = `---
title: "This Week in AI — ${date}"
date: "${date}"
excerpt: "Bu hafta yapay zeka dünyasından öne çıkan gelişmeler: yeni modeller, araçlar ve araştırmalar."
cover: "/images/ai-weekly.jpg"
tags: ["AI", "Weekly", "LLM", "Machine Learning"]
---

# This Week in AI — ${date}

Bu haftalık bültende yapay zeka ve yazılım dünyasından öne çıkan gelişmeleri derledim.

---

## 🤖 LLM & Foundation Models

Bu hafta büyük dil modellerinde önemli gelişmeler yaşandı. Yeni model sürümleri duyuruldu ve performans kıyaslamalarında dikkat çekici iyileşmeler görüldü.

- Yeni foundation modeller benchmark testlerinde rekor kırdı
- Open-source modeller kapalı kaynak modellere yaklaşmaya devam ediyor
- Model sıkıştırma teknikleri daha verimli inference sağlıyor

---

## 🛠️ Developer Tools

AI destekli geliştirme araçları hızla gelişiyor.

- IDE entegrasyonları güçleniyor
- Code generation kabiliyetleri artıyor
- AI-powered code review araçları yaygınlaşıyor

---

## 📚 Research Highlights

Bu haftanın öne çıkan araştırma konuları:

- **Instruction Following:** Model alignment üzerine yeni teknikler
- **Multimodal Learning:** Görsel ve metin verisini birleştiren modeller
- **Efficient Inference:** Model sıkıştırma ve hızlandırma teknikleri
- **Reasoning:** Chain-of-thought ve benzeri yaklaşımlarda iyileştirmeler

---

## 🚀 Industry News

- Büyük teknoloji şirketleri AI altyapı yatırımlarını artırıyor
- Yeni AI startup'lar güçlü yatırım turları tamamladı
- Enterprise AI adoption hızlanmaya devam ediyor
- AI güvenlik ve etik konuları giderek daha fazla önem kazanıyor

---

## 💡 Bu Haftanın Tavsiyesi

AI tooling konusunda güncel kalmak için takip ettiğim kaynaklar: arXiv Sanity, Hugging Face Blog, The Batch (Andrew Ng) ve Papers With Code.

---

*Bu yazı her Pazartesi 09:00 UTC'de GitHub Actions tarafından otomatik olarak oluşturulmaktadır.*
`;

const fileName = `ai-week-${date}.md`;
const filePath = path.join(postsDir, fileName);

// Prevent duplicate for the same date
if (fs.existsSync(filePath)) {
  console.log(`⚠️  Bu tarih için zaten bir yazı mevcut: ${fileName}`);
  process.exit(0);
}

fs.writeFileSync(filePath, content, 'utf8');
console.log(`✅ Haftalık AI bülteni oluşturuldu: ${fileName}`);
