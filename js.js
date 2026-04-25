// 1. Modal Logic (Only if you have a modal on the main dashboard)
const modal = document.getElementById("leadModal");
const btn = document.querySelector(".btn-yellow"); 
const closeBtn = document.querySelector(".close-btn");

if (btn) { // Check if button exists on current page
    btn.onclick = function() {
        modal.style.display = "block";
    }
}

if (closeBtn) {
    closeBtn.onclick = function() {
        modal.style.display = "none";
    }
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// 2. Form Submission & SweetAlert Logic (Single instance)
const leadForm = document.querySelector('form');
if (leadForm) {
    leadForm.addEventListener('submit', function(e) {
        e.preventDefault(); 

        Swal.fire({
            title: 'Success!',
            text: 'Lead added successfully! Redirecting to dashboard...',
            icon: 'success',
            iconColor: '#ffb703', 
            confirmButtonColor: '#ffb703',
            timer: 2000, 
            showConfirmButton: false
        }).then(() => {
            // Check if page is opened in a new tab to close it, 
            // otherwise redirect to dashboard
            if (window.opener) {
                window.close();
            } else {
                window.location.href = "index.html"; 
            }
        });
    });
}

document.getElementById('leadForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Page refresh hone se rokta hai

    // 1. Data collect karna
    const name = document.getElementById('applicantName').value;
    const phone = document.getElementById('phoneNumber').value;
    const type = document.getElementById('loanType').value;
    const amount = document.getElementById('loanAmount').value;

    // 2. Data ko ek object mein save karna (Aap ise console par dekh sakti hain)
    const newLead = {
        name: name,
        phone: phone,
        type: type,
        amount: amount,
        status: 'New Applied'
    };

    console.log("New Lead Captured:", newLead);

    // 3. SweetAlert2 Success Message
    Swal.fire({
        title: 'Success!',
        text: 'Lead Saved Successfully',
        icon: 'success',
        confirmButtonColor: '#ffb703'
    });

    // 4. Form Reset karna
    this.reset();
});





