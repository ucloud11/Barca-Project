import { Outlet } from 'react-router-dom';
import Header from './Header';
import Navbar from './Navbar';
import Footer from './Footer';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />
      <Navbar />
      <main className="flex-1">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-6">
          <div className="flex gap-6">
            <div className="flex-1 min-w-0">
              <Outlet />
            </div>
            <Sidebar />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
