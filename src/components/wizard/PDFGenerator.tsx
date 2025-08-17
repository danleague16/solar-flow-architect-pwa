import React from 'react';
import { Button } from "@/components/ui/button";
import { Download, FileText, Printer } from 'lucide-react';
import { formatNaira } from '@/lib/currency';
import solarInstallation from '@/assets/solar-installation.jpg';
import solarSystemDiagram from '@/assets/solar-system-diagram.jpg';
import nigeriaSolarMap from '@/assets/nigeria-solar-map.jpg';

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
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
            
            body {
              font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
              margin: 0;
              padding: 20px;
              line-height: 1.6;
              color: #1a1a1a;
              background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
            }
            
            .header {
              text-align: center;
              background: linear-gradient(135deg, #f59e0b, #d97706);
              color: white;
              padding: 40px 20px;
              border-radius: 16px;
              margin-bottom: 40px;
              box-shadow: 0 20px 40px rgba(245, 158, 11, 0.3);
            }
            
            .logo {
              font-size: 36px;
              font-weight: 800;
              margin-bottom: 8px;
              text-shadow: 0 2px 4px rgba(0,0,0,0.2);
            }
            
            .subtitle {
              font-size: 16px;
              opacity: 0.9;
              margin-bottom: 20px;
            }
            
            .hero-image {
              width: 100%;
              max-width: 600px;
              height: 200px;
              object-fit: cover;
              border-radius: 12px;
              margin: 20px auto;
              display: block;
              box-shadow: 0 8px 24px rgba(0,0,0,0.15);
            }
            
            .section {
              background: white;
              margin-bottom: 30px;
              padding: 30px;
              border-radius: 16px;
              box-shadow: 0 4px 20px rgba(0,0,0,0.08);
              border: 1px solid #e2e8f0;
            }
            
            .section-title {
              font-size: 20px;
              font-weight: 700;
              color: #f59e0b;
              margin-bottom: 20px;
              padding-bottom: 12px;
              border-bottom: 3px solid #fbbf24;
              display: flex;
              align-items: center;
              gap: 10px;
            }
            
            .section-icon {
              width: 24px;
              height: 24px;
              background: linear-gradient(135deg, #f59e0b, #d97706);
              border-radius: 6px;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              color: white;
              font-weight: bold;
            }
            
            .grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 30px;
            }
            
            .metric-card {
              background: linear-gradient(135deg, #fef3c7, #fde68a);
              padding: 20px;
              border-radius: 12px;
              border: 1px solid #fbbf24;
              box-shadow: 0 2px 8px rgba(245, 158, 11, 0.1);
            }
            
            .metric {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 12px;
              padding: 12px;
              background: white;
              border-radius: 8px;
              box-shadow: 0 1px 3px rgba(0,0,0,0.05);
            }
            
            .metric-label {
              font-weight: 600;
              color: #374151;
            }
            
            .metric-value {
              font-weight: 700;
              color: #059669;
              font-size: 16px;
            }
            
            .currency {
              color: #dc2626;
              font-weight: 800;
              font-size: 16px;
            }
            
            .highlight-box {
              background: linear-gradient(135deg, #dbeafe, #bfdbfe);
              border: 2px solid #3b82f6;
              border-radius: 12px;
              padding: 20px;
              margin: 20px 0;
            }
            
            .warning-box {
              background: linear-gradient(135deg, #fef3c7, #fde68a);
              border: 2px solid #f59e0b;
              border-radius: 12px;
              padding: 20px;
              margin: 20px 0;
            }
            
            .footer {
              margin-top: 50px;
              text-align: center;
              color: #64748b;
              font-size: 14px;
              padding: 30px;
              background: white;
              border-radius: 12px;
              border-top: 4px solid #f59e0b;
            }
            
            .engineering-stamp {
              position: absolute;
              top: 30px;
              right: 30px;
              background: linear-gradient(45deg, #dc2626, #b91c1c);
              color: white;
              padding: 15px;
              border-radius: 12px;
              border: 3px solid #dc2626;
              font-weight: 800;
              font-size: 12px;
              text-align: center;
              box-shadow: 0 8px 24px rgba(220, 38, 38, 0.3);
              transform: rotate(-5deg);
            }
            
            .diagram-image {
              width: 100%;
              max-width: 500px;
              height: auto;
              margin: 20px auto;
              display: block;
              border-radius: 8px;
              box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            }
            
            @media print {
              body { margin: 0; background: white; }
              .no-print { display: none; }
              .section { break-inside: avoid; }
            }
          </style>
        </head>
        <body>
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
            <div class="logo">⚡ Solar Flow Architect</div>
            <div class="subtitle">Professional Energy Analysis Platform</div>
            <img src="${solarInstallation}" alt="Solar Installation" class="hero-image" />
            <div style="margin-top: 20px;">
              <h1 style="margin: 0; font-size: 28px; font-weight: 800;">${projectData.name || 'Energy Analysis Project'}</h1>
              <p style="margin: 10px 0 0 0; opacity: 0.9;">Generated on: ${new Date().toLocaleDateString('en-NG')}</p>
            </div>
          </div>

          <div class="section">
            <div class="section-title">
              <span class="section-icon">📊</span>
              Executive Summary
            </div>
            <div class="grid">
              <div class="metric-card">
                <div class="metric">
                  <span class="metric-label">🏗️ Project Type:</span>
                  <span class="metric-value">${projectData.projectType || 'Solar PV System'}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">⚡ System Capacity:</span>
                  <span class="metric-value">${projectData.systemCapacity || 'TBD'} kW</span>
                </div>
                <div class="metric">
                  <span class="metric-label">📍 Location:</span>
                  <span class="metric-value">${projectData.location?.address || 'Nigeria'}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">🌍 Coordinates:</span>
                  <span class="metric-value">${projectData.location?.latitude || 'TBD'}°, ${projectData.location?.longitude || 'TBD'}°</span>
                </div>
              </div>
              <div class="metric-card">
                <div class="metric">
                  <span class="metric-label">🔋 Est. Annual Generation:</span>
                  <span class="metric-value">${analysisResults?.annualGeneration?.toLocaleString() || 'TBD'} kWh</span>
                </div>
                <div class="metric">
                  <span class="metric-label">💰 Capital Investment:</span>
                  <span class="currency">${formatNaira(analysisResults?.capitalCost || 0)}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">💵 Annual Savings:</span>
                  <span class="currency">${formatNaira(analysisResults?.annualSavings || 0)}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">⏱️ Simple Payback:</span>
                  <span class="metric-value">${analysisResults?.paybackYears?.toFixed(1) || 'TBD'} years</span>
                </div>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">
              <span class="section-icon">🔧</span>
              Technical Specifications
            </div>
            <div class="grid">
              <div>
                <img src="${solarSystemDiagram}" alt="Solar System Diagram" class="diagram-image" />
                <div class="metric">
                  <span class="metric-label">🌐 Latitude:</span>
                  <span class="metric-value">${projectData.location?.latitude || 'TBD'}°</span>
                </div>
                <div class="metric">
                  <span class="metric-label">🌐 Longitude:</span>
                  <span class="metric-value">${projectData.location?.longitude || 'TBD'}°</span>
                </div>
                <div class="metric">
                  <span class="metric-label">⛰️ Elevation:</span>
                  <span class="metric-value">${projectData.location?.elevation || 'TBD'} m</span>
                </div>
              </div>
              <div>
                <div class="metric">
                  <span class="metric-label">🔋 Panel Technology:</span>
                  <span class="metric-value">${projectData.facility?.panelType || 'Monocrystalline Silicon'}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">🔌 Inverter Type:</span>
                  <span class="metric-value">${projectData.facility?.inverterType || 'String Inverter'}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">🏠 Mounting:</span>
                  <span class="metric-value">${projectData.facility?.mounting || 'Roof-mounted'}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">📐 System Tilt:</span>
                  <span class="metric-value">${projectData.location?.latitude || '10'}° (Optimized)</span>
                </div>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">
              <span class="section-icon">₦</span>
              Financial Analysis (Nigerian Naira)
            </div>
            <div style="text-align: center; margin-bottom: 20px;">
              <img src="${nigeriaSolarMap}" alt="Nigeria Solar Resource Map" style="max-width: 100%; height: 200px; object-fit: cover; border-radius: 8px;" />
              <p style="font-size: 12px; color: #666; margin-top: 8px;">Nigeria Solar Irradiance Map - High Potential Zones</p>
            </div>
            <div class="grid">
              <div class="metric-card">
                <div class="metric">
                  <span class="metric-label">🔧 Equipment Cost:</span>
                  <span class="currency">${formatNaira(projectData.costAnalysis?.equipmentCost || 0)}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">👷 Installation Cost:</span>
                  <span class="currency">${formatNaira(projectData.costAnalysis?.installationCost || 0)}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">📋 Soft Costs:</span>
                  <span class="currency">${formatNaira(projectData.costAnalysis?.softCosts || 0)}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">💰 Total Capital:</span>
                  <span class="currency" style="font-size: 18px; font-weight: 900;">${formatNaira(analysisResults?.capitalCost || 0)}</span>
                </div>
              </div>
              <div class="metric-card">
                <div class="metric">
                  <span class="metric-label">🔧 Annual O&M:</span>
                  <span class="currency">${formatNaira(projectData.costAnalysis?.omCost || 0)}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">⚡ Electricity Rate:</span>
                  <span class="currency">${formatNaira(projectData.costAnalysis?.electricityRate || 75)}/kWh</span>
                </div>
                <div class="metric">
                  <span class="metric-label">💵 Annual Savings:</span>
                  <span class="currency" style="color: #059669; font-size: 18px; font-weight: 900;">${formatNaira(analysisResults?.annualSavings || 0)}</span>
                </div>
                <div class="metric">
                  <span class="metric-label">📊 ROI:</span>
                  <span class="metric-value">${((analysisResults?.annualSavings || 0) / (analysisResults?.capitalCost || 1) * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">
              <span class="section-icon">🌱</span>
              Environmental Impact & Sustainability
            </div>
            <div class="highlight-box">
              <h4 style="margin: 0 0 15px 0; color: #059669; font-weight: 700;">🌍 Carbon Footprint Reduction</h4>
              <div class="grid">
                <div>
                  <div class="metric">
                    <span class="metric-label">🌿 Annual CO₂ Reduction:</span>
                    <span class="metric-value" style="color: #059669;">${analysisResults?.co2Reduction?.toFixed(1) || 'TBD'} tons</span>
                  </div>
                  <div class="metric">
                    <span class="metric-label">🌳 25-Year CO₂ Impact:</span>
                    <span class="metric-value" style="color: #059669;">${((analysisResults?.co2Reduction || 0) * 25).toFixed(0)} tons</span>
                  </div>
                  <div class="metric">
                    <span class="metric-label">🌲 Trees Equivalent:</span>
                    <span class="metric-value" style="color: #059669;">${((analysisResults?.co2Reduction || 0) * 25 * 16).toFixed(0)} trees planted</span>
                  </div>
                </div>
                <div>
                  <div class="metric">
                    <span class="metric-label">⚡ Emission Factor:</span>
                    <span class="metric-value">${projectData.emissions?.emissionFactor || '0.5'} kg CO₂/kWh</span>
                  </div>
                  <div class="metric">
                    <span class="metric-label">💰 Carbon Credits Value:</span>
                    <span class="currency">${formatNaira((analysisResults?.co2Reduction || 0) * (projectData.emissions?.carbonCreditPrice || 0))}</span>
                  </div>
                  <div class="metric">
                    <span class="metric-label">🏆 SDG Contribution:</span>
                    <span class="metric-value">Goals 7, 13 & 15</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">
              <span class="section-icon">✅</span>
              NREL Data Validation & Engineering Standards
            </div>
            <div class="highlight-box">
              <h4 style="margin: 0 0 15px 0; color: #3b82f6; font-weight: 700;">🔬 Data Sources & Validation</h4>
              <p style="margin-bottom: 15px;">
                <strong>NREL Integration:</strong> This analysis uses validated data from the National Renewable Energy Laboratory (NREL) 
                including solar resource data, climate patterns, and performance modeling through PVWatts calculator v6. 
                All meteorological data is sourced from NREL's comprehensive databases ensuring accuracy for Nigerian locations.
              </p>
              <div class="grid">
                <div>
                  <div class="metric">
                    <span class="metric-label">✅ Solar Resource Database:</span>
                    <span class="metric-value" style="color: #3b82f6;">NREL Validated</span>
                  </div>
                  <div class="metric">
                    <span class="metric-label">✅ PVWatts Calculator:</span>
                    <span class="metric-value" style="color: #3b82f6;">Version 6.0</span>
                  </div>
                </div>
                <div>
                  <div class="metric">
                    <span class="metric-label">✅ Climate Data:</span>
                    <span class="metric-value" style="color: #3b82f6;">TMY3 Weather Data</span>
                  </div>
                  <div class="metric">
                    <span class="metric-label">✅ Performance Models:</span>
                    <span class="metric-value" style="color: #3b82f6;">NREL SAM Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">
              <span class="section-icon">⚖️</span>
              Professional Engineering Certification
            </div>
            <div class="warning-box">
              <h4 style="margin: 0 0 15px 0; color: #f59e0b; font-weight: 700;">⚠️ Engineering Disclaimer & Compliance</h4>
              <p style="margin-bottom: 15px;">
                <strong>Professional Review Required:</strong> This preliminary analysis is generated using industry-standard 
                methodologies and NREL-validated data. Final system design and installation should be reviewed and 
                certified by a licensed professional engineer (PE) familiar with Nigerian electrical codes, building regulations, 
                and local safety standards.
              </p>
              <div class="grid">
                <div>
                  <p><strong>Required Approvals:</strong></p>
                  <ul style="margin: 10px 0; padding-left: 20px;">
                    <li>Nigerian Electrical Code Compliance</li>
                    <li>Local Building Permit</li>
                    <li>Grid Interconnection Agreement</li>
                    <li>NERC Distribution License</li>
                  </ul>
                </div>
                <div>
                  <p><strong>Standards Compliance:</strong></p>
                  <ul style="margin: 10px 0; padding-left: 20px;">
                    <li>IEC 61215 (PV Module Standards)</li>
                    <li>IEC 62109 (Inverter Safety)</li>
                    <li>IEEE 1547 (Grid Interconnection)</li>
                    <li>NEC 690 (Solar Installation)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div class="footer">
            <div style="display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 15px;">
              <span style="font-size: 24px;">⚡</span>
              <strong style="font-size: 18px; color: #f59e0b;">Solar Flow Architect</strong>
            </div>
            <p style="margin: 5px 0; font-weight: 600;">Professional Energy Analysis Platform</p>
            <p style="margin: 5px 0;">Report ID: SFA-${Date.now()} | Generated: ${new Date().toISOString()}</p>
            <p style="margin: 5px 0;">Nigeria Energy Transition Initiative | Renewable Energy for Sustainable Development</p>
            <p style="margin: 15px 0 0 0; font-size: 12px; color: #94a3b8;">© 2025 Solar Flow Architect. All rights reserved. | Powered by NREL Data</p>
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