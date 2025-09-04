import RecipeCard from './RecipeCard'

const RandomRecipe = ({ 
  onGetRandom, 
  loading, 
  randomRecipe, 
  showRandom, 
  onToggleFavorite, 
  isFavorite, 
  estimatedTime 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-2 border-dashed border-orange-200">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-2">
          <span className="text-2xl">🎲</span>
          Random Recipe Generator
          <span className="text-2xl">🍴</span>
        </h2>
        <p className="text-gray-600 mb-4">
          Can't decide what to cook? Let us surprise you with a random recipe!
        </p>
        <button
          onClick={onGetRandom}
          disabled={loading}
          className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div>
              Finding Magic...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              🎯 Surprise Me!
            </span>
          )}
        </button>
      </div>

      {/* Random Recipe Display */}
      {showRandom && randomRecipe && !loading && (
        <div className="mt-6">
          <div className="text-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              🎉 Your Random Recipe Discovery!
            </h3>
            <p className="text-gray-600 text-sm">
              Perfect for when you want to try something new
            </p>
          </div>
          <div className="max-w-md mx-auto">
            <RecipeCard
              recipe={randomRecipe}
              isFavorite={isFavorite}
              onToggleFavorite={onToggleFavorite}
              estimatedTime={estimatedTime}
            />
          </div>
          <div className="text-center mt-4">
            <button
              onClick={onGetRandom}
              className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
            >
              🔄 Try Another Random Recipe
            </button>
          </div>
        </div>
      )}

      {showRandom && !randomRecipe && !loading && (
        <div className="text-center py-8">
          <p className="text-gray-600">
            Oops! Couldn't fetch a random recipe. Please try again.
          </p>
        </div>
      )}

      {/* Fun Tips */}
      <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
        <div className="flex items-start gap-2">
          <span className="text-yellow-500 mt-0.5">💡</span>
          <div className="text-sm">
            <span className="font-medium text-yellow-800">Pro Tip for Taylor:</span>
            <span className="text-yellow-700 ml-1">
              Random recipes are perfect for discovering new cuisines and expanding your cooking repertoire during weekends!
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RandomRecipe
