# Kanban Board - Project Management App

A beautiful kanban board built with Next.js 14, TypeScript, and Tailwind CSS v3, featuring smooth drag & drop animations and local storage persistence.

## Features

- **Drag & Drop**: Smooth animations with @dnd-kit for moving tasks between columns
- **Three Default Columns**: TODO, In Progress, and Completed
- **Task Management**: Add, edit, and delete tasks with detailed descriptions
- **Local Storage**: All changes are automatically saved to your browser
- **Dark Theme**: Beautiful dark UI matching modern design standards
- **Responsive**: Works seamlessly on desktop and mobile devices

## Tech Stack

- [Next.js 14](https://nextjs.org/) - React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS v3](https://tailwindcss.com/) - Utility-first CSS
- [@dnd-kit](https://dndkit.com/) - Drag and drop functionality
- Local Storage - Data persistence

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/joshmwakio/project-management-app.git
cd project-management-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Docker Support

This project includes full Docker support for containerized deployment.

### Building the Docker Image

```bash
docker build -t kanban-board .
```

### Running with Docker

```bash
docker run -p 3000:3000 kanban-board
```

### Using Docker Compose

For easier management, use Docker Compose:

```bash
docker-compose up
```

The app will be available at [http://localhost:3000](http://localhost:3000)

### Docker Image Details

- **Base Image**: node:22-alpine
- **Size**: ~200-350MB (optimized with multi-stage build)
- **Output**: Next.js standalone mode for minimal footprint
- **Port**: 3000

## Project Structure

```
/app                    # Next.js App Router pages
  /globals.css         # Global styles and Tailwind imports
  /layout.tsx          # Root layout with dark theme
  /page.tsx            # Main kanban board page
/components            # React components
  /kanban-board.tsx    # Main board with drag & drop logic
  /kanban-column.tsx   # Column component
  /task-card.tsx       # Draggable task cards
  /add-task-dialog.tsx # Modal for adding tasks
  /task-details-dialog.tsx # Modal for editing tasks
  /ui/                 # shadcn-style UI components
/hooks                 # Custom React hooks
  /use-kanban.ts       # State management & local storage
  /use-local-storage.ts # localStorage utility
/types                 # TypeScript interfaces
  /kanban.ts           # Type definitions
/lib                   # Utility functions
  /utils.ts            # Helper functions
```

## Usage

### Adding Tasks

- Click the **+** button in any column header
- Enter a title and optional description
- Click "Add Task"

### Moving Tasks

- Click and hold the grip icon on any task card
- Drag to a different column or reorder within the same column
- Release to drop

### Editing Tasks

- Click on any task card to open the edit dialog
- Update the title or description
- Click "Save Changes"

### Deleting Tasks

- Hover over a task card
- Click the trash icon that appears
- The task will be removed immediately

## Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/joshmwakio/project-management-app)

### Docker Deployment

The app can be deployed to any Docker-compatible platform:

- Railway
- DigitalOcean App Platform
- AWS ECS/Fargate
- Google Cloud Run
- Azure Container Instances

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Building for Production

```bash
npm run build
npm start
```

## License

MIT

## Author

Josh Mwakio

## Acknowledgments

Built with [Claude Code](https://claude.com/claude-code)
