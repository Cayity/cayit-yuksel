// Ücretsiz antrenman uygulamasına (antrenma.cayityuksel.com) giden bölüm
const METIN = {
  tr: {
    etiket: '/// ÜCRETSİZ',
    baslik: 'ANTRENMAN UYGULAMASI',
    aciklama: 'Kas haritasından bölgeni seç, hareketi çizimden izle, setlerini say. Üyelik yok.',
    maddeler: ['75 hareket, her biri çizimli anlatımla', 'Hazır programlar ve evde antrenman', 'Kalori ve makro hesabı'],
    dugme: 'ANTRENMANA BAŞLA',
    resim: 'Barla squat yapan Cayit Yüksel çizimi, ön bacak kası kırmızı',
  },
  en: {
    etiket: '/// FREE',
    baslik: 'WORKOUT APP',
    aciklama: 'Pick a muscle on the body map, watch the exercise in drawings and count your sets. No sign-up.',
    maddeler: ['75 exercises, each explained with drawings', 'Ready-made programs and home workouts', 'Calorie and macro calculator'],
    dugme: 'START TRAINING',
    resim: 'Drawing of Cayit Yüksel doing a barbell squat, quads highlighted in red',
  },
}

export default function WorkoutApp({ locale }: { locale: string }) {
  const dil = locale === 'en' ? 'en' : 'tr'
  const t = METIN[dil]
  const adres = `https://antrenma.cayityuksel.com/${dil}/`
  return (
    <section style={{ background: '#0a0a0a', padding: '4rem 0 1rem' }}>
      <div className="workout-app">
        <div>
          <p style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.2em', color: '#dc2626', textTransform: 'uppercase', marginBottom: '0.75rem' }}>{t.etiket}</p>
          <h2 style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 900, lineHeight: 1.1, color: 'white', margin: 0 }}>{t.baslik}</h2>
          <p style={{ color: '#9ca3af', marginTop: '1rem', fontSize: '1.1rem', lineHeight: 1.6 }}>{t.aciklama}</p>
          <ul style={{ listStyle: 'none', padding: 0, margin: '1.5rem 0 2rem' }}>
            {t.maddeler.map((m) => (
              <li key={m} style={{ color: '#e5e7eb', padding: '0.7rem 0', borderTop: '1px solid rgba(255,255,255,0.1)' }}>{m}</li>
            ))}
          </ul>
          <a href={adres} className="btn-primary" style={{ fontSize: '14px' }}>{t.dugme} ▶</a>
        </div>
        <a href={adres} className="workout-app-resim" tabIndex={-1}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/antrenman.webp" alt={t.resim} width={1080} height={1080} loading="lazy" />
        </a>
      </div>
      <style>{`
        .workout-app { max-width: 1100px; margin: 0 auto; padding: 0 2rem; display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; }
        .workout-app-resim img { display: block; width: 100%; height: auto; mask-image: radial-gradient(closest-side, #000 78%, transparent 100%); -webkit-mask-image: radial-gradient(closest-side, #000 78%, transparent 100%); }
        @media (max-width: 800px) {
          .workout-app { grid-template-columns: 1fr; gap: 1.5rem; }
        }
      `}</style>
    </section>
  )
}
