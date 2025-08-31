import { motilalOswalScenario } from './motilalOswal';

import type { RealtimeAgent } from '@openai/agents/realtime';

// Map of scenario key -> array of RealtimeAgent objects
export const allAgentSets: Record<string, RealtimeAgent[]> = {
  // simpleHandoff: simpleHandoffScenario,
  // SingleInterface: customerServiceRetailScenario,
  // HelloMentor: helloMentorScenario,
  // RAVIZHotel: ravizHotelScenario,
  // chatSupervisor: chatSupervisorScenario,
  MotilalOswal: motilalOswalScenario,
};

export const defaultAgentSetKey = 'MotilalOswal';
