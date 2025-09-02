// src/WeddingRSVP.jsx
import React, { useState, useMemo, useEffect } from "react";
import {
  Box, Heading, Text, Input, Button, NumberInput, NumberInputField,
  Checkbox, Link, VStack, HStack, Stack, Divider, useColorModeValue, SimpleGrid
} from "@chakra-ui/react";
import { ChevronDownIcon } from "@chakra-ui/icons";
import { motion } from "framer-motion";

const SETTINGS = {
  brideFull: "Büşra Sıla\u00A0Güler",
  groomFull: "Ali Erhan\u00A0Yılmaz",
  date: "07 Eylül 2025, Pazar",       // Üstte büyük puntolu tarih
  time: "19:00",                      // Düğün
  ceremonyTime: "19:30",              // Nikah
  venue: "La Rossa Düğün Salonu",
  city: "Ahlatlıbel, 06805 Çankaya / Ankara",
  mapUrl: "https://maps.app.goo.gl/TNrCCPGQXKBgDJ4e7",
  maxGuests: 2,
  deadlineText: "LCV Son Tarih: 02 Eylül 2025",
  weatherAtEvent: {
    message: "Ahlatlıbel Parkı'nda hafif esintili ve açık bir yaz sonu akşamı sizleri bekliyor."
  },
  // Geri sayım hedefi (Europe/Istanbul, UTC+3)
  eventISO: "2025-09-07T19:00:00+03:00",
};

