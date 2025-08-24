// script.js

document.addEventListener('DOMContentLoaded', () => {
    // --- Global Cart Array ---
    // This array will hold the products added to the cart.
    let cart = [];

    // --- Mobile Menu Toggle ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- Product Detail Modal ---
    const productCards = document.querySelectorAll('.product-card');
    const productModal = document.getElementById('product-modal');
    const modalContent = document.getElementById('modal-content');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalProductName = document.getElementById('modal-product-name');
    const modalProductPrice = document.getElementById('modal-product-price');
    const modalProductDesc = document.getElementById('modal-product-desc');
    const modalProductImg = document.getElementById('modal-product-img');
    const modalProductQuantity = document.getElementById('modal-product-quantity');
    const addToCartFromModalBtn = document.getElementById('add-to-cart-from-modal-btn'); // New button for modal

    productCards.forEach(card => {
        card.addEventListener('click', (event) => {
            // Check if the click was directly on the "Add to Cart" button inside the card
            // If so, we'll let the modal open, but in a real app, this might directly add to cart
            // or navigate to a product detail page. Here, "Quick View" button in card means open modal.
            if (event.target.classList.contains('add-to-cart-btn')) {
                // The current setup uses "Quick View" to open the modal.
                // If this button was truly for adding to cart without modal, logic would go here.
            }

            // Get product data from data attributes
            const productId = card.dataset.productId;
            const productName = card.dataset.productName;
            const productPrice = parseFloat(card.dataset.productPrice);
            const productDesc = card.dataset.productDesc;
            const productImg = card.dataset.productImg;

            // Store current product data in the modal's data attributes
            modalContent.dataset.productId = productId;
            modalContent.dataset.productName = productName;
            modalContent.dataset.productPrice = productPrice;
            modalContent.dataset.productDesc = productDesc;
            modalContent.dataset.productImg = productImg;


            // Populate modal with product data
            modalProductName.textContent = productName;
            modalProductPrice.textContent = `$${productPrice.toFixed(2)}`;
            modalProductDesc.textContent = productDesc;
            modalProductImg.src = productImg;
            modalProductImg.alt = productName;
            modalProductQuantity.value = 1; // Reset quantity to 1

            // Show the modal with animation
            productModal.classList.add('show');
            productModal.classList.remove('hidden');
        });
    });

    // Close modal when close button is clicked
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            productModal.classList.remove('show');
            // Hide after animation completes
            setTimeout(() => {
                productModal.classList.add('hidden');
            }, 300); // Match animation duration
        });
    }

    // Close modal when clicking outside the content
    if (productModal) {
        productModal.addEventListener('click', (event) => {
            if (event.target === productModal) {
                productModal.classList.remove('show');
                setTimeout(() => {
                    productModal.classList.add('hidden');
                }, 300);
            }
        });
    }

    // --- Add to Cart Functionality from Product Modal ---
    if (addToCartFromModalBtn) {
        addToCartFromModalBtn.addEventListener('click', () => {
            const productId = modalContent.dataset.productId;
            const productName = modalContent.dataset.productName;
            const productPrice = parseFloat(modalContent.dataset.productPrice);
            const quantity = parseInt(modalProductQuantity.value, 10);

            // Find if product already exists in cart
            const existingItemIndex = cart.findIndex(item => item.id === productId);

            if (existingItemIndex > -1) {
                // If exists, update quantity
                cart[existingItemIndex].quantity += quantity;
            } else {
                // If not, add new item to cart
                cart.push({
                    id: productId,
                    name: productName,
                    price: productPrice,
                    quantity: quantity
                });
            }

            console.log('Cart:', cart); // For debugging: view cart contents

            // Display a simple message (instead of alert)
            displayMessage(`${quantity} x ${productName} added to cart!`, 'success');
            
            // Close the product detail modal
            productModal.classList.remove('show');
            setTimeout(() => {
                productModal.classList.add('hidden');
            }, 300);

            updateCartDisplay(); // Update the cart modal content and total
        });
    }

    // --- Function to display messages (like "Added to Cart") ---
    function displayMessage(message, type) {
        const messageContainer = document.createElement('div');
        messageContainer.classList.add(
            'fixed', 'top-4', 'right-4', 'p-4', 'rounded-lg', 'shadow-lg',
            'text-white', 'font-semibold', 'z-[9999]', 'transition-all', 'duration-300', 'transform', 'translate-y-0', 'opacity-100'
        );

        if (type === 'success') {
            messageContainer.classList.add('bg-green-500');
        } else if (type === 'error') {
            messageContainer.classList.add('bg-red-500');
        } else {
            messageContainer.classList.add('bg-gray-700');
        }

        messageContainer.textContent = message;
        document.body.appendChild(messageContainer);

        // Auto-remove message after 3 seconds
        setTimeout(() => {
            messageContainer.classList.add('opacity-0', 'translate-y-[-20px]');
            messageContainer.addEventListener('transitionend', () => {
                messageContainer.remove();
            }, { once: true });
        }, 3000);
    }


    // --- Product Search/Filter ---
    const productSearchInput = document.getElementById('product-search');
    const productGrid = document.getElementById('product-grid'); // Get the product grid container

    if (productSearchInput && productGrid) {
        productSearchInput.addEventListener('keyup', () => {
            const searchTerm = productSearchInput.value.toLowerCase();
            const products = productGrid.querySelectorAll('.product-card');

            products.forEach(product => {
                const productName = product.querySelector('h3').textContent.toLowerCase();
                const productDescription = product.querySelector('p').textContent.toLowerCase();

                if (productName.includes(searchTerm) || productDescription.includes(searchTerm)) {
                    product.style.display = 'block'; // Show the product card
                } else {
                    product.style.display = 'none'; // Hide the product card
                }
            });
        });
    }

    // --- Back to Top Button ---
    const backToTopBtn = document.getElementById('back-to-top-btn');

    if (backToTopBtn) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) { // Show button after scrolling down 300px
                backToTopBtn.classList.add('show');
                backToTopBtn.classList.remove('opacity-0', 'scale-0');
            } else {
                backToTopBtn.classList.remove('show');
                backToTopBtn.classList.add('opacity-0', 'scale-0');
            }
        });

        // Scroll to top when button is clicked
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Smooth scrolling
            });
        });
    }

    // --- Cart Section Modal ---
    const cartIcon = document.getElementById('cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeCartModalBtn = document.getElementById('close-cart-modal-btn');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalElement = document.getElementById('cart-total');
    const continueShoppingBtn = document.getElementById('continue-shopping-btn');
    const buyNowBtn = document.getElementById('buy-now-btn');

    // Open Cart Modal
    if (cartIcon && cartModal) {
        cartIcon.addEventListener('click', () => {
            updateCartDisplay(); // Refresh cart content before opening
            cartModal.classList.add('show');
            cartModal.classList.remove('hidden');
        });
    }

    // Close Cart Modal
    if (closeCartModalBtn) {
        closeCartModalBtn.addEventListener('click', () => {
            cartModal.classList.remove('show');
            setTimeout(() => {
                cartModal.classList.add('hidden');
            }, 300);
        });
    }

    // Close cart modal when clicking outside
    if (cartModal) {
        cartModal.addEventListener('click', (event) => {
            if (event.target === cartModal) {
                cartModal.classList.remove('show');
                setTimeout(() => {
                    cartModal.classList.add('hidden');
                }, 300);
            }
        });
    }

    // Continue Shopping button in cart modal
    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', () => {
            cartModal.classList.remove('show');
            setTimeout(() => {
                cartModal.classList.add('hidden');
            }, 300);
        });
    }

    // Buy Now button in cart modal
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                displayMessage('Proceeding to checkout!', 'success');
                // Here you would integrate with a payment gateway or order processing
                console.log('User clicked Buy Now. Cart contents:', cart);
                // Optionally clear the cart after "purchase"
                cart = [];
                updateCartDisplay();
                // Close cart modal
                cartModal.classList.remove('show');
                setTimeout(() => {
                    cartModal.classList.add('hidden');
                }, 300);
            } else {
                displayMessage('Your cart is empty!', 'error');
            }
        });
    }

    // --- Function to update the cart display in the modal ---
    function updateCartDisplay() {
        cartItemsContainer.innerHTML = ''; // Clear previous items
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="text-gray-600 text-center py-4">Your cart is empty.</p>';
        } else {
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;

                const cartItemElement = document.createElement('div');
                cartItemElement.classList.add('flex', 'justify-between', 'items-center', 'py-3', 'border-b', 'border-gray-200');
                cartItemElement.innerHTML = `
                    <div class="flex-1">
                        <p class="font-semibold text-gray-800">${item.name}</p>
                        <p class="text-sm text-gray-600">$${item.price.toFixed(2)} x ${item.quantity}</p>
                    </div>
                    <div class="text-lg font-bold text-gray-800">$${itemTotal.toFixed(2)}</div>
                    <button class="remove-from-cart-btn ml-4 text-red-500 hover:text-red-700 transition-colors duration-200" data-product-id="${item.id}">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                `;
                cartItemsContainer.appendChild(cartItemElement);
            });
        }

        cartTotalElement.textContent = `$${total.toFixed(2)}`;

        // Add event listeners for new remove buttons
        document.querySelectorAll('.remove-from-cart-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const productIdToRemove = event.currentTarget.dataset.productId;
                removeItemFromCart(productIdToRemove);
            });
        });
    }

    // --- Function to remove an item from the cart ---
    function removeItemFromCart(productId) {
        const itemIndex = cart.findIndex(item => item.id === productId);
        if (itemIndex > -1) {
            const removedItemName = cart[itemIndex].name;
            cart.splice(itemIndex, 1); // Remove the item
            displayMessage(`${removedItemName} removed from cart.`, 'info');
            updateCartDisplay(); // Update the cart modal display
        }
    }
});
