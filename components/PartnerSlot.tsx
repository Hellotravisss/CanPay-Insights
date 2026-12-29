'use client';
import { getPartner } from '../lib/partners';

/**
 * Renders one commercial slot, or nothing at all.
 *
 * The "or nothing at all" is the important half: if the partner has no approved
 * link, or we are outside its season, this component emits no markup — no empty
 * box, no placeholder. A reader should never see a slot advertising that a slot
 * exists.
 */
// The disclosure in the site's ten languages; the partner copy itself is the
// English in lib/partners.ts.
const DISCLOSURE: Record<string, { text: string; how: string }> = {
  en: { text: 'Paid referral link — we may earn a commission at no cost to you. It never affects our numbers.', how: 'How this works' },
  fr: { text: 'Lien de parrainage rémunéré — nous pouvons toucher une commission, sans frais pour vous. Cela n’influence jamais nos chiffres.', how: 'Comment ça marche' },
  zh: { text: '付费推荐链接：我们可能获得佣金，你不需要多付钱。这不会影响我们的任何数字。', how: '了解详情' },
  es: { text: 'Enlace de referido pagado: podemos recibir una comisión sin costo para ti. Nunca afecta nuestras cifras.', how: 'Cómo funciona' },
  ko: { text: '유료 추천 링크입니다. 추가 비용 없이 저희가 수수료를 받을 수 있으며, 계산 결과에는 전혀 영향을 주지 않습니다.', how: '자세히 보기' },
  hi: { text: 'सशुल्क रेफ़रल लिंक — आपको बिना किसी अतिरिक्त लागत के हमें कमीशन मिल सकता है। इससे हमारे आंकड़ों पर कभी असर नहीं पड़ता।', how: 'यह कैसे काम करता है' },
  pa: { text: 'ਭੁਗਤਾਨ ਵਾਲਾ ਰੈਫ਼ਰਲ ਲਿੰਕ — ਤੁਹਾਡੇ ਲਈ ਬਿਨਾਂ ਕਿਸੇ ਵਾਧੂ ਖਰਚੇ ਦੇ ਸਾਨੂੰ ਕਮਿਸ਼ਨ ਮਿਲ ਸਕਦਾ ਹੈ। ਇਹ ਸਾਡੇ ਅੰਕੜਿਆਂ ਨੂੰ ਕਦੇ ਪ੍ਰਭਾਵਿਤ ਨਹੀਂ ਕਰਦਾ।', how: 'ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ' },
  tl: { text: 'Bayad na referral link — maaari kaming kumita ng komisyon nang walang dagdag na gastos sa iyo. Hindi nito kailanman naaapektuhan ang aming mga numero.', how: 'Paano ito gumagana' },
  uk: { text: 'Платне реферальне посилання — ми можемо отримати комісію без жодних витрат для вас. Це ніколи не впливає на наші розрахунки.', how: 'Як це працює' },
  vi: { text: 'Liên kết giới thiệu có trả phí — chúng tôi có thể nhận hoa hồng mà bạn không mất thêm chi phí. Điều này không bao giờ ảnh hưởng đến các con số của chúng tôi.', how: 'Cách hoạt động' },
};

export default function PartnerSlot({ id, lang = 'en' }: { id: string; lang?: string }) {
  const p = getPartner(id);
  if (!p) return null;
  const disc = DISCLOSURE[lang] ?? DISCLOSURE.en;

  return (
    <aside className="mt-8 rounded-2xl border border-line bg-white p-5">
      <p className="text-sm leading-6 text-ink-3">{p.blurb}</p>
      <a
        href={p.url}
        target="_blank"
        rel={p.paid ? 'sponsored noopener noreferrer' : 'noopener noreferrer'}
        className="mt-3 inline-block rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white no-underline hover:bg-ink-2"
      >
        {p.label} →
      </a>
      {p.paid && (
        <p className="mt-2 text-[11px] text-mute">
          {disc.text} <a href="/affiliate-disclosure" className="underline">{disc.how}</a>.
        </p>
      )}
    </aside>
  );
}
