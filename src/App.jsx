import { useState, useEffect } from 'react'
import RecipeSearch from './components/RecipeSearch'
import RecipeCard from './components/RecipeCard'
import FilterPanel from './components/FilterPanel'
import RandomRecipe from './components/RandomRecipe'
import AdvancedFilters from './components/AdvancedFilters'
import './App.css'

function App() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [timeFilter, setTimeFilter] = useState('all')
  const [cuisineFilter, setCuisineFilter] = useState('all')
  const [mealTypeFilter, setMealTypeFilter] = useState('all')
  const [favorites, setFavorites] = useState([])
  const [randomRecipe, setRandomRecipe] = useState(null)
  const [showRandom, setShowRandom] = useState(false)

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('recipeAppFavorites')
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem('recipeAppFavorites', JSON.stringify(favorites))
  }, [favorites])

  const searchRecipes = async (ingredient) => {
    if (!ingredient.trim()) return
    
    setLoading(true)
    setSearchQuery(ingredient)
    
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ingredient)}`)
      const data = await response.json()
      
      if (data.meals) {
        // Get additional recipe details for each meal
        const detailedRecipes = await Promise.all(
          data.meals.slice(0, 12).map(async (meal) => {
            const detailResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`)
            const detailData = await detailResponse.json()
            return detailData.meals[0]
          })
        )
        setRecipes(detailedRecipes)
      } else {
        setRecipes([])
      }
    } catch (error) {
      console.error('Error fetching recipes:', error)
      setRecipes([])
    } finally {
      setLoading(false)
    }
  }

  const toggleFavorite = (recipeId) => {
    setFavorites(prev => 
      prev.includes(recipeId) 
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    )
  }

  const estimateCookingTime = (recipe) => {
    // Simple heuristic based on number of ingredients and complexity
    const ingredientCount = Object.keys(recipe).filter(key => 
      key.startsWith('strIngredient') && recipe[key]?.trim()
    ).length
    
    if (ingredientCount <= 5) return 15
    if (ingredientCount <= 10) return 30
    return 60
  }

  const filteredRecipes = recipes.filter(recipe => {
    // Time filter
    if (timeFilter !== 'all') {
      const cookTime = estimateCookingTime(recipe)
      switch (timeFilter) {
        case '15min': if (cookTime > 15) return false; break;
        case '30min': if (cookTime > 30) return false; break;
        case '1hr': if (cookTime > 60) return false; break;
        case '1hr+': if (cookTime <= 60) return false; break;
      }
    }

    // Cuisine filter
    if (cuisineFilter !== 'all') {
      if (recipe.strArea !== cuisineFilter) return false;
    }

    // Meal type filter
    if (mealTypeFilter !== 'all') {
      if (recipe.strCategory !== mealTypeFilter) return false;
    }

    return true;
  })

  const getRandomRecipe = async () => {
    setLoading(true)
    setShowRandom(true)
    setSearchQuery('')
    setRecipes([])
    
    try {
      const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php')
      const data = await response.json()
      
      if (data.meals && data.meals[0]) {
        setRandomRecipe(data.meals[0])
      }
    } catch (error) {
      console.error('Error fetching random recipe:', error)
    } finally {
      setLoading(false)
    }
  }

  const searchByCuisine = async (area) => {
    setLoading(true)
    setSearchQuery(`${area} cuisine`)
    setShowRandom(false)
    setRandomRecipe(null)
    
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${encodeURIComponent(area)}`)
      const data = await response.json()
      
      if (data.meals) {
        const detailedRecipes = await Promise.all(
          data.meals.slice(0, 12).map(async (meal) => {
            const detailResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`)
            const detailData = await detailResponse.json()
            return detailData.meals[0]
          })
        )
        setRecipes(detailedRecipes)
      } else {
        setRecipes([])
      }
    } catch (error) {
      console.error('Error fetching recipes by cuisine:', error)
      setRecipes([])
    } finally {
      setLoading(false)
    }
  }

  const searchByCategory = async (category) => {
    setLoading(true)
    setSearchQuery(`${category} recipes`)
    setShowRandom(false)
    setRandomRecipe(null)
    
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`)
      const data = await response.json()
      
      if (data.meals) {
        const detailedRecipes = await Promise.all(
          data.meals.slice(0, 12).map(async (meal) => {
            const detailResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`)
            const detailData = await detailResponse.json()
            return detailData.meals[0]
          })
        )
        setRecipes(detailedRecipes)
      } else {
        setRecipes([])
      }
    } catch (error) {
      console.error('Error fetching recipes by category:', error)
      setRecipes([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8">
        {/* Header */}
        <header className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2 px-2">
            Recipe Ideas for Taylor
          </h1>
          <p className="text-gray-600 text-base sm:text-lg px-2">
            Quick recipes based on what you have at home
          </p>
        </header>

        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-6 sm:mb-8">
          <RecipeSearch onSearch={searchRecipes} loading={loading} />
        </div>

        {/* Random Recipe Generator */}
        <div className="max-w-2xl mx-auto mb-6 sm:mb-8">
          <RandomRecipe 
            onGetRandom={getRandomRecipe} 
            loading={loading}
            randomRecipe={randomRecipe}
            showRandom={showRandom}
            onToggleFavorite={toggleFavorite}
            isFavorite={randomRecipe ? favorites.includes(randomRecipe.idMeal) : false}
            estimatedTime={randomRecipe ? estimateCookingTime(randomRecipe) : 0}
          />
        </div>

        {/* Advanced Filters */}
        <div className="max-w-5xl mx-auto mb-6 sm:mb-8">
          <AdvancedFilters 
            onSearchByCuisine={searchByCuisine}
            onSearchByCategory={searchByCategory}
            cuisineFilter={cuisineFilter}
            setCuisineFilter={setCuisineFilter}
            mealTypeFilter={mealTypeFilter}
            setMealTypeFilter={setMealTypeFilter}
            loading={loading}
          />
        </div>

        {/* Time Filters */}
        {recipes.length > 0 && !showRandom && (
          <div className="max-w-5xl mx-auto mb-6 sm:mb-8">
            <FilterPanel 
              timeFilter={timeFilter} 
              setTimeFilter={setTimeFilter}
              totalRecipes={recipes.length}
              filteredCount={filteredRecipes.length}
            />
          </div>
        )}

        {/* Results */}
        <div className="max-w-7xl mx-auto">
          {loading && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <p className="text-gray-600">Searching for delicious recipes...</p>
            </div>
          )}

          {!loading && searchQuery && filteredRecipes.length === 0 && recipes.length > 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No recipes match your time filter. Try adjusting the cooking time preference.
              </p>
            </div>
          )}

          {!loading && searchQuery && recipes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No recipes found for "{searchQuery}". Try a different ingredient!
              </p>
            </div>
          )}

          {!loading && !searchQuery && !showRandom && (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  Welcome, Taylor! 👨‍🍳
                </h2>
                <p className="text-gray-600 mb-6">
                  Search by ingredient, discover cuisines, find meal types, or get surprised with a random recipe!
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-blue-800 mb-2">Quick Options</h3>
                    <ul className="text-blue-600 space-y-1">
                      <li>• Search by ingredient</li>
                      <li>• Browse cuisines</li>
                      <li>• Find by meal type</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-green-800 mb-2">Feeling Adventurous?</h3>
                    <ul className="text-green-600 space-y-1">
                      <li>• Try "Surprise Me"</li>
                      <li>• Discover new cuisines</li>
                      <li>• Random recipe generator</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {filteredRecipes.length > 0 && !showRandom && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {filteredRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                  isFavorite={favorites.includes(recipe.idMeal)}
                  onToggleFavorite={toggleFavorite}
                  estimatedTime={estimateCookingTime(recipe)}
                />
              ))}
            </div>
          )}

          {showRandom && randomRecipe && (
            <div className="mt-12">
              <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">
                Random Recipe Idea
              </h2>
              <div className="max-w-md mx-auto">
                <RecipeCard
                  key={randomRecipe.idMeal}
                  recipe={randomRecipe}
                  isFavorite={favorites.includes(randomRecipe.idMeal)}
                  onToggleFavorite={toggleFavorite}
                  estimatedTime={estimateCookingTime(randomRecipe)}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
