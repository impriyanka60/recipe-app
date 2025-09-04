# Recipe Ideas App for Taylor 👨‍🍳

Mobile-first recipe app for busy professionals. Search by ingredients you have at home, filter by cooking time (15-60+ min), discover cuisines, get random recipe suggestions & save favorites. Built with React + Tailwind CSS using TheMealDB API. Perfect for quick meal planning after work!

A modern, responsive web application designed for busy professionals who want to find quick and delicious recipes based on available ingredients. Built specifically for Taylor's needs - someone who comes home from work and wants to cook something great without spending hours planning.

## 🌟 Features

### Core Functionality
- **🔍 Ingredient-Based Search (PRIMARY FEATURE)**: Enter any ingredient you have at home and discover recipes
  - Type ingredients like "chicken", "pasta", "tomato" 
  - Get instant recipe suggestions using that ingredient
  - Quick-click popular ingredients for faster search
- **🎲 Random Recipe Generator**: "Surprise Me" button for when you can't decide what to cook
- **Smart Time Filtering**: Filter recipes by cooking time (15 min, 30 min, 1 hr, 1hr+)
- **🌍 Cuisine Explorer**: Browse recipes by cuisine (Italian, Chinese, Mexican, Indian, etc.)
- **🍽️ Meal Type Filters**: Find recipes by meal type (Breakfast, Lunch, Dinner, Dessert)
- **Recipe Favorites**: Save your favorite recipes for quick access
- **Detailed Recipe Cards**: View ingredients, instructions, and cooking videos
- **Difficulty Assessment**: Easy/Medium/Complex ratings based on ingredient count
- **Mobile-First Design**: Fully responsive for cooking on any device

### User Experience for Busy Professionals
- **Quick Ingredient Suggestions**: Popular ingredients as clickable buttons
- **Time-Based Recommendations**: Perfect for matching recipes to your schedule
- **Random Discovery**: Perfect for weekend cooking adventures
- **Cuisine Exploration**: Discover new flavors from around the world
- **Meal Planning**: Browse by meal type for better meal planning
- **Persistent Favorites**: Your saved recipes are stored locally
- **Clean, Modern Interface**: Easy to read while cooking
- **Fast Loading**: Optimized for quick decision making

## 🚀 Live Demo

The application is deployed and ready to use:
- **Development**: Run locally with `npm run dev`
- **Production**: Can be deployed to Vercel, Netlify, or any static hosting service

## 🛠 Technology Stack

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS for modern, responsive design
- **API**: TheMealDB API for recipe data
- **State Management**: React hooks (useState, useEffect)
- **Local Storage**: For persistent favorites
- **Build Tool**: Vite for fast development and building

## 📦 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd recipeapp
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:5173`

## 🏗 Project Structure

```
src/
├── components/
│   ├── RecipeSearch.jsx       # Ingredient search with quick suggestions
│   ├── RecipeCard.jsx         # Individual recipe display with details
│   ├── FilterPanel.jsx        # Time-based filtering interface
│   ├── RandomRecipe.jsx       # Random recipe generator component
│   └── AdvancedFilters.jsx    # Cuisine and meal type filters
├── App.jsx                    # Main application component
├── App.css                    # Custom styles
├── index.css                  # Tailwind CSS imports
└── main.jsx                   # React app entry point
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 🎯 User Persona: Taylor

This app is designed specifically for **Taylor**, a busy professional who:
- **Comes home with random ingredients and wants to cook something delicious** ✅
- **Has limited time for meal planning** ✅
- **Wants to use ingredients already at home** ✅ **(CORE FEATURE)**
- **Enjoys discovering new cuisines and flavors** ✅
- **Sometimes has no idea what to cook (perfect for random recipes!)** ✅
- **Wants to explore different meal types for better meal planning** ✅
- Appreciates quick, clear recipe instructions ✅
- Values time-efficient cooking options ✅
- Likes to save favorite recipes for repeat cooking ✅

### 🥘 **Primary Use Case: "What can I cook with what I have?"**
**Example Scenario**: Taylor comes home with chicken, rice, and onions. He opens the app, types "chicken" in the search bar, and instantly gets 12+ recipes that use chicken as a main ingredient. He can then filter by cooking time (15 min for a quick meal) and save his favorites for future reference.

## 🔗 API Integration

The app uses **TheMealDB API** with multiple endpoints:
- **Ingredient Search**: `https://www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}`
- **Random Recipe**: `https://www.themealdb.com/api/json/v1/1/random.php`
- **Cuisine Filter**: `https://www.themealdb.com/api/json/v1/1/filter.php?a={area}`
- **Category Filter**: `https://www.themealdb.com/api/json/v1/1/filter.php?c={category}`
- **Recipe Details**: `https://www.themealdb.com/api/json/v1/1/lookup.php?i={meal_id}`
- **No Authentication Required**: Free to use with reasonable rate limits

## 🎨 Design Choices

### User Interface
- **Clean, Professional Design**: Matches Taylor's professional lifestyle
- **Mobile-First Approach**: Optimized for smartphones and tablets
- **Touch-Friendly Interface**: 44px minimum touch targets for mobile
- **Expandable Recipe Cards**: Details stay on the same page for better UX
- **Visual Recipe Cards**: Easy to scan and compare options
- **Intuitive Filtering**: Simple time-based categories

### Mobile Responsiveness Enhancements
- **Adaptive Grid Layout**: 1 column on mobile, 2 on tablet, 3-4 on desktop
- **Responsive Typography**: Scales from 16px base to larger screens
- **Touch Interactions**: Active states and proper spacing for fingers
- **Optimized Components**: All filters and cards work seamlessly on mobile
- **Progressive Enhancement**: Core functionality works on all devices

### Technical Decisions
- **React with Hooks**: Modern, maintainable code structure
- **Tailwind CSS v4**: Rapid UI development with consistent design
- **Same-page Recipe Details**: Better mobile UX than separate pages
- **Local Storage**: No backend needed for favorites functionality
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

## 🚀 Deployment

The app can be easily deployed to:

1. **Vercel** (Recommended):
   ```bash
   npm run build
   # Deploy dist/ folder to Vercel
   ```

2. **Netlify**:
   ```bash
   npm run build
   # Deploy dist/ folder to Netlify
   ```

3. **GitHub Pages** or any static hosting service

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

This project follows modern React best practices:
- Functional components with hooks
- Clean component separation
- Accessible design patterns
- Mobile-first responsive design

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- **TheMealDB** for providing the recipe API
- **Tailwind CSS** for the design system
- **Vite** for the blazing-fast development experience
- **React** for the component-based architecture

---

**Built with ❤️ for busy professionals who love good food!**
