import { useState } from 'react';
import Dashboard from './pages/Dashboard';
import Produtos from './pages/Produtos';
import Relatorios from './pages/Relatorios';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isEcommerceOpen, setIsEcommerceOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleEcommerce = () => setIsEcommerceOpen(!isEcommerceOpen);

  const handleNavigation = (page: string) => {
    setCurrentPage(page);
    setIsSidebarOpen(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'produtos':
        return <Produtos />;
      case 'relatorios':
        return <Relatorios />;
      case 'dashboard':
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        data-drawer-target="sidebar-multi-level-sidebar"
        data-drawer-toggle="sidebar-multi-level-sidebar"
        aria-controls="sidebar-multi-level-sidebar"
        type="button"
        className="text-gray-500 bg-white hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 font-medium rounded-lg text-sm p-2.5 focus:outline-none inline-flex sm:hidden"
        onClick={toggleSidebar}
      >
        <span className="sr-only">Open sidebar</span>
        <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h10"/>
        </svg>
      </button>

      {/* Sidebar */}
      <aside
        id="sidebar-multi-level-sidebar"
        className={`fixed top-0 left-0 z-40 w-64 h-screen transition-transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} sm:translate-x-0`}
        aria-label="Sidebar"
      >
        <div className="h-full px-3 py-4 overflow-y-auto bg-gray-50 border-r border-gray-200">
          <ul className="space-y-2 font-medium">
            <li>
              <button
                onClick={() => handleNavigation('dashboard')}
                className="w-full text-left flex items-center px-2 py-1.5 text-gray-900 rounded-lg hover:bg-gray-100 hover:text-blue-600 group"
              >
                <svg className="w-5 h-5 transition duration-75 group-hover:text-blue-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6.025A7.5 7.5 0 1 0 17.975 14H10V6.025Z"/>
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.5 3c-.169 0-.334.014-.5.025V11h7.975c.011-.166.025-.331.025-.5A7.5 7.5 0 0 0 13.5 3Z"/>
                </svg>
                <span className="ms-3">Dashboard</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="flex items-center w-full justify-between px-2 py-1.5 text-gray-900 rounded-lg hover:bg-gray-100 hover:text-blue-600 group"
                aria-controls="dropdown-example"
                data-collapse-toggle="dropdown-example"
                onClick={toggleEcommerce}
              >
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-blue-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312"/>
                </svg>
                <span className="flex-1 ms-3 text-left rtl:text-right whitespace-nowrap">Cadastro</span>
                <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7"/>
                </svg>
              </button>
              <ul id="dropdown-example" className={`${isEcommerceOpen ? '' : 'hidden'} py-2 space-y-2`}>
                <li>
                  <button
                    onClick={() => handleNavigation('produtos')}
                    className="w-full text-left pl-10 flex items-center px-2 py-1.5 text-gray-900 rounded-lg hover:bg-gray-100 hover:text-blue-600 group"
                  >
                    Produtos
                  </button>
                </li>
                <li>
                  <a href="#" className="pl-10 flex items-center px-2 py-1.5 text-gray-900 rounded-lg hover:bg-gray-100 hover:text-blue-600 group">Billing</a>
                </li>
                <li>
                  <a href="#" className="pl-10 flex items-center px-2 py-1.5 text-gray-900 rounded-lg hover:bg-gray-100 hover:text-blue-600 group">Invoice</a>
                </li>
              </ul>
            </li>
            <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-gray-900 rounded-lg hover:bg-gray-100 hover:text-blue-600 group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-blue-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v14M9 5v14M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/>
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Kanban</span>
                <span className="bg-gray-200 border border-gray-300 text-gray-900 text-xs font-medium px-1.5 py-0.5 rounded-sm">Pro</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-gray-900 rounded-lg hover:bg-gray-100 hover:text-blue-600 group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-blue-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 13h3.439a.991.991 0 0 1 .908.6 3.978 3.978 0 0 0 7.306 0 .99.99 0 0 1 .908-.6H20M4 13v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-6M4 13l2-9h12l2 9M9 7h6m-7 3h8"/>
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Inbox</span>
                <span className="inline-flex items-center justify-center w-4.5 h-4.5 ms-2 text-xs font-medium text-red-600 bg-red-100 border border-red-200 rounded-full">2</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-gray-900 rounded-lg hover:bg-gray-100 hover:text-blue-600 group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-blue-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M16 19h4a1 1 0 0 0 1-1v-1a3 3 0 0 0-3-3h-2m-2.236-4a3 3 0 1 0 0-4M3 18v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm8-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Users</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-gray-900 rounded-lg hover:bg-gray-100 hover:text-blue-600 group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-blue-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z"/>
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Products</span>
              </a>
            </li>
            <li>
              <button
                onClick={() => handleNavigation('relatorios')}
                className="w-full text-left flex items-center px-2 py-1.5 text-gray-900 rounded-lg hover:bg-gray-100 hover:text-blue-600 group"
              >
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-blue-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6.025A7.5 7.5 0 1 0 17.975 14H10V6.025Z"/>
                </svg>
                <span className="ms-3">Relatórios</span>
              </button>
            </li>
            <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-gray-900 rounded-lg hover:bg-gray-100 hover:text-blue-600 group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-blue-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12H4m12 0-4 4m4-4-4-4m3-4h2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-2"/>
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Sign In</span>
              </a>
            </li>
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <div className="p-4 sm:ml-64">
        <div className="p-4 border border-gray-200 border-dashed rounded-lg">
          {renderPage()}
        </div>
      </div>
    </>
  );
}
