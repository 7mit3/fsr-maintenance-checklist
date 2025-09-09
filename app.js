// FSR Services Roof Maintenance Checklist JavaScript
class FSRMaintenanceForm {
    constructor() {
        this.currentSection = 0;
        this.sections = [
            'inspection-info', 'exterior-assessment', 'interior-assessment', 
            'roof-structure', 'systems-assessment', 'general-conditions', 'summary-recommendations'
        ];
        this.formData = {};
        this.autoSaveTimer = null;
        this.completedSections = new Set();

        this.init();
    }

    init() {
        this.loadSavedData();
        this.setupEventListeners();
        this.showSection();
        this.updateNavigation();
        this.updateProgress();
        this.setupAutoSave();
        this.setCurrentDate();
        this.updateSectionCompletion();
    }

    setupEventListeners() {
        // Navigation buttons
        document.querySelectorAll('.nav-section-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.target.dataset.section;
                this.goToSection(section);
            });
        });

        // Form navigation buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const saveBtn = document.getElementById('saveBtn');
        const printBtn = document.getElementById('printBtn');
        const clearBtn = document.getElementById('clearBtn');
        const submitBtn = document.getElementById('submitBtn');

        if (prevBtn) prevBtn.addEventListener('click', () => this.previousSection());
        if (nextBtn) nextBtn.addEventListener('click', () => this.nextSection());
        if (saveBtn) saveBtn.addEventListener('click', () => this.saveForm());
        if (printBtn) printBtn.addEventListener('click', () => this.printForm());
        if (clearBtn) clearBtn.addEventListener('click', () => this.clearForm());
        if (submitBtn) submitBtn.addEventListener('click', (e) => this.submitForm(e));

        // Form inputs for auto-save
        const form = document.getElementById('fsrMaintenanceChecklist');
        if (form) {
            form.addEventListener('input', (e) => {
                this.handleInputChange(e);
                this.scheduleAutoSave();
            });

            form.addEventListener('change', (e) => {
                this.handleInputChange(e);
                this.scheduleAutoSave();
            });
        }

        // Form validation
        this.setupValidation();

        // Checkbox interactions
        this.setupCheckboxInteractions();
    }

    setupCheckboxInteractions() {
        // When a checkbox is checked/unchecked, update the corresponding status radios
        document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const checkboxName = e.target.name;
                const statusRadios = document.querySelectorAll(`input[name="${checkboxName}_status"]`);

                if (e.target.checked) {
                    // If checkbox is checked, show status options
                    statusRadios.forEach(radio => {
                        radio.closest('.status-group').style.opacity = '1';
                        radio.disabled = false;
                    });
                } else {
                    // If checkbox is unchecked, clear status selection and hide
                    statusRadios.forEach(radio => {
                        radio.checked = false;
                        radio.closest('.status-group').style.opacity = '0.5';
                        radio.disabled = true;
                    });
                }
            });

            // Initialize state on load
            const checkboxName = checkbox.name;
            const statusRadios = document.querySelectorAll(`input[name="${checkboxName}_status"]`);
            if (statusRadios.length > 0) {
                if (checkbox.checked) {
                    statusRadios.forEach(radio => {
                        radio.closest('.status-group').style.opacity = '1';
                        radio.disabled = false;
                    });
                } else {
                    statusRadios.forEach(radio => {
                        radio.closest('.status-group').style.opacity = '0.5';
                        radio.disabled = true;
                    });
                }
            }
        });
    }

    setupValidation() {
        const form = document.getElementById('fsrMaintenanceChecklist');
        if (!form) return;

        // Real-time validation
        form.addEventListener('blur', (e) => {
            if (e.target.matches('input[required], textarea[required], select[required]')) {
                this.validateField(e.target);
            }
        }, true);
    }

    validateField(field) {
        const fieldGroup = field.closest('.field-group');
        if (!fieldGroup) return;

        let isValid = true;
        let errorMessage = '';

        // Required field validation
        if (field.required && !field.value.trim()) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Type-specific validation
        if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Update field appearance
        fieldGroup.classList.toggle('error', !isValid);

        let errorElement = fieldGroup.querySelector('.error-message');
        if (!isValid && errorMessage) {
            if (!errorElement) {
                errorElement = document.createElement('div');
                errorElement.className = 'error-message';
                fieldGroup.appendChild(errorElement);
            }
            errorElement.textContent = errorMessage;
        } else if (errorElement) {
            errorElement.remove();
        }

        return isValid;
    }

    validateSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (!section) return true;

        const requiredFields = section.querySelectorAll('input[required], textarea[required], select[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    goToSection(sectionId) {
        const sectionIndex = this.sections.indexOf(sectionId);
        if (sectionIndex === -1) return;

        // Validate current section before moving (except for first load)
        if (this.currentSection !== undefined) {
            const currentSectionId = this.sections[this.currentSection];
            if (currentSectionId && !this.validateSection(currentSectionId)) {
                this.showMessage('Please fill in all required fields before proceeding.', 'warning');
                return;
            }
        }

        this.currentSection = sectionIndex;
        this.showSection();
        this.updateNavigation();
        this.updateSectionCompletion();
    }

    showSection() {
        // Hide all sections
        document.querySelectorAll('.form-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show current section
        const currentSectionId = this.sections[this.currentSection];
        const currentSection = document.getElementById(currentSectionId);
        if (currentSection) {
            currentSection.classList.add('active');
        }

        // Update navigation
        document.querySelectorAll('.nav-section-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.section === currentSectionId) {
                btn.classList.add('active');
            }
        });

        // Scroll to top
        window.scrollTo(0, 0);
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');

        if (prevBtn) {
            prevBtn.style.visibility = this.currentSection > 0 ? 'visible' : 'hidden';
        }

        if (nextBtn && submitBtn) {
            if (this.currentSection === this.sections.length - 1) {
                nextBtn.style.display = 'none';
                submitBtn.style.display = 'block';
            } else {
                nextBtn.style.display = 'block';
                submitBtn.style.display = 'none';
            }
        }
    }

    previousSection() {
        if (this.currentSection > 0) {
            this.currentSection--;
            this.showSection();
            this.updateNavigation();
        }
    }

    nextSection() {
        if (this.currentSection < this.sections.length - 1) {
            // Validate current section
            const currentSectionId = this.sections[this.currentSection];
            if (!this.validateSection(currentSectionId)) {
                this.showMessage('Please fill in all required fields before proceeding.', 'warning');
                return;
            }

            this.currentSection++;
            this.showSection();
            this.updateNavigation();
            this.updateSectionCompletion();
        }
    }

    updateProgress() {
        const completedCount = this.completedSections.size;
        const totalSections = this.sections.length;
        const percentage = Math.round((completedCount / totalSections) * 100);

        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');

        if (progressFill) {
            progressFill.style.width = `${percentage}%`;
        }
        if (progressText) {
            progressText.textContent = `${percentage}% Complete`;
        }
    }

    updateSectionCompletion() {
        this.sections.forEach(sectionId => {
            const section = document.getElementById(sectionId);
            const navBtn = document.querySelector(`[data-section="${sectionId}"]`);

            if (section && navBtn) {
                const hasData = this.sectionHasData(section);
                const isRequired = this.sectionHasRequiredFields(section);
                const isValid = !isRequired || this.validateSection(sectionId);

                if (hasData && isValid) {
                    this.completedSections.add(sectionId);
                    navBtn.classList.add('completed');
                } else {
                    this.completedSections.delete(sectionId);
                    navBtn.classList.remove('completed');
                }
            }
        });

        this.updateProgress();
    }

    sectionHasData(section) {
        const inputs = section.querySelectorAll('input, textarea, select');
        return Array.from(inputs).some(input => {
            if (input.type === 'radio' || input.type === 'checkbox') {
                return input.checked;
            }
            return input.value.trim() !== '';
        });
    }

    sectionHasRequiredFields(section) {
        return section.querySelectorAll('input[required], textarea[required], select[required]').length > 0;
    }

    handleInputChange(e) {
        const { name, value, type, checked } = e.target;

        if (type === 'radio' || type === 'checkbox') {
            if (type === 'checkbox') {
                this.formData[name] = checked;
            } else {
                this.formData[name] = checked ? value : '';
            }
        } else {
            this.formData[name] = value;
        }

        // Update section completion
        setTimeout(() => this.updateSectionCompletion(), 100);
    }

    scheduleAutoSave() {
        if (this.autoSaveTimer) {
            clearTimeout(this.autoSaveTimer);
        }

        this.autoSaveTimer = setTimeout(() => {
            this.saveToLocalStorage();
            this.showAutoSaveIndicator();
        }, 2000); // Auto-save after 2 seconds of inactivity
    }

    setupAutoSave() {
        // Auto-save every 30 seconds
        setInterval(() => {
            this.saveToLocalStorage();
        }, 30000);
    }

    saveToLocalStorage() {
        try {
            // Collect all form data
            const formElement = document.getElementById('fsrMaintenanceChecklist');
            if (!formElement) return;

            const formData = new FormData(formElement);
            const data = {};

            // Handle regular form data
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }

            // Handle checkboxes separately (they don't appear in FormData if unchecked)
            const checkboxes = formElement.querySelectorAll('input[type="checkbox"]');
            checkboxes.forEach(checkbox => {
                data[checkbox.name] = checkbox.checked;
            });

            // Handle radio buttons
            const radioGroups = {};
            const radios = formElement.querySelectorAll('input[type="radio"]');
            radios.forEach(radio => {
                if (!radioGroups[radio.name]) {
                    radioGroups[radio.name] = null;
                }
                if (radio.checked) {
                    radioGroups[radio.name] = radio.value;
                }
            });
            Object.assign(data, radioGroups);

            // Save to localStorage
            localStorage.setItem('fsrMaintenance_formData', JSON.stringify(data));
            localStorage.setItem('fsrMaintenance_currentSection', this.currentSection.toString());
            localStorage.setItem('fsrMaintenance_completedSections', JSON.stringify(Array.from(this.completedSections)));

        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    }

    loadSavedData() {
        try {
            const savedData = localStorage.getItem('fsrMaintenance_formData');
            const savedSection = localStorage.getItem('fsrMaintenance_currentSection');
            const savedCompleted = localStorage.getItem('fsrMaintenance_completedSections');

            if (savedData) {
                const data = JSON.parse(savedData);
                this.populateForm(data);
                this.formData = data;
            }

            if (savedSection) {
                this.currentSection = parseInt(savedSection, 10);
            }

            if (savedCompleted) {
                this.completedSections = new Set(JSON.parse(savedCompleted));
            }
        } catch (error) {
            console.error('Error loading saved data:', error);
        }
    }

    populateForm(data) {
        Object.entries(data).forEach(([name, value]) => {
            const elements = document.querySelectorAll(`[name="${name}"]`);

            elements.forEach(element => {
                if (element.type === 'radio') {
                    element.checked = element.value === value;
                } else if (element.type === 'checkbox') {
                    element.checked = value === true || value === 'true';
                } else {
                    element.value = value;
                }
            });
        });

        // Trigger checkbox interactions to set initial states
        setTimeout(() => this.setupCheckboxInteractions(), 100);
    }

    showAutoSaveIndicator() {
        const indicator = document.getElementById('autoSaveIndicator');
        if (!indicator) return;

        indicator.classList.add('show');
        setTimeout(() => {
            indicator.classList.remove('show');
        }, 2000);
    }

    setCurrentDate() {
        const dateField = document.getElementById('inspectionDate');
        const signatureDateField = document.getElementById('signatureDate');

        if (dateField && !dateField.value) {
            const today = new Date();
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, '0');
            const day = String(today.getDate()).padStart(2, '0');
            const dateString = `${year}-${month}-${day}`;

            dateField.value = dateString;
            if (signatureDateField && !signatureDateField.value) {
                signatureDateField.value = dateString;
            }
        }
    }

    saveForm() {
        this.saveToLocalStorage();
        this.showMessage('Progress saved successfully!', 'success');
    }

    printForm() {
        // Prepare form for printing
        this.showAllSections();

        // Trigger print
        setTimeout(() => {
            window.print();
            // Restore normal view after printing
            setTimeout(() => this.showSection(), 100);
        }, 100);
    }

    showAllSections() {
        document.querySelectorAll('.form-section').forEach(section => {
            section.classList.add('active');
        });
    }

    clearForm() {
        if (confirm('Are you sure you want to clear all form data? This cannot be undone.')) {
            // Clear localStorage
            localStorage.removeItem('fsrMaintenance_formData');
            localStorage.removeItem('fsrMaintenance_currentSection');
            localStorage.removeItem('fsrMaintenance_completedSections');

            // Reset form
            const form = document.getElementById('fsrMaintenanceChecklist');
            if (form) {
                form.reset();
            }

            // Reset class properties
            this.formData = {};
            this.currentSection = 0;
            this.completedSections.clear();

            // Update UI
            this.showSection();
            this.updateNavigation();
            this.updateProgress();
            this.setupCheckboxInteractions(); // Reset checkbox states
            this.setCurrentDate(); // Reset dates

            this.showMessage('Form cleared successfully.', 'success');
        }
    }

    submitForm(e) {
        e.preventDefault();

        // Validate all sections
        let isValid = true;
        let firstInvalidSection = null;

        this.sections.forEach((sectionId, index) => {
            if (!this.validateSection(sectionId)) {
                isValid = false;
                if (firstInvalidSection === null) {
                    firstInvalidSection = index;
                }
            }
        });

        if (!isValid) {
            // Navigate to first invalid section
            if (firstInvalidSection !== null) {
                this.currentSection = firstInvalidSection;
                this.showSection();
                this.updateNavigation();
            }
            this.showMessage('Please fill in all required fields before submitting.', 'error');
            return;
        }

        // Check if overall condition is selected
        const overallCondition = document.getElementById('overallCondition');
        if (!overallCondition.value) {
            this.currentSection = this.sections.length - 1; // Go to summary section
            this.showSection();
            this.updateNavigation();
            this.showMessage('Please select the overall roof condition before submitting.', 'warning');
            return;
        }

        // Save final data
        this.saveToLocalStorage();

        // Generate completion summary
        const completionSummary = this.generateCompletionSummary();

        // Show success message with summary
        this.showMessage(`
            Inspection completed successfully! 
            <br><strong>Overall Condition:</strong> ${overallCondition.value.toUpperCase()}
            <br><strong>Inspector:</strong> ${document.getElementById('inspectedBy').value}
            <br><strong>Date:</strong> ${document.getElementById('inspectionDate').value}
            <br><br>Your inspection data has been saved locally. Use the Print button to generate a physical report.
        `, 'success');

        // Scroll to top to show the message
        window.scrollTo(0, 0);
    }

    generateCompletionSummary() {
        const data = {};

        // Collect key summary data
        data.inspectionDate = document.getElementById('inspectionDate')?.value || '';
        data.inspectedBy = document.getElementById('inspectedBy')?.value || '';
        data.customerName = document.getElementById('customerName')?.value || '';
        data.overallCondition = document.getElementById('overallCondition')?.value || '';
        data.immediateActions = document.getElementById('immediateActions')?.value || '';

        // Count issues found
        const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
        data.issuesFound = checkboxes.length;

        // Count poor conditions
        const poorConditions = document.querySelectorAll('input[type="radio"][value="poor"]:checked');
        data.poorConditions = poorConditions.length;

        return data;
    }

    showMessage(message, type = 'info') {
        // Remove any existing messages
        const existingMessages = document.querySelectorAll('.form-message');
        existingMessages.forEach(msg => msg.remove());

        // Create new message
        const messageElement = document.createElement('div');
        messageElement.className = `form-message ${type}-message`;
        messageElement.innerHTML = message; // Use innerHTML to support HTML in messages

        // Insert message at the top of the form
        const formContent = document.querySelector('.form-content');
        if (formContent) {
            formContent.insertBefore(messageElement, formContent.firstChild);

            // Auto-remove after 8 seconds for success messages, 10 seconds for others
            const timeout = type === 'success' ? 8000 : 10000;
            setTimeout(() => {
                if (messageElement.parentNode) {
                    messageElement.remove();
                }
            }, timeout);

            // Scroll to message
            messageElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    // Export functionality
    exportToJSON() {
        const data = {
            formData: this.formData,
            exportDate: new Date().toISOString(),
            customerName: this.formData.customerName || 'FSR_Maintenance_Inspection',
            overallCondition: this.formData.overallCondition || 'Unknown'
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `${data.customerName.replace(/\s+/g, '_')}_MaintenanceInspection_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        URL.revokeObjectURL(url);
    }

    // Generate maintenance report summary
    generateMaintenanceReport() {
        const issues = [];
        const recommendations = [];

        // Scan all checked issues
        const checkedBoxes = document.querySelectorAll('input[type="checkbox"]:checked');
        checkedBoxes.forEach(checkbox => {
            const statusRadios = document.querySelectorAll(`input[name="${checkbox.name}_status"]:checked`);
            if (statusRadios.length > 0) {
                const status = statusRadios[0].value;
                const issueName = checkbox.nextElementSibling?.nextElementSibling?.textContent || checkbox.name;

                issues.push({
                    issue: issueName,
                    status: status,
                    priority: status === 'poor' ? 'High' : status === 'fair' ? 'Medium' : 'Low'
                });
            }
        });

        // Sort by priority
        issues.sort((a, b) => {
            const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });

        return {
            totalIssues: issues.length,
            highPriorityIssues: issues.filter(i => i.priority === 'High').length,
            issues: issues,
            overallCondition: document.getElementById('overallCondition')?.value || 'Not assessed'
        };
    }
}

// Initialize the form when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.fsrMaintenanceForm = new FSRMaintenanceForm();
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + S to save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (window.fsrMaintenanceForm) {
            window.fsrMaintenanceForm.saveForm();
        }
    }

    // Ctrl/Cmd + P to print
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        if (window.fsrMaintenanceForm) {
            window.fsrMaintenanceForm.printForm();
        }
    }
});

// Handle page visibility change for auto-save
document.addEventListener('visibilitychange', () => {
    if (document.hidden && window.fsrMaintenanceForm) {
        window.fsrMaintenanceForm.saveToLocalStorage();
    }
});

// Handle beforeunload for data preservation
window.addEventListener('beforeunload', (e) => {
    if (window.fsrMaintenanceForm) {
        window.fsrMaintenanceForm.saveToLocalStorage();
    }
});