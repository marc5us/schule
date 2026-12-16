Vercel-Variante der KI-Funktion (ohne Netlify)

1. Ordner "vercel-chat" als eigenes Projekt bei vercel.com anlegen
   (Add New > Project > Ordner hochladen oder per GitHub verbinden).
2. Environment Variables setzen:
   - GEMINI_API_KEY         (wie bisher bei Netlify)
   - ALLOWED_ORIGIN         (z. B. https://marc5us-schule.web.app,https://marc5us-schule.firebaseapp.com)
   - GEMINI_IMAGE_MODEL     (optional, für Bilderzeugung)
   - GEMINI_TEXT_MODEL      (optional, falls das Textmodell geändert werden muss)
3. Deployen. Die Adresse lautet dann https://DEIN-PROJEKT.vercel.app/api/chat
4. In index.html die Zeile
     const CHAT_URL=EX_URL.replace("generate-exercises","chat");
   ersetzen durch
     const CHAT_URL="https://DEIN-PROJEKT.vercel.app/api/chat";
