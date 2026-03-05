import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout">
      <main className="main">
        <header className="header">
          <div className="header-content">
            <div className="pokeball-icon">
              <div className="pokeball-top"></div>
              <div className="pokeball-center"></div>
              <div className="pokeball-bottom"></div>
            </div>
            <h1>Simple Pokédex</h1>
          </div>
        </header>
        {children}
      </main>
      <footer className="footer">
        <p>&copy; 2024 Simple Pokédex</p>
      </footer>
    </div>
  );
};
