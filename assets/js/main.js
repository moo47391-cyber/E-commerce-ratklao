// main.js
document.addEventListener('DOMContentLoaded', () => {
    // การใช้ SweetAlert2 เมื่อคลิกปุ่ม "Add to Cart"
    const addToCartButtons = document.querySelectorAll('.btn-outline-primary');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            Swal.fire({
                title: 'Added to Cart!',
                text: 'Your product has been added to the shopping cart.',
                icon: 'success',
                confirmButtonText: 'Okay'
            });
        });
    });
});

