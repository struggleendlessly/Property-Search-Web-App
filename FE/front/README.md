# Property Search Web App

A modern, responsive React application for searching and managing real estate properties. Built with TypeScript, Tailwind CSS, and integrated with a REST API.

## Features

### Core Functionality
- **Property Search**: Advanced filtering by type, price range, and other criteria
- **Property Details**: Comprehensive property information with space management
- **Add Properties**: Form to create new property listings with spaces
- **Responsive Design**: Mobile-first approach with modern UI/UX

### Advanced Features
- **Debounced Search**: Optimized API calls with input debouncing
- **Real-time Validation**: Client-side form validation with error handling
- **Statistics Dashboard**: Aggregated property data and insights
- **Space Management**: Add, edit, and filter property spaces
- **Grid/List Views**: Toggle between different display modes

### Technical Features
- **TypeScript**: Full type safety and better development experience
- **Custom Hooks**: Reusable state management and API integration
- **Component Testing**: Comprehensive test coverage with Jest and React Testing Library
- **Accessibility**: ARIA labels, semantic HTML, and keyboard navigation
- **Performance**: Optimized rendering, lazy loading, and efficient state updates

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Testing**: Jest, React Testing Library
- **Build Tool**: Create React App

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running on `http://localhost:5057`

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Property-Search-Web-App/FE/front
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run test suite
- `npm run eject` - Eject from Create React App (not recommended)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── PropertySearch.tsx    # Main search interface
│   ├── PropertyCard.tsx      # Property display card
│   ├── PropertyForm.tsx      # Add/edit property form
│   ├── PropertyDetail.tsx    # Property detail view
│   ├── PropertyStats.tsx     # Statistics dashboard
│   └── Navigation.tsx        # Main navigation
├── pages/              # Page components
│   ├── SearchPage.tsx        # Search page
│   ├── AddPropertyPage.tsx   # Add property page
│   └── DetailPage.tsx        # Property detail page
├── hooks/              # Custom React hooks
│   ├── useProperties.ts      # Property state management
│   └── usePropertyStats.ts   # Statistics state management
├── services/           # API and external services
│   └── api.ts               # API client and interfaces
├── utils/              # Utility functions
│   ├── debounce.ts          # Debounce utility
│   └── validation.ts        # Form validation
├── types/              # TypeScript type definitions
└── styles/             # Global styles and CSS
```

## API Integration

The app integrates with a REST API with the following endpoints:

- `GET /api/properties` - List properties with filters
- `GET /api/properties/:id` - Get property details
- `POST /api/properties` - Create new property
- `GET /api/spaces` - List spaces with filters

### API Configuration

Update the API base URL in `src/services/api.ts`:

```typescript
const API_BASE_URL = 'http://localhost:5057'; // Change to your API URL
```

## Testing

The project includes comprehensive testing setup:

- **Unit Tests**: Component testing with React Testing Library
- **Integration Tests**: Hook and service testing
- **Accessibility Tests**: ARIA compliance and keyboard navigation

Run tests:
```bash
npm test
```

Run tests with coverage:
```bash
npm test -- --coverage
```

## Performance Features

- **Debounced Search**: Prevents excessive API calls during typing
- **Lazy Loading**: Components load only when needed
- **Optimized Rendering**: Efficient state updates and re-renders
- **Image Optimization**: Responsive images and lazy loading

## Security Features

- **Input Sanitization**: Prevents XSS attacks
- **Form Validation**: Client-side validation with server-side backup
- **API Security**: Secure HTTP headers and error handling

## Accessibility

- **ARIA Labels**: Proper labeling for screen readers
- **Keyboard Navigation**: Full keyboard support
- **Semantic HTML**: Proper HTML structure and landmarks
- **Color Contrast**: WCAG compliant color schemes

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Static Hosting
The build output in the `build/` folder can be deployed to:
- Netlify
- Vercel
- AWS S3
- GitHub Pages

### Environment Variables
Create a `.env` file for environment-specific configuration:

```env
REACT_APP_API_URL=http://localhost:5057
REACT_APP_ENVIRONMENT=development
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## Troubleshooting

### Common Issues

**API Connection Errors**
- Verify backend API is running
- Check API URL in `src/services/api.ts`
- Ensure CORS is properly configured

**Build Errors**
- Clear `node_modules` and reinstall
- Check Node.js version compatibility
- Verify TypeScript configuration

**Test Failures**
- Update test dependencies
- Check mock configurations
- Verify component prop interfaces

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation
