# Remit

Remit is a money-transfer web app for sending money across Africa. People create an account, log in, and get their own dashboard to send, receive and convert money, follow their transaction history and report problems. Accounts run on Firebase Authentication and each user's transactions are stored in Cloud Firestore.

![Reporting a dispute from the dashboard](docs/disputes.png)
![Landing page](docs/landing.png)

## What it does

- **Accounts:** sign-up and login with Firebase Authentication, with clear messages for weak passwords, wrong passwords, existing accounts and network errors, and log out
- **Protected dashboard:** every dashboard page is only open to signed-in users
- **Money actions:** send money to a bank account, receive money, and convert between currencies
- **Transaction history:** saved per user in Cloud Firestore and updated live on the dashboard and history page
- **Disputes:** a form with issue categories and drag-and-drop attachments
- **Security screens:** four-digit PIN setup and code verification
- **Landing page:** explains how transfers work and leads to sign-up

## How it's built

| Part | Tools |
|---|---|
| UI | React 19, Tailwind CSS 4 |
| Routing | React Router 7, with nested dashboard routes |
| Sign-up and login | Firebase Authentication |
| Transactions | Cloud Firestore |
| Build | Vite 7 |

## What's real and what's a prototype

Sign-up and login use real Firebase accounts, and the dashboard is only open to signed-in users. Sending or converting money saves a transaction to Firestore with the status "Pending", and the transaction pages show each user's own history. No money moves: balances and recipients are still sample data, and transactions are written by the browser, not confirmed by a payment provider.

## Run it locally

```bash
git clone https://github.com/Waseelah/remit-money-transfer.git
cd remit-money-transfer
npm install
cp .env.example .env   # add your own Firebase web app settings
# In the Firebase console: enable Email/Password sign-in and create a Firestore database,
# then paste firestore.rules into Firestore > Rules and publish it.
npm run dev
```

## Next steps

- Create transactions on a server (for example Cloud Functions) after a payment provider confirms them
- Store balances and recipients in Firestore too
