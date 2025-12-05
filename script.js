document.addEventListener('DOMContentLoaded', () => {
    const signInForm = document.getElementById('signInForm');
    const signUpForm = document.getElementById('signUpForm');
    const switchToSignUp = document.getElementById('switchToSignUp');
    const switchToSignIn = document.getElementById('switchToSignIn');

    // फॉर्म बदलण्याचे फंक्शन
    function switchForm(showForm, hideForm) {
        hideForm.classList.remove('active');
        hideForm.classList.add('hidden');
        
        setTimeout(() => {
            showForm.classList.remove('hidden');
            showForm.classList.add('active');
        }, 50); 
    }

    // Sign Up वर जाण्यासाठी
    switchToSignUp.addEventListener('click', () => {
        switchForm(signUpForm, signInForm);
    });

    // Sign In वर जाण्यासाठी
    switchToSignIn.addEventListener('click', () => {
        switchForm(signInForm, signUpForm);
    });

    // --- Sign In हाताळणे ---
    signInForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('signInEmail').value;
        const password = document.getElementById('signInPassword').value;

        // **लक्ष द्या:** हे फक्त डेमो आहे. तुम्ही इथे खरे प्रमाणीकरण लॉजिक जोडाल.
        if (email && password.length >= 6) {
             alert('लॉग इन यशस्वी! (फक्त डेमो) - आता मुख्य डॅशबोर्डवर जात आहे.');
             window.location.href = 'dashboard.html'; // डॅशबोर्डवर जा
        } else {
             alert('कृपया ईमेल आणि पासवर्ड (किमान ६ अक्षरे) भरा.');
        }
    });

    // --- Sign Up हाताळणे ---
    signUpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('signUpName').value;
        const email = document.getElementById('signUpEmail').value;
        const password = document.getElementById('signUpPassword').value;
        const confirmPassword = document.getElementById('signUpConfirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('पासवर्ड जुळत नाही. कृपया पुन्हा तपासा.');
            return;
        }

        if (name && email && password.length >= 6) {
            // **लक्ष द्या:** इथे वापरकर्त्याचा डेटा (नाव, ईमेल, हॅश केलेला पासवर्ड) डेटाबेसमध्ये सेव्ह करावा लागेल.
            alert(`नोंदणी यशस्वी! (${name}) - आता तुम्ही लॉग इन करू शकता.`);
            switchForm(signInForm, signUpForm);
        } else {
            alert('कृपया सर्व माहिती योग्य भरा आणि पासवर्ड किमान ६ अक्षरांचा ठेवा.');
        }
    });
});