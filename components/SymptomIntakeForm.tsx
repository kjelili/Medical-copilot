'use client'

import { useState } from 'react'
import { X, Check, AlertCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface SymptomIntakeFormProps {
  onClose?: () => void
  onSubmit?: (data: SymptomFormData) => void
}

export interface SymptomFormData {
  symptom: string
  severity: number
  onset: string
  pattern: 'progressive' | 'stable' | 'improving' | 'fluctuating'
  description: string
  associatedSymptoms: string[]
}

export default function SymptomIntakeForm({ onClose, onSubmit }: SymptomIntakeFormProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<Partial<SymptomFormData>>({
    severity: 5,
    pattern: 'progressive',
  })
  const [confidence, setConfidence] = useState(65)

  const updateFormData = (updates: Partial<SymptomFormData>) => {
    setFormData({ ...formData, ...updates })
    // Simulate confidence calculation based on data completeness
    const newConfidence = calculateConfidence({ ...formData, ...updates })
    setConfidence(newConfidence)
  }

  const calculateConfidence = (data: Partial<SymptomFormData>): number => {
    let score = 0
    if (data.symptom) score += 25
    if (data.severity !== undefined) score += 20
    if (data.onset) score += 20
    if (data.description) score += 20
    if (data.associatedSymptoms && data.associatedSymptoms.length > 0) score += 15
    return Math.min(score, 100)
  }

  const handleSubmit = () => {
    if (formData.symptom && formData.severity && formData.onset && onSubmit) {
      onSubmit(formData as SymptomFormData)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-secondary-200">
          <h2 className="text-2xl font-semibold text-secondary-900">
            Symptom Intake
          </h2>
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-secondary-100 rounded-lg transition-colors touch-friendly"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-secondary-600" />
            </button>
          )}
        </div>

        {/* Progress & Confidence */}
        <div className="px-6 pt-4 pb-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-secondary-700">
              Step {step} of 4
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm text-secondary-600">Confidence:</span>
              <span className={`text-sm font-semibold ${
                confidence >= 75 ? 'text-success-600' :
                confidence >= 50 ? 'text-primary-600' :
                'text-accent-600'
              }`}>
                {confidence}%
              </span>
            </div>
          </div>
          <div className="w-full bg-secondary-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(confidence / 100) * 100}%` }}
              className={`h-2 rounded-full ${
                confidence >= 75 ? 'bg-success-500' :
                confidence >= 50 ? 'bg-primary-500' :
                'bg-accent-500'
              }`}
            />
          </div>
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-secondary-900 mb-2">
                    What symptom are you experiencing?
                  </label>
                  <input
                    type="text"
                    value={formData.symptom || ''}
                    onChange={(e) => updateFormData({ symptom: e.target.value })}
                    placeholder="e.g., headache, fatigue, chest pain"
                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent touch-friendly"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-900 mb-2">
                    When did it start?
                  </label>
                  <input
                    type="date"
                    value={formData.onset || ''}
                    onChange={(e) => updateFormData({ onset: e.target.value })}
                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent touch-friendly"
                  />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-secondary-900 mb-2">
                    Severity (0-10)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={formData.severity || 5}
                    onChange={(e) => updateFormData({ severity: parseInt(e.target.value) })}
                    className="w-full h-2 bg-secondary-200 rounded-lg appearance-none cursor-pointer touch-friendly"
                  />
                  <div className="flex justify-between text-xs text-secondary-500 mt-1">
                    <span>Mild (0)</span>
                    <span className="font-semibold text-primary-600">
                      {formData.severity || 5}
                    </span>
                    <span>Severe (10)</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-900 mb-2">
                    Pattern
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['progressive', 'stable', 'improving', 'fluctuating'] as const).map((pattern) => (
                      <button
                        key={pattern}
                        onClick={() => updateFormData({ pattern })}
                        className={`p-3 rounded-lg border-2 transition-all touch-friendly ${
                          formData.pattern === pattern
                            ? 'border-primary-600 bg-primary-50 text-primary-900'
                            : 'border-secondary-200 hover:border-secondary-300'
                        }`}
                      >
                        {pattern.charAt(0).toUpperCase() + pattern.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-secondary-900 mb-2">
                    Describe the symptom in detail
                  </label>
                  <textarea
                    value={formData.description || ''}
                    onChange={(e) => updateFormData({ description: e.target.value })}
                    placeholder="Provide more details about what you're experiencing..."
                    rows={6}
                    className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none touch-friendly"
                  />
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <p className="text-sm text-secondary-600 mb-4">
                    Review your information before submitting:
                  </p>
                  <div className="space-y-3 p-4 bg-secondary-50 rounded-lg">
                    <div>
                      <span className="text-sm font-medium text-secondary-700">Symptom:</span>
                      <span className="ml-2 text-sm text-secondary-900">{formData.symptom}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-secondary-700">Onset:</span>
                      <span className="ml-2 text-sm text-secondary-900">{formData.onset}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-secondary-700">Severity:</span>
                      <span className="ml-2 text-sm text-secondary-900">{formData.severity}/10</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-secondary-700">Pattern:</span>
                      <span className="ml-2 text-sm text-secondary-900">
                        {formData.pattern ? formData.pattern.charAt(0).toUpperCase() + formData.pattern.slice(1) : 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
                {confidence < 75 && (
                  <div className="flex items-start gap-3 p-4 bg-accent-50 border border-accent-200 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-accent-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-accent-900">
                      <p className="font-medium mb-1">Confidence is {confidence}%</p>
                      <p>Consider adding more details to improve the accuracy of your assessment.</p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between p-6 border-t border-secondary-200">
          <button
            onClick={() => step > 1 && setStep(step - 1)}
            disabled={step === 1}
            className="btn btn-secondary touch-friendly disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Back
          </button>
          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="btn btn-primary touch-friendly inline-flex items-center"
            >
              Next
              <Check className="ml-2 w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={confidence < 50}
              className="btn btn-primary touch-friendly inline-flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit
              <Check className="ml-2 w-4 h-4" />
            </button>
          )}
        </div>
      </motion.div>
    </div>
  )
}
