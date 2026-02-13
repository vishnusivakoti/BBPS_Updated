# One India Pay UI

React TypeScript application for BBPS bill payment system with HDFC bank-inspired design.

## Features

- **Landing Page**: Navy blue and white theme with infinite horizontal scroll BBPS services
- **Bharat Connect "B" Logo**: Integrated in Pay Bills card and dashboard navbar
- **User Type Selection**: User, Retailer, Distributor, Super Distributor (Coming Soon)
- **Authentication**: Login and Registration with API integration
- **Notifications**: Sliding notification component for success/error messages
- **Dashboard**: User dashboard with B mnemonic in navbar
- **Hover Effects**: Enhanced card animations and effects
- **Responsive Design**: Mobile-friendly layout

## API Integration

Backend API: `http://localhost:8080/api/v1`

### Endpoints Used:
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### Authentication Flow:
1. User registers/logs in
2. JWT token received and stored in localStorage
3. Token used for authenticated requests
4. Token removed on logout

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Features Details

### Infinite Scroll Services
- Horizontal auto-scrolling cards
- Pauses on hover
- Smooth animations
- B logo integrated in "Pay Bills" card

### User Types
- **User**: Regular customer (Active)
- **Retailer**: Business partner (Coming Soon)
- **Distributor**: Regional partner (Coming Soon)
- **Super Distributor**: Master partner (Coming Soon)

### Hover Effects
- Card lift and scale on hover
- Rotation effect on BBPS card
- Icon animations
- Gradient transitions

## Project Structure

```
src/
├── assets/
│   └── B mnemonic_PNG.png    # Bharat Connect logo
├── components/
│   ├── Notification.tsx       # Sliding notification
│   └── Notification.css
├── pages/
│   ├── LandingPage.tsx        # Home with infinite scroll
│   ├── Login.tsx              # Login with API
│   ├── Register.tsx           # Register with user types
│   ├── Dashboard.tsx          # User dashboard
│   └── *.css
├── services/
│   └── authService.ts         # API service
└── App.tsx
```

## Color Scheme

- **Navy Blue**: #003d82
- **Light Navy**: #0055b8
- **White**: #ffffff
- **Light Gray**: #f5f5f5

## Technologies

- React 18
- TypeScript
- React Router DOM
- Vite
- CSS3 Animations
