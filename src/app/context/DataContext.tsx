import React, { createContext, useContext, useState, useEffect } from 'react';
import { companies as mockCompanies, recentActivities as mockActivities, teamTasks as mockTasks, documents as mockDocuments, portfolioUpdates as mockPortfolio } from '../components/mockData';

interface DataContextType {
  companies: any[];
  recentActivities: any[];
  teamTasks: any[];
  documents: any[];
  portfolioUpdates: any[];
  isLoading: boolean;
  isSyncing: boolean;
  error: string | null;
  fetchData: () => Promise<void>;
  updateCompany: (id: string, updatedFields: any) => Promise<boolean>;
  syncWithAirtable: () => Promise<{ success: boolean; count?: number; message?: string }>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [companies, setCompanies] = useState<any[]>([]);
  const [recentActivities, setRecentActivities] = useState<any[]>(mockActivities);
  const [teamTasks, setTeamTasks] = useState<any[]>(mockTasks);
  const [documents, setDocuments] = useState<any[]>(mockDocuments);
  const [portfolioUpdates, setPortfolioUpdates] = useState<any[]>(mockPortfolio);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetch(`${BACKEND_URL}/api/companies`);
      if (!response.ok) {
        throw new Error('Failed to fetch companies from database.');
      }
      const data = await response.json();

      if (data && data.length > 0) {
        setCompanies(data);
      } else {
        // Fallback to mock data if DB is empty
        setCompanies(mockCompanies);
      }
    } catch (err: any) {
      console.error('Error fetching data:', err);
      setError(err.message || 'Could not connect to the backend server.');
      setCompanies(mockCompanies); // Fallback
    } finally {
      setIsLoading(false);
    }
  };

  const updateCompany = async (id: string, updatedFields: any) => {
    try {
      // Update local state first for instant UI response
      setCompanies(prev => prev.map(c => c.id === id ? { ...c, ...updatedFields } : c));

      const response = await fetch(`${BACKEND_URL}/api/companies/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedFields),
      });

      if (!response.ok) {
        throw new Error('Failed to update company in database.');
      }
      return true;
    } catch (err) {
      console.error('Error updating company:', err);
      return false;
    }
  };

  const syncWithAirtable = async () => {
    try {
      setIsSyncing(true);
      const response = await fetch(`${BACKEND_URL}/api/sync`, {
        method: 'POST',
      });
      const result = await response.json();
      if (result.success) {
        await fetchData(); // Refresh data
      }
      return result;
    } catch (err: any) {
      console.error('Error syncing with Airtable:', err);
      return { success: false, message: err.message };
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <DataContext.Provider value={{ companies, recentActivities, teamTasks, documents, portfolioUpdates, isLoading, isSyncing, error, fetchData, updateCompany, syncWithAirtable }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

