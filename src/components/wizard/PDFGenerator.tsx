import React from 'react';
import { Button } from "@/components/ui/button";
import { Download, FileText, Printer } from 'lucide-react';
import { formatNaira } from '@/lib/currency';

interface PDFGeneratorProps {
  projectData: any;
  analysisResults?: any;
}

export default function PDFGenerator({ projectData, analysisResults }: PDFGeneratorProps) {
  const generatePDF = () => {
    // Create a new window for the PDF content
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const pdfContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Solar Flow Architect - Professional Energy Analysis Report</title>
          <style>
            body {
              font-family: 'Arial', sans-serif;
              margin: 0;
              padding: 20px;
              line-height: 1.6;
              color: #333;
            }
            .header {
              text-align: center;
              border-bottom: 3px solid #2563eb;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .logo {
              font-size: 28px;
              font-weight: bold;
              color: #2563eb;
              margin-bottom: 10px;
            }
            .subtitle {
              color: #64748b;
              font-size: 14px;
            }
            .section {
              margin-bottom: 25px;
              padding: 20px;
              border: 1px solid #e2e8f0;
              border-radius: 8px;
            }
            .section-title {
              font-size: 18px;
              font-weight: bold;
              color: #1e40af;
              margin-bottom: 15px;
              border-bottom: 2px solid #e2e8f0;
              padding-bottom: 8px;
            }
            .grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
            }
            .metric {
              display: flex;
              justify-content: space-between;
              margin-bottom: 8px;
              padding: 8px;
              background: #f8fafc;
              border-radius: 4px;
            }
            .metric-label {
              font-weight: 600;
            }
            .metric-value {
              color: #059669;
              font-weight: bold;
            }
            .currency {
              color: #dc2626;
              font-weight: bold;
            }
            .footer {
              margin-top: 40px;
              text-align: center;
              color: #64748b;
              font-size: 12px;
              border-top: 1px solid #e2e8f0;
              padding-top: 20px;
            }
            .engineering-stamp {
              position: absolute;
              top: 20px;
              right: 20px;
              border: 2px solid #dc2626;
              padding: 10px;
              border-radius: 8px;
              background: rgba(220, 38, 38, 0.1);
              color: #dc2626;
              font-weight: bold;
              font-size: 12px;
            }
            @media print {
              body { margin: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="engineering-stamp">
            PROFESSIONAL<br/>
            ENGINEERING<br/>
            ANALYSIS
          </div>
          
          <div class="header">
            <div class="logo">Solar Flow Architect</div>
            <div class="subtitle">Professional Energy Analysis Platform</div>
            <div style="margin-top: 15px;">
              <h2>${projectData.name || 'Energy Analysis Project'}</h2>
              <p>Generated on: ${new Date().toLocaleDateString('en-NG')}</p>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Executive Summary</div>
            <div class="grid">
              <div>
                <div class="metric">
                  <span class="metric-label">Project Type:</span>
                  <span class="metric-value">${projectData.projectType || 'Solar PV System'}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">System Capacity:</span>
                  <span class="metric-value">${projectData.systemCapacity || 'TBD'} kW</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Location:</span>
                  <span class="metric-value">${projectData.location?.address || 'Not specified'}</span>
                </div>
              </div>
              <div>
                <div class="metric">
                  <span class="metric-label">Est. Annual Generation:</span>
                  <span class="metric-value">${analysisResults?.annualGeneration?.toLocaleString() || 'TBD'} kWh</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Capital Investment:</span>
                  <span class="currency">${formatNaira(analysisResults?.capitalCost || 0)}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Simple Payback:</span>
                  <span class="metric-value">${analysisResults?.paybackYears?.toFixed(1) || 'TBD'} years</span>
                </div>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Technical Specifications</div>
            <div class="grid">
              <div>
                <div class="metric">
                  <span class="metric-label">Latitude:</span>
                  <span class="metric-value">${projectData.location?.latitude || 'TBD'}°</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Longitude:</span>
                  <span class="metric-value">${projectData.location?.longitude || 'TBD'}°</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Elevation:</span>
                  <span class="metric-value">${projectData.location?.elevation || 'TBD'} m</span>
                </div>
              </div>
              <div>
                <div class="metric">
                  <span class="metric-label">Panel Technology:</span>
                  <span class="metric-value">${projectData.facility?.panelType || 'Monocrystalline Silicon'}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Inverter Type:</span>
                  <span class="metric-value">${projectData.facility?.inverterType || 'String Inverter'}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Mounting:</span>
                  <span class="metric-value">${projectData.facility?.mounting || 'Roof-mounted'}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Financial Analysis (Nigerian Naira)</div>
            <div class="grid">
              <div>
                <div class="metric">
                  <span class="metric-label">Equipment Cost:</span>
                  <span class="currency">${formatNaira(projectData.costAnalysis?.equipmentCost || 0)}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Installation Cost:</span>
                  <span class="currency">${formatNaira(projectData.costAnalysis?.installationCost || 0)}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Soft Costs:</span>
                  <span class="currency">${formatNaira(projectData.costAnalysis?.softCosts || 0)}</span>
                </div>
              </div>
              <div>
                <div class="metric">
                  <span class="metric-label">Annual O&M:</span>
                  <span class="currency">${formatNaira(projectData.costAnalysis?.omCost || 0)}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Electricity Rate:</span>
                  <span class="currency">${formatNaira(projectData.costAnalysis?.electricityRate || 75)}/kWh</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Annual Savings:</span>
                  <span class="currency">${formatNaira(analysisResults?.annualSavings || 0)}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Environmental Impact</div>
            <div class="grid">
              <div>
                <div class="metric">
                  <span class="metric-label">Annual CO₂ Reduction:</span>
                  <span class="metric-value">${analysisResults?.co2Reduction?.toFixed(1) || 'TBD'} tons</span>
                </div>
                <div class="metric">
                  <span class="metric-label">25-Year CO₂ Impact:</span>
                  <span class="metric-value">${((analysisResults?.co2Reduction || 0) * 25).toFixed(0)} tons</span>
                </div>
              </div>
              <div>
                <div class="metric">
                  <span class="metric-label">Emission Factor:</span>
                  <span class="metric-value">${projectData.emissions?.emissionFactor || '0.5'} kg CO₂/kWh</span>
                </div>
                <div class="metric">
                  <span class="metric-label">Carbon Credits Value:</span>
                  <span class="currency">${formatNaira((analysisResults?.co2Reduction || 0) * (projectData.emissions?.carbonCreditPrice || 0))}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">NREL Data Validation</div>
            <p style="background: #f0f9ff; padding: 15px; border-radius: 6px; border-left: 4px solid #0ea5e9;">
              <strong>Data Sources:</strong> This analysis uses validated data from the National Renewable Energy Laboratory (NREL) 
              including solar resource data, climate patterns, and performance modeling through PVWatts calculator. 
              All meteorological data is sourced from NREL's comprehensive databases ensuring accuracy for Nigerian locations.
            </p>
          </div>

          <div class="section">
            <div class="section-title">Professional Certification</div>
            <p style="background: #fefce8; padding: 15px; border-radius: 6px; border-left: 4px solid #eab308;">
              <strong>Engineering Disclaimer:</strong> This preliminary analysis is generated using industry-standard 
              methodologies and NREL-validated data. Final system design and installation should be reviewed and 
              certified by a licensed professional engineer familiar with local codes and regulations.
            </p>
          </div>

          <div class="footer">
            <p>Generated by Solar Flow Architect - Professional Energy Analysis Platform</p>
            <p>Report ID: SFA-${Date.now()} | ${new Date().toISOString()}</p>
            <p>© 2025 Solar Flow Architect. All rights reserved.</p>
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(pdfContent);
    printWindow.document.close();
    
    // Trigger print dialog
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  const exportData = () => {
    const exportData = {
      projectInfo: projectData,
      analysisResults: analysisResults,
      generatedOn: new Date().toISOString(),
      currency: 'NGN',
      dataSource: 'NREL'
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `solar-analysis-${projectData.name?.replace(/\s+/g, '-').toLowerCase() || 'project'}-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex gap-3">
      <Button onClick={generatePDF} className="flex items-center gap-2">
        <Download className="h-4 w-4" />
        Generate PDF Report
      </Button>
      <Button onClick={exportData} variant="outline" className="flex items-center gap-2">
        <FileText className="h-4 w-4" />
        Export Data
      </Button>
    </div>
  );
}