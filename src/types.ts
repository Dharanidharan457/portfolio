/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: 'ai_data' | 'electrical' | 'hybrid';
  period: string;
  tags: string[];
  image: string;
  summary: string;
  challenge: string;
  pipelineOrHardware: string[];
  solution: string;
  impactMetrics: { label: string; value: string }[];
  technicalDetails?: string;
  codeOrCircuitSnippet?: string;
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  period: string;
  category: 'ai_data' | 'electrical' | 'hybrid';
  description: string[];
  skillsGained: string[];
  highlights?: string;
}

export interface FreelanceService {
  id: string;
  title: string;
  category: 'ai_data' | 'electrical' | 'hybrid';
  iconName: string;
  description: string;
  deliverables: string[];
  estimatedDays: number;
  basePrice: number;
  complexityLevels: { name: string; multiplier: number }[];
}
