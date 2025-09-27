# Deployment Guide

## Quick Start

### Option 1: Direct File Access
1. Simply open `index.html` in your web browser
2. All features work without a server

### Option 2: Local Development Server
```bash
# Install dependencies (optional)
npm install

# Start development server
npm start
# or
npm run dev
```

## Production Deployment

### Netlify (Recommended)
1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub repository
4. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: `/` (root)
5. Click "Deploy site"

### Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Framework preset: "Other"
4. Deploy

### GitHub Pages
1. Push code to GitHub repository
2. Go to repository Settings > Pages
3. Source: Deploy from a branch
4. Branch: main (or your default branch)
5. Folder: / (root)
6. Save

### Traditional Web Hosting
1. Upload all files to your web server's public directory
2. Ensure `index.html` is in the root
3. Access via your domain

## Environment Variables
No environment variables needed - this is a static application.

## Custom Domain
After deployment, you can add a custom domain in your hosting provider's settings.

## HTTPS
Most hosting providers automatically provide HTTPS certificates.

## Performance Optimization
- The application is already optimized for performance
- Images and assets are minimal
- CSS and JavaScript are efficiently structured
- No external dependencies except Chart.js (loaded from CDN)

## Troubleshooting

### Common Issues
1. **Charts not displaying**: Ensure Chart.js CDN is accessible
2. **Styling issues**: Check browser console for CSS errors
3. **File upload not working**: Verify browser supports File API

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Monitoring
- Use your hosting provider's analytics
- Monitor Core Web Vitals
- Check browser console for errors

## Updates
To update the application:
1. Make changes to your code
2. Push to your repository
3. Your hosting provider will automatically redeploy (if configured)
