# Rentify — User (Renter) Site

- Home: gradient hero slider, benefits, subtle animations
- Explore: fetch owner listings and **Request this Home** modal (POST `/homeApi/requestHome` with token, includes `actorRole: "user"`)
- Register / Login: axios + async/await; token saved to `localStorage` (Register sends `role: "user"`)
- Profile: avatar in navbar → profile page with stored user info
- About & Contact (complaint box)

## Run
```bash
npm i
npm run dev
```

## Backend expected (port 1105)
- `POST /userApi/createUser` → `{ name, email, phone, password, role: "user" }`
- `POST /userApi/loginUser` → returns `{ ok, data, token }`
- `GET  /homeApi/getRequest` → `{ ok, data: [...] }`
- `POST /homeApi/requestHome` → body `{ homeId, message, actorRole: "user" }` with header `Authorization: Bearer <token>`
