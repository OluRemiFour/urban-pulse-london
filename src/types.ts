export interface BoroughData {
  borough: string;
  opportunity_score: number;
  demand_score: number;
  mobility_score: number;
  price_growth: number;
  climate_risk: string;
  property_count: number;
  avg_price: number;
}

export interface ChartData {
  name: string;
  value: number;
}
