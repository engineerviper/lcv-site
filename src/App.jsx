import React, { useMemo, useState } from "react";

const SETTINGS = {
  coupleNames: "Ali Erhan Yılmaz & Büşra Sıla Güler",
  date: "07 Eylül 2025, Pazar",
  time: "19:00",
  venue: "La Rossa Düğün Salonu",
  city: "Ahlatlıbel, 06805 Çankaya / Ankara",
  mapUrl: "https://maps.app.goo.gl/TNrCCPGQXKBgDJ4e7",
  contactPhone: "+90 5xx xxx xx xx",
  FORM_ENDPOINT: "", // Netlify Forms kullanılacak
  maxGuests: 2,
  enableAdmin: true,
  invitationImage: "./WhatsApp-Invitation.jpeg", // public klasöründe olmalı
};

export default function WeddingRSVP() {
  const [form, setForm] = useState({
    fullName: "",
    attending: "",
    guests: 1,
    consent: false,
  });
  const [status, setStatus] = useState({ sending: false, sent: false, error: "" });

  const isAttending = form.attending === "katiliyorum";
  const guestMax = SETTINGS.maxGuests;

  const isValid = useMemo(() => {
    if (!form.fullName.trim()) return false;
    if (!form.attending) return false;
    if (isAttending && (form.guests < 1 || form.guests > guestMax)) return false;
    if (!form.consent) return false;
    return true;
  }, [form, isAttending, guestMax]);

  function updateField(k, v) {
    setForm((p) => ({ ...p, [k]: v }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ sending: true, sent: false, error: "" });
    try {
      // Netlify Forms application/x-www-form-urlencoded bekler
      const formEl = e.currentTarget;
      const fd = new FormData(formEl);

      // React state'lerini forma yansıt
      fd.set("fullName", form.fullName);
      fd.set("attending", form.attending || "");
      fd.set("guests", isAttending ? String(form.guests) : "0");
      fd.set("consent", form.consent ? "on" : "");

      const body = new URLSearchParams(fd).toString();
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (!res.ok) throw new Error(`Netlify ${res.status}`);

      setStatus({ sending: false, sent: true, error: "" });
    } catch (err) {
      setStatus({ sending: false, sent: false, error: err?.message || "Gönderim hatası" });
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white text-slate-800">
      {/* Üst Başlık */}
      <header className="w-full border-b border-emerald-200/60 bg-white/70 backdrop-blur">
        <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
            {SETTINGS.coupleNames}
          </h1>
        </div>
      </header>

      {/* Davetiye (solda) + Mekân (sağda) */}
      <section className="mx-auto max-w-5xl px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Sol: Davetiye */}
          <div className="flex flex-col items-center">
            <img
              src={SETTINGS.invitationImage}
              alt="Davetiye"
              className="max-w-md w-full rounded-3xl shadow-md border"
            />
            <p className="mt-4 text-slate-600 text-sm">Davetiyemiz</p>
          </div>

          {/* Sağ: Mekân Bilgisi */}
          <div className="rounded-3xl border bg-white shadow-sm p-6">
            <h3 className="text-lg font-semibold">Mekân Bilgisi</h3>
            <ul className="mt-2 text-sm text-slate-700 space-y-1">
              <li>📍 <strong>{SETTINGS.venue}</strong></li>
              <li>{SETTINGS.city}</li>
              <li>
                <a
                  className="underline decoration-emerald-400 underline-offset-4 hover:text-emerald-700"
                  href={SETTINGS.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Haritada Görüntüle
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Bilgi Kartı */}
      <section className="mx-auto max-w-3xl px-4 py-4">
        <div className="rounded-3xl border bg-white shadow-sm p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold">Katılım Durumu</h2>
          <p className="mt-2 text-slate-600">
            Lütfen katılım durumunuzu ve kişi sayısını aşağıdaki formdan bildiriniz.
          </p>
          <ul className="mt-4 text-sm text-slate-700 space-y-1">
            <li>📅 Tarih: <strong>{SETTINGS.date}</strong></li>
            <li>⏰ Saat: <strong>{SETTINGS.time}</strong></li>
          </ul>
        </div>
      </section>

      {/* Form – Netlify Forms Etkin */}
      <section className="mx-auto max-w-3xl px-4 pb-12">
        <form
          name="rsvp"
          method="POST"
          data-netlify="true"
          onSubmit={handleSubmit}
          className="rounded-3xl border bg-white shadow-sm p-6 md:p-8 space-y-6"
        >
          {/* Form tanımlayıcı */}
          <input type="hidden" name="form-name" value="rsvp" />
          {/* Buton seçimleri için gizli alan */}
          <input type="hidden" name="attending" value={form.attending} />

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">
              Ad Soyad <span className="text-rose-600">*</span>
            </label>
            <input
              name="fullName"
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              required
              placeholder="Örn. Ali Erhan Yılmaz"
              className="h-11 rounded-xl border px-3 outline-none focus:ring-2 focus:ring-emerald-300"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">
              Katılım Durumu <span className="text-rose-600">*</span>
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => updateField("attending", "katiliyorum")}
                className={`h-12 rounded-xl border-2 font-semibold transition-colors duration-200 ${
                  form.attending === "katiliyorum"
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-md"
                    : "bg-white text-emerald-700 border-emerald-300 hover:bg-emerald-50"
                }`}
              >
                Katılıyorum
              </button>
              <button
                type="button"
                onClick={() => updateField("attending", "katilamiyorum")}
                className={`h-12 rounded-xl border-2 font-semibold transition-colors duration-200 ${
                  form.attending === "katilamiyorum"
                    ? "bg-rose-600 text-white border-rose-600 shadow-md"
                    : "bg-white text-rose-700 border-rose-300 hover:bg-rose-50"
                }`}
              >
                Katılamıyorum
              </button>
            </div>
          </div>

          {isAttending && (
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Kişi Sayısı</label>
              <input
                name="guests"
                type="number"
                min={1}
                max={guestMax}
                value={form.guests}
                onChange={(e) =>
                  updateField("guests", Math.max(1, Math.min(guestMax, Number(e.target.value) || 1)))
                }
                className="h-11 w-20 text-center rounded-xl border"
              />
              <span className="text-sm text-slate-500">Maks. {guestMax}</span>
            </div>
          )}

          {/* KVKK Onayı */}
          <label className="flex items-start gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              name="consent"
              checked={form.consent}
              onChange={(e) => updateField("consent", e.target.checked)}
              className="mt-1 h-4 w-4"
            />
            <span>
              Kişisel verilerimin (ad, katılım bilgisi) davet organizasyonu amacıyla işlenmesini kabul ediyorum.
            </span>
          </label>

          <button
            type="submit"
            disabled={!isValid || status.sending}
            className={`h-11 min-w-[10rem] rounded-xl px-6 font-medium text-white shadow-sm ${
              !isValid || status.sending ? "bg-emerald-300 cursor-not-allowed" : "bg-emerald-600 hover:bg-emerald-700"
            }`}
          >
            {status.sending ? "Gönderiliyor…" : "LCV Gönder"}
          </button>

          {status.sent && (
            <div className="mt-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
              Teşekkürler! Katılım bilginiz kaydedildi.
            </div>
          )}
          {status.error && (
            <div className="mt-4 rounded-3xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
              Gönderim sırasında bir sorun oluştu. Lütfen tekrar deneyiniz. <br />
              <span className="text-xs">Hata: {status.error}</span>
            </div>
          )}
        </form>
      </section>

      <footer className="py-10 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {SETTINGS.coupleNames} – LCV Sistemi
      </footer>
    </div>
  );
}
