// PVGIS API Service for Solar Energy Data Integration
// Handles API calls, data processing, and error management

import {
  PVGISPVCalcParams,
  PVGISSeriesCalcParams,
  PVGISTMYParams,
  PVGISPVCalcResponse,
  PVGISSeriesCalcResponse,
  PVGISTMYResponse,
  PVGISErrorResponse,
  PVGISAnalysisResult,
  PVGIS_CONFIG,
} from '../types/pvgis';

/**
 * PVGIS API Service Class
 * Provides methods to interact with the PVGIS API for solar energy calculations
 */
export class PVGISService {
  private static instance: PVGISService;
  private baseUrl: string;

  private constructor() {
    this.baseUrl = `${PVGIS_CONFIG.baseUrl}/${PVGIS_CONFIG.version}`;
  }

  /**
   * Get singleton instance of PVGISService
   */
  public static getInstance(): PVGISService {
    if (!PVGISService.instance) {
      PVGISService.instance = new PVGISService();
    }
    return PVGISService.instance;
  }

  /**
   * Build URL with parameters
   */
  private buildUrl(endpoint: string, params: Record<string, any>): string {
    const url = new URL(`${this.baseUrl}/${endpoint}`);
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, value.toString());
      }
    });
    
    return url.toString();
  }

  /**
   * Make HTTP request to PVGIS API with error handling
   * Uses multiple CORS proxy fallbacks for browser compatibility
   */
  private async makeRequest<T>(url: string): Promise<T> {
    const proxies = [
      `https://corsproxy.io/?${encodeURIComponent(url)}`,
      `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
      `https://cors-anywhere.herokuapp.com/${url}`
    ];
    
    let lastError: Error | null = null;
    
    for (const proxyUrl of proxies) {
      try {
        const response = await fetch(proxyUrl, {
          method: 'GET',
          headers: {
            'Accept': 'application/json'
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const responseData = await response.json();
        let data: any;
        
        if (proxyUrl.includes('allorigins.win')) {
          if (!responseData.contents) {
            throw new Error('Invalid allorigins proxy response');
          }
          data = JSON.parse(responseData.contents);
        } else if (proxyUrl.includes('corsproxy.io')) {
          data = responseData;
        } else {
          data = responseData;
        }
        
        if (data.status && data.status === 'error') {
          throw new Error(data.message || 'PVGIS API returned an error');
        }

        return data as T;
      } catch (error) {
        lastError = error instanceof Error ? error : new Error('Unknown error');
        console.warn(`Proxy ${proxyUrl} failed:`, lastError.message);
        continue;
      }
    }
    
    console.error('All CORS proxies failed:', lastError);
    throw new Error(`PVGIS API Error: ${lastError?.message || 'All proxy services unavailable'}`);
  }

  /**
   * Get PV system performance data using PVcalc endpoint
   */
  public async getPVCalculation(params: PVGISPVCalcParams): Promise<PVGISPVCalcResponse> {
    const url = this.buildUrl(PVGIS_CONFIG.endpoints.pvcalc, params);
    return this.makeRequest<PVGISPVCalcResponse>(url);
  }

  /**
   * Get hourly time series data using seriescalc endpoint
   */
  public async getSeriesCalculation(params: PVGISSeriesCalcParams): Promise<PVGISSeriesCalcResponse> {
    const url = this.buildUrl(PVGIS_CONFIG.endpoints.seriescalc, params);
    return this.makeRequest<PVGISSeriesCalcResponse>(url);
  }

  /**
   * Get typical meteorological year data
   */
  public async getTMYData(params: PVGISTMYParams): Promise<PVGISTMYResponse> {
    const url = this.buildUrl(PVGIS_CONFIG.endpoints.tmy, params);
    return this.makeRequest<PVGISTMYResponse>(url);
  }

  /**
   * Perform comprehensive solar analysis
   */
  public async performComprehensiveAnalysis(params: {
    lat: number;
    lon: number;
    peakpower?: number;
    loss?: number;
    angle?: number;
    aspect?: number;
    pvtechchoice?: string;
  }): Promise<PVGISAnalysisResult> {
    try {
      // Default parameters
      const defaultParams = {
        peakpower: 5,
        loss: 14,
        angle: params.angle || params.lat,
        aspect: params.aspect || 180,
        pvtechchoice: 'crystSi',
        outputformat: 'json',
        browser: 0,
        ...params
      };

      // Get PV calculation data
      const pvData = await this.getPVCalculation(defaultParams);
      
      // Extract data from the response
      const totals = pvData.outputs?.totals?.fixed;
      const monthlyData = pvData.outputs?.monthly?.fixed || [];
      const inputs = pvData.inputs;

      if (!totals) {
        throw new Error('Invalid PVGIS response: missing totals data');
      }

      return {
        location: {
          latitude: params.lat,
          longitude: params.lon,
          elevation: inputs?.location?.elevation || 0
        },
        systemConfig: {
          peakPower: defaultParams.peakpower,
          systemLoss: defaultParams.loss,
          tilt: defaultParams.angle,
          azimuth: defaultParams.aspect,
          technology: defaultParams.pvtechchoice
        },
        energyProduction: {
          daily: totals.E_d || 0,
          monthly: totals.E_m || 0,
          yearly: totals.E_y || 0
        },
        irradiation: {
          daily: totals.H_d || 0,
          monthly: totals.H_m || 0,
          yearly: totals.H_y || 0
        },
        performance: {
          specificYield: (totals.E_y || 0) / defaultParams.peakpower,
          performanceRatio: 1 - (totals.l_total || 0) / 100,
          totalLosses: totals.l_total || 0
        },
        monthlyData: monthlyData,
        variability: {
          monthlyStdDev: totals.SD_m || 0,
          yearlyStdDev: totals.SD_y || 0
        }
      };
    } catch (error) {
      console.error('Comprehensive analysis failed:', error);
      throw error;
    }
  }

  /**
   * Validate coordinates
   */
  public static validateCoordinates(lat: number, lon: number): boolean {
    return lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180;
  }

  /**
   * Get optimal tilt angle for given latitude
   */
  public static getOptimalTilt(latitude: number): number {
    return Math.abs(latitude);
  }

  /**
   * Get optimal azimuth angle (180 for northern hemisphere, 0 for southern)
   */
  public static getOptimalAzimuth(latitude: number): number {
    return latitude >= 0 ? 180 : 0;
  }

  /**
   * Format energy value with units
   */
  public static formatEnergy(value: number): string {
    if (value >= 1000) {
      return `${(value / 1000).toFixed(2)} MWh`;
    }
    return `${value.toFixed(2)} kWh`;
  }

  /**
   * Format irradiation value with units
   */
  public static formatIrradiation(value: number): string {
    return `${value.toFixed(2)} kWh/m²`;
  }

  /**
   * Format percentage value
   */
  public static formatPercentage(value: number): string {
    return `${value.toFixed(1)}%`;
  }
}

// Export singleton instance
export const pvgisService = PVGISService.getInstance();

// Export utility functions
export const PVGISUtils = {
  validateCoordinates: PVGISService.validateCoordinates,
  getOptimalTilt: PVGISService.getOptimalTilt,
  getOptimalAzimuth: PVGISService.getOptimalAzimuth,
  formatEnergy: PVGISService.formatEnergy,
  formatIrradiation: PVGISService.formatIrradiation,
  formatPercentage: PVGISService.formatPercentage,
};