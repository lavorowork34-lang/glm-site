## Project Summary
Sito web professionale per il Dott. Gian Lorenzo Malvasi, Chinesiologo, Posturologo Clinico e Biologo Nutrizionista. Il sito presenta un design moderno in 3D con effetti parallasse, una UI pulita e sezioni dedicate a servizi, biografia, metodo e risultati.

## Tech Stack
- Framework: Next.js (App Router)
- Styling: Tailwind CSS
- Animazioni: Framer Motion
- Componenti: Lucide React, Radix UI (via shadcn/ui)
- Database/Auth: Supabase (potenziale)

## Architecture
- `src/app`: Route del progetto (Home, Servizi, Chi Sono, etc.)
- `src/components`: Componenti UI riutilizzabili e sezioni della pagina
- `src/components/ui`: Componenti base di design (pulsanti, card, etc.)

## User Preferences
- **Stile**: Design 3D, UI/UX avanzata, animazioni fluide.
- **Contenuto**: Orientato alla salute ottimizzata, integrazione nutrizione/postura.
- **Immagini**: Preferenza per foto reali del professionista rispetto a quelle generate (Gemini).
- **Badge**: Ha richiesto la rimozione del badge "Salute Ottimizzata" vicino all'immagine.

## Project Guidelines
- Mantenere coerenza con il font 'Poppins' e 'Space Grotesk'.
- Utilizzare una palette basata sui toni del blu e dell'azzurro (sky/indigo).
- Assicurare la responsività su tutti i dispositivi.
- Posizionare elementi fluttuanti (come la card dei pazienti) in modo strategico per non coprire il contenuto principale.

## Common Patterns
- Utilizzo di `motion` di Framer Motion per ogni entrata di sezione.
- Glassmorphism per card e navigazione.
- Sfondi con gradienti dinamici e "background orbs".
