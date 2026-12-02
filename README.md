# Malenkaya Istoriya Dlya Tebya

Build the ACTUAL complete working React + TypeScript + Tailwind website now. Project name: Маленькая история для тебя. This is a private-feeling romantic birthday gift site for my girlfriend, in Russian. Do not make a generic landing page or mockup. Implement the whole experience with working interactions, responsive styling, and no backend/database/auth.

DESIGN DIRECTION
Warm, intimate minimalist digital scrapbook/editorial journal. Warm ivory/off-white (#f8f5ef), muted dusty rose (#b77c7c), warm dark brown typography. Playfair Display or another elegant serif for headings; clean sans for body. Fine hairline dividers, delicate shadows, tiny restrained heart/star details, generous whitespace. No neon pink, stock photos, childish graphics, excessive particles, business/corporate cards. Smooth restrained fades and tiny upward transitions; respect prefers-reduced-motion. Mobile-first, optimized for 320px+ screens and common Android/iPhone widths. Tablet/desktop should feel intentionally composed, not a stretched mobile UI. No horizontal overflow.

EXPERIENCE: 6 sequential chapters, one continuous app
1. Opening, exact copy: Heading У меня есть кое-что особенное для тебя... Supporting Но сначала тебе предстоит открыть несколько маленьких сюрпризов ♡ Button Начать наше маленькое приключение. Do NOT show any birthday greeting or letter here. Add only a subtle animated heart motif.
2. Memories gallery: editable photo configuration, three elegant Polaroid/editorial photo cards, with placeholder image assets created locally (not internet stock photos). Tapping opens an accessible enlarged modal with personal caption, close button and Escape close. Mark each photo as explored; only after all required photos were opened show Идём дальше ♡.
3. Relationship quiz: placeholder prompt [ADD A PERSONAL QUESTION ABOUT OUR RELATIONSHIP], three answer placeholders [ANSWER 1], [ANSWER 2], [ANSWER 3]. Configurable correct answer ID in a single content config module. Correct answer shows Ты меня слишком хорошо знаешь ♡ and unlocks next action. Wrong answer shows a sweet non-shaming retry message. No frustrating quiz.
4. Three interactive reason cards titled Твоя улыбка, Твоя доброта, То, как ты смотришь на меня. On tap smoothly reveal placeholder messages [PERSONAL REASON 1], [PERSONAL REASON 2], [PERSONAL REASON 3]. Next button appears only once all are opened.
5. Envelope: copy Кажется, самое главное впереди... and Я приготовил для тебя кое-что особенное. Tappable envelope with small heart seal, delicate opening animation; reveal note Это письмо я написал специально для тебя ♡; only a separate Открыть письмо button takes visitor to stage 6.
6. Final climax: birthday heading С днём рождения, моя любимая!, one or two of the configured personal photos, beautifully typeset editable birthday letter placeholder [INSERT MY PERSONAL BIRTHDAY LETTER HERE] and signature Всегда твой, [MY NAME] ♡. Do not expose this chapter at any earlier stage. Reveal the final letter gently, avoid fast typewriter effect. Add Прочитать ещё раз action which replays reveal / scrolls to the top of letter.

INTERACTION / LOGIC — ALL MUST WORK
- Stage state and achievements persisted in localStorage. Store photos viewed, quiz solved, reasons opened, envelope opened, and final unlock. On refresh restore current stage but validate it against earned milestones.
- Stage progress indicator (6 quiet dots or fine line) always reflects actual stage.
- Back button on stages 2-5 (and optionally 6) returns to earlier stage; do not let progress be skipped forward by clicking progress indicator.
- Next stage is gated by completion of previous stage's actions.
- Final stage can be entered ONLY after opening envelope AND explicitly pressing Открыть письмо. Do not render/show final greeting content in earlier stages or merely hide it visually.
- A discreet restart control with confirmation resets entire journey and localStorage.
- Background music control always visible in a corner. No autoplay. Visitor explicitly presses play/pause. Use local audio path placeholder /music/our-song.mp3 and sensible low volume. Show graceful missing-file error or nonintrusive tooltip if file is absent, do not crash. Avoid music disrupting letter reading.
- All controls keyboard accessible, semantic, touch-friendly. Accessible modal/dialog, Escape handling, focus-visible states, alt text, sufficient contrast. prefers-reduced-motion support.
- Use only local photo placeholders / SVGs created in project; never use random stock imagery or external remote image URLs.
- Make all editable personal content easy to replace in one obvious file e.g. src/content.ts: photo paths+captions, question/options/correct id, three card messages, main letter + sign-off, final photos, audio path+volume. Add clear comments and README.
- Use simple reusable components, clean TypeScript, maintainable structure. No database or visitor tracking.
- Ensure no login, no signup.

VISUAL QUALITY
Use coherent editorial layout, precise alignment, modest rounded corners, delicate shadows, exquisite typography, subtle rose accents, beautiful photo treatment, generous breathing room. On mobile keep all elements legible and easy to tap one-handed; do not force a fixed-height layout if letter must scroll. Desktop may use subtle split/asymmetric composition where it helps but keep same intimate visual language. Avoid unnecessary UI clutter.

VALIDATION BEFORE FINISHING
Run the build and fix TypeScript/lint/build errors. Inspect the preview at narrow mobile (~360-390px) and desktop (~1440px). Specifically verify: stage 1 contains no birthday greeting; stages are sequential; cannot skip final; back works; all image placeholders render; modal works; answer selection gates progression; all three cards gate progression; envelope and separate open-letter CTA work; letter readable; music requires user click; no horizontal overflow; reduced motion.
Finish all 6 chapters, don't stop at a skeleton or ask questions. Use placeholders where the user's personal details/photos/music are unknown.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://malenkaya-istoriya-dlya-tebya.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a6d95b14-896e-4b73-b3e3-639e45551843).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```


## Фото уже добавлены

Три фотографии из переписки добавлены в `public/photos/photo-1.webp`, `photo-2.webp` и `photo-3.webp`. Они сохранены в исходных пропорциях и сжаты для более быстрой загрузки на телефоне. Пути и описания обновлены в `src/content.ts`. Подписи к фото пока остаются личными плейсхолдерами — их можно заменить там же.
