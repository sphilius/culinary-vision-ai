# Culinary Vision AI - Developer Guide

## Project Overview

**Culinary Vision AI** is a smart culinary assistant that uses Google's Gemini AI to analyze refrigerator photos, identify ingredients, and suggest personalized recipes. Users can snap a photo of their fridge, receive ingredient identification, and get recipe recommendations with dietary filtering options.

### Key Value Propositions
- **Visual Ingredient Detection**: Upload fridge photos for automatic ingredient identification
- **Smart Recipe Matching**: Get 3-5 recipe suggestions based on available ingredients
- **Dietary Customization**: Filter recipes by dietary restrictions (Vegetarian, Vegan, Gluten-Free, Keto, Dairy-Free)
- **Interactive Cooking Assistant**: Step-by-step instructions with text-to-speech support
- **Shopping List Management**: Automatically track missing ingredients

---

## Technology Stack

### Frontend Framework
- **React 19.2.0**: Latest React version with modern hooks and features
- **TypeScript 5.8.2**: Full type safety throughout the application
- **Vite 6.2.0**: Fast build tool and development server

### Styling
- **Tailwind CSS**: Utility-first CSS framework (loaded via CDN)
- **Responsive Design**: Mobile-first approach with dark mode support
- **Custom Components**: Clean, reusable component architecture

### AI Integration
- **Google Gemini API** (@google/genai v1.25.0)
- **Model**: Gemini 2.5 Flash (optimized for speed and cost)
- **Capabilities**: Vision analysis and structured text generation

### Browser APIs
- **Web Speech API**: Text-to-speech for cooking instructions
- **FileReader API**: Client-side image processing

---

## Project Structure

```
culinary-vision-ai/
├── App.tsx                      # Main application component (175 lines)
├── index.tsx                    # React entry point
├── index.html                   # HTML template with Tailwind CDN
├── types.ts                     # TypeScript type definitions
├── components/
│   ├── CookingModal.tsx        # Recipe detail modal with TTS (123 lines)
│   ├── ImageUploader.tsx       # Drag-and-drop upload (106 lines)
│   ├── RecipeCard.tsx          # Recipe preview card (45 lines)
│   ├── FilterSidebar.tsx       # Dietary filters (39 lines)
│   ├── ShoppingList.tsx        # Shopping list manager (48 lines)
│   └── icons.tsx               # SVG icon components (33 lines)
├── services/
│   └── geminiService.ts        # Gemini API integration (119 lines)
├── hooks/
│   └── useTextToSpeech.ts      # TTS custom hook (34 lines)
├── package.json                # Dependencies and scripts
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # User-facing setup guide
```

**Total Codebase**: ~833 lines of TypeScript/React code

---

## Architecture & Data Flow

### Component Hierarchy
```
App (Main Container)
├── Header (Navigation)
│   └── Tab Navigation (Recipes/Shopping List)
├── FilterSidebar (Dietary Filters)
├── ImageUploader (File Upload)
├── RecipeCard[] (Recipe Grid)
├── CookingModal (Recipe Details)
│   └── useTextToSpeech (TTS Hook)
└── ShoppingList (Missing Ingredients)
```

### Data Flow
1. **Image Upload**: User uploads fridge photo via ImageUploader
2. **Image Analysis**: Photo sent to Gemini API for ingredient detection
3. **Recipe Generation**: Identified ingredients + dietary filters → Gemini API
4. **Recipe Display**: Structured JSON response rendered as RecipeCards
5. **User Interaction**: Click recipe → CookingModal with TTS and shopping list features

### State Management
- **App-level State**: `useState` hooks for recipes, ingredients, shopping list, status
- **Optimizations**: `useCallback` and `useMemo` for performance
- **Status Flow**: `idle → analyzing → generating → success/error`

---

## What's Been Implemented

### ✅ Core Features (MVP Complete)

#### 1. Image Upload & Analysis
- Drag-and-drop interface with visual feedback
- Image preview before analysis
- Base64 conversion for API transmission
- Gemini vision model integration for ingredient detection

#### 2. Recipe Generation Engine
- Two-step AI process:
  - Step 1: Ingredient identification from image
  - Step 2: Recipe generation with structured schema
- Consistent JSON output format
- 3-5 recipe suggestions per analysis
- Metadata: difficulty, prep time, calories, servings

#### 3. Dietary Filtering System
- 5 filter options: Vegetarian, Vegan, Gluten-Free, Keto, Dairy-Free
- Multiple filters can be combined
- Filters applied via AI prompt engineering
- Real-time filter updates trigger new recipe generation

