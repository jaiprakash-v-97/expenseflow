import React, { useState } from 'react';
import { Button } from '../common/Button';
import { Download, FileText } from 'lucide-react';
import { Expense } from '../../types';
import { exportExpensesToCSV } from '../../utils/csv';
import { generatePDFReport, ReportSummary } from '../../utils/pdf';
import { useToast } from '../../hooks/useToast';

interface ExportButtonsProps {
  expenses: Expense[];
  dateRangeLabel: string;
  summary: ReportSummary;
}

export const ExportButtons: React.FC<ExportButtonsProps> = ({ expenses, dateRangeLabel, summary }) => {
  const { success, error } = useToast();
  const [isExportingPDF, setIsExportingPDF] = useState(false);

  const exportCSV = () => {
    if (expenses.length === 0) {
      error('No data to export');
      return;
    }
    const result = exportExpensesToCSV(expenses);
    if (result) {
      success('CSV exported successfully');
    } else {
      error('Failed to export CSV');
    }
  };

  const exportPDF = async () => {
    if (expenses.length === 0) {
      error('No data to export');
      return;
    }

    setIsExportingPDF(true);
    try {
      await generatePDFReport(expenses, dateRangeLabel, summary);
      success('PDF generated successfully');
    } catch (err) {
      console.error('PDF export failed', err);
      error('Failed to generate PDF');
    } finally {
      setIsExportingPDF(false);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <Button 
        variant="outline" 
        onClick={exportCSV} 
        disabled={expenses.length === 0}
        className="flex items-center gap-2"
      >
        <FileText className="w-4 h-4" />
        Export CSV
      </Button>
      <Button 
        variant="primary" 
        onClick={exportPDF} 
        disabled={expenses.length === 0 || isExportingPDF}
        isLoading={isExportingPDF}
        className="flex items-center gap-2"
      >
        <Download className="w-4 h-4" />
        Export PDF
      </Button>
    </div>
  );
};
