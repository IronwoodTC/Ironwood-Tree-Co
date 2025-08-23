# Automated Google Reviews System

## Overview
This system automatically fetches and displays Google My Business reviews on your Ironwood Tree Co website.

## Features
- ✅ **Dedicated Testimonials Page** (`/testimonials`)
- ✅ **Daily Automated Updates** via GitHub Actions
- ✅ **Google Places API Integration** 
- ✅ **Backup Reviews System** (works without API)
- ✅ **SEO Optimized** with schema markup
- ✅ **Mobile Responsive** design

## Setup Instructions

### 1. Get Google Places API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable "Places API"
4. Create an API key with Places API permissions
5. Add the API key to your GitHub repository secrets as `GOOGLE_PLACES_API_KEY`

### 2. Find Your Google Place ID
Your current Place ID is: `ChIJBZCxuOfbsocR62zaHmh77Gk` (may need verification)

To verify or find your Place ID:
1. Go to [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id)
2. Search for "Ironwood Tree Co"
3. Copy the Place ID and update it in `scripts/fetch-reviews.js`

### 3. Configure GitHub Secrets
Add this secret to your GitHub repository:
- `GOOGLE_PLACES_API_KEY`: Your Google Places API key

### 4. Manual Updates
Run these commands to manually update reviews:
```bash
npm run update-reviews    # Fetch new reviews
npm run build-with-reviews # Update and build
```

## How It Works

### Daily Automation
- **GitHub Actions** runs daily at 6 AM UTC (1 AM EST)
- **Fetches new reviews** from Google My Business
- **Commits changes** automatically if new reviews found
- **Rebuilds website** with updated content

### Fallback System
- If Google API is unavailable, uses **backup reviews**
- Manual reviews can be added to the backup system
- Never breaks the website experience

### Pages Updated
- **Homepage**: Shows latest 3 reviews with "View All Reviews" button
- **Testimonials Page**: Shows all reviews with Google branding
- **Navigation**: All pages include "Testimonials" link

## File Structure
```
scripts/
  └── fetch-reviews.js       # Reviews fetching script
src/
  ├── data/
  │   └── reviews.json      # Auto-generated reviews data
  └── pages/
      └── testimonials.astro # Testimonials page
.github/
  └── workflows/
      └── update-reviews.yml # Daily automation
```

## Customization

### Adding Manual Reviews
Edit the `getBackupReviews()` function in `scripts/fetch-reviews.js`:
```javascript
{
  author: "Customer Name",
  rating: 5,
  text: "Review text here...",
  time: "2024-01-15T10:00:00Z",
  location: "City, OK"
}
```

### Styling Reviews
Edit `src/pages/testimonials.astro` to customize:
- Review card styling
- Layout and colors  
- Header and CTA sections

## Monitoring
- Check GitHub Actions tab for daily run status
- Review logs for any API errors
- Monitor `src/data/reviews.json` for updates

## Benefits
- **Builds Trust**: Social proof from real customers
- **SEO Boost**: Rich snippets with star ratings
- **Fresh Content**: Automatically updated reviews
- **Local Credibility**: Shows Tulsa area customer satisfaction
- **Conversion Optimization**: Strategically placed throughout site

## Support
- Review script logs in GitHub Actions
- Check Google Cloud Console for API usage
- Backup system ensures site always works
- Manual override available anytime