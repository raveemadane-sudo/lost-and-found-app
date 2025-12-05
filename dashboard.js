document.addEventListener('DOMContentLoaded', () => {
    const postItemBtn = document.getElementById('postItemBtn');
    const searchItemBtn = document.getElementById('searchItemBtn');
    const postingSection = document.getElementById('postingSection');
    const searchSection = document.getElementById('searchSection');
    const postFoundItemForm = document.getElementById('postFoundItemForm');
    const hidePostForm = document.getElementById('hidePostForm');
    const hideSearchSection = document.getElementById('hideSearchSection');
    const logoutBtn = document.getElementById('logoutBtn');

    // फॉर्म/सेक्शन सक्रिय करण्याचे फंक्शन
    function showSection(sectionToShow, sectionToHide) {
        // दोन्ही विभागांना लपवा
        postingSection.classList.remove('active-section');
        searchSection.classList.remove('active-section');
        postingSection.classList.add('hidden-section');
        searchSection.classList.add('hidden-section');

        // निवडलेला विभाग दाखवा
        if(sectionToShow) {
            sectionToShow.classList.remove('hidden-section');
            setTimeout(() => {
                sectionToShow.classList.add('active-section');
            }, 50);
        }
    }

    // 'वस्तू पोस्ट करा' बटणावर क्लिक केल्यास
    postItemBtn.addEventListener('click', () => {
        showSection(postingSection, searchSection);
    });

    // 'वस्तू शोधा' बटणावर क्लिक केल्यास
    searchItemBtn.addEventListener('click', () => {
        showSection(searchSection, postingSection);
        // इथे वस्तूंच्या लिस्टसाठी डेटा लोड करण्याचा कोड येईल.
        document.getElementById('lostItemsList').innerHTML = '<p>डेटाबेसवरून सध्याच्या पोस्ट लोड होत आहेत...</p>';
    });

    // पोस्ट फॉर्म लपवणे/रद्द करणे
    hidePostForm.addEventListener('click', () => {
        showSection(null, postingSection); // डॅशबोर्डवर परत जा (कोणताही विभाग सक्रिय न ठेवता)
    });

    // शोध विभाग लपवणे/रद्द करणे
    hideSearchSection.addEventListener('click', () => {
        showSection(null, searchSection); // डॅशबोर्डवर परत जा
    });
    
    // लॉगआउट
    logoutBtn.addEventListener('click', () => {
        alert('तुम्ही यशस्वीरित्या बाहेर पडला आहात.');
        window.location.href = 'index.html'; // Sign In पेजवर परत जा
    });

    // --- वस्तू पोस्ट करण्याचा फॉर्म सबमिशन लॉजिक ---
    postFoundItemForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const itemType = document.getElementById('itemType').value;
        const location = document.getElementById('itemLocation').value;
        const securityQ = document.getElementById('securityQuestion').value;
        const securityA = document.getElementById('securityAnswer').value;
        // ... बाकी डेटा ...
        
        alert(`पोस्ट यशस्वीरित्या तयार झाली!
वस्तू: ${itemType}
ठिकाण: ${location}
सुरक्षितता प्रश्न: ${securityQ}
(हा केवळ डेमो आहे.)`);

        postFoundItemForm.reset(); 
        showSection(null, postingSection); // डॅशबोर्डवर परत जा
    });
});