#### 4. Interactive Recipe Interface
- **Recipe Cards**: Grid layout with preview information
- **Cooking Modal**: Full recipe view with:
  - Ingredient list with quantities
  - Missing ingredient detection and highlighting
  - Step-by-step instructions with navigation
  - Text-to-speech playback of instructions
  - One-click "Add to Shopping List" button

#### 5. Shopping List Management
- Persistent list of missing ingredients
- Add items from recipe modal
- Remove individual items
- Clear all functionality
- Visual badge counter in header
- Quantities preserved from recipes

#### 6. UI/UX Elements
- Clean, modern interface with Tailwind styling
- Dark mode support throughout
- Loading states with spinners
- Error handling with user feedback
- Responsive design (mobile/tablet/desktop)
- Empty states for recipes and shopping list
- Status indicators during AI processing

---

## What's Working Well

### ✅ Strengths

1. **Clean Architecture**: Well-organized component structure with clear separation of concerns
2. **Type Safety**: Full TypeScript coverage with proper interfaces
3. **Modern Stack**: React 19, Vite 6, latest dependencies
4. **AI Integration**: Robust Gemini API integration with error handling
5. **User Experience**: Intuitive interface with drag-and-drop, loading states, and feedback
6. **Accessibility**: Text-to-speech for cooking instructions
7. **Performance**: Fast builds with Vite, optimized React hooks
8. **Code Quality**: Consistent formatting, clear naming conventions
9. **Responsive Design**: Works across device sizes
10. **Developer Experience**: Simple setup, clear README instructions

### 🎯 Technical Highlights

- **Structured AI Output**: JSON schema validation ensures predictable recipe format
- **Two-Step AI Process**: Separates ingredient detection from recipe generation for better accuracy
- **Custom Hooks**: Reusable `useTextToSpeech` hook for TTS functionality
- **Environment Security**: API key properly handled via environment variables
- **Error Boundaries**: Try-catch blocks with user-friendly error messages

---

## Known Limitations & Considerations

### ⚠️ Current Gaps

1. **No Persistence**: Shopping lists and recipes don't persist across page refreshes
   - Missing: localStorage or database integration
   - Impact: Users lose data on reload

2. **No Testing**: No test suite implemented
   - Missing: Jest/Vitest, React Testing Library
   - Impact: No automated quality checks

3. **No Code Quality Tools**: Missing linting and formatting
   - Missing: ESLint, Prettier
   - Impact: Code style inconsistencies possible

4. **API Key Management**: Requires manual .env.local setup
   - Missing: Better onboarding documentation
   - Impact: First-time setup friction

5. **No Rate Limiting**: No API call throttling or caching
   - Missing: Request queuing, response caching
   - Impact: Potential API quota issues

6. **No Authentication**: Single-user experience only
   - Missing: User accounts, saved recipes
   - Impact: Cannot share or save across devices

7. **No Analytics**: No usage tracking or error monitoring
   - Missing: Event tracking, error reporting
   - Impact: No visibility into user behavior or issues

8. **Limited Error Recovery**: Basic error handling only
   - Missing: Retry logic, fallback strategies
   - Impact: Poor experience on API failures

---

## What's Next: Recommended Roadmap

### Phase 1: Foundation & Quality (Immediate)
- [ ] Add `.env.local.example` with setup instructions
- [ ] Configure ESLint and Prettier
- [ ] Set up Vitest and React Testing Library
- [ ] Write unit tests for components and services
- [ ] Add localStorage persistence for shopping lists
- [ ] Implement API response caching
- [ ] Add retry logic for failed API calls

### Phase 2: User Experience Enhancements
- [ ] Save recipes to favorites (localStorage)
- [ ] Export shopping list to clipboard/email
- [ ] Print-friendly recipe view
- [ ] Recipe difficulty visualization
- [ ] Nutritional information breakdown
- [ ] Serving size adjustment
- [ ] Recipe rating and feedback
- [ ] Recipe search and filtering
- [ ] Multiple image uploads per session
- [ ] Ingredient manual editing before recipe generation

### Phase 3: Advanced Features
- [ ] User authentication (Firebase/Supabase)
- [ ] Save recipes to user account
- [ ] Recipe history and browsing
- [ ] Share recipes via link
- [ ] Multi-language support
- [ ] Voice commands for hands-free cooking
- [ ] Timer integration for cooking steps
- [ ] Ingredient substitution suggestions
- [ ] Meal planning calendar
- [ ] Grocery store integration

