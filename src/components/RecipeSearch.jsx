import { useState } from 'react'

const RecipeSearch = ({ onSearch, loading }) => {
  const [ingredient, setIngredient] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (ingredient.trim()) {
      onSearch(ingredient.trim())
    }
  }

  const handleQuickSearch = (quickIngredient) => {
    setIngredient(quickIngredient)
    onSearch(quickIngredient)
  }

  const popularIngredients = [
    'chicken', 'beef', 'pasta', 'rice', 'salmon', 'mushroom', 
    'tomato', 'cheese', 'potato', 'onion'
  ]

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value)}
            placeholder="Enter an ingredient (e.g., chicken, pasta, tomato)"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !ingredient.trim()}
            className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-lg transition-colors"
          >
            {loading ? 'Searching...' : 'Find Recipes'}
          </button>
        </div>
      </form>

      <div className="text-center">
        <p className="text-gray-600 mb-3 text-sm">Quick ingredient suggestions:</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {popularIngredients.map((ing) => (
            <button
              key={ing}
              onClick={() => handleQuickSearch(ing)}
              disabled={loading}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {ing}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RecipeSearch
