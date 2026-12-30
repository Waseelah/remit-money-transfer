# Remit

A front-end prototype of a money-transfer app for sending money across Africa. It covers the path from landing page to sign-up to a working dashboard interface.

![Landing page](docs/landing.png)
![Reporting a dispute](docs/disputes.png)

## What it does

- Landing page explaining how transfers work
- Sign-up with Firebase Authentication, including clear messages for weak passwords, existing accounts and network errors
- Dashboard with balance, recipients, and send, receive and convert windows
- Transaction history page
- Dispute form with issue categories and drag-and-drop attachments
- Four-digit PIN setup and code verification screens

## How it's built

| Part | Tools |
|---|---|
| UI | React 19, Tailwind CSS 4 |
| Routing | React Router 7, with nested dashboard routes |
| Sign-up | Firebase Authentication |
| Build | Vite 7 |

## What's real and what's a prototype

Sign-up creates a real Firebase account. Everything else is interface only: balances, recipients and transactions are sample data, login isn't connected to Firebase yet, the dashboard isn't behind a login check, and no money moves.

## Run it locally

```bash
git clone https://github.com/Waseelah/remit-money-transfer.git
cd remit-money-transfer
npm install
cp .env.example .env   # add your own Firebase web app settings
npm run dev
```

## Next steps

- Connect login to Firebase and protect the dashboard routes
- Store transactions in a database instead of sample data
