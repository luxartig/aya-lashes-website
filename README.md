# Aya lashes – Website

Statische, arabische Website (RTL): One-Pager plus `legal.html` und `privacy.html`. Kein Build-Schritt, kein CMS. Alle Dateien 1:1 auf den Webspace laden, fertig. Zum Ansehen `index.html` im Browser öffnen.

## Ordner

```
index.html            Startseite
legal.html            البيانات القانونية
privacy.html          سياسة الخصوصية
robots.txt, sitemap.xml
css/styles.css        Farben, Schriften, Layout (Variablen ganz oben)
js/config.js          HIER Kontaktdaten und Texte eintragen
js/main.js            Menü, Lightbox, FAQ, Dichte-Regler, Formular
js/animations.js      GSAP-Bewegungen
vendor/gsap/          GSAP 3.15.1 und ScrollTrigger (lokal)
fonts/                WOFF2-Schriften und Lizenzen
images/               Fotos, Varianten, SVGs
```

## Daten eintragen

**1. `js/config.js`** füllt alle sichtbaren Platzhalter auf allen drei Seiten. Leere Werte lassen den Platzhalter stehen.

- `whatsapp`: internationale Nummer, nur Ziffern: Ländercode + Nummer, ohne `+`, ohne `00`, ohne führende Null der Vorwahl. Daraus entsteht `wa.me/LändercodeNummer`. Solange der Wert leer ist, haben die Buttons einen gestrichelten Innenring und führen zur Hinweiszeile im Kontaktbereich.
- `phone`, `email`, `instagramHandle`, `instagramUrl`, `mapUrl`
- `durations`: Dauer für Extensions, Lashlifting, Brow-Lamination
- `text`: alle übrigen Platzhalter

**2. Suchen & Ersetzen** (liest Google bzw. WhatsApp direkt aus dem Code):

| Platzhalter | Dateien |
|---|---|
| `[رابط الموقع]` Domain mit https, ohne `/` am Ende | `index.html`, `legal.html`, `privacy.html`, `robots.txt`, `sitemap.xml` |
| `[رقم الهاتف]` `[البريد الإلكتروني]` `[العنوان]` `[المدينة]` `[رمز البلد]` `[ساعات العمل]` `[العملة]` | JSON-LD im Kopf der `index.html` (Währung als ISO-Code) |

`priceRange` und `sameAs` im JSON-LD erst ergänzen, wenn Währung und Instagram-URL feststehen.

**3. Direkt in `index.html`**

- `[تقييم 1]` bis `[تقييم 3]`, `[النص]`, `[الاسم الأول]`: nur echte, freigegebene Kundenstimmen
- `[صور قبل وبعد]`: Reserve-Sektion `#before-after`, per `hidden` unsichtbar
- `[نقطة إرسال النموذج]`: steht in `js/main.js`, erscheint nur ohne E-Mail-Adresse. Mit E-Mail öffnet das Formular das Mailprogramm der Besucherin.

## Alle Platzhalter vor dem Livegang

- **Kontakt:** `[رقم الواتساب]` `[رقم الهاتف]` `[البريد الإلكتروني]` `[حساب الإنستغرام]`
- **Ort und Zeiten:** `[العنوان]` `[العنوان الكامل]` `[المدينة]` `[المنطقة]` `[البلد]` `[رمز البلد]` `[ملاحظات الوصول]` `[أيام العمل وساعات العمل]` `[ساعات العمل]`
- **Preise und Angebot:** `[العملة]` `[السعر العادي، إن وُجد]` `[تاريخ بداية العرض]` `[تاريخ نهاية العرض]` `[المدة]`
- **Texte von Aya:** `[جملتان من آية عن أسلوبها وخبرتها وما يهمّها في العمل]` `[إرشادات العناية المعتمدة من آية]` `[إرشادات العناية من آية]` `[المدة التقريبية لكل خدمة — تُستكمل من آية]` `[موانع الاستعمال إن وُجدت — تُستكمل من آية]`
- **Stimmen:** `[تقييم 1]` `[تقييم 2]` `[تقييم 3]` `[النص]` `[الاسم الأول]`
- **Recht:** `[الاسم الكامل]` `[اسم النشاط]` `[الشكل القانوني]` `[الرقم الضريبي إن وُجد]` `[مزوّد الاستضافة]` `[مدة حفظ السجلات]` `[مدة حفظ الرسائل]` `[أداة التحليل، فقط بموافقة]` `[القانون المعتمد والجهة الرقابية المختصة]` `[تاريخ التحديث]`
- **Technik:** `[رابط الموقع]` `[نقطة إرسال النموذج]` `[صور قبل وبعد]`

Wenn die Pflegehinweise oder der Datenschutztext final sind, auch die Entwurfs-Hinweise entfernen: „إرشادات عامة حتى اعتماد قائمة آية“, „تعليمات عامة حتى تعتمد آية قائمتها“ und die Hinweiskästen oben auf den beiden Rechtsseiten.

## Bilder

Alle 8 Originale liegen unverändert in `images/`:
`aya-portrait.jpg`, `arbeit-01.jpg` bis `arbeit-07.jpg`.

Daraus erzeugt: WebP-Größen (`…-480.webp`, `…-800.webp`, volle Breite), `detail-01` bis `detail-06` (Ausschnitte für das Raster „تابعينا“), `og-image.jpg` (Vorschau beim Teilen, aus `arbeit-06`). Wer ein Foto austauscht, muss auch die WebP-Dateien gleichen Namens ersetzen.

SVG-Quellen: `wordmark.svg`, `lash-arc.svg` (Wimpernbogen im Hero), `brow-arc.svg` (Trenner), `lash-sweep.svg` (Wimpernschwung), `icon.svg`. Auf den Seiten stehen sie inline.

Noch offen: `[ملف الشعار]`, falls es eine offizielle Logo-Datei gibt. Bis dahin ist die Wortmarke in Great Vibes gesetzt und in Pfade umgewandelt.

## Schriften

El Messiri (400, 500), Cairo (400, 500, 600) und Great Vibes (400) liegen bereits als WOFF2 in `fonts/` und werden nur von dort geladen, ohne Anfrage an Google. Quelle für weitere Schnitte: npm-Pakete `@fontsource/el-messiri`, `@fontsource/cairo`, `@fontsource/great-vibes`, Ordner `files/`. Datei nach `fonts/` legen und oben in `styles.css` eine `@font-face`-Regel ergänzen. Lizenz: SIL Open Font License.

## Wichtig

- Keine Instagram-Embeds, keine Karten-Embeds, keine Tracker, keine Cookies. Darum gibt es kein Cookie-Banner.
- Vorschau-Modus: Alle drei HTML-Seiten sind per `<meta name="robots" content="noindex, nofollow">` für Suchmaschinen gesperrt. Zeile vor dem Livegang entfernen.
- `legal.html` und `privacy.html` sind Entwürfe. Erst mit echten, nach Landesrecht geprüften Angaben veröffentlichen.
- „عرض آخر السنة“ nach Ablauf entfernen: Sektion `#offer`, der Menüpunkt „العرض“ (zweimal), die Preise in den Leistungskarten samt Hinweiszeile und `hasOfferCatalog` im JSON-LD.

## ملخص بالعربية

قبل نشر الموقع يُرجى استكمال: رقم الواتساب والهاتف والبريد وحساب الإنستغرام، العنوان وساعات العمل، العملة وتاريخ العرض ومدة كل خدمة، نص آية عن نفسها وإرشادات العناية، شهادات حقيقية من العميلات، والبيانات القانونية وسياسة الخصوصية. تُكتب معظم البيانات في الملف `js/config.js`.
