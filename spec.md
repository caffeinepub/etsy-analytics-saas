# Etsy Analytics SaaS

## Current State
- Full-stack app with Motoko backend (mock analytics data) and React frontend
- Pages: Dashboard, Listings, Keywords, Competitors, Settings
- Auth via Internet Identity
- Blue/indigo color scheme with dark sidebar
- Backend returns hardcoded sample analytics data
- No Etsy integration

## Requested Changes (Diff)

### Add
- Etsy shop connection flow in Settings: "Connect Etsy Shop" button that opens an OAuth-style connection UI
- Backend: `connectEtsyShop(shopId, accessToken)`, `getEtsyConnectionStatus()`, `disconnectEtsyShop()` endpoints to store/retrieve Etsy connection state per user
- "Etsy Connected" status badge in sidebar and settings
- Etsy shop name displayed in sidebar when connected
- New route `/connect-etsy` for OAuth callback handling
- Warm orange/terracotta brand color scheme (Etsy-inspired)

### Modify
- `index.css`: Replace blue/indigo OKLCH palette with warm orange primary, keeping neutral sidebar dark
- `Settings.tsx`: Add Etsy connection card with connect/disconnect button and shop info display
- `AppLayout.tsx`: Show Etsy connection status badge in sidebar
- `Login.tsx`: Update gradient to match new orange brand colors
- Backend `main.mo`: Add Etsy connection management functions alongside existing analytics functions

### Remove
- Nothing removed

## Implementation Plan
1. Regenerate backend with Etsy connection management functions added
2. Update `index.css` with Etsy-inspired warm orange OKLCH color tokens
3. Update `Settings.tsx` to include Etsy connection card (connect/disconnect, show shop name, API key input)
4. Update `AppLayout.tsx` sidebar to show Etsy connection badge
5. Update `Login.tsx` hero gradient to match new brand
6. Add `ConnectEtsy` page/route for OAuth callback
