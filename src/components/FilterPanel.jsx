const FilterPanel = ({ timeFilter, setTimeFilter, totalRecipes, filteredCount }) => {
  const timeOptions = [
    { value: 'all', label: 'All Recipes', icon: '🍳' },
    { value: '15min', label: '15 minutes or less', icon: '⚡' },
    { value: '30min', label: '30 minutes or less', icon: '🕐' },
    { value: '1hr', label: '1 hour or less', icon: '🕑' },
    { value: '1hr+', label: 'More than 1 hour', icon: '🍲' }
  ]

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          Filter by Cooking Time
        </h3>
        <span className="text-sm text-gray-600">
          Showing {filteredCount} of {totalRecipes} recipes
        </span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {timeOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => setTimeFilter(option.value)}
            className={`p-3 rounded-lg border text-left transition-all ${
              timeFilter === option.value
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{option.icon}</span>
              <span className="font-medium text-sm">
                {option.value === 'all' ? 'All' : option.value === '1hr+' ? '1hr+' : option.value}
              </span>
            </div>
            <div className="text-xs opacity-75">
              {option.label}
            </div>
          </button>
        ))}
      </div>

      {/* Quick Tips for Taylor */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <div className="flex items-start gap-2">
          <span className="text-blue-500 mt-0.5">💡</span>
          <div className="text-sm">
            <span className="font-medium text-blue-800">Pro Tip for Busy Professionals:</span>
            <span className="text-blue-700 ml-1">
              {timeFilter === '15min' && "Perfect for quick weeknight dinners!"}
              {timeFilter === '30min' && "Great balance of flavor and convenience."}
              {timeFilter === '1hr' && "Ideal for weekend cooking sessions."}
              {timeFilter === '1hr+' && "Perfect for meal prep and special occasions."}
              {timeFilter === 'all' && "Use time filters to match your schedule."}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FilterPanel
