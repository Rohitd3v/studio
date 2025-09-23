# Business Consulting Landing Page Setup

This project is a business consulting landing page with a dynamic blog section and admin panel, built with Next.js and Supabase.

## Features

- **Landing Page**: Modern, responsive business consulting landing page
- **Dynamic Blog Section**: Fetches blog posts from Supabase database
- **Authentication**: User signup/login with Supabase Auth
- **Admin Panel**: Admin-only dashboard for managing blog posts
- **Role-based Access**: Users can read blogs, admins can create/edit/delete

## Database Setup

The Supabase database has been configured with:

### Tables
- `blogs`: Stores blog posts with id, title, content, author, created_at, updated_at
- `user_profiles`: Stores user roles (user/admin) linked to auth.users

### Row Level Security (RLS)
- Public read access to blogs
- Admin-only write access to blogs
- User profile access restricted to own profile

## Getting Started

### 1. Environment Variables

Create a `.env.local` file in the root directory with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://uzcoqdgdrqdxiumeazbl.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:9002`.

## Usage

### For Regular Users
1. Visit the landing page
2. Sign up for an account
3. View blog posts in the blog section

### For Admins
1. Sign up for an account
2. Visit `/setup-admin` to promote your account to admin
3. Access the admin panel at `/admin` to manage blog posts

### Admin Features
- Create new blog posts
- Edit existing blog posts
- Delete blog posts
- View all posts in a dashboard

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── admin/             # Admin panel pages
│   ├── login/             # Authentication pages
│   ├── signup/
│   └── setup-admin/       # Admin setup page
├── components/            # React components
│   ├── layout/           # Header, footer
│   ├── sections/         # Landing page sections
│   └── ui/               # UI components
├── lib/                  # Utility functions
│   └── supabase/         # Supabase client configuration
└── hooks/                # Custom React hooks
```

## Database Schema

### Blogs Table
```sql
CREATE TABLE blogs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### User Profiles Table
```sql
CREATE TABLE user_profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Authentication Flow

1. Users sign up through `/signup`
2. User profile is automatically created with 'user' role
3. Admins can be promoted through `/setup-admin`
4. Admin routes are protected by middleware
5. RLS policies enforce role-based access

## Deployment

The application is ready for deployment to platforms like Vercel, Netlify, or any other Next.js hosting service. Make sure to:

1. Set environment variables in your hosting platform
2. Ensure Supabase project is properly configured
3. Test authentication and admin functionality

## Support

For issues or questions, please check the Supabase documentation or Next.js documentation for troubleshooting.
