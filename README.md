# Todo Web App

A modern, full-stack Task Management application built with Next.js, featuring Google OAuth authentication, SQLite database, and a beautiful UI.

## Features

- 🔐 **Google OAuth Authentication** - Secure sign-in with Google
- 📝 **Todo Management** - Create, read, update, and delete todos
- 🎯 **Priority System** - Set priority levels (Low, Medium, High, Urgent)
- 📅 **Due Dates** - Optional due date tracking
- ✅ **Task Completion** - Mark tasks as completed
- 📊 **Statistics Dashboard** - View task statistics at a glance
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 🌙 **Dark Mode Ready** - Built with shadcn/ui components
- 📱 **Mobile Responsive** - Works great on all devices

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Authentication**: NextAuth.js with Google OAuth
- **Database**: SQLite with Prisma ORM
- **Styling**: Tailwind CSS with shadcn/ui components
- **TypeScript**: Full type safety
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Google OAuth credentials

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd TODO
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy the `.env.local` file and update the values:
   ```env
   # Database
   DATABASE_URL="file:./dev.db"

   # NextAuth.js
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-here-change-this-in-production

   # Google OAuth
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   ```

4. **Set up Google OAuth**
   
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add `http://localhost:3000/api/auth/callback/google` to authorized redirect URIs
   - Copy Client ID and Client Secret to your `.env.local`

5. **Initialize the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Schema

The app uses SQLite with the following main models:

- **User**: Stores user information from Google OAuth
- **Todo**: Stores todo items with title, description, priority, due date, and completion status
- **Account/Session**: NextAuth.js session management

## API Routes

- `GET /api/todos` - Fetch user's todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/[id]` - Update a specific todo
- `DELETE /api/todos/[id]` - Delete a specific todo

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── providers.tsx      # Session provider
├── components/ui/         # Reusable UI components
├── lib/                   # Utility functions
├── pages/api/             # API routes
├── prisma/                # Database schema
├── types/                 # TypeScript type definitions
└── public/                # Static assets
```

## Features Overview

### Authentication
- Google OAuth integration
- Secure session management
- Automatic user creation

### Todo Management
- Create todos with title, description, priority, and due date
- Mark todos as complete/incomplete
- Delete todos
- Real-time updates

### UI/UX
- Clean, modern interface
- Responsive design
- Loading states
- Error handling
- Priority color coding
- Statistics dashboard

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

If you have any questions or run into issues, please open an issue on GitHub.