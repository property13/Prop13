# Property Gallery WhatsApp sign-in

## Meta WhatsApp Cloud API

1. Select the WhatsApp Business Account and sender in Meta and copy its **Phone Number ID**.
2. Create an **Authentication** template with a **Copy Code** button and a five-minute expiry notice. After approval, copy the exact template name and language. [Meta template setup](https://www.postman.com/meta/whatsapp-business-platform/request/6vkv46u/create-authentication-template-w-otp-copy-code-button)
3. Use a server-side access token with the **whatsapp_business_messaging** permission for the sender. Set the Graph API version supported by your app, including the **v** prefix. Fill in the five WhatsApp variables listed in **.env.example**. When using Meta's test sender, choose an allowed test recipient. [Meta Cloud API](https://www.postman.com/meta/whatsapp-business-platform/documentation/wlk6lh4/whatsapp-cloud-api)

## MongoDB Atlas

- Reuse the server-side **MONGODB_URI** and **MONGODB_DB** from property enquiries. If the database name is omitted, the app uses **property_gallery**.
- Give the application database user access to read and write in that database and create indexes. Allow the Vercel runtime and your local test machine to connect from their permitted network addresses. [Atlas and Vercel setup](https://www.mongodb.com/docs/atlas/reference/partner-integrations/vercel/)
- Auth initializes the indexes on first use. **users.phone** is unique, each phone has one current OTP challenge, and TTL indexes remove expired challenges, sessions, and rate-limit records. The API checks expiration immediately. [MongoDB TTL indexes](https://www.mongodb.com/docs/manual/core/index-ttl/)
- Verified users from the earlier **authAccounts** collection can sign in with a fresh code. A successful verification copies their account into **users**. Earlier sessions require a fresh sign-in.

## Local and Vercel configuration

1. Fill in the auth variables from **.env.example** in the existing **.env.local**. Retain the current **PROPERTY_ACCESS_SECRET** for enquiries.
2. In a private terminal, run **node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"** twice. Use one value for **OTP_HMAC_SECRET** and the other for **SESSION_SECRET**. Store both as server-side secrets.
3. Add the variables in the Vercel project's Environment Variables settings for each environment that runs auth. Use a separate database and secrets if previews should be isolated from production.
4. Run **npm run dev** locally. Run **node --test tests/auth.test.mjs** for the simulated delivery and persistence checks. For live verification, sign up with an authorized WhatsApp recipient, refresh to check session persistence, and sign out.
