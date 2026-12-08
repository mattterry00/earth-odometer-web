# Earth Odometer website

Public marketing site and interactive concept demo for Earth Odometer.

**Official domain** https://earthodometer.com

## What is included

- Responsive marketing homepage, features, and planned pricing
- Interactive dashboard with simulated lifetime, today, and year mileage
- Earth laps, Moon progress, and mileage breakdown for walking, running, cycling, driving and flying
- 250 playable U.S. journeys across 125 walking and 125 driving routes. Browse by Interest includes 34 multi-day walks of at least 10 miles. Ten free walking or running journeys and ten free driving journeys, with additional landmark and national park routes in Premium. Browse by State covers 49 of 50 states without duplicating cards; multi-state routes live in one shared filter. One walking and one driving journey can run at the same time.
- Earnable stamps and medals
- Browser-local demo state, reset and sample controls

This website does **not** track actual location, connect to the native iPhone app, create accounts, or collect payments. The demo uses the app’s journey goals, route maps and artwork. Mileage added in the browser is simulated.

## Publish on GitHub Pages

Go to **Settings → Pages → Build and deployment**, choose **GitHub Actions**. The workflow in `.github/workflows/pages.yml` deploys the site automatically. You can also run it manually from the **Actions** tab.

## Connect earthodometer.com

At the DNS provider for the domain:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | mattterry00.github.io |

The `CNAME` file in the repository specifies the apex domain. In GitHub Pages settings, verify `earthodometer.com` and enable **Enforce HTTPS** when available. Avoid duplicate or conflicting A/AAAA/CNAME records and don't change unrelated MX/TXT records.

## Development

Open `index.html` in a browser; no build step. The source iPhone app remains in the separate private `earth-odometer` repository.
