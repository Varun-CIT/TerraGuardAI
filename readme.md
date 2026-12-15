# TerraGuardAI 🌍
### Satellite-Powered Land Subsidence Detection & Geospatial Intelligence System

**TerraGuardAI** is a remote sensing and geospatial intelligence platform designed to investigate potential land subsidence patterns using Sentinel-1 Synthetic Aperture Radar (SAR) interferometry. It combines InSAR-based displacement analysis, geospatial hotspot identification, and an interactive monitoring dashboard to support preliminary screening of land deformation.

The project focuses on the **Delhi-NCR / Gurugram Alluvial Basin**, where groundwater extraction and aquifer depletion are potential drivers of land subsidence.

> **Research Status:** Preliminary prototype. Current results are derived from a single 36-day Sentinel-1 interferometric pair and represent residual Line-of-Sight displacement hotspot candidates. They are not independently validated subsidence measurements, confirmed groundwater-depletion impacts, or operational hazard assessments.

---

## 📌 Project Overview

Land subsidence is the gradual downward movement of the Earth's surface. It can occur due to groundwater extraction, aquifer-system compaction, mining, natural geological processes, and changes in subsurface conditions.

TerraGuardAI explores the use of satellite-based InSAR technology to identify spatial patterns of surface displacement and provide geospatial visualization of potential deformation zones.

The platform aims to bridge remote sensing analysis and interactive geospatial monitoring through a modular software architecture.

## 🎯 Objectives

- Investigate potential land deformation using Sentinel-1 SAR imagery.
- Generate interferometric products for surface displacement analysis.
- Process and visualize Line-of-Sight (LOS) displacement information.
- Identify preliminary residual displacement hotspot candidates.
- Rank candidate regions using displacement and coherence indicators.
- Integrate processed geospatial outputs into a monitoring dashboard.
- Establish a foundation for future multi-temporal subsidence analysis.

## 🛰️ Study Area

**Delhi-NCR / Gurugram Alluvial Basin, India**

| Parameter | Details |
|---|---|
| Study Region | Delhi-NCR / Gurugram |
| Geographic Extent | 28.3°–28.7° N, 76.8°–77.3° E |
| Satellite | Sentinel-1 |
| Observation Dates | 06 January 2025 – 11 February 2025 |
| Temporal Interval | 36 days |
| Measurement | Residual Line-of-Sight displacement |
| Unit | Centimeters |

The selected region provides a geographical context for investigating possible deformation patterns associated with groundwater extraction and subsurface conditions.

## 🧪 InSAR Processing Methodology

The project follows an interferometric SAR processing workflow to derive displacement-related geospatial information.

### Processing Workflow

1. Sentinel-1 SAR data acquisition
2. SAR preprocessing and preparation
3. Image co-registration
4. Interferogram generation
5. Interferometric filtering
6. Coherence estimation
7. Phase unwrapping using SNAPHU
8. LOS displacement estimation
9. Geocoding of displacement products
10. Residual displacement analysis
11. Hotspot candidate extraction and ranking
12. Geospatial visualization and dashboard integration

### Processing Tools

- ISCE2 — SAR interferometric processing
- SNAPHU — Phase unwrapping
- Python — Data processing and analysis
- FastAPI — Backend API
- React and Vite — Frontend dashboard

## 📊 Preliminary Results

The current processing workflow produced a set of preliminary residual LOS hotspot candidates.

| Metric | Current Result |
|---|---|
| Observation Pair | 06 Jan 2025 – 11 Feb 2025 |
| Temporal Interval | 36 days |
| Preliminary Hotspot Candidates | 273 |
| Mean Residual LOS | Centimeters |
| Peak Absolute LOS | Centimeters |
| Coherence Indicator | Mean coherence per candidate |
| Result Status | Preliminary |

Hotspot candidates are ranked using indicators including:

- Number of pixels in a candidate cluster
- Mean residual LOS displacement
- Peak absolute LOS displacement
- Mean coherence
- Geographic coordinates

### Example Candidate

| Parameter | Value |
|---|---|
| Cluster ID | 8707 |
| Pixels | 35,740 |
| Mean Residual LOS | 0.652 cm |
| Peak Absolute LOS | 4.799 cm |
| Mean Coherence | 0.766 |
| Latitude | 28.65655° |
| Longitude | 77.23758° |

