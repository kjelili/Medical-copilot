'use client'

import { Download, FileText, AlertCircle, CheckCircle2, XCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import type { ClinicalBrief, DifferentialDiagnosis } from '@/types/health'

interface ClinicalBriefViewerProps {
  brief: ClinicalBrief
}

export default function ClinicalBriefViewer({ brief }: ClinicalBriefViewerProps) {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 75) return 'text-success-600 bg-success-50'
    if (confidence >= 50) return 'text-primary-600 bg-primary-50'
    return 'text-accent-600 bg-accent-50'
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold text-secondary-900 mb-2">
              Clinical Brief
            </h1>
            <p className="text-sm text-secondary-600">
              Generated on {new Date(brief.generated_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
          <button className="btn btn-outline touch-friendly inline-flex items-center">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </button>
        </div>

        {/* Confidence Indicator */}
        <div className={`inline-flex items-center px-4 py-2 rounded-lg ${getConfidenceColor(brief.confidence_score)}`}>
          <CheckCircle2 className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">
            Overall Confidence: {Math.round(brief.confidence_score)}%
          </span>
        </div>
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="card"
      >
        <h2 className="text-xl font-semibold text-secondary-900 mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary-600" />
          Summary
        </h2>
        <p className="text-secondary-700 leading-relaxed whitespace-pre-wrap">
          {brief.summary}
        </p>
      </motion.div>

      {/* Differential Diagnosis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="card"
      >
        <h2 className="text-xl font-semibold text-secondary-900 mb-4">
          Differential Diagnosis
        </h2>
        <div className="space-y-6">
          {brief.differential_diagnosis.map((ddx, index) => (
            <div
              key={index}
              className="p-4 bg-secondary-50 rounded-lg border border-secondary-200"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-secondary-900">
                  {ddx.diagnosis}
                </h3>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  ddx.confidence >= 70 ? 'bg-primary-100 text-primary-700' :
                  ddx.confidence >= 50 ? 'bg-secondary-100 text-secondary-700' :
                  'bg-accent-100 text-accent-700'
                }`}>
                  {Math.round(ddx.confidence)}% confidence
                </div>
              </div>

              <div className="space-y-4">
                {ddx.why_it_fits.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-success-700 mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Why this fits:
                    </h4>
                    <ul className="space-y-1 ml-6">
                      {ddx.why_it_fits.map((reason, i) => (
                        <li key={i} className="text-sm text-secondary-700 list-disc">
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {ddx.why_it_might_not.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-accent-700 mb-2 flex items-center gap-2">
                      <XCircle className="w-4 h-4" />
                      Why this might not fit:
                    </h4>
                    <ul className="space-y-1 ml-6">
                      {ddx.why_it_might_not.map((reason, i) => (
                        <li key={i} className="text-sm text-secondary-700 list-disc">
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {ddx.disconfirming_data.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-primary-700 mb-2 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      What would disconfirm this:
                    </h4>
                    <ul className="space-y-1 ml-6">
                      {ddx.disconfirming_data.map((data, i) => (
                        <li key={i} className="text-sm text-secondary-700 list-disc">
                          {data}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Negative Findings */}
      {brief.negative_findings.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="card bg-secondary-50"
        >
          <h2 className="text-xl font-semibold text-secondary-900 mb-4">
            Negative Findings
          </h2>
          <ul className="space-y-2">
            {brief.negative_findings.map((finding, index) => (
              <li key={index} className="text-secondary-700 flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                <span>{finding}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Data Gaps */}
      {brief.data_gaps.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="card bg-accent-50 border-accent-200"
        >
          <h2 className="text-xl font-semibold text-secondary-900 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-accent-600" />
            Data Gaps
          </h2>
          <p className="text-sm text-secondary-700 mb-3">
            The following information would improve the assessment:
          </p>
          <ul className="space-y-2">
            {brief.data_gaps.map((gap, index) => (
              <li key={index} className="text-secondary-700 flex items-start gap-2">
                <span className="text-accent-600 mt-1">•</span>
                <span>{gap}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Suggested Next Decision */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="card bg-primary-50 border-primary-200"
      >
        <h2 className="text-xl font-semibold text-secondary-900 mb-4">
          Suggested Next Decision
        </h2>
        <p className="text-secondary-900 leading-relaxed">
          {brief.suggested_next_decision}
        </p>
      </motion.div>
    </div>
  )
}
