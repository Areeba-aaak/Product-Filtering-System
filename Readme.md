# Product Filtering System 🛍️

A simple, beginner-friendly product catalog with dynamic search, filtering, and sorting capabilities built with vanilla JavaScript.

---

## 📁 Project Structure

```
Product_Filtering_System/
├── index.html          # Main HTML file
├── style.css           # Styling (responsive design)
├── script.js           # JavaScript logic (simple filtering)
├── products.json       # Product data
└── assets/             # Product images
    ├── Accessories/
    ├── Headphones/
    ├── Laptops/
    ├── Smartphones/
    ├── Smartwatches/
    └── Tablets/
```

---

## ✨ Features

✅ **Search by Product Name** - Real-time search filtering
✅ **Filter by Category** - 6 product categories
✅ **Sort by Price** - Low to High / High to Low
✅ **Results Counter** - Shows number of filtered products
✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **Simple Code** - Easy to understand and modify

---

## 🚀 How to Use

1. **Extract files** to a folder
2. **Add your images** to the `assets/` folder (already organized by category)
3. **Open `index.html`** in your browser
4. **That's it!** The system is ready to use

---

## 📝 How the Code Works

### **1. Loading Products** (`loadProducts()`)
- Fetches products from `products.json`
- Stores them in `allProducts` array
- Displays all products on page load

### **2. Displaying Products** (`displayProducts()`)
- Creates product cards dynamically
- Shows product image, name, category, and price
- Updates results counter

### **3. Filtering & Sorting** (`filterAndSortProducts()`)
Three simple steps:
1. **Search Filter** - matches product name
2. **Category Filter** - matches selected category
3. **Price Sort** - sorts by price ascending/descending

### **4. Event Listeners**
- Search input → triggers filtering
- Category select → triggers filtering
- Price sort select → triggers filtering

---

## 🎨 Customizing Products

Edit `products.json` to add/modify products:

```json
{
  "id": 1,
  "name": "Product Name",
  "price": 99,
  "category": "Category Name",
  "image": "assets/CategoryName/imagefile.jpg"
}
```

---

## 📦 Adding Your Images

1. Copy your images to the correct folder:
   - `assets/Accessories/`
   - `assets/Headphones/`
   - `assets/Laptops/`
   - `assets/Smartphones/`
   - `assets/Smartwatches/`
   - `assets/Tablets/`

2. Update image paths in `products.json`

---

## 🔧 Code Explanation

### Simple Filtering Logic:

```javascript
// Filter by search
filtered = allProducts.filter(p => 
  p.name.toLowerCase().includes(searchValue)
);

// Filter by category
if (categoryValue) {
  filtered = filtered.filter(p => 
    p.category === categoryValue
  );
}

// Sort by price
if (sortValue === 'low-to-high') {
  filtered.sort((a, b) => a.price - b.price);
}
```

---

## 🎯 Performance Optimizations

✅ Efficient DOM updates - only re-renders when filters change
✅ Reusable filter function - single `filterAndSortProducts()` for all changes
✅ Clean separation - UI logic and filtering logic are separate

---

## 📱 Browser Support

- ✅ Chrome, Firefox, Safari, Edge
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
- ✅ Responsive on all screen sizes

---

## 📊 Sample Data Included

The system comes with 30 products across 6 categories:
- **Accessories** (5 products)
- **Headphones** (5 products)
- **Laptops** (5 products)
- **Smartphones** (5 products)
- **Smartwatches** (5 products)
- **Tablets** (5 products)

---

## 💡 Tips for CapregSoft Submission

1. **Code Quality** - Comments are included for clarity
2. **Clean Logic** - Separated filtering, sorting, and display logic
3. **Performance** - Minimal DOM updates, efficient array methods
4. **Responsive** - Mobile-first design approach
5. **Documentation** - This README explains everything

---

## 🐛 Troubleshooting

**Images not showing?**
- Check image paths in `products.json`
- Make sure images exist in `assets/` folder

**Filtering not working?**
- Open browser console (F12) to check for errors
- Ensure `products.json` is in the same folder as `index.html`

---

