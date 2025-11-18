# 🛍️ MyStore E-Commerce App

A modern, professional e-commerce application built with React, Vite, and the FakeStore API. Features a complete shopping experience with advanced UI/UX enhancements.

## ✨ Features

### Core Features
- 🛒 **Shopping Cart** - Add, remove, and update product quantities
- 💳 **Secure Checkout** - Form validation with error handling
- 🔍 **Product Search** - Real-time search functionality
- 🏷️ **Category Filtering** - Filter products by category
- 💰 **Price Sorting** - Sort by price (low to high, high to low)
- 📱 **Responsive Design** - Mobile-first approach with hamburger menu
- ♿ **Accessibility** - ARIA labels and keyboard navigation

### Professional Enhancements
- 🎨 **Modern UI/UX** - Clean design with smooth animations
- 🔔 **Toast Notifications** - Real-time feedback for user actions
- ⭐ **Product Ratings** - Star ratings display on products
- 💀 **Skeleton Loaders** - Professional loading states
- 🍞 **Breadcrumb Navigation** - Easy navigation tracking
- 🔝 **Scroll to Top** - Quick navigation button
- 🛡️ **Error Boundary** - Graceful error handling
- 📄 **SEO Optimized** - Meta tags and dynamic page titles
- 💱 **Currency Formatter** - Prices displayed in Nigerian Naira (₦)

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Breadcrumb.jsx
│   ├── CartItem.jsx
│   ├── ErrorBoundary.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   ├── ScrollToTop.jsx
│   ├── SkeletonLoader.jsx
│   ├── StarRating.jsx
│   └── Toast.jsx
├── context/            # React Context for state management
│   └── CartContext.jsx
├── hooks/              # Custom React hooks
│   └── useDocumentTitle.js
├── pages/              # Page components
│   ├── Cart.jsx
│   ├── CheckoutPage.jsx
│   ├── Home.jsx
│   ├── NotFound.jsx
│   ├── ProductDetail.jsx
│   └── Products.jsx
├── utils/              # Utility functions
│   └── formatCurrency.js
├── App.jsx             # Main app component with routing
├── App.css             # App-specific styles
├── index.css           # Global styles
└── main.jsx            # Entry point
```

## 🛠️ Technologies Used

- **React 19** - UI library
- **React Router DOM 7** - Client-side routing
- **Axios** - HTTP client for API calls
- **Vite 7** - Build tool and dev server
- **FakeStore API** - Product data source

## 🎨 Design Features

- **Color Scheme**: Professional blue and green palette
- **Typography**: Inter font family for modern look
- **Shadows**: Layered shadows for depth
- **Animations**: Smooth transitions and hover effects
- **Icons**: Emoji-based icons for visual appeal

## 💡 Key Highlights

1. **Toast Notifications** - Users get instant feedback when adding items to cart
2. **Search Functionality** - Find products quickly with real-time search
3. **Skeleton Loaders** - Professional loading experience instead of spinners
4. **Mobile Menu** - Hamburger menu for seamless mobile navigation
5. **Star Ratings** - Visual product ratings on cards and detail pages
6. **Breadcrumbs** - Easy navigation tracking on product pages
7. **Currency Formatting** - All prices in Nigerian Naira with proper formatting
8. **Error Handling** - Error boundary catches and displays errors gracefully
9. **SEO Ready** - Dynamic page titles and meta tags
10. **Scroll to Top** - Quick navigation for long pages

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ using React and Vite
