# Rapid Blood Connect

A modern web application for connecting blood donors with seekers and managing blood bank operations.

## Features

- User authentication and role-based access (Admin, Blood Bank, Donor, Seeker)
- Blood donor registration and management
- Blood bank inventory tracking
- Event management for blood drives
- Emergency blood request system
- Donor request submission
- Admin dashboard for system oversight
- AI-powered chatbot assistant
- Responsive design with modern UI

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui components
- **Backend**: Firebase
- **AI**: Google Gemini API
- **State Management**: React Query, Context API
- **Routing**: React Router

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Gemini API key (for AI chatbot)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rapid-blood-connect
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env and add your Gemini API key
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Environment Setup

Create a `.env` file in the root directory with:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

Get your Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey).

## User Roles

- **Admin**: Full system access, user management, system monitoring
- **Blood Bank**: Inventory management, donor coordination, event management
- **Donor**: Donation scheduling, history tracking, profile management
- **Seeker**: Blood requests, donor registration, emergency coordination

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   └── ...
├── pages/              # Page components
│   ├── admin/          # Admin pages
│   ├── bloodbank/      # Blood bank pages
│   ├── donor/          # Donor pages
│   └── seeker/         # Seeker pages
├── contexts/           # React contexts
├── hooks/              # Custom hooks
└── lib/                # Utilities and configurations
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.
