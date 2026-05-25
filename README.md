# Food Order App

Expo SDK **54** mobile app with a **Node.js SMTP backend** (Gmail + app password). Users browse a menu, checkout with name/phone/email, and receive an order confirmation email.

## Architecture

```
Mobile app (Expo)  →  POST /api/order  →  Node server (nodemailer)  →  Gmail SMTP
```

SMTP credentials stay on the **server** only (`server/.env`), never in the mobile app.

---

## 1. SMTP server setup (Gmail)

You already created a **Google App Password** for "Food App". Use it here.

```powershell
cd server
copy .env.example .env
npm install
```

Edit `server/.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your.email@gmail.com
SMTP_PASS=your_16_char_app_password
SMTP_FROM_NAME=Food Order App
PORT=3001
```

- `SMTP_USER` = your Gmail address
- `SMTP_PASS` = 16-character app password **with spaces removed**
- Do **not** commit `.env` to git

Start the server:

```powershell
npm run dev
```

You should see: `Food Order SMTP server running on http://0.0.0.0:3001`

---

## 2. Mobile app setup

Find your PC's LAN IP (PowerShell):

```powershell
ipconfig
```

Look for **IPv4 Address** under Wi-Fi (e.g. `192.168.1.42`).

```powershell
cd ..
copy .env.example .env
```

Edit `.env` in the project root:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.42:3001
```

Replace `192.168.1.42` with **your** IP. Phone and PC must be on the **same Wi-Fi**.

| Where you test | API URL |
|----------------|---------|
| Physical phone (Expo Go) | `http://YOUR_LAN_IP:3001` |
| Android emulator | `http://10.0.2.2:3001` |
| iOS simulator | `http://localhost:3001` |

Install and run **both** the SMTP server and the app with one command:

```powershell
npm install
npm start
```

This starts the email server and Expo together. To run only the app: `npm run app`.

---

## 3. Test an order

1. Server running (`cd server` → `npm run dev`)
2. App running (`npm start`)
3. Add food → **Checkout** → enter your details and **your email**
4. Tap **Place order & send email**
5. Check inbox (and spam)

---

## Project structure

```
FoodOrderApp/
├── App.tsx
├── src/                  # Mobile app
├── server/
│   ├── index.js          # Express + nodemailer SMTP
│   └── .env              # Gmail credentials (you create)
└── .env                  # EXPO_PUBLIC_API_URL only
```

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Network request failed | Wrong `EXPO_PUBLIC_API_URL`; use LAN IP, same Wi-Fi |
| SMTP / auth error | App password without spaces; 2-Step Verification enabled on Google |
| Connection refused | Start `server` with `npm run dev` |
| Works on emulator, not phone | Use LAN IP, not `localhost` |

## Tech stack

- Expo SDK 54, React Navigation
- Express + nodemailer (Gmail SMTP)
