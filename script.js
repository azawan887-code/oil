document.addEventListener('DOMContentLoaded', () => {
    // Get modal elements
    const modal = document.getElementById('buy-modal');
    const closeBtn = document.querySelector('.close-btn');
    const displayProduct = document.getElementById('display-product');
    const productSelect = document.getElementById('product-select');
    const purchaseForm = document.getElementById('purchase-form');
    
    // Get all buy buttons
    const buyButtons = document.querySelectorAll('.buy-btn');

    // Open Modal and Setup Product
    buyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const productName = btn.getAttribute('data-product');
            
            // Set the display text
            displayProduct.textContent = productName;
            
            // Set the dropdown value
            productSelect.value = productName;
            
            // Show the modal
            modal.classList.add('show');
        });
    });

    // Close Modal function
    const closeModal = () => {
        modal.classList.remove('show');
    };

    // Close via (X) button
    closeBtn.addEventListener('click', closeModal);

    // Close via clicking outside modal content
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Handle Form Submission
    purchaseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(purchaseForm);
        const name = formData.get('name');
        const product = formData.get('product');
        const quantity = formData.get('quantity');
        
        // Simulate purchase processing
        alert(`Thank you for your purchase, ${name}!\n\nOrder Details:\nProduct: ${product}\nQuantity: ${quantity}\n\nWe will contact you shortly regarding delivery.`);
        
        // Reset form and close modal
        purchaseForm.reset();
        closeModal();
    });
});
