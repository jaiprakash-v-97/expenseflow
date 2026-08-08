import { useState, useEffect } from 'react';
import { DashboardStats, ReportData } from '../types';
import { reportService } from '../services/reportService';

export const useReports = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [statsData, reportsData] = await Promise.all([
          reportService.getDashboardStats(),
          reportService.getReportData()
        ]);
        setStats(statsData);
        setReportData(reportsData);
      } catch (error) {
        console.error('Failed to load reports', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  return { stats, reportData, isLoading };
};
