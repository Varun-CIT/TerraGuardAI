import { useEffect, useState } from "react";
import {
  AlertTriangle,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  TrendingDown,
  Play,
  RefreshCw,
} from "lucide-react";

import type { Region, AiScreeningResult } from "../../types";
import { terraGuardApi } from "../../services/api";

export default function AiScreeningPanel({
  region,
}: {
  region: Region;
}) {
  const [result, setResult] = useState<AiScreeningResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const runAnalysis = async () => {
    setLoading(true);
    setError(null);
    setAnalysisComplete(false);

    try {
      const data = await terraGuardApi.getAiScreening(region.id);
      setResult(data);
      setAnalysisComplete(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to run AI screening analysis."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError(null);
    setResult(null);
    setAnalysisComplete(false);

    terraGuardApi
      .getAiScreening(region.id)
      .then((data) => {
        if (active) {
          setResult(data);
        }
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load AI screening results."
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [region.id]);

  const anomaly = result?.classification === "anomaly";
  const elevated = result?.classification === "elevated";

  const statusLabel = anomaly
    ? "Anomalous movement pattern"
    : elevated
      ? "Elevated movement pattern"
      : "Typical movement pattern";

  return (
    <div className="ai-panel-content">
      <div className="ai-title">
        <div className="ai-glyph">
          <BrainCircuit size={20} />
        </div>

        <div>
          <span>AI-ASSISTED SCREENING</span>
          <h2>Anomaly Intelligence</h2>
        </div>

        <i className="pulse" />
      </div>

      {/* Run AI Analysis Button */}
      <button
        className="ai-run-button"
        onClick={runAnalysis}
        disabled={loading}
      >
        {loading ? (
          <>
            <RefreshCw size={16} className="ai-spin" />
            Running AI Analysis...
          </>
        ) : (
          <>
            <Play size={16} />
            Run AI Analysis
          </>
        )}
      </button>

      {/* Loading State */}
      {loading && (
        <div className="ai-loading">
          <BrainCircuit size={18} className="ai-spin" />
          <span>
            Processing deformation features through Isolation Forest...
          </span>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="ai-error">
          <AlertTriangle size={16} />
          <span>{error}</span>
        </div>
      )}

      {/* Analysis Complete Feedback */}
      {analysisComplete && !loading && (
        <div className="ai-success">
          <CheckCircle2 size={16} />
          <span>AI analysis completed successfully.</span>
        </div>
      )}

      {/* Screening Results */}
      {!loading && !error && result && (
        <>
          <div className="screening-score">
            <div
              className="score-ring"
              style={
                {
                  "--score": `${result.anomalyScore}`,
                } as React.CSSProperties
              }
            >
              <svg viewBox="0 0 42 42" aria-hidden="true">
                <defs>
                  <linearGradient
                    id="confidenceGradient"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0" stopColor="#5eeac0" />
                    <stop offset=".55" stopColor="#10b981" />
                    <stop offset="1" stopColor="#0d8c72" />
                  </linearGradient>
                </defs>

                <circle cx="21" cy="21" r="16" />

                <circle
                  className="score-progress"
                  cx="21"
                  cy="21"
                  r="16"
                  pathLength="100"
                />
              </svg>

              <div className="score-value">
                <strong>{Math.round(result.anomalyScore)}</strong>
                <small>%</small>
              </div>
            </div>

            <div>
              <span>RELATIVE ANOMALY SCORE</span>

              <h3>{statusLabel}</h3>

              <p>
                {result.model} · {result.modelPrediction}
              </p>
            </div>
          </div>

          <div className="insight-list">
            <div>
              <TrendingDown className="signal red" size={14} />

              <span>
                <strong>
                  {Math.abs(result.features.deformationRate) >= 10
                    ? "High deformation velocity detected"
                    : "Deformation velocity screened"}
                </strong>

                <small>
                  {result.regionName} ·{" "}
                  {result.features.deformationRate.toFixed(1)} mm/yr
                </small>
              </span>

              <b>{anomaly ? "FLAGGED" : elevated ? "REVIEW" : "TRACKED"}</b>
            </div>

            <div>
              <AlertTriangle className="signal amber" size={14} />

              <span>
                <strong>ML anomaly classification</strong>

                <small>
                  {result.classification.toUpperCase()} · Acceleration:{" "}
                  {result.features.acceleration.toFixed(1)} mm/yr²
                </small>
              </span>

              <ChevronRight size={14} />
            </div>

            <div>
              <CheckCircle2 className="signal green" size={14} />

              <span>
                <strong>Coherence feature analyzed</strong>

                <small>
                  Input coherence: {result.features.coherence.toFixed(2)}
                </small>
              </span>

              <ChevronRight size={14} />
            </div>
          </div>

          <div className="ai-insights">
            <span>MODEL INSIGHTS</span>

            {result.insights.map((insight, index) => (
              <p key={index}>
                <Sparkles size={12} />
                {insight}
              </p>
            ))}
          </div>

          <div className="disclaimer">
            <Sparkles size={11} />
            {result.interpretation}
          </div>
        </>
      )}
    </div>
  );
}