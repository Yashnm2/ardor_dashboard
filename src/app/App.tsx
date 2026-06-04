import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { Dashboard } from './components/Dashboard';
import { Pipeline } from './components/Pipeline';
import { CompanyDetail } from './components/CompanyDetail';
import { CompanyReports } from './components/CompanyReports';
import { DueDiligence } from './components/DueDiligence';
import { ICReview } from './components/ICReview';
import { Portfolio } from './components/Portfolio';
import { Activities } from './components/Activities';
import { Documents } from './components/Documents';
import { TeamTasks } from './components/TeamTasks';
import { Settings } from './components/Settings';
import { Toaster } from 'sonner';

type Page =
  | 'dashboard' | 'pipeline' | 'due-diligence' | 'ic-review'
  | 'portfolio' | 'activities' | 'reports' | 'documents'
  | 'tasks' | 'settings';

const PAGE_TITLES: Record<Page, { title: string; subtitle: string }> = {
  'dashboard': { title: 'Investment Overview', subtitle: '6igma Investment OS — Command Center' },
  'pipeline': { title: 'Deal Pipeline', subtitle: 'Manage and track all incoming opportunities' },
  'due-diligence': { title: 'Due Diligence', subtitle: 'Active DD workspace and checklist tracker' },
  'ic-review': { title: 'IC Review', subtitle: 'Investment committee memos and decisions' },
  'portfolio': { title: 'Portfolio', subtitle: 'Post-investment monitoring and value creation' },
  'activities': { title: 'Investment Activities', subtitle: 'Meetings, calls, and team activities' },
  'reports': { title: 'Company Reports', subtitle: 'Full company profiles and investment memos' },
  'documents': { title: 'Documents', subtitle: 'DD documents, legal files, and investor updates' },
  'tasks': { title: 'Team Tasks', subtitle: 'Track team to-dos by deal, stage, and owner' },
  'settings': { title: 'Settings', subtitle: 'Platform configuration and team management' },
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);

  const handleSelectCompany = (id: string) => {
    setSelectedCompanyId(id);
    setCurrentPage('reports');
  };

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    if (page !== 'reports') {
      setSelectedCompanyId(null);
    }
  };

  const pageInfo = PAGE_TITLES[currentPage];

  const renderContent = () => {
    if (currentPage === 'reports' && selectedCompanyId) {
      return (
        <CompanyDetail
          companyId={selectedCompanyId}
          onBack={() => {
            setCurrentPage('pipeline');
            setSelectedCompanyId(null);
          }}
        />
      );
    }

    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onSelectCompany={handleSelectCompany} onNavigate={handleNavigate} />;
      case 'pipeline':
        return <Pipeline onSelectCompany={handleSelectCompany} />;
      case 'due-diligence':
        return <DueDiligence onSelectCompany={handleSelectCompany} />;
      case 'ic-review':
        return <ICReview onSelectCompany={handleSelectCompany} />;
      case 'portfolio':
        return <Portfolio onSelectCompany={handleSelectCompany} />;
      case 'activities':
        return <Activities />;
      case 'reports':
        return <CompanyReports onSelectCompany={handleSelectCompany} />;
      case 'documents':
        return <Documents />;
      case 'tasks':
        return <TeamTasks />;
      case 'settings':
        return <Settings />;
      default:
        return null;
    }
  };

  return (
    <div
      className="flex h-screen w-screen overflow-hidden"
      style={{ fontFamily: 'Inter, sans-serif', background: '#F8F9FB' }}
    >
      {/* Sidebar */}
      <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top header */}
        <TopHeader title={pageInfo.title} subtitle={pageInfo.subtitle} />

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          {renderContent()}
        </main>
      </div>
      <Toaster position="top-right" richColors />
    </div>
  );
}
