# DrPA Rota Management System

A comprehensive healthcare workforce management application built with React, TypeScript, and Supabase. This system manages staff rotas, employee profiles, team assignments, and rate structures across multiple healthcare locations.

## Features

### User Roles & Permissions
- **Super Admin**: Full system access including rate management and system settings
- **Admin**: Manage teams, locations, employees, and rotas
- **GP**: View personal rotas, rates, and profile information
- **ANP**: View personal rotas and profile information

### Core Modules

#### 🏥 Dashboard
- Overview of upcoming shifts and activities
- Quick stats for locations, teams, and staff
- Role-based quick actions
- Recent system activity feed

#### 👥 Employee Profiles
- Comprehensive staff information management
- Team and location assignments
- Personal rate information (role-restricted visibility)
- Upcoming rota schedules

#### 🏢 Team Management
- Team creation and member assignment
- Location-based team organization
- Team statistics and performance metrics
- Manager assignments

#### 📅 Rota Management
- Weekly and list view calendars
- Shift scheduling with editable times
- Vacant session tracking (rates hidden for vacant shifts)
- Break time management
- Export functionality

#### 📍 Location Management
- Healthcare facility information
- Mobile login radius settings
- Timezone and regional settings
- Cost center assignments

#### 💰 Rate Management
- Role-based rate visibility:
  - **GPs**: Can only see their personal rates
  - **Admins/Super Admins**: Can view all rates including defaults
  - **Default rates**: Hidden from all non-admin users
- Hourly, session, and daily rate structures
- Overtime, weekend, night, and holiday rate multipliers

## Demo Accounts

The system includes pre-configured demo accounts for testing (no network connection required):

| Email | Password | Role | Access Level |
|-------|----------|------|--------------|
| superadmin@drpa.com | superadmin123 | Super Admin | Full system access |
| admin@drpa.com | admin123 | Admin | Manage teams, locations, rates |
| gp@drpa.com | gp123 | GP | Personal rotas and rates only |
| anp@drpa.com | anp123 | ANP | Personal rotas and profile |

**Note**: This is a demo application with local authentication. No backend server is required.

## Data Structure

The application manages 50+ healthcare locations including:
- **HMP Facilities**: Bedford, Bristol, Bronzefield, Dartmoor, Highdown, etc.
- **Immigration Removal Centres**: Gatwick IRC, Yarl's wood IRC
- **Secure Training Centres**: Oakhill STC, Rainsbrook STC
- **DrPA Administrative Locations**

Each location includes:
- Location codes and addresses
- Team assignments with member counts
- Timezone and mobile radius settings
- Cost centers and manager assignments

## Key Business Rules

### Rate Visibility
- **Vacant sessions**: No rates displayed
- **GP users**: Can only view their personal rates on their profile
- **Default rates**: Only visible to Admin/Super Admin users
- **Individual rates**: Shown to respective users and admins

### Template Matching
- Bronzefield template links to profiles and teams
- Full-day sessions with editable start/end times
- Break periods configurable per session

### Responsive Design
- Mobile-first responsive layout
- Collapsible sidebar for mobile devices
- Touch-friendly interface elements
- Optimized for both desktop and mobile use

## Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **UI Components**: Shadcn/ui component library
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Backend**: Supabase (Auth, Database, Edge Functions)
- **State Management**: React Context API
- **Build Tool**: Vite

## Getting Started

1. **Login**: Use any of the demo accounts listed above
2. **Explore Dashboard**: Review the overview and quick stats
3. **View Profiles**: Check employee information and assignments
4. **Manage Teams**: Create and assign team members (Admin only)
5. **Schedule Rotas**: Add and manage work schedules
6. **Configure Rates**: Set up compensation structures (Admin only)

## Role-Based Navigation

The sidebar navigation adapts based on user role:
- **All Users**: Dashboard, Employee Profiles, Rota Management
- **Admin/Super Admin**: Additional access to Team Management, Locations, Rate Management
- **GP/ANP**: Limited to personal information and rotas

## Security Features

- Role-based access control
- Secure authentication via Supabase
- Protected routes and API endpoints
- Session management and token validation
- Rate information privacy controls

## Support

For technical support or feature requests, contact the development team.

---

**DrPA Rota Management System** - Streamlining healthcare workforce management across the UK.