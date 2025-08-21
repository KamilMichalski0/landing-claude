# Landing Page - Kurs Gemini CLI

Piękna, responsywna strona landing page dla pierwszego polskiego kursu Gemini CLI z integracją Sendy do zbierania waitlisty.

## 🚀 Funkcjonalności

### ✨ Design i UX
- **Nowoczesny gradient design** z efektami glass morphism
- **Responsywny layout** - działa na wszystkich urządzeniach
- **Animacje scroll** - płynne animacje podczas przewijania
- **Terminal interaktywny** - animowany terminal pokazujący Gemini CLI w akcji
- **Smooth scrolling** - płynne przewijanie do sekcji

### 📝 Sekcje strony
1. **Hero Section** - główny nagłówek z CTA i animowanym terminalem
2. **Problem Section** - identyfikacja problemów użytkowników
3. **Solution Section** - prezentacja Gemini CLI jako rozwiązania
4. **Course Content** - szczegółowy program kursu (5 modułów)
5. **Benefits Section** - korzyści z ukończenia kursu
6. **Social Proof** - testimoniale i statystyki
7. **Pricing** - 3 pakiety cenowe (Basic, Pro, Premium)
8. **FAQ** - najczęściej zadawane pytania
9. **Final CTA** - ostateczne wezwanie do działania

### 🔧 Funkcjonalności techniczne
- **Modal waitlisty** - elegancki popup do zapisu
- **Walidacja formularza** - sprawdzanie poprawności email
- **Integracja Sendy** - automatyczne dodawanie do listy mailingowej
- **Analytics tracking** - śledzenie konwersji (GA4, Facebook Pixel)
- **Accessibility** - obsługa klawiatury, focus states
- **SEO optimized** - meta tagi, structured data

## 🛠 Konfiguracja Sendy

### Wymagane kroki:

1. **Zainstaluj Sendy** na swoim serwerze lub użyj hostingu
2. **Stwórz listę** dla waitlisty kursu
3. **Zaktualizuj konfigurację** w `script.js`:

```javascript
const SENDY_URL = 'https://your-sendy-domain.com/subscribe';
const LIST_ID = 'your-list-id';
```

### Znajdowanie List ID:
1. Zaloguj się do panelu Sendy
2. Przejdź do listy subskrybentów
3. Kliknij "View all lists"
4. ID listy znajdziesz w URL: `/app?i=YOUR_LIST_ID`

### Konfiguracja CORS:
Jeśli masz problemy z CORS, dodaj do `.htaccess` Sendy:
```apache
Header set Access-Control-Allow-Origin "*"
Header set Access-Control-Allow-Methods "POST, GET, OPTIONS"
Header set Access-Control-Allow-Headers "Content-Type"
```

## 📊 Analytics i śledzenie

### Google Analytics 4
Dodaj swój Measurement ID w sekcji head HTML:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

### Facebook Pixel
Zastąp `YOUR_PIXEL_ID` w kodzie Facebook Pixel.

### Śledzenie konwersji
- Zapis na waitlistę
- Kliknięcia CTA
- Głębokość przewijania
- Interakcje z FAQ

## 🎨 Personalizacja

### Kolory (zmień w CSS):
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f59e0b;
    --success-color: #10b981;
    --danger-color: #dc2626;
}
```

### Czcionki:
Domyślnie używa Inter z Google Fonts. Można zmienić w `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

### Ceny:
Zaktualizuj ceny w sekcji pricing w HTML i JavaScript (dla analytics).

## 🚀 Wdrożenie

### 1. Upload plików:
```
index.html
style.css  
script.js
README.md
```

### 2. Konfiguracja DNS:
Skieruj domenę na hosting z plikami.

### 3. SSL:
Upewnij się, że masz certyfikat SSL (HTTPS).

### 4. Testowanie:
- Sprawdź formularz zapisu
- Przetestuj na różnych urządzeniach
- Zweryfikuj integrację analytics

## 📱 Responsywność

Strona jest w pełni responsywna z breakpointami:
- **Desktop**: >768px
- **Tablet**: 481px - 768px  
- **Mobile**: ≤480px

## ⚡ Performance

### Optymalizacje:
- Minifikacja CSS/JS (zalecane dla produkcji)
- Lazy loading obrazów
- Preload kluczowych fontów
- Compressed assets

### PageSpeed Tips:
1. Użyj CDN dla bibliotek
2. Skompresuj obrazy
3. Włącz gzip na serwerze
4. Użyj cache headers

## 🔒 Bezpieczeństwo

- Walidacja po stronie klienta i serwera
- Sanityzacja inputów
- HTTPS only
- GDPR compliance checkbox
- Honeypot dla botów (opcjonalne)

## 📈 Konwersja

### A/B Testing:
Możesz testować różne warianty:
- Nagłówków CTA
- Kolorów przycisków  
- Tekstów testimoniali
- Cen i pakietów

### Heat mapping:
Zainstaluj narzędzia jak Hotjar lub Crazy Egg do analizy zachowań.

## 🆘 Troubleshooting

### Formularz nie działa:
1. Sprawdź URL Sendy i List ID
2. Zweryfikuj konfigurację CORS
3. Sprawdź console browser na błędy JS

### Problemy z responsywnością:
1. Wyczyść cache przeglądarki
2. Sprawdź viewport meta tag
3. Zweryfikuj media queries w CSS

### Analytics nie śledzą:
1. Sprawdź czy kody śledzące są poprawne
2. Użyj Google Tag Assistant
3. Zweryfikuj czy nie blokuje adblock

## 📞 Wsparcie

Jeśli potrzebujesz pomocy z konfiguracją:
1. Sprawdź console przeglądarki na błędy
2. Zweryfikuj konfigurację Sendy
3. Przetestuj formularz w trybie incognito

---

**Sukces!** 🎉 Masz teraz profesjonalną landing page gotową do zbierania leadów na kurs Gemini CLI.