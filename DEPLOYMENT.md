# FSR Services Roof Maintenance Checklist - Deployment Guide

## Quick Deployment to Netlify

### Step 1: Prepare Your Repository

1. **Download the project files** from the provided link
2. **Extract the files** to a folder named `fsr-maintenance-checklist`
3. **Initialize Git repository**:
   ```bash
   cd fsr-maintenance-checklist
   git init
   git add .
   git commit -m "Initial commit: FSR Services Roof Maintenance Checklist"
   ```

### Step 2: Push to GitHub

1. **Create a new repository** on GitHub:
   - Go to https://github.com/new
   - Name it `fsr-maintenance-checklist`
   - Make it public or private (your choice)
   - Don't initialize with README (we already have one)

2. **Push your code**:
   ```bash
   git remote add origin https://github.com/YOURUSERNAME/fsr-maintenance-checklist.git
   git branch -M main
   git push -u origin main
   ```

### Step 3: Deploy to Netlify

1. **Go to Netlify**: https://netlify.com
2. **Sign up/Login** with your GitHub account
3. **Click "New site from Git"**
4. **Choose GitHub** as your Git provider
5. **Select your repository** (`fsr-maintenance-checklist`)
6. **Configure build settings**:
   - Build command: (leave empty)
   - Publish directory: (leave empty or enter ".")
7. **Click "Deploy site"**

### Step 4: Configure Your Site

1. **Change site name** (optional):
   - Go to Site settings > Change site name
   - Enter something like `fsr-maintenance-checklist` or `fsr-roof-inspections`

2. **Custom domain** (optional):
   - Go to Domain settings
   - Add your custom domain if you have one

3. **Your site is live!** 🎉
   - Access it at: `https://YOUR-SITE-NAME.netlify.app`

## Alternative: Direct Netlify Deploy

If you don't want to use GitHub:

1. **Zip your project files** (all files except .git folder)
2. **Go to Netlify**: https://netlify.com
3. **Drag and drop** your zip file onto the deploy area
4. **Your site is live!**

## Local Development

To run locally for testing:

```bash
# Option 1: Python
python -m http.server 8000
# Then visit http://localhost:8000

# Option 2: Node.js
npx http-server
# Then visit http://localhost:8080

# Option 3: VS Code Live Server extension
# Right-click index.html > "Open with Live Server"
```

## File Structure

Your project should have these files:
```
fsr-maintenance-checklist/
├── index.html          # Main maintenance checklist form
├── style.css           # FSR Services styling
├── app.js              # Form functionality
├── README.md           # Documentation
├── netlify.toml        # Netlify configuration
├── package.json        # Project metadata
├── .gitignore          # Git ignore rules
├── LICENSE             # MIT license
└── DEPLOYMENT.md       # This guide
```

## Usage Instructions

### For FSR Services Inspectors

1. **Access the form** via your deployed URL
2. **Fill in inspection information**:
   - Date, inspector name, contact info
   - Customer name and property address
   - Previous inspection date (if available)

3. **Navigate through sections**:
   - Use section tabs to jump between areas
   - Complete each inspection category systematically
   - Check boxes for issues found, rate condition (Good/Fair/Poor)

4. **Document findings**:
   - Add detailed notes for each section
   - Use the maintenance assessment questions
   - Fill in overall condition and recommendations

5. **Complete the inspection**:
   - Review summary and recommendations
   - Add inspector signature and date
   - Print or save the completed report

### Key Features

- **Auto-save**: Form automatically saves progress
- **Section navigation**: Easy jumping between inspection areas
- **Print reports**: Generate professional maintenance reports
- **Mobile friendly**: Works on tablets and smartphones
- **Data persistence**: Form data survives browser sessions

## Maintenance Workflow Integration

### Before Inspection
- Review customer's previous maintenance reports
- Check scheduled maintenance items
- Prepare necessary tools and equipment

### During Inspection
- Follow systematic section-by-section approach
- Use checkbox + condition rating system
- Take photos and document findings
- Note immediate vs. scheduled maintenance needs

### After Inspection
- Complete summary and recommendations
- Schedule follow-up actions
- Print report for customer records
- Update customer maintenance schedule

## Troubleshooting

### Site Not Loading
- Check that `index.html` is in the root directory
- Verify all files were uploaded correctly

### JavaScript Not Working
- Check browser console for errors (F12)
- Ensure `app.js` is properly linked in `index.html`

### Styling Issues
- Verify `style.css` is properly linked
- Check for CSS syntax errors

### Form Data Not Saving
- Ensure browser allows localStorage
- Check that JavaScript is enabled

### Print Issues
- Use browser's print function (Ctrl+P)
- Check print preview before printing
- Ensure all sections are visible

## Support

For technical issues:
- Check the browser console (F12) for errors
- Verify all files are properly uploaded
- Test in different browsers

For FSR Services specific questions:
- Phone: (281) 852-9555
- Website: www.fsrservices.com

## Advanced Features

### Data Export
- Form data can be exported as JSON
- Integration with other FSR Services systems possible
- Maintenance history tracking capabilities

### Customization
- Inspection categories can be modified
- Condition rating system can be adapted
- FSR Services branding can be updated

### Integration
- Can be integrated with customer management systems
- Supports maintenance scheduling workflows
- Compatible with mobile inspection apps

---

**FSR Services** - "We Know Roofing" - 28 Years of Experience  
*Ongoing Maintenance Program for Existing Clients*