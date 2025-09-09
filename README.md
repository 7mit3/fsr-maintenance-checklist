# FSR Services Roof Maintenance Checklist

A professional, interactive maintenance inspection form for ongoing roof assessments of existing FSR Services customers. Built for FSR Services with 28 years of experience in commercial and residential roofing.

![FSR Services](https://img.shields.io/badge/FSR%20Services-We%20Know%20Roofing-blue)
![Version](https://img.shields.io/badge/version-1.0.0-green)
![License](https://img.shields.io/badge/license-MIT-blue)

## Overview

This maintenance checklist is designed for **reinspecting roofs for customers that have already been onboarded** into FSR Services' maintenance program. It provides a comprehensive assessment tool for ongoing roof condition monitoring and maintenance planning.

## Features

### 🏢 Professional FSR Services Branding
- Complete FSR Services visual identity
- "We Know Roofing" tagline and 28 years experience
- Licensed & Insured | BBB A+ Rating credentials
- Houston, Texas contact information

### 📋 Comprehensive Maintenance Assessment Sections
1. **Inspection Information** - Inspector details, dates, and customer information
2. **Exterior Assessment** - Walls, roof edges, fascia/coping evaluation
3. **Interior Assessment** - Interior walls, ceilings, and roof deck inspection
4. **Roof Structure** - Expansion joints, field conditions, penetrations, and flashings
5. **Systems Assessment** - Metal components, drainage systems, and HVAC units
6. **General Conditions** - Additional issues, contamination, and maintenance needs
7. **Summary & Recommendations** - Overall condition, immediate actions, and follow-up

### 🔧 Advanced Maintenance Features
- **Checkbox + Status System**: Each issue can be checked and rated (Good/Fair/Poor)
- **Condition Color Coding**: Visual status indicators for quick assessment
- **Auto-Save**: Automatic form data preservation
- **Progress Tracking**: Visual progress bar and section completion
- **Maintenance Keys**: FSR Services best practices integrated
- **Inspector Signature**: Digital signature capability
- **Print Reports**: Clean, professional printable maintenance reports

### 📱 Professional User Experience
- **Section Navigation**: Easy jumping between inspection areas
- **Smart Interactions**: Checkbox/radio button combinations for detailed assessment
- **Visual Feedback**: Color-coded status indicators and completion tracking
- **Mobile Optimized**: Touch-friendly interface for field inspections
- **Auto-Complete**: Intelligent form completion and validation

## Quick Start

### Option 1: GitHub + Netlify Deployment

1. **Fork this repository** to your GitHub account
2. **Connect to Netlify**:
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Select your forked repository
   - Deploy with default settings
3. **Access your form** at the provided Netlify URL

### Option 2: Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/fsr-maintenance-checklist.git
   cd fsr-maintenance-checklist
   ```

2. **Serve locally**:
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js
   npx http-server

   # Using Live Server extension in VS Code
   # Right-click index.html → "Open with Live Server"
   ```

3. **Open in browser**:
   Navigate to `http://localhost:8000`

## File Structure

```
fsr-maintenance-checklist/
├── index.html          # Main maintenance checklist form
├── style.css           # FSR Services branded styles
├── app.js              # Form functionality and logic
├── netlify.toml        # Netlify deployment configuration
├── README.md           # Project documentation
├── .gitignore          # Git ignore rules
├── package.json        # Project metadata
├── LICENSE             # MIT license
└── DEPLOYMENT.md       # Deployment guide
```

## Maintenance Inspection Process

### Systematic Assessment Approach
1. **Pre-Inspection Setup**: Customer info, inspector details, previous inspection data
2. **Exterior Evaluation**: Wall conditions, roof edges, fascia/coping assessment
3. **Interior Analysis**: Interior leak detection and structural evaluation
4. **Structural Review**: Expansion joints, field conditions, penetration integrity
5. **Systems Check**: Metal components, drainage functionality, HVAC integration
6. **General Conditions**: Overall cleanliness, contamination, access needs
7. **Summary Report**: Condition grading, immediate actions, next inspection scheduling

### Status Classification System
- **Good** 🟢: No issues, routine maintenance only
- **Fair** 🟡: Minor issues, preventive action recommended
- **Poor** 🔴: Immediate attention required, repair needed

## Maintenance Program Integration

### FSR Services Maintenance Keys
- Keep roof clean and free of debris
- Keep drainage system clear and functional
- Restrict roof access to authorized personnel only
- Keep a log for roof access
- Contact FSR Services for proper roof maintenance

### Follow-up Actions
- **Immediate**: Issues requiring emergency response
- **Scheduled**: Planned maintenance activities
- **Monitoring**: Items to watch on next inspection
- **Recommendations**: Suggested improvements or upgrades

## Customization

### Branding Updates
The FSR Services branding is defined in CSS variables at the top of `style.css`:

```css
:root {
    --primary-blue: #1e3a8a;
    --secondary-blue: #3b82f6;
    --accent-red: #dc2626;
    --good-green: #059669;
    --fair-yellow: #d97706;
    --poor-red: #dc2626;
}
```

### Inspection Categories
Add or modify inspection categories by editing the HTML structure in `index.html` and updating the corresponding JavaScript in `app.js`.

### Status Options
Customize status options and color coding in the CSS and JavaScript files.

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Data Management

### Local Storage
- Form data automatically saves to browser localStorage
- Data persists between sessions
- No server required for basic functionality

### Export Options
- Print to PDF via browser print function
- JSON export for data integration
- Maintenance report generation

### Data Security
- **No Server Communication**: All data stays in the user's browser
- **Local Storage Only**: No data sent to external servers
- **Privacy Focused**: No tracking or analytics by default

## Integration with FSR Services Workflow

### Customer Management
- Links to existing customer records
- Previous inspection data reference
- Maintenance history tracking

### Reporting
- Professional maintenance reports
- Condition trend analysis
- Recommendation tracking

### Scheduling
- Next inspection date planning
- Follow-up action scheduling
- Maintenance program continuity

## Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/improvement`
3. **Make your changes** and test thoroughly
4. **Commit changes**: `git commit -am 'Add maintenance feature'`
5. **Push to branch**: `git push origin feature/improvement`
6. **Submit a Pull Request**

## Support

### For FSR Services Team
- **Phone**: (281) 852-9555
- **Location**: Houston, Texas
- **Website**: www.fsrservices.com

### Technical Support
- Create an issue in this repository
- Include browser version and error details
- Provide steps to reproduce any problems

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Changelog

### Version 1.0.0
- Initial release with complete FSR Services branding
- All 7 maintenance assessment sections implemented
- Checkbox + status rating system
- Auto-save and validation functionality
- Mobile-responsive design for field inspections
- Print-friendly maintenance reports
- Integration with FSR Services maintenance program

---

**FSR Services** - *"We Know Roofing"* - 28 Years of Experience  
Licensed & Insured | BBB A+ Rating | Houston, Texas

*Ongoing Maintenance Program for Existing Clients*