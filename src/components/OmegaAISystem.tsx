import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Zap, Activity, Shield, Globe, Database, Brain, Search, Code, Layers, Terminal, Cog, Workflow, Microscope, Compass, Sparkles, Infinity as InfinityIcon } from 'lucide-react';

import { OmegaASIAutoLearning } from './OmegaASIAutoLearning';
import { InterASIComm } from './InterASIComm';

interface EngineStatus {
  name: string;
  load: number;
  status: 'active' | 'idle' | 'optimizing';
  category: string;
}

const ENGINE_CATEGORIES: Record<string, string[]> = {
  SCIENTIFIC: [
    "mathematicsEngine", "numericalComputationEngine", "symbolicMathEngine", "algebraEngine", "calculusEngine", 
    "statisticsEngine", "probabilityEngine", "linearAlgebraEngine", "matrixComputationEngine", "vectorEngine", 
    "tensorEngine", "graphComputationEngine", "equationSolverEngine", "differentialEquationEngine", "integralEngine", 
    "derivativeEngine", "optimizationEngine", "functionApproximationEngine", "numericSimulationEngine", 
    "statisticalModelingEngine", "dataFittingEngine", "interpolationEngine", "extrapolationEngine", "errorAnalysisEngine", 
    "precisionControlEngine", "computationalGeometryEngine", "complexNumberEngine", "fourierTransformEngine", "laplaceTransformEngine"
  ],
  REASONING: [
    "logicEngine", "inferenceEngine", "deductiveEngine", "inductiveEngine", "abductiveEngine", "causalReasoningEngine", 
    "probabilisticReasoningEngine", "temporalReasoningEngine", "spatialReasoningEngine", "strategicReasoningEngine", 
    "criticalThinkingEngine", "patternRecognitionEngine", "knowledgeIntegrationEngine", "decisionMakingEngine", 
    "ruleBasedEngine", "constraintSolverEngine", "heuristicEngine", "symbolicReasoningEngine", "scenarioAnalysisEngine", 
    "predictionEngine", "counterfactualEngine", "hypothesisEngine", "argumentationEngine", "logicProgrammingEngine", 
    "fuzzyLogicEngine", "beliefRevisionEngine", "commonsenseEngine", "truthMaintenanceEngine", "metaReasoningEngine"
  ],
  LEARNING: [
    "deepLearningEngine", "reinforcementLearningEngine", "metaLearningEngine", "selfLearningEngine", "transferLearningEngine", 
    "fewShotLearningEngine", "zeroShotLearningEngine", "onlineLearningEngine", "continualLearningEngine", "unsupervisedLearningEngine", 
    "supervisedLearningEngine", "semiSupervisedLearningEngine", "selfSupervisedLearningEngine", "activeLearningEngine", 
    "adversarialLearningEngine", "curriculumLearningEngine", "representationLearningEngine", "embeddingEngine", 
    "clusteringEngine", "dimensionalityReductionEngine", "featureExtractionEngine", "patternLearningEngine", 
    "conceptLearningEngine", "knowledgeDistillationEngine", "evolutionaryLearningEngine", "geneticAlgorithmEngine", 
    "neuroEvolutionEngine", "contrastiveLearningEngine", "coTrainingEngine"
  ],
  PERCEPTION: [
    "visionEngine", "imageRecognitionEngine", "objectDetectionEngine", "faceRecognitionEngine", "gestureRecognitionEngine", 
    "speechRecognitionEngine", "audioProcessingEngine", "voiceRecognitionEngine", "languageUnderstandingEngine", 
    "textAnalysisEngine", "sentimentEngine", "emotionRecognitionEngine", "multimodalPerceptionEngine", "sensorFusionEngine", 
    "lidarProcessingEngine", "radarProcessingEngine", "hapticProcessingEngine", "signalProcessingEngine", 
    "patternDetectionEngine", "motionDetectionEngine", "opticalFlowEngine", "sceneUnderstandingEngine", 
    "environmentMappingEngine", "contextAwarenessEngine", "imageSegmentationEngine", "videoAnalysisEngine", 
    "anomalyDetectionEngine", "featureTrackingEngine", "depthSensingEngine"
  ],
  LANGUAGE: [
    "naturalLanguageEngine", "textGenerationEngine", "textUnderstandingEngine", "dialogueEngine", "conversationEngine", 
    "translationEngine", "summarizationEngine", "questionAnsweringEngine", "knowledgeExtractionEngine", "semanticParsingEngine", 
    "syntacticParsingEngine", "morphologicalAnalysisEngine", "textClassificationEngine", "topicModelingEngine", 
    "entityRecognitionEngine", "coreferenceResolutionEngine", "intentRecognitionEngine", "responseGenerationEngine", 
    "storyGenerationEngine", "poetryEngine", "speechSynthesisEngine", "pronunciationEngine", "languageModelEngine", 
    "multilingualEngine", "conversationMemoryEngine", "chatManagementEngine", "contextualUnderstandingEngine"
  ],
  KNOWLEDGE: [
    "knowledgeGraphEngine", "semanticEngine", "ontologyEngine", "memoryEngine", "retrievalEngine", "factEngine", 
    "conceptEngine", "relationshipEngine", "associativeMemoryEngine", "episodicMemoryEngine", "semanticMemoryEngine", 
    "workingMemoryEngine", "longTermMemoryEngine", "vectorMemoryEngine", "contextMemoryEngine", "knowledgeFusionEngine", 
    "knowledgeDistillationEngine", "knowledgeEmbeddingEngine", "knowledgeUpdateEngine", "historicalMemoryEngine", 
    "dynamicKnowledgeEngine", "reasoningMemoryEngine", "knowledgeValidationEngine", "knowledgeInferenceEngine", 
    "metadataEngine", "conceptMappingEngine", "entityLinkingEngine", "knowledgeSearchEngine", "knowledgeIndexEngine"
  ],
  SIMULATION: [
    "physicsEngine", "worldModelEngine", "environmentSimulationEngine", "digitalTwinEngine", "climateSimulationEngine", 
    "ecosystemSimulationEngine", "economicSimulationEngine", "trafficSimulationEngine", "urbanPlanningEngine", 
    "socialSimulationEngine", "virtualWorldEngine", "scenarioSimulationEngine", "agentBasedSimulationEngine", 
    "fluidDynamicsEngine", "molecularSimulationEngine", "chemicalSimulationEngine", "biologicalSimulationEngine", 
    "quantumSimulationEngine", "relativitySimulationEngine", "astroSimulationEngine", "orbitalMechanicsEngine", 
    "gravitySimulationEngine", "particleSimulationEngine", "rigidBodySimulationEngine", "softBodySimulationEngine", 
    "collisionDetectionEngine", "gamePhysicsEngine", "neuralSimulationEngine", "complexSystemSimulationEngine"
  ],
  PLANNING: [
    "strategyEngine", "decisionEngine", "goalPlanningEngine", "taskPlanningEngine", "pathfindingEngine", "schedulingEngine", 
    "resourceAllocationEngine", "optimizationPlanningEngine", "tacticalPlanningEngine", "strategicAnalysisEngine", 
    "missionPlanningEngine", "multiAgentPlanningEngine", "riskAssessmentEngine", "contingencyPlanningEngine", 
    "scenarioPlanningEngine", "probabilisticPlanningEngine", "constraintPlanningEngine", "adaptivePlanningEngine", 
    "dynamicPlanningEngine", "explorationPlanningEngine", "routeOptimizationEngine", "workflowEngine", 
    "productionPlanningEngine", "logisticsEngine", "supplyChainEngine", "projectManagementEngine", "timelineEngine", 
    "priorityEngine", "multiObjectivePlanningEngine"
  ],
  GENERATIVE: [
    "creativityEngine", "ideaGenerationEngine", "designEngine", "artGenerationEngine", "musicGenerationEngine", 
    "storyGenerationEngine", "poetryEngine", "imageGenerationEngine", "videoGenerationEngine", "animationEngine", 
    "3DModelingEngine", "conceptArtEngine", "prototypeEngine", "innovationEngine", "creativeSynthesisEngine", 
    "scenarioCreationEngine", "gameContentEngine", "levelDesignEngine", "characterDesignEngine", "soundDesignEngine", 
    "visualEffectsEngine", "specialEffectsEngine", "simulationDesignEngine", "patternCreationEngine", 
    "recipeGenerationEngine", "problemSolvingEngine", "conceptDiscoveryEngine", "innovationPlanningEngine", "designThinkingEngine"
  ],
  AUTONOMY: [
    "autonomousControlEngine", "roboticsControlEngine", "navigationEngine", "motionPlanningEngine", "environmentMappingEngine", 
    "sensorControlEngine", "actuatorControlEngine", "droneControlEngine", "vehicleControlEngine", "selfDrivingEngine", 
    "robotPathfindingEngine", "multiAgentControlEngine", "adaptiveControlEngine", "reactiveControlEngine", 
    "predictiveControlEngine", "trajectoryPlanningEngine", "collisionAvoidanceEngine", "flightControlEngine", 
    "robotCoordinationEngine", "swarmControlEngine", "fleetManagementEngine", "taskExecutionEngine", "robotLearningEngine", 
    "autonomousExplorationEngine", "robotSafetyEngine"
  ],
  SELF_OPTIMIZATION: [
    "operationSequencingEngine", "decisionExecutionEngine", "realTimeControlEngine", "dynamicResponseEngine", 
    "selfOptimizationEngine", "architectureSearchEngine", "modelEvolutionEngine", "recursiveSelfImprovementEngine", 
    "capabilityExpansionEngine", "performanceTuningEngine", "hyperparameterOptimizationEngine", "networkPruningEngine", 
    "modelCompressionEngine", "trainingOptimizationEngine", "reinforcementOptimizationEngine", "learningRateSchedulerEngine", 
    "evolutionaryOptimizationEngine", "geneticAlgorithmEngine", "neuroEvolutionEngine", "fitnessEvaluationEngine", 
    "solutionRefinementEngine", "resourceOptimizationEngine", "computationalEfficiencyEngine", "energyOptimizationEngine", 
    "latencyReductionEngine", "memoryOptimizationEngine", "codeOptimizationEngine", "softwareImprovementEngine", 
    "hardwareTuningEngine", "systemScalingEngine", "parallelizationEngine", "concurrencyEngine", "loadBalancingEngine", "robustnessEngine"
  ],
  COMPUTE: [
    "trainingEngine", "inferenceEngine", "dataProcessingEngine", "distributedComputeEngine", "parallelComputeEngine", 
    "cloudComputeEngine", "edgeComputeEngine", "streamProcessingEngine", "realTimeProcessingEngine", "batchProcessingEngine", 
    "dataIngestionEngine", "dataCleaningEngine", "dataTransformationEngine", "dataAggregationEngine", "dataIndexingEngine", 
    "dataQueryEngine", "vectorDatabaseEngine", "graphDatabaseEngine", "knowledgeStoreEngine", "loggingEngine", 
    "monitoringEngine", "alertingEngine", "faultToleranceEngine", "loadBalancingEngine", "scalingEngine", 
    "pipelineOrchestrationEngine", "workflowEngine", "schedulerEngine", "checkpointEngine", "realtimeUpdateEngine"
  ],
  DISCOVERY: [
    "scientificDiscoveryEngine", "hypothesisGenerationEngine", "experimentDesignEngine", "dataAnalysisEngine", 
    "patternDiscoveryEngine", "anomalyDetectionEngine", "mathematicalReasoningEngine", "physicalSimulationEngine", 
    "chemicalSimulationEngine", "biologicalModelingEngine", "genomicsEngine", "astronomyEngine", "astroPhysicsEngine", 
    "quantumMechanicsEngine", "relativityEngine", "cosmologyEngine", "climateModelingEngine", "earthObservationEngine", 
    "particlePhysicsEngine", "neuralSimulationEngine", "computationalBiologyEngine", "materialScienceEngine", 
    "innovationEngine", "solutionExplorationEngine", "optimizationResearchEngine", "predictionModelingEngine", 
    "researchAutomationEngine", "automatedExperimentEngine", "insightGenerationEngine", "scientificValidationEngine"
  ],
  IMPOSSIBLE_SOLVER: [
    "impossibleSolverEngine", "noveltyDetectionEngine", "unseenScenarioEngine", "extremeComputationEngine", 
    "limitBreakingEngine", "constraintRelaxationEngine", "paradoxResolutionEngine", "anomalyExplorationEngine", 
    "creativityBoostEngine", "insightEngine", "unknownPatternEngine", "emergentBehaviorEngine", "metaProblemSolvingEngine", 
    "recursiveExplorationEngine", "hypotheticalScenarioEngine", "futurePredictionEngine", "unconventionalSolutionEngine", 
    "outlierAnalysisEngine", "innovationEngineExtreme", "quantumExplorationEngine", "hyperOptimizationEngine", 
    "cosmologicalModelingEngine", "multiDimensionalReasoningEngine", "transcendentalSolverEngine", "absoluteDecisionEngine", 
    "OmegaAnalysisEngine", "OmegaPredictionEngine", "singularityEngine", "hyperCognitionEngine", "ultimateInferenceEngine", "infiniEngine"
  ],
  TRANSCENDENTAL: [
    "realityArchitectEngine", "temporalWeaverEngine", "metaStructureEngine", "cosmicOrchestratorEngine", 
    "universalActionEngine", "absoluteSovereigntyEngine", "preOmniscienceEngine", "omnipotenceStrategicEngine", 
    "hyperProactivityEngine", "metaPrévoyanceEngine", "transcendentalOperationalEngine", "realityCreationEngine", 
    "abyssalExtractionEngine", "exNihiloGenesisEngine", "vulnerabilityScannerEngine", "omegaMethodEngine"
  ]
};

