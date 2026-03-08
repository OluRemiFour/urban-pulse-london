import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Mock Borough Data
  const boroughs = [
    { borough: "Camden", opportunity_score: 78, demand_score: 72, mobility_score: 80, price_growth: 8.1, climate_risk: "Low", property_count: 1250 },
    { borough: "Hackney", opportunity_score: 85, demand_score: 88, mobility_score: 75, price_growth: 12.4, climate_risk: "Medium", property_count: 980 },
    { borough: "Tower Hamlets", opportunity_score: 82, demand_score: 85, mobility_score: 90, price_growth: 9.5, climate_risk: "High", property_count: 1500 },
    { borough: "Westminster", opportunity_score: 65, demand_score: 60, mobility_score: 95, price_growth: 4.2, climate_risk: "Low", property_count: 2200 },
    { borough: "Islington", opportunity_score: 74, demand_score: 70, mobility_score: 85, price_growth: 6.8, climate_risk: "Low", property_count: 1100 },
    { borough: "Southwark", opportunity_score: 80, demand_score: 78, mobility_score: 82, price_growth: 10.2, climate_risk: "Medium", property_count: 1350 },
    { borough: "Lambeth", opportunity_score: 76, demand_score: 74, mobility_score: 78, price_growth: 7.5, climate_risk: "Medium", property_count: 1200 },
    { borough: "Greenwich", opportunity_score: 88, demand_score: 82, mobility_score: 70, price_growth: 11.8, climate_risk: "Medium", property_count: 1050 },
    { borough: "Wandsworth", opportunity_score: 72, demand_score: 68, mobility_score: 75, price_growth: 5.5, climate_risk: "Low", property_count: 1400 },
    { borough: "Hammersmith and Fulham", opportunity_score: 68, demand_score: 65, mobility_score: 88, price_growth: 4.8, climate_risk: "Low", property_count: 1150 },
    { borough: "Kensington and Chelsea", opportunity_score: 60, demand_score: 55, mobility_score: 92, price_growth: 3.5, climate_risk: "Low", property_count: 1800 },
    { borough: "Newham", opportunity_score: 92, demand_score: 95, mobility_score: 85, price_growth: 15.2, climate_risk: "High", property_count: 1600 },
    { borough: "Brent", opportunity_score: 70, demand_score: 65, mobility_score: 72, price_growth: 6.2, climate_risk: "Medium", property_count: 1300 },
    { borough: "Ealing", opportunity_score: 75, demand_score: 72, mobility_score: 78, price_growth: 8.5, climate_risk: "Low", property_count: 1450 },
    { borough: "Hounslow", opportunity_score: 68, demand_score: 64, mobility_score: 70, price_growth: 5.8, climate_risk: "Medium", property_count: 1100 },
    { borough: "Richmond upon Thames", opportunity_score: 62, demand_score: 58, mobility_score: 65, price_growth: 4.0, climate_risk: "Low", property_count: 1250 },
    { borough: "Merton", opportunity_score: 66, demand_score: 62, mobility_score: 68, price_growth: 5.2, climate_risk: "Low", property_count: 1000 },
    { borough: "Kingston upon Thames", opportunity_score: 64, demand_score: 60, mobility_score: 62, price_growth: 4.5, climate_risk: "Low", property_count: 950 },
    { borough: "Sutton", opportunity_score: 58, demand_score: 55, mobility_score: 58, price_growth: 3.8, climate_risk: "Low", property_count: 900 },
    { borough: "Croydon", opportunity_score: 72, demand_score: 70, mobility_score: 75, price_growth: 7.2, climate_risk: "Medium", property_count: 1700 },
    { borough: "Bromley", opportunity_score: 60, demand_score: 58, mobility_score: 60, price_growth: 4.2, climate_risk: "Low", property_count: 1550 },
    { borough: "Lewisham", opportunity_score: 84, demand_score: 80, mobility_score: 78, price_growth: 11.2, climate_risk: "Medium", property_count: 1250 },
    { borough: "Bexley", opportunity_score: 65, demand_score: 62, mobility_score: 60, price_growth: 5.5, climate_risk: "Low", property_count: 1100 },
    { borough: "Havering", opportunity_score: 68, demand_score: 65, mobility_score: 62, price_growth: 6.0, climate_risk: "Low", property_count: 1150 },
    { borough: "Barking and Dagenham", opportunity_score: 90, demand_score: 92, mobility_score: 75, price_growth: 14.5, climate_risk: "High", property_count: 1050 },
    { borough: "Redbridge", opportunity_score: 74, demand_score: 72, mobility_score: 70, price_growth: 8.0, climate_risk: "Medium", property_count: 1350 },
    { borough: "Waltham Forest", opportunity_score: 86, demand_score: 84, mobility_score: 72, price_growth: 12.8, climate_risk: "Medium", property_count: 1100 },
    { borough: "Haringey", opportunity_score: 80, demand_score: 78, mobility_score: 75, price_growth: 10.5, climate_risk: "Medium", property_count: 1150 },
    { borough: "Enfield", opportunity_score: 70, demand_score: 68, mobility_score: 65, price_growth: 7.0, climate_risk: "Medium", property_count: 1450 },
    { borough: "Barnet", opportunity_score: 68, demand_score: 65, mobility_score: 72, price_growth: 5.8, climate_risk: "Low", property_count: 1900 },
    { borough: "Harrow", opportunity_score: 64, demand_score: 62, mobility_score: 68, price_growth: 4.5, climate_risk: "Low", property_count: 1200 },
    { borough: "Hillingdon", opportunity_score: 66, demand_score: 64, mobility_score: 75, price_growth: 5.2, climate_risk: "Medium", property_count: 1350 },
    { borough: "City of London", opportunity_score: 70, demand_score: 65, mobility_score: 98, price_growth: 6.5, climate_risk: "Low", property_count: 500 }
  ];

  // API Routes
  app.get("/api/boroughs", (req, res) => {
    res.json(boroughs);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