These values describe a preliminary processing candidate and should not be interpreted as a confirmed subsidence hotspot.

## 🖥️ TerraGuardAI Dashboard

The frontend prototype provides a geospatial intelligence interface for presenting processed information and exploring monitoring concepts.

### Dashboard Modules

- **Overview Dashboard** — Project-level summary and monitoring indicators
- **Monitoring Map** — Geospatial visualization interface
- **AI Screening Panel** — Preliminary screening interface
- **Temporal Analytics** — Displacement trend visualization interface
- **Data Sources** — Dataset and processing information
- **Reports** — Reporting and export interface
- **Activity Log** — Processing and monitoring activity interface

> Some dashboard components may contain illustrative demo data. Synthetic UI metrics and demo visualizations are not measured InSAR results. Processed Sentinel-1 results should be interpreted separately from prototype dashboard elements.

## 🏗️ System Architecture

```text
Sentinel-1 SAR Data
        |
        v
SAR Processing Pipeline
(ISCE2 + SNAPHU)
        |
        v
Interferogram & Coherence
        |
        v
Phase Unwrapping
        |
        v
LOS Displacement & Geocoding
        |
        v
Residual Displacement Analysis
        |
        v
Hotspot Candidate Extraction
        |
        v
Processed CSV / Geospatial Outputs
        |
        v
FastAPI Backend
        |
        v
React + Vite Dashboard
        |
        v
Geospatial Intelligence Interface
```

## 🛠️ Technology Stack

### Remote Sensing & Data Processing
- Sentinel-1 SAR
- InSAR
- ISCE2
- SNAPHU
- Python
- CSV-based processed outputs

### Backend
- Python
- FastAPI
- REST API

### Frontend
- React
- TypeScript
- Vite
- HTML
- CSS
- JavaScript

### Development Tools
- Visual Studio Code
- Git
- GitHub

## 📁 Project Structure

```text
TerraGuardAI/
│
├── backend/
│   └── terragaurdai_ranked_residual_hotspots.csv
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   │   ├── activity/
│   │   │   ├── ai/
│   │   │   ├── brand/
│   │   │   ├── charts/
│   │   │   ├── dashboard/
│   │   │   ├── layout/
│   │   │   ├── map/
│   │   │   └── ui/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── package.json
│   └── vite.config.ts
│
├── datasets/
├── docs/
├── reports/
└── README.md
```

## 🚀 Running the Frontend

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Varun-CIT/TerraGuardAI.git
cd TerraGuardAI
```

Navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite, typically:

```text
http://localhost:5173
```

## 🔬 Scientific Limitations

The current implementation is a preliminary research prototype.

- The analysis uses a single Sentinel-1 image pair with a 36-day interval.
- LOS displacement does not directly provide complete three-dimensional ground movement.
- Residual displacement candidates are not automatically confirmed subsidence measurements.
- Groundwater depletion causality has not yet been independently established.
- A single image pair cannot establish long-term deformation trends.
- Atmospheric effects, decorrelation, processing errors, and other sources of uncertainty may influence InSAR measurements.
- Preliminary hotspot candidates require further validation against independent geospatial or ground-based observations.
- The current dashboard is a prototype and is not an operational early-warning system.

## 🔭 Future Scope

- Multi-temporal Sentinel-1 InSAR analysis
- Persistent Scatterer and Small Baseline Subset approaches
- Groundwater-level data integration
- Correlation analysis between aquifer depletion and surface deformation
- Time-series displacement monitoring
- Improved uncertainty and confidence estimation
- GIS layers and interactive hotspot exploration
- Integration with external geospatial datasets
- Validated subsidence classification and risk assessment
- Automated report generation and monitoring workflows

## 👨‍💻 Project

**TerraGuardAI — Satellite-Powered Land Subsidence Detection & Geospatial Intelligence System**

Remote Sensing & GIS Research Project

GitHub: https://github.com/Varun-CIT/TerraGuardAI

---

*TerraGuardAI is a research prototype intended for geospatial analysis and preliminary screening. Its current outputs should not be used as confirmed land subsidence measurements or operational hazard information.*