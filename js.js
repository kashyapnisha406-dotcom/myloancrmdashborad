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