# Local service settings

Use a fresh local database and development accounts. Keep each .env inside its own package and out of Git. The gateway expects the browser at http://localhost:5173.

| Package | Port | Configuration |
| --- | --- | --- |
| mail-service | 5000 | SMTP host, port, sender login and password |
| user-service | 6000 | MongoDB, admin secret, Cloudinary for profile uploads |
| auth-service | 3001 | MongoDB, Redis host and optional password, token secrets, admin secret |
| booking-service | 7001 | MongoDB, user service URL and mail sender |
| api-gateway | 3000 | Auth access secret and booking service URL |
| serviq-frontend | 5173 | Public API base URL only |

The auth service defaults to Redis port 6379. Set REDIS_PORT to use a different port. RabbitMQ connections use localhost with the default AMQP port. Start the consumers before testing email or profile creation.

Generate each distinct secret locally, for example with `openssl rand -hex 32`. Never reuse the access secret as the refresh secret. If an earlier version used built-in signing defaults, rotate the keys and invalidate affected sessions before redeploying.