### Phase 4: Production Readiness
- [ ] Docker containerization
- [ ] CI/CD pipeline setup
- [ ] Production deployment configuration
- [ ] Error monitoring (Sentry)
- [ ] Analytics integration (Google Analytics/Mixpanel)
- [ ] Performance monitoring
- [ ] SEO optimization
- [ ] Security audit
- [ ] WCAG accessibility compliance
- [ ] Load testing

---

## Development Guidelines

### Getting Started

1. **Prerequisites**
   - Node.js 18+ installed
   - Gemini API key from Google AI Studio

2. **Setup**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create `.env.local` in project root:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```
   App runs on `http://localhost:3000`

5. **Build for Production**
   ```bash
   npm run build
   npm run preview  # Preview production build
   ```

### Code Style Conventions

- **TypeScript**: Use explicit types for props and state
- **Components**: Functional components with hooks
- **File Naming**: PascalCase for components, camelCase for utilities
- **Exports**: Named exports for components, default for services
- **Props**: Use TypeScript interfaces, avoid inline types
- **State**: Keep state as local as possible, lift only when needed
- **Error Handling**: Always wrap API calls in try-catch
- **Comments**: Use JSDoc for complex functions

### API Integration Notes

**Gemini API Usage:**
- Model: `gemini-2.5-flash-preview` (fast, cost-effective)
- Two-step process required:
  1. Image analysis returns plain text ingredient list
  2. Recipe generation uses structured JSON schema
- **Rate Limits**: Google Gemini has quota limits - implement caching
- **Error Codes**: Handle 429 (rate limit), 401 (auth), 500 (server) errors
- **Response Time**: Typically 2-5 seconds for image analysis

**Environment Variables:**
- `VITE_GEMINI_API_KEY`: Required for Gemini API access
- Vite requires `VITE_` prefix for client-side variables

### Testing Strategy (When Implemented)

1. **Unit Tests**: Components, hooks, utilities
2. **Integration Tests**: API service interactions
3. **E2E Tests**: Complete user flows (upload → recipes → shopping list)
4. **Visual Tests**: Component snapshots

### Git Workflow

- **Main Branch**: Stable production-ready code
- **Feature Branches**: `claude/feature-name-*` pattern
- **Commits**: Conventional commits (feat:, fix:, docs:, etc.)
- **Push**: Always to designated branch with `-u origin <branch-name>`

---

## Current Development Status

### Git Information
- **Active Branch**: `claude/add-project-documentation-0115qJM9253zvCRLf5wF7WV4`
- **Status**: Clean working tree
- **Latest Commit**: `feat: Initialize Culinary Vision AI project` (3127ada)

### Version
- **Current**: v0.0.0 (MVP stage)
- **Stage**: Early implementation with core features complete

### What Works
✅ Image upload and analysis
✅ Ingredient detection via Gemini
✅ Recipe generation with structured output
✅ Dietary filtering (5 options)
✅ Recipe cards and detail modal
✅ Text-to-speech for instructions
✅ Shopping list management
✅ Responsive UI with dark mode

### What Needs Work
❌ No persistence (localStorage/database)
❌ No testing infrastructure
❌ No code quality tools (ESLint/Prettier)
❌ No production deployment config
❌ Limited error handling/recovery
❌ No analytics or monitoring

---

## Troubleshooting

### Common Issues

**"API key not found" error**
- Check `.env.local` file exists in project root
- Verify variable name is `VITE_GEMINI_API_KEY`
- Restart dev server after adding .env.local

**Image upload not working**
- Check file size (large images may timeout)
- Ensure image is valid format (JPG, PNG, WebP)
- Check browser console for errors

**Recipes not generating**
- Verify API key has proper permissions
- Check API quota in Google AI Studio
- Look for error messages in status display

**Text-to-speech not working**
- Verify browser supports Web Speech API (Chrome, Edge, Safari)
- Check browser permissions for speech synthesis
- Firefox has limited TTS support

---

## Resources

- **Google Gemini API Docs**: https://ai.google.dev/docs
- **React 19 Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Web Speech API**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API

---

## Project Metadata

- **Created**: October 2025
- **Framework**: React + TypeScript + Vite
- **AI Platform**: Google Gemini 2.5 Flash
- **License**: Not specified
- **Contributors**: See git history

---

**Last Updated**: 2025-11-16
**Document Version**: 1.0
**Maintained By**: Development team
