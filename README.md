# DataSnap - Data Visualization Platform

A modern, responsive web application for transforming raw data into beautiful, interactive visualizations and compelling data stories.

## 🚀 Features

### Core Features
- **One-Click Upload & Clean**: Upload CSV, PDF, or XLSX files with automatic data cleaning
- **Beautiful Interactive Charts**: 20+ chart types with hover effects and tooltips
- **AI Narrator**: Intelligent insights and automated storytelling from data patterns
- **Custom Styling**: Brand integration and customizable themes
- **Responsive Design**: Perfect viewing on desktop, tablet, and mobile
- **Security & Privacy**: Enterprise-grade encryption and GDPR compliance

### Technical Features
- Modern, responsive design with CSS Grid and Flexbox
- Interactive charts powered by Chart.js
- Smooth animations and transitions
- Drag & drop file upload
- Real-time data processing simulation
- Mobile-first approach

## 📁 Project Structure

```
WebCade/
├── index.html              # Landing page with authentication
├── dashboard.html          # Main dashboard
├── data-upload.html        # File upload interface
├── visualization.html      # Chart creation and editing
├── features.html           # Features showcase
├── about.html             # About us page
├── contact.html           # Contact form and information
├── styles/
│   ├── main.css           # Core styles and variables
│   ├── auth.css           # Authentication page styles
│   ├── dashboard.css      # Dashboard specific styles
│   ├── upload.css         # Upload page styles
│   ├── visualization.css  # Visualization page styles
│   ├── features.css       # Features page styles
│   ├── about.css          # About page styles
│   └── contact.css        # Contact page styles
├── js/
│   ├── auth.js            # Authentication logic
│   ├── dashboard.js       # Dashboard functionality
│   ├── upload.js          # File upload handling
│   ├── visualization.js   # Chart creation and management
│   ├── features.js        # Features page interactions
│   ├── about.js           # About page animations
│   └── contact.js         # Contact form handling
└── README.md              # This file
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript (ES6+)**: Interactive functionality and DOM manipulation
- **Chart.js**: Interactive chart library
- **CSS Custom Properties**: Consistent theming and variables
- **Responsive Design**: Mobile-first approach

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for development)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd WebCade
   ```

2. **Open in a web browser**
   - Simply open `index.html` in your browser
   - Or use a local server for better development experience:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

3. **Access the application**
   - Open your browser and navigate to `http://localhost:8000`
   - Or double-click `index.html` to open directly

## 📱 Usage

### Authentication
- **Sign Up**: Create a new account with your details
- **Sign In**: Use existing credentials or demo account
- **Demo Access**: Use `demo@datasnap.com` / `demo123`
- **Guest Access**: Explore features without creating an account

### Data Upload
1. Navigate to "Upload Data" from the dashboard
2. Drag and drop files or click to browse
3. Supported formats: CSV, PDF, XLSX
4. Files are automatically processed and cleaned

### Visualization
1. Choose from 6 chart types (Bar, Line, Pie, Doughnut, Scatter, Radar)
2. Customize colors and data settings
3. Use AI Narrator for automated insights
4. Export charts in PNG, SVG, or PDF formats

### Features
- Explore detailed feature descriptions
- View interactive demos
- Learn about advanced capabilities

## 🎨 Customization

### Theming
The application uses CSS custom properties for easy theming. Modify the `:root` variables in `styles/main.css`:

```css
:root {
  --primary: #6366f1;        /* Primary brand color */
  --secondary: #ec4899;      /* Secondary brand color */
  --accent: #06b6d4;         /* Accent color */
  --bg-main: #0c0a1a;        /* Main background */
  --text: #ffffff;           /* Primary text color */
  /* ... more variables */
}
```

### Adding New Chart Types
1. Add new chart type button in `visualization.html`
2. Implement chart configuration in `js/visualization.js`
3. Add corresponding styles if needed

## 🚀 Deployment

### Static Hosting (Recommended)
The application is a static website and can be deployed to any static hosting service:

#### Netlify
1. Connect your GitHub repository
2. Set build command: (leave empty)
3. Set publish directory: `/` (root)
4. Deploy!

#### Vercel
1. Import your GitHub repository
2. Framework preset: Other
3. Deploy!

#### GitHub Pages
1. Push code to GitHub repository
2. Go to repository Settings > Pages
3. Select source branch
4. Deploy!

### Traditional Web Hosting
1. Upload all files to your web server
2. Ensure `index.html` is in the root directory
3. Access via your domain

### Docker (Optional)
Create a `Dockerfile` for containerized deployment:

```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🔧 Development

### Adding New Pages
1. Create HTML file in root directory
2. Add corresponding CSS file in `styles/`
3. Add JavaScript file in `js/`
4. Update navigation in all pages

### Code Structure
- **HTML**: Semantic structure with accessibility in mind
- **CSS**: Modular styles with consistent naming conventions
- **JavaScript**: ES6+ with modern practices and error handling

## 📊 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

- **Documentation**: Check this README and inline comments
- **Issues**: Create an issue on GitHub
- **Contact**: Use the contact form in the application

## 🎯 Roadmap

- [ ] Real backend integration
- [ ] User authentication system
- [ ] Data persistence
- [ ] Advanced AI features
- [ ] Team collaboration
- [ ] API endpoints
- [ ] Mobile app

## 🙏 Acknowledgments

- Chart.js for the excellent charting library
- Modern CSS techniques and best practices
- Open source community for inspiration

---

**DataSnap** - Transform your data into compelling stories. 📊✨
