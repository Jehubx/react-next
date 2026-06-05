import './globals.css';

export const metadata = {
    title: 'React Next - Batman TV Shows',
    description: 'A modern Next.js application demonstrating server-side rendering, dynamic routing, and API integration',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
