const AdvancedFilters = ({ 
  onSearchByCuisine, 
  onSearchByCategory, 
  cuisineFilter, 
  setCuisineFilter,
  mealTypeFilter,
  setMealTypeFilter,
  loading 
}) => {
  const cuisines = [
    { value: 'all', label: 'All Cuisines', flag: '🌍' },
    { value: 'Italian', label: 'Italian', flag: '🇮🇹' },
    { value: 'Chinese', label: 'Chinese', flag: '🇨🇳' },
    { value: 'Mexican', label: 'Mexican', flag: '🇲🇽' },
    { value: 'Indian', label: 'Indian', flag: '🇮🇳' },
    { value: 'French', label: 'French', flag: '🇫🇷' },
    { value: 'Thai', label: 'Thai', flag: '🇹🇭' },
    { value: 'Japanese', label: 'Japanese', flag: '🇯🇵' },
    { value: 'American', label: 'American', flag: '🇺🇸' },
    { value: 'British', label: 'British', flag: '🇬🇧' }
  ]

  const mealTypes = [
    { value: 'all', label: 'All Types', icon: '🍽️' },
    { value: 'Breakfast', label: 'Breakfast', icon: '🥞' },
    { value: 'Lunch', label: 'Lunch', icon: '🥗' },
    { value: 'Dinner', label: 'Dinner', icon: '🍽️' },
    { value: 'Dessert', label: 'Dessert', icon: '🍰' },
    { value: 'Starter', label: 'Starter', icon: '🥗' },
    { value: 'Side', label: 'Side Dish', icon: '🥕' }
  ]

  const handleCuisineClick = (cuisine) => {
    setCuisineFilter(cuisine.value)
    if (cuisine.value !== 'all') {
      onSearchByCuisine(cuisine.value)
    }
  }

  const handleMealTypeClick = (mealType) => {
    setMealTypeFilter(mealType.value)
    if (mealType.value !== 'all') {
      onSearchByCategory(mealType.value)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
      <div className="text-center mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
          🌍 Explore Cuisines & Meal Types
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          Discover recipes from around the world or find the perfect meal for any time of day
        </p>
      </div>

      {/* Cuisine Filters */}
      <div className="mb-6 sm:mb-8">
        <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
          <span>🌍</span>
          <span>Cuisines</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
          {cuisines.map((cuisine) => (
            <button
              key={cuisine.value}
              onClick={() => handleCuisineClick(cuisine)}
              disabled={loading}
              className={`p-2 sm:p-3 rounded-lg border text-left transition-all transform active:scale-95 ${
                cuisineFilter === cuisine.value
                  ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-md'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700 hover:bg-gray-50'
              } disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
            >
              <div className="flex items-center gap-1 sm:gap-2 mb-1">
                <span className="text-base sm:text-lg">{cuisine.flag}</span>
                <span className="font-medium text-xs sm:text-sm truncate">
                  {cuisine.label}
                </span>
              </div>
              <div className="text-xs opacity-75 hidden sm:block">
                {cuisine.value === 'all' ? 'Browse all' : `${cuisine.label} dishes`}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Meal Type Filters */}
      <div className="mb-4 sm:mb-6">
        <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4 flex items-center gap-2">
          <span>🍽️</span>
          <span>Meal Types</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
          {mealTypes.map((mealType) => (
            <button
              key={mealType.value}
              onClick={() => handleMealTypeClick(mealType)}
              disabled={loading}
              className={`p-2 sm:p-3 rounded-lg border text-left transition-all transform active:scale-95 ${
                mealTypeFilter === mealType.value
                  ? 'border-green-500 bg-green-50 text-green-700 shadow-md'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700 hover:bg-gray-50'
              } disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
            >
              <div className="flex items-center gap-1 sm:gap-2 mb-1">
                <span className="text-base sm:text-lg">{mealType.icon}</span>
                <span className="font-medium text-xs sm:text-sm truncate">
                  {mealType.label}
                </span>
              </div>
              <div className="text-xs opacity-75 hidden sm:block">
                {mealType.value === 'all' ? 'All meals' : `Perfect for ${mealType.label.toLowerCase()}`}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Tips for Taylor */}
      <div className="p-3 sm:p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
        <div className="flex items-start gap-2">
          <span className="text-purple-500 mt-0.5 flex-shrink-0">🎯</span>
          <div className="text-xs sm:text-sm">
            <span className="font-medium text-purple-800">Smart Cooking for Busy Professionals:</span>
            <span className="text-purple-700 ml-1">
              Try Italian for quick pasta dishes, Chinese for stir-fries, or Mexican for one-pot meals. 
              Breakfast recipes are perfect for meal prep!
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdvancedFilters
