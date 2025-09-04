<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Recipe Ideas App - Copilot Instructions

This is a React application for helping busy professionals find recipes based on available ingredients, cooking time, and preferences.

## Key Features to Support:
- Recipe search by ingredients using TheMealDB API
- Cooking time filtering (15min, 30min, 1hr+)
- Dietary preferences (vegetarian, etc.)
- Modern, responsive UI using Tailwind CSS
- Local storage for favorites

## API Integration:
- Use TheMealDB API: `https://www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}`
- Handle API rate limits gracefully
- Provide fallback UI states (loading, error, empty)

## Code Style:
- Use functional components with React hooks
- Implement proper error boundaries
- Use semantic HTML elements
- Follow accessibility best practices
- Use Tailwind CSS for styling with mobile-first approach
