# SCP Foundation — Classified Archives

Mobile-first справочник на Vite, vanilla JavaScript и Capacitor. Все начальные карточки явно помечены как демонстрационные примеры; официальные тексты SCP не включены.

## Локальный запуск

Нужны Node.js 20 или новее и pnpm 11.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Vite выведет адрес локального сервера. Для production-сборки выполните `npm run build`.

## Android

Android-проект уже создан в `android/`. Для локальной сборки нужны Android SDK (platform 35 и build tools) и JDK 21.

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm exec cap sync android
```

Затем откройте Android-проект командой `npx cap open android` или соберите debug APK из каталога `android`:

На Windows: `android\gradlew.bat -p android assembleDebug`. В Git Bash/Linux/macOS: `cd android && ./gradlew assembleDebug`.

APK появится в `android/app/build/outputs/apk/debug/app-debug.apk`.

## GitHub Actions

Создайте репозиторий на GitHub, добавьте его как remote и отправьте ветку `main`:

```bash
git init
git add .
git commit -m "Build SCP classified archives app"
git branch -M main
git remote add origin https://github.com/ВАШ_АККАУНТ/ВАШ_РЕПОЗИТОРИЙ.git
git push -u origin main
```

Workflow `.github/workflows/build-apk.yml` устанавливает зависимости по lock-файлу, собирает Vite, синхронизирует существующий Android-проект, собирает debug APK и публикует его в Artifacts запуска Actions. После отправки ветки `main` сборка запустится автоматически. Её также можно запустить на вкладке **Actions → Build Android APK → Run workflow**.

Чтобы скачать APK: откройте репозиторий на GitHub → **Actions** → выберите завершённый успешный запуск **Build Android APK** → внизу страницы найдите **Artifacts** → скачайте **scp-classified-archives-debug-apk** → распакуйте ZIP и установите `app-debug.apk` на Android. Артефакт доступен 14 дней.

## Состояние первой версии

- Реализованы стартовая заставка, домашний экран, шесть категорий в требуемом порядке, страницы категорий и демонстрационных карточек.
- Работают поиск по номеру, названию и классу, нижняя навигация, избранное и редактирование демонстрационного профиля.
- Избранное имеет отдельный экран, быстрый переход с главной, открытие досье и очистку списка. Данные, профиль и настройка сокращённой анимации сохраняются в `localStorage`.
- Разделы MTF и документы подготовлены как оформленные экраны-заготовки.
- Каталог Android уже создан и находится в проекте; Capacitor синхронизирует web assets в ходе локальной и CI-сборки.

Проверено: установка по pnpm lock-файлу, production-сборка Vite и `cap sync android`. Полную локальную APK-сборку остановили отсутствующие Android SDK и JDK 21: установленная Java 25 несовместима с Gradle 8.11.1. GitHub Actions настроен с JDK 21 и сохраняет APK в Artifacts; фактический Artifact появится после успешного запуска workflow в GitHub.