// Google Maps embed
const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  `${SETTINGS.venue}, ${SETTINGS.city}`
)}&output=embed`;

/* ===== Dekoratif SVG Çiçek (kartın İÇİNDE) ===== */
const CornerFlower = ({ flip = false, ...props }) => (
  <Box
    as="svg"
    viewBox="0 0 200 200"
    width={["110px","150px","180px"]}
    opacity={0.22}
    transform={flip ? "scaleX(-1)" : undefined}
    pointerEvents="none"
    {...props}
  >
    <defs>
      <linearGradient id="petal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#D6BF8D"/>
        <stop offset="100%" stopColor="#C7A96B"/>
      </linearGradient>
    </defs>
    <path d="M40 120 C20 80, 60 40, 100 60 C140 80, 120 140, 80 150 Z" fill="url(#petal)"/>
    <path d="M110 70 C140 40, 180 60, 160 100 C140 140, 90 120, 110 70 Z" fill="url(#petal)" opacity="0.85"/>
    <circle cx="105" cy="95" r="10" fill="#C7A96B" />
    <path d="M85 120 Q105 95 125 110" stroke="#B9975A" strokeWidth="1.2" fill="none" opacity="0.7"/>
  </Box>
);

/* ===== Zarif süs çizgisi ===== */
const Flourish = (props) => (
  <Box as="svg" viewBox="0 0 200 20" width="160px" {...props}>
    <path
      d="M2 10 H70 C85 10, 85 2, 100 2 C115 2, 115 10, 130 10 H198"
      fill="none"
      stroke="currentColor"
      strokeOpacity="0.45"
      strokeWidth="1.2"
    />
    <path
      d="M100 2 Q96 10, 100 18 Q104 10, 100 2 Z"
      fill="currentColor"
      fillOpacity="0.28"
    />
  </Box>
);

/* ===== Geri Sayım ===== */
function useCountdown(targetISO) {
  const [left, setLeft] = useState(() => Math.max(0, new Date(targetISO).getTime() - Date.now()));
  useEffect(() => {
    const id = setInterval(() => {
      setLeft(Math.max(0, new Date(targetISO).getTime() - Date.now()));
    }, 1000);
    return () => clearInterval(id);
  }, [targetISO]);
  const total = Math.floor(left / 1000);
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return { days, hours, minutes, seconds, finished: total === 0 };
}

function InlineCountdown() {
  const fg = useColorModeValue("gray.800", "gray.100");
  const sub = useColorModeValue("gray.600", "gray.300");
  const chipBg = useColorModeValue("gray.50","whiteAlpha.100");
  const { days, hours, minutes, seconds } = useCountdown(SETTINGS.eventISO);

  const items = [
    { label: "Gün", value: days },
    { label: "Saat", value: hours },
    { label: "Dakika", value: minutes },
    { label: "Saniye", value: seconds },
  ];

  return (
    <Box mt={3}>
      <SimpleGrid columns={[4,4]} spacing={[2,3]}>
        {items.map((it, idx) => (
          <Box
            key={idx}
            textAlign="center"
            p={[2,3]}
            borderRadius="xl"
            bg={chipBg}
            minW={0}
            sx={{ whiteSpace: "nowrap" }}
          >
            <Heading fontSize={["lg","xl"]} color={fg} lineHeight="1" sx={{ fontVariantNumeric: "tabular-nums" }}>
              {String(it.value).padStart(2, "0")}
            </Heading>
            <Text fontSize={["10px","11px"]} color={sub}>{it.label}</Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}

/* ===== Davetiye (sayaç davet cümlesinden sonra, çiçekler kartın içinde) ===== */
function InvitationCard() {
  const surface = useColorModeValue("rgba(255,255,255,0.82)", "rgba(17,24,39,0.6)");
  const fg = useColorModeValue("#1f2937", "#e5e7eb");
  const gold = useColorModeValue("#C7A96B", "#D6BF8D");
  const sub = useColorModeValue("#475569", "#cbd5e1");
  const chipBg = useColorModeValue("green.50", "whiteAlpha.100");
  const chipBd = useColorModeValue("rgba(16,185,129,.35)", "rgba(214,191,141,.45)");

  return (
    <Box
      position="relative"
      maxW="48rem"
      mx="auto"
      mb={10}
      borderRadius="3xl"
      overflow="hidden"
      bgGradient="linear(to-b, rgba(255,255,255,0.95), rgba(243,250,246,0.92))"
      boxShadow="0 8px 28px rgba(16,185,129,.18)"
    >
      <Box position="relative" p={[6, 8]} bg={surface} backdropFilter="blur(6px)">
        {/* ÇİÇEKLER: kartın içinde */}
        <CornerFlower position="absolute" top={-8} left={-8} zIndex={1} />
        <CornerFlower position="absolute" top={-8} right={-8} flip zIndex={1} />

        <Box position="relative" zIndex={2}>
          {/* Monogram */}
          <VStack spacing={3} mb={1}>
            <Box
              as={motion.div}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              borderRadius="full"
              border={`1.5px solid ${gold}`}
              color={gold}
              px={4}
              py={2}
              fontWeight={600}
              letterSpacing="0.12em"
            >
              S • E
            </Box>

            {/* Üst tarih (büyük) */}
            <Heading
              as="div"
              fontWeight={700}
              textAlign="center"
              color={useColorModeValue("green.800","green.100")}
              fontSize={["xl","2xl","3xl"]}
              lineHeight="1.15"
            >
              {SETTINGS.date}
            </Heading>

            {/* Düğün & Nikah saat çipleri */}
            <HStack spacing={2} wrap="wrap" justify="center">
              <Box px={3} py={1} borderRadius="full" bg={chipBg} border="1px solid" borderColor={chipBd} fontWeight={600} sx={{ fontVariantNumeric: "tabular-nums" }}>
                Düğün: {SETTINGS.time}
              </Box>
              <Box px={3} py={1} borderRadius="full" bg={chipBg} border="1px solid" borderColor={chipBd} fontWeight={600} sx={{ fontVariantNumeric: "tabular-nums" }}>
                Nikah: {SETTINGS.ceremonyTime}
              </Box>
            </HStack>
          </VStack>

          <Flourish mx="auto" color={gold} />

          {/* İsimler */}
          <Heading
            as="h1"
            textAlign="center"
            letterSpacing="tight"
            my={2}
            color={fg}
            fontFamily="'Playfair Display', ui-serif, Georgia, serif"
            fontSize={["lg", "xl", "2xl", "3xl"]}
            lineHeight={1.12}
            sx={{ wordBreak: "keep-all" }}
          >
            <Box as="span" whiteSpace="nowrap">{SETTINGS.brideFull}</Box>
            <Box as="span" mx={2} aria-hidden="true">&nbsp;&amp;&nbsp;</Box>
            <Box as="span" whiteSpace="nowrap">{SETTINGS.groomFull}</Box>
          </Heading>

          <Flourish mx="auto" color={gold} mb={3} />

          {/* Davet cümlesi */}
          <Text textAlign="center" color={sub}>
            Bu özel günümüzde sizleri aramızda görmekten mutluluk duyarız.
          </Text>

          {/* Geri sayım */}
          <InlineCountdown />

          <Divider borderColor="rgba(0,0,0,0.08)" my={4} />

          <Text textAlign="center" fontSize="sm" color={sub}>
            {SETTINGS.deadlineText}
          </Text>
          <Text textAlign="center" fontSize="sm" color={sub} mt={1}>
            Lütfen katılım durumunuzu aşağıdaki form ile iletiniz.
          </Text>

          {/* Formu Aç butonu */}
          <Box textAlign="center" mt={3}>
            <Button
              size="sm"
              leftIcon={<ChevronDownIcon />}
              colorScheme="green"
              variant="outline"
              onClick={() => document.getElementById("form-section")?.scrollIntoView({ behavior: "smooth" })}
            >
              Formu Aç
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

/* ===== Hava Durumu (ikonlu metin) ===== */
function WeatherPanel() {
  const cardBg = useColorModeValue("white", "gray.800");
  const sub = useColorModeValue("gray.600", "gray.300");
  return (
    <Box flex={2} p={6} bg={cardBg} borderRadius="3xl" boxShadow="sm">
      <Heading size="md" mb={2}>Hava Durumu</Heading>
      <Text color={sub}>
        ☀️ 26°C / 🌙 19°C – {SETTINGS.weatherAtEvent.message}
      </Text>
    </Box>
  );
}

export default function WeddingRSVP() {
  const [form, setForm] = useState({ fullName: "", attending: "", guests: 1, consent: false });
  const [submitting, setSubmitting] = useState(false);

  // Raporlama alanları
  const [submittedAt] = useState(() => new Date().toISOString());
  const [submissionId] = useState(
    () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
  );

  const isAttending = form.attending === "katiliyorum";
  const guestMax = SETTINGS.maxGuests;

  const isValid = useMemo(() => {
    if (!form.fullName.trim()) return false;
    if (!form.attending) return false;
    if (isAttending && (form.guests < 1 || form.guests > guestMax)) return false;
    if (!form.consent) return false;
    return true;
  }, [form, isAttending, guestMax]);

  const updateField = (key, value) => setForm((p) => ({ ...p, [key]: value }));
  const handleNameChange = (e) => updateField("fullName", (e.target.value || "").toLocaleUpperCase("tr-TR"));

  /* ===== AJAX Submit: Sadece Netlify Forms’a POST + Teşekkür ekranı =====
     (Google Sheets’e aktarım, Netlify Outgoing Webhook ile sunucu tarafında yapılır.) */
  const handleSubmitAjax = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Netlify Forms — tekil payload
      const payload = new URLSearchParams();
      payload.set("form-name", "lcv");
      payload.set("fullName", form.fullName);
      payload.set("attending", form.attending || "");
      payload.set("guests", isAttending ? String(form.guests) : "0");
      payload.set("consent", form.consent ? "on" : "");
      payload.set("submitted_at", submittedAt);
      payload.set("submission_id", submissionId);

      const r = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
        body: payload.toString(),
        keepalive: true,
      });
      if (!r.ok) throw new Error(`Netlify ${r.status}`);

      // Teşekkür ekranına yönlendirme (parametrelerle)
      const params = new URLSearchParams({
        name: form.fullName,
        attending: form.attending,
        guests: isAttending ? String(form.guests) : "0",
      });
      window.location.replace(`/success.html?${params.toString()}`);
    } catch (err) {
      setSubmitting(false);
      alert(`Gönderim hatası: ${err?.message || "Bilinmeyen hata"}`);
    }
  };

  // Sayfa arka planı: degrade + krem/altın damla dokusu
  const bg = useColorModeValue("linear(to-b, green.50, white)", "linear(to-b, gray.900, gray.800)");

  return (
    <Box
      position="relative"
      bgGradient={bg}
      minH="100vh"
      py={[6, 10]}
      px={4}
      overflow="hidden"
      _before={{
        content: '""',
        position: "absolute",
        inset: 0,
        backgroundImage: `
          radial-gradient(2px 2px at 16px 16px, rgba(199,169,107,0.22) 40%, transparent 41%),
          radial-gradient(1.5px 1.5px at 8px 8px, rgba(214,191,141,0.18) 40%, transparent 41%)
        `,
        backgroundSize: "28px 28px, 28px 28px",
        opacity: 0.5,
        pointerEvents: "none",
      }}
    >
      <Box position="relative" zIndex={1}>
        {/* Davetiye */}
        <InvitationCard />

        {/* Mekân Bilgisi */}
        <Stack direction={["column","column","row"]} maxW="3xl" mx="auto" spacing={6} mb={8} align="stretch">
          <Box flex={2} p={6} bg="white" borderRadius="3xl" boxShadow="sm">
            <Heading size="md" mb={2}>Mekân Bilgisi</Heading>
            <VStack align="start" spacing={1} fontSize="sm" color="gray.700">
              <Text>📍 <strong>{SETTINGS.venue}</strong></Text>
              <Text>{SETTINGS.city}</Text>
              <Link href={SETTINGS.mapUrl} isExternal color="green.600" textDecoration="underline">
                Haritada Görüntüle
              </Link>
            </VStack>
          </Box>
        </Stack>

        {/* Harita */}
        <Box maxW="3xl" mx="auto" p={0} borderRadius="3xl" overflow="hidden" boxShadow="sm" bg="white" mb={8}>
          <iframe
            src={embedSrc}
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "320px" }}
            loading="lazy"
            title="Google Map"
          />
        </Box>

        {/* Hava Durumu */}
        <Box maxW="3xl" mx="auto" mb={8}>
          <WeatherPanel />
        </Box>

        {/* Form */}
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Box id="form-section" maxW="3xl" mx="auto" p={8} bg="white" borderRadius="3xl" boxShadow="sm">
            <Heading size="lg" mb={2}>Katılım Durumu</Heading>
            <Text mb={2} color="gray.600">
              Lütfen katılım durumunuzu ve kişi sayısını aşağıdaki formdan bildiriniz.
            </Text>
            <Text fontSize="sm" mb={4} color="gray.600">
              {SETTINGS.deadlineText}
            </Text>

            <form
              name="lcv"
              method="POST"
              data-netlify="true"
              acceptCharset="UTF-8"
              data-netlify-honeypot="bot-field"
              action="/success.html"          /* JS kapalıysa fallback */
              onSubmit={handleSubmitAjax}     /* AJAX + redirect */
            >
              {/* Netlify zorunlu alanı */}
              <input type="hidden" name="form-name" value="lcv" />
              {/* Raporlama alanları */}
              <input type="hidden" name="submitted_at" value={submittedAt} />
              <input type="hidden" name="submission_id" value={submissionId} />
              {/* Honeypot */}
              <Box display="none"><Input name="bot-field" /></Box>

              <VStack spacing={4} align="stretch">
                <Box>
                  <Text fontSize="sm" fontWeight="medium">
                    Ad Soyad <Text as="span" color="red.500">*</Text>
                  </Text>
                  <Input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleNameChange}
                    placeholder="Örn. MEHMET KAYA"
                    size="lg"
                    borderRadius="2xl"
                    focusBorderColor="green.400"
                    textTransform="uppercase"
                    autoCapitalize="characters"
                    autoComplete="name"
                    required
                  />
                </Box>

                <HStack spacing={4}>
                  <Button
                    type="button"
                    onClick={() => updateField("attending", "katiliyorum")}
                    colorScheme={form.attending === "katiliyorum" ? "green" : "gray"}
                    flex={1}
                    borderRadius="xl"
                  >
                    Katılıyorum
                  </Button>
                  <Button
                    type="button"
                    onClick={() => updateField("attending", "katilamiyorum")}
                    colorScheme={form.attending === "katilamiyorum" ? "red" : "gray"}
                    flex={1}
                    borderRadius="xl"
                  >
                    Katılamıyorum
                  </Button>
                </HStack>

                {/* Katılıyorsa kişi sayısı alanı DOM’da görünür; katılmıyorsa DOM’da yok */}
                {form.attending === "katiliyorum" && (
                  <Box>
                    <Text fontSize="sm" fontWeight="medium">Kişi Sayısı</Text>
                    <NumberInput
                      min={1}
                      max={SETTINGS.maxGuests}
                      value={form.guests}
                      onChange={(_, num) => {
                        const n = Number.isFinite(num) ? num : 1;
                        const safe = Math.max(1, Math.min(SETTINGS.maxGuests, n));
                        updateField("guests", safe);
                      }}
                    >
                      <NumberInputField name="guests" borderRadius="2xl" size="lg" focusBorderColor="green.400"/>
                    </NumberInput>
                    <Text fontSize="xs" color="gray.500">Maks. {SETTINGS.maxGuests}</Text>
                  </Box>
                )}

                <Checkbox
                  isChecked={form.consent}
                  onChange={(e) => updateField("consent", e.target.checked)}
                  name="consent"
                  required
                >
                  Kişisel verilerimin (ad, katılım bilgisi) davet organizasyonu amacıyla işlenmesini kabul ediyorum.
                </Checkbox>

                <Button
                  type="submit"
                  colorScheme="green"
                  size="lg"
                  isDisabled={!isValid || submitting}
                  isLoading={submitting}
                  w="100%"
                >
                  LCV Gönder
                </Button>
              </VStack>
            </form>
          </Box>
        </motion.div>

        <Box textAlign="center" mt={10} fontSize="xs" color="gray.600">
          © {new Date().getFullYear()} {SETTINGS.brideFull} & {SETTINGS.groomFull} – LCV Sistemi
        </Box>
      </Box>
    </Box>
  );
}
