import React from 'react';

const Layout: React.FC = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Enterprise Project Management</title>
      </head>
      <body>
        <header>
          <h1>Enterprise Project Management</h1>
        </header>
        <main>{children}</main>
        <footer>
          <p>&copy; 2025 Your Company</p>
        </footer>
      </body>
    </html>
  );
};

export default Layout;