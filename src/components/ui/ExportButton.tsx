import { useState } from 'react'
import { Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@nextui-org/react'
import { Download, FileText, FileSpreadsheet, Printer } from 'lucide-react'
import { exportToCSV, exportToJSON, exportToPDF, printData, ExportData } from '../../utils/exportUtils'
import { useToast } from '../../contexts/ToastContext'

interface ExportButtonProps {
  data: ExportData
  variant?: 'solid' | 'bordered' | 'light' | 'flat' | 'faded' | 'shadow' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

function ExportButton({ data, variant = 'bordered', size = 'md', className = '' }: ExportButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { showToast } = useToast()

  const handleExport = async (type: 'csv' | 'json' | 'pdf' | 'print') => {
    setIsLoading(true)
    
    try {
      switch (type) {
        case 'csv':
          exportToCSV(data)
          showToast({
            type: 'success',
            title: 'CSV Export Successful',
            message: `${data.filename}.csv has been downloaded`
          })
          break
        case 'json':
          exportToJSON(data.rows, data.filename)
          showToast({
            type: 'success',
            title: 'JSON Export Successful',
            message: `${data.filename}.json has been downloaded`
          })
          break
        case 'pdf':
          await exportToPDF(data)
          showToast({
            type: 'success',
            title: 'PDF Export Successful',
            message: `${data.filename}.txt has been downloaded`
          })
          break
        case 'print':
          printData(data)
          showToast({
            type: 'info',
            title: 'Print Dialog Opened',
            message: 'Print dialog has been opened'
          })
          break
      }
    } catch (error) {
      showToast({
        type: 'error',
        title: 'Export Failed',
        message: 'An error occurred during export'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dropdown>
      <DropdownTrigger>
        <Button
          variant={variant}
          size={size}
          startContent={<Download className="w-4 h-4" />}
          isLoading={isLoading}
          className={className}
        >
          Export
        </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Export options">
        <DropdownItem
          key="csv"
          startContent={<FileSpreadsheet className="w-4 h-4" />}
          onClick={() => handleExport('csv')}
        >
          Export as CSV
        </DropdownItem>
        <DropdownItem
          key="json"
          startContent={<FileText className="w-4 h-4" />}
          onClick={() => handleExport('json')}
        >
          Export as JSON
        </DropdownItem>
        <DropdownItem
          key="pdf"
          startContent={<FileText className="w-4 h-4" />}
          onClick={() => handleExport('pdf')}
        >
          Export as Text
        </DropdownItem>
        <DropdownItem
          key="print"
          startContent={<Printer className="w-4 h-4" />}
          onClick={() => handleExport('print')}
        >
          Print
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  )
}

export default ExportButton
