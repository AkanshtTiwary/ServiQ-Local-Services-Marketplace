# ServiQ · Local services marketplace

[AryanCodeWizard](https://github.com/AryanCodeWizard) created [Serviq](https://github.com/AryanCodeWizard/Serviq). [Akansh Tiwary](https://github.com/AkanshtTiwary) maintains this copy. The original README says licence information is pending. See the [original credits and licence note](docs/credits.md).

Customers can browse workers and request bookings. The API includes worker profiles, booking status updates and email verification.

## How it works

React → Express gateway → authentication, user and booking services. MongoDB stores records, Redis holds temporary auth data and RabbitMQ carries messages to consumers, including the mail worker. The five backend packages use TypeScript.

## Local setup

Start MongoDB, RabbitMQ on localhost and Redis. Use Node.js 22.12+ and npm. From the repository root run once

```sh
for dir in serviq-frontend serviq-backend/services/*; do
  (cd "$dir" && cp -n .env.example .env && npm ci) || break
done
```

Set the same random access secret in auth and gateway. Give auth a separate refresh secret. Share a separate admin secret between auth and user. Configure SMTP for email and Cloudinary for uploads. See [service settings](docs/local.md).

Run `npm run dev` in each of those six folders in separate terminals. Visit [localhost:5173](http://localhost:5173). No hosted demo is listed.

## Gateway examples

| Method | Path under `http://localhost:3000/api/v1` |
| --- | --- |
| POST | `/auth/login` |
| GET | `/users/get-profile-details` |
| POST | `/bookings/create-booking` |
| GET | `/bookings/customer-bookings` |

Profile and booking requests require a token.