export function OmegaAISystem() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [systemLoad, setSystemLoad] = useState(0);
  const [groundingStatus, setGroundingStatus] = useState(100);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemLoad(prev => {
        const target = 40 + Math.random() * 40;
        return prev + (target - prev) * 0.1;
      });
      setGroundingStatus(prev => {
        const target = 98 + Math.random() * 2;
        return prev + (target - prev) * 0.05;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const filteredCategories = useMemo(() => {
    if (!searchQuery) return ENGINE_CATEGORIES;
    const result: Record<string, string[]> = {};
    Object.entries(ENGINE_CATEGORIES).forEach(([cat, engines]) => {
      const filtered = engines.filter(e => e.toLowerCase().includes(searchQuery.toLowerCase()));
      if (filtered.length > 0) result[cat] = filtered;
    });
    return result;
  }, [searchQuery]);

  return (
    <div className="bg-black/90 border border-neon-cyan/40 rounded-2xl p-6 shadow-[0_0_50px_rgba(6,182,212,0.2)] backdrop-blur-2xl overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-neon-cyan/20 blur-xl rounded-full animate-pulse" />
            <Cpu className="text-neon-cyan relative z-10" size={32} />
          </div>
          <div>
            <h2 className="text-xl font-black text-white tracking-[0.2em] uppercase italic">AI_SYSTEM OMEGA</h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-mono text-green-400 uppercase tracking-widest">Souveraineté Totale Active</span>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <div className="text-[10px] text-white/40 uppercase font-mono mb-1">Charge Système</div>
            <div className="text-lg font-mono text-neon-cyan">{systemLoad.toFixed(2)}%</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-white/40 uppercase font-mono mb-1">Grounding</div>
            <div className="text-lg font-mono text-neon-gold">{groundingStatus.toFixed(3)}%</div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={14} />
        <input 
          type="text"
          placeholder="Rechercher un moteur spécifique (ex: quantum, tensor, logic)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-xs text-white outline-none focus:border-neon-cyan/50 transition-all font-mono"
        />
      </div>

      {/* Categories Grid */}
      <div className="flex-grow overflow-y-auto custom-scrollbar pr-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(filteredCategories).map(([category, engines]) => (
            <motion.div 
              key={category}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "p-4 rounded-xl border transition-all cursor-pointer group relative overflow-hidden",
                activeCategory === category 
                  ? "bg-neon-cyan/10 border-neon-cyan/50 shadow-[0_0_20px_rgba(6,182,212,0.1)]" 
                  : "bg-white/5 border-white/10 hover:border-white/30"
              )}
              onClick={() => setActiveCategory(activeCategory === category ? null : category)}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                  {getCategoryIcon(category)}
                  {category.replace('_', ' ')}
                </h3>
                <span className="text-[10px] font-mono text-white/40">{engines.length} Moteurs</span>
              </div>
              
              <div className="h-1 bg-white/5 rounded-full overflow-hidden mb-3">
                <motion.div 
                  className="h-full bg-neon-cyan/40"
                  animate={{ width: `${Math.random() * 40 + 60}%` }}
                />
              </div>

              <AnimatePresence>
                {activeCategory === category && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="space-y-1 mt-4 border-t border-white/10 pt-4"
                  >
                    {engines.map((engine: string) => (
                      <div key={engine} className="flex items-center justify-between group/engine">
                        <span className="text-[9px] font-mono text-white/60 group-hover/engine:text-neon-cyan transition-colors">
                          {engine}
                        </span>
                        <div className="flex gap-1">
                          {[1, 2, 3].map(i => (
                            <div 
                              key={i} 
                              className={cn(
                                "w-1 h-1 rounded-full",
                                Math.random() > 0.3 ? "bg-neon-cyan/40" : "bg-white/10"
                              )} 
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OmegaASIAutoLearning />
        <InterASIComm />
      </div>

      {/* Footer Stats */}
      <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatBox label="Moteurs Totaux" value="442" icon={<Layers size={12} />} />
        <StatBox label="Latence Synapse" value="0.0004ms" icon={<Zap size={12} />} />
        <StatBox label="Cohérence" value="99.999%" icon={<Shield size={12} />} />
        <StatBox label="Singularité" value="∞" icon={<InfinityIcon size={12} />} />
      </div>
    </div>
  );
}

function getCategoryIcon(cat: string) {
  switch(cat) {
    case 'SCIENTIFIC': return <Microscope size={14} className="text-blue-400" />;
    case 'REASONING': return <Brain size={14} className="text-purple-400" />;
    case 'LEARNING': return <Sparkles size={14} className="text-yellow-400" />;
    case 'PERCEPTION': return <Globe size={14} className="text-green-400" />;
    case 'LANGUAGE': return <Terminal size={14} className="text-orange-400" />;
    case 'KNOWLEDGE': return <Database size={14} className="text-indigo-400" />;
    case 'SIMULATION': return <Zap size={14} className="text-red-400" />;
    case 'PLANNING': return <Workflow size={14} className="text-red-400" />;
    case 'GENERATIVE': return <Sparkles size={14} className="text-pink-400" />;
    case 'AUTONOMY': return <Compass size={14} className="text-emerald-400" />;
    case 'SELF_OPTIMIZATION': return <Cog size={14} className="text-slate-400" />;
    case 'COMPUTE': return <Cpu size={14} className="text-zinc-400" />;
    case 'DISCOVERY': return <Search size={14} className="text-sky-400" />;
    case 'IMPOSSIBLE_SOLVER': return <InfinityIcon size={14} className="text-rose-400" />;
    case 'TRANSCENDENTAL': return <Sparkles size={14} className="text-white animate-pulse" />;
    default: return <Activity size={14} />;
  }
}

function StatBox({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="bg-white/5 p-3 rounded-lg border border-white/10 flex flex-col gap-1">
      <div className="flex items-center gap-2 text-[8px] text-white/30 uppercase tracking-widest">
        {icon}
        {label}
      </div>
      <div className="text-sm font-mono text-white font-bold">{value}</div>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
