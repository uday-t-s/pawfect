document.addEventListener('DOMContentLoaded', () => {
    // Global Login Check Function
    window.checkLogin = (e, url) => {
        const isLoggedIn = localStorage.getItem('pawfect_login') === 'true';
        if (!isLoggedIn) {
            e.preventDefault();
            e.stopPropagation();
            window.location.href = 'login.html';
            return false;
        }
        if (url) {
            window.location.href = url;
        }
        return true;
    };

    // Mobile Navigation
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('ti-menu-2');
                    icon.classList.add('ti-x');
                } else {
                    icon.classList.remove('ti-x');
                    icon.classList.add('ti-menu-2');
                }
            }
        });
    }

    // Form Validation Helper Functions
    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };

    const showError = (input, message) => {
        let parent = input.parentElement;
        // Adjust for radio/checkbox groups or special layouts if needed
        if (input.type === 'radio') {
            parent = input.closest('.attribute-group') || parent;
        }

        let errorEl = parent.querySelector('.error-message');
        if (!errorEl) {
            errorEl = document.createElement('div');
            errorEl.className = 'error-message';
            errorEl.style.color = 'red';
            errorEl.style.fontSize = '12px';
            errorEl.style.marginTop = '5px';
            parent.appendChild(errorEl);
        }
        errorEl.textContent = message;
        input.style.borderColor = 'red';
    };

    const clearError = (input) => {
        let parent = input.parentElement;
        if (input.type === 'radio') {
            parent = input.closest('.attribute-group') || parent;
        }
        const errorEl = parent.querySelector('.error-message');
        if (errorEl) {
            errorEl.remove();
        }
        input.style.borderColor = '';
    };

    // Generic Form Validation Handler
    const handleFormSubmit = (form, successMessage = 'Submitted successfully!') => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Password match check specific for password form
            const passwordInputs = form.querySelectorAll('input[type="password"]');
            let newPass = '';
            let retypePass = '';

            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach((input, index) => {
                clearError(input);

                // Skip validation for some inputs if needed
                if (input.hasAttribute('required') || input.classList.contains('form-input') || input.classList.contains('field-input')) {
                    if (!input.value.trim()) {
                        showError(input, 'This field is required');
                        isValid = false;
                    } else if (input.type === 'email' && !validateEmail(input.value)) {
                        showError(input, 'Please enter a valid email');
                        isValid = false;
                    }
                }

                // Capture password values for matching
                if (form.classList.contains('password-form')) {
                    if (index === 1) newPass = input.value; // Assuming order: current, new, retype
                    if (index === 2) retypePass = input.value;
                }
            });

            if (form.classList.contains('password-form') && newPass && retypePass) {
                if (newPass !== retypePass) {
                    // Show error on retype field
                    const retypeInput = passwordInputs[2];
                    showError(retypeInput, 'Passwords do not match');
                    isValid = false;
                }
            }

            if (isValid) {
                alert(successMessage);
                form.reset();
            }
        });
    };

    // Initialize Validation for Specific Forms

    // 1. Contact Form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) handleFormSubmit(contactForm, 'Message sent successfully!');

    // 2. Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) handleFormSubmit(newsletterForm, 'Subscribed successfully!');

    // 3. Profile Edit Form
    const profileForm = document.querySelector('.profile-form');
    if (profileForm) handleFormSubmit(profileForm, 'Profile updated successfully!');

    // 4. Password Change Form
    const passwordForm = document.querySelector('.password-form');
    if (passwordForm) handleFormSubmit(passwordForm, 'Password changed successfully!');

    // 5. Login Simulation (Button click)
    const loginBtn = document.querySelector('.login-button');
    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            const container = loginBtn.closest('.login-form-container');
            if (container) {
                const inputs = container.querySelectorAll('input');
                let isValid = true;

                inputs.forEach(input => {
                    clearError(input);
                    if (!input.value.trim()) {
                        showError(input, 'This field is required');
                        isValid = false;
                    }
                });

                if (!isValid) {
                    e.preventDefault();
                    if (e.target.tagName === 'A') {
                        e.stopPropagation();
                    }
                } else {
                    // Set login state
                    localStorage.setItem('pawfect_login', 'true');
                    const emailInput = container.querySelector('input[type="email"]');
                    if (emailInput) {
                        localStorage.setItem('pawfect_email', emailInput.value);
                    }
                }
                // If valid, let the link navigation happen
            }
        });
    }

    // 6. Pet Listing Form (Button click)
    const savePetBtn = document.querySelector('.save-button');
    if (savePetBtn) {
        savePetBtn.addEventListener('click', (e) => {
            const container = document.querySelector('.pet-form-container');
            let isValid = true;

            if (container) {
                const inputs = container.querySelectorAll('input[type="text"], select');
                inputs.forEach(input => {
                    clearError(input);
                    // Check if empty or default select value
                    if (!input.value.trim() || input.value === "" || (input.tagName === 'SELECT' && input.value === "")) {
                        showError(input, 'This field is required');
                        isValid = false;
                    }
                });
            }

            if (isValid) {
                alert('Pet details saved successfully!');
                // Optional: redirect or reset
            }
        });
    }

    // Mock Pet Data & Rendering
    const dynamicPetsContainer = document.getElementById('dynamic-pets-container');
    const petSearchInput = document.getElementById('pet-search');

    if (dynamicPetsContainer) {
        const petsData = [
            { name: 'Pomeranian White', gender: 'Female', age: '02 months', image: 'images/a/image_2.jpg' },
            { name: 'Poodle Tiny Yellow', gender: 'Female', age: '02 months', image: 'images/a/image_4.jpg' },
            { name: 'Poodle Tiny Sepia', gender: 'Male', age: '02 months', image: 'images/a/image_6.jpg' },
            { name: 'Alaskan Malamute Grey', gender: 'Male', age: '02 months', image: 'images/a/image_3.jpg' },
            { name: 'Pembroke Corgi Cream', gender: 'Male', age: '02 months', image: 'images/image_9.jpg' },
            { name: 'Pembroke Corgi Tricolor', gender: 'Female', age: '02 months', image: 'images/image_7.jpg' },
            { name: 'Pomeranian White', gender: 'Female', age: '02 months', image: 'images/image_8.jpg' },
            { name: 'Poodle Tiny Dairy Cow', gender: 'Male', age: '02 months', image: 'images/a/image_5.jpg' },
            { name: 'Golden Retriever', gender: 'Male', age: '2 years', image: 'images/a/image_2.jpg' },
            { name: 'Beagle', gender: 'Female', age: '1 year', image: 'images/a/image_3.jpg' },
            { name: 'Labrador', gender: 'Male', age: '3 years', image: 'images/a/image_4.jpg' },
            { name: 'Pug', gender: 'Female', age: '2 years', image: 'images/a/image_5.jpg' }
        ];

        const renderPets = (pets) => {
            dynamicPetsContainer.innerHTML = '';

            // Create rows of 4
            for (let i = 0; i < pets.length; i += 4) {
                const rowPets = pets.slice(i, i + 4);
                const rowDiv = document.createElement('div');
                rowDiv.className = 'pets-row';

                rowPets.forEach(pet => {
                    const colArticle = document.createElement('article');
                    colArticle.className = 'pet-column';

                    colArticle.innerHTML = `
                        <div class="pet-card-wrapper" onclick="checkLogin(event, 'detail.html')" style="cursor: pointer;">
                          <div class="pet-card">
                            <div class="pet-image-container">
                                <div class="pet-image-wrapper">
                                    <img src="${pet.image}" class="pet-image-front" alt="${pet.name}" style="position: relative; width: 100%; height: auto; border-radius: 20px; aspect-ratio: 1;" />
                                </div>
                            </div>
                            <div class="pet-info">
                              <div class="pet-details">
                                <h3 class="pet-name">${pet.name}</h3>
                                <div class="pet-attributes">
                                  <div class="pet-attribute">
                                    <span class="attribute-label">Gender:</span>
                                    <span class="attribute-value">${pet.gender}</span>
                                  </div>
                                  <div class="pet-attribute">
                                    <span class="attribute-label">Age:</span>
                                    <span class="attribute-value">${pet.age}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                    `;
                    rowDiv.appendChild(colArticle);
                });
                dynamicPetsContainer.appendChild(rowDiv);
            }

            if (pets.length === 0) {
                dynamicPetsContainer.innerHTML = '<p style="text-align:center; width:100%; padding: 20px; font-family: sans-serif; font-size: 1.2rem; color: #666;">No pets found matching your search.</p>';
            }
        };

        // Initial Render
        renderPets(petsData);

        // Search Functionality
        if (petSearchInput) {
            petSearchInput.addEventListener('input', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                const filteredPets = petsData.filter(pet =>
                    pet.name.toLowerCase().includes(searchTerm)
                );
                renderPets(filteredPets);
            });
        }
    }


    // Login Indicator & Profile Picture
    const isLoggedIn = localStorage.getItem('pawfect_login') === 'true';
    if (isLoggedIn) {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            // Hide Login Link
            if (link.textContent.trim() === 'Login') {
                link.parentElement.style.display = 'none'; // Hide the <li> container
            }

            // Add Profile Initial
            if (link.textContent.trim() === 'Profile') {
                const userEmail = localStorage.getItem('pawfect_email') || 'User';
                const initial = userEmail.charAt(0).toUpperCase();

                const initialCircle = document.createElement('div');
                initialCircle.className = 'profile-initial-circle';
                initialCircle.textContent = initial;

                link.appendChild(initialCircle);
                link.style.display = 'flex';
                link.style.alignItems = 'center';
                link.style.gap = '10px';
            }
        });
    }
});

