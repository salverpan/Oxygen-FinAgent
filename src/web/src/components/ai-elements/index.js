import AiReasoning from './AiReasoning.vue'
import AiChainOfThought from './AiChainOfThought.vue'
import AiSources from './AiSources.vue'
import AiCitationCard from './AiCitationCard.vue'
import AiMessageActions from './AiMessageActions.vue'
import AiAskCard from './AiAskCard.vue'

export {
  AiReasoning,
  AiChainOfThought,
  AiSources,
  AiCitationCard,
  AiMessageActions,
  AiAskCard,
}

export function registerAiElements(app) {
  app.component('ai-reasoning', AiReasoning)
  app.component('ai-chain-of-thought', AiChainOfThought)
  app.component('ai-sources', AiSources)
  app.component('ai-citation-card', AiCitationCard)
  app.component('ai-message-actions', AiMessageActions)
  app.component('ai-ask-card', AiAskCard)
}
