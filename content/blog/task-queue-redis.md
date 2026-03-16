---
title: "Node.js ile Dağıtık Görev Kuyruğu Nasıl Kurulur?"
date: "2026-03-01"
excerpt: "Redis kullanarak Node.js uygulamalarında ölçeklenebilir task queue sistemi kurma rehberi. BullMQ ile pratik örnekler."
cover: "/images/task-queue.jpg"
tags: ["Node.js", "Redis", "BullMQ", "Backend"]
---

# Node.js ile Dağıtık Görev Kuyruğu

Modern microservice mimarilerinde asenkron görev işleme kritik bir rol oynar. E-posta gönderme, rapor oluşturma, video işleme — bunların tümü bir task queue sistemi gerektirir.

## Neden Task Queue?

Uzun süren işlemleri HTTP request-response döngüsünden çıkarmak için:

- **Kullanıcı deneyimi:** Kullanıcı anında cevap alır
- **Güvenilirlik:** İş başarısız olsa retry yapılabilir
- **Ölçeklenebilirlik:** Worker sayısı artırılabilir

## BullMQ Kurulumu

```bash
npm install bullmq ioredis
```

## Temel Yapı

```typescript
import { Queue, Worker } from 'bullmq';
import Redis from 'ioredis';

const connection = new Redis({
  host: 'localhost',
  port: 6379,
});

// Queue oluştur
const emailQueue = new Queue('email', { connection });

// Job ekle
await emailQueue.add('send-welcome', {
  to: 'user@example.com',
  subject: 'Hoş Geldiniz',
});

// Worker tanımla
const worker = new Worker(
  'email',
  async (job) => {
    console.log('Job işleniyor:', job.data);
    await sendEmail(job.data);
  },
  { connection }
);
```

## Retry Mekanizması

```typescript
await emailQueue.add('send-email', data, {
  attempts: 3,
  backoff: {
    type: 'exponential',
    delay: 1000,
  },
});
```

## Production Tavsiyeleri

1. **Redis Sentinel veya Cluster** kullanın — tek node Redis production için yetersiz
2. **Dead Letter Queue** tanımlayın — başarısız job'ları izleyin
3. **Job priorities** belirleyin — kritik işler önce işlensin
4. **Metrics** ekleyin — queue derinliği ve processing time izleyin

Bu pattern'ı kendi projelerimde yaygın olarak kullanıyorum ve gerçekten fark yaratıyor!
