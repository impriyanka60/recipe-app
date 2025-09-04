import { useState } from 'react'

const RecipeCard = ({ recipe, isFavorite, onToggleFavorite, estimatedTime }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const getIngredients = () => {
    const ingredients = []
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`]
      const measure = recipe[`strMeasure${i}`]
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure ? measure.trim() + ' ' : ''}${ingredient.trim()}`)
      }
    }
    return ingredients
  }

  const ingredients = getIngredients()
  const instructions = recipe.strInstructions?.split('.').filter(step => step.trim().length > 10) || []

  const getDifficultyLevel = () => {
    if (ingredients.length <= 5) return { level: 'Easy', color: 'text-green-600 bg-green-100' }
    if (ingredients.length <= 10) return { level: 'Medium', color: 'text-yellow-600 bg-yellow-100' }
    return { level: 'Complex', color: 'text-red-600 bg-red-100' }
  }

  const difficulty = getDifficultyLevel()

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-48 sm:h-56 object-cover"
        />
        <button
          onClick={() => onToggleFavorite(recipe.idMeal)}
          className="absolute top-3 right-3 p-2 bg-white bg-opacity-90 backdrop-blur-sm rounded-full shadow-md hover:shadow-lg transition-all active:scale-95"
        >
          <svg
            className={`w-5 h-5 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`}
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
        
        {/* Time and Difficulty Badges */}
        <div className="absolute bottom-3 left-3 flex flex-col sm:flex-row gap-2">
          <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded-full font-medium">
            ~{estimatedTime} min
          </span>
          <span className={`px-2 py-1 text-xs rounded-full font-medium ${difficulty.color}`}>
            {difficulty.level}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 line-clamp-2 leading-tight">
          {recipe.strMeal}
        </h3>
        
        <div className="flex items-center justify-between mb-3 text-sm text-gray-600 flex-wrap gap-2">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <span className="whitespace-nowrap">{ingredients.length} ingredients</span>
          </span>
          <span className="text-blue-600 font-medium text-right">
            {recipe.strCategory}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
          {recipe.strInstructions?.substring(0, 120)}...
        </p>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full py-2.5 px-4 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 rounded-lg transition-colors text-sm font-medium focus:outline-none focus:ring-2 focus:ring-gray-300"
        >
          {isExpanded ? '👆 Show Less' : '👀 View Recipe Details'}
        </button>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="border-t bg-gray-50">
          {/* Mobile-optimized ingredient list */}
          <div className="p-4 border-b border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              🥘 Ingredients ({ingredients.length})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ingredients.map((ingredient, index) => (
                <div key={index} className="flex items-start gap-2 p-2 bg-white rounded border">
                  <span className="text-blue-500 mt-1 flex-shrink-0">•</span>
                  <span className="text-sm text-gray-700">{ingredient}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile-optimized instructions */}
          <div className="p-4">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              👨‍🍳 Instructions
            </h4>
            <div className="space-y-3">
              {instructions.slice(0, 8).map((step, index) => (
                <div key={index} className="p-3 bg-white rounded-lg border">
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {index + 1}
                    </span>
                    <p className="text-sm text-gray-700 leading-relaxed">{step.trim()}.</p>
                  </div>
                </div>
              ))}
              {instructions.length > 8 && (
                <p className="text-gray-500 italic text-sm text-center py-2">
                  ... and {instructions.length - 8} more steps
                </p>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex flex-col sm:flex-row gap-3">
              {recipe.strYoutube && (
                <a
                  href={recipe.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors active:scale-98"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  <span className="hidden sm:inline">Watch Video Recipe</span>
                  <span className="sm:hidden">Video</span>
                </a>
              )}
              <button
                onClick={() => setIsExpanded(false)}
                className="flex-1 px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
              >
                ✨ Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RecipeCard
