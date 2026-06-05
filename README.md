# React Next

A modern Next.js application demonstrating server-side rendering, dynamic routing, and API integration. Built and maintained by [iXluda-Tech](https://github.com/iXluda-Tech).

## Features

- **Next.js 14** with App Router
- **React 18** with Server Components
- **Server-Side Rendering (SSR)** for optimal performance
- **Dynamic Routing** for post pages
- **API Integration** with TVMaze API
- **Automatic Revalidation** for cached data
- **Modern CSS** with global styles
- **Responsive Design** ready

## Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

## Getting Started

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/iXluda-Tech/react-next.git
cd react-next
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

Build and start the production server:

```bash
npm run build
npm start
```

## Project Structure

```
react-next/
├── app/                    # Next.js App Router
│   ├── layout.js          # Root layout component
│   ├── page.js            # Home page
│   ├── about/
│   │   └── page.js        # About page
│   └── p/[id]/
│       └── page.js        # Dynamic post page
├── components/            # Reusable components
│   ├── Header.js          # Navigation header
│   └── Layout.js          # Page layout wrapper
├── public/                # Static assets
└── package.json           # Dependencies and scripts
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |

## API Integration

This application uses the [TVMaze API](https://www.tvmaze.com/api) to fetch TV show data:

- **Search Endpoint**: `https://api.tvmaze.com/search/shows?q=batman`
- **Show Details**: `https://api.tvmaze.com/shows/{id}`

Data is cached and revalidated every hour using Next.js `revalidate` option.

## Technologies

- **Next.js 14.2** - React framework
- **React 18.3** - UI library
- **TVMaze API** - TV show data

## License

MIT License - see LICENSE file for details.

## Author

**iXluda-Tech**

- GitHub: [@iXluda-Tech](https://github.com/iXluda-Tech)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
