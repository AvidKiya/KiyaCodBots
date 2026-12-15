import type { ArticleBody } from "../body";
import { AgenticAIDefinition } from "./agentic-ai-definition";
import { AIAgentProductivity } from "./ai-agent-productivity";
import { AIAgentTutorial } from "./ai-agent-tutorial";
import { AIAgentWorkflows } from "./ai-agent-workflows";
import { AIAgentsExamples } from "./ai-agents-examples";
import { AIAgentsForContentCreation } from "./ai-agents-for-content-creation";
import { AIAgentsVsAgenticAI } from "./ai-agents-vs-agentic-ai";
import { AITeammatesVsAIChatbots } from "./ai-teammates-vs-ai-chatbots";
import { AIWorkspaceVsChat } from "./ai-workspace-vs-chat";
import { FixAgentErrors } from "./fix-agent-errors";
import { ImportGrokBotAgents } from "./import-grok-bot-agents";
import { ImportHermesAgents } from "./import-hermes-agents";
import { InstallKiyaHubVPS } from "./install-kiyahub-vps";
import { IsKiyaHubOpenSource } from "./is-kiyahub-open-source";
import { KiyaHub101 } from "./kiyahub-101";
import { KiyaHubHostedServers } from "./kiyahub-hosted-servers";
import { KiyaHubMarketplace } from "./kiyahub-marketplace";
import { UpgradeKiyaHubHostedServer } from "./upgrade-kiyahub-hosted-server";
import { WhatAreAIAgents } from "./what-are-ai-agents";
import { WhatsAppAIAgent } from "./whatsapp-ai-agent";
import { WtfIsKiyaHub } from "./wtf-is-kiyahub";

export const GUIDE_BODIES: Readonly<Record<string, ArticleBody>> = {
  "ai-agents-for-content-creation": AIAgentsForContentCreation,
  "ai-agent-tutorial": AIAgentTutorial,
  "whatsapp-ai-agent": WhatsAppAIAgent,
  "upgrade-kiyahub-hosted-server": UpgradeKiyaHubHostedServer,
  "is-kiyahub-open-source": IsKiyaHubOpenSource,
  "fix-agent-errors": FixAgentErrors,
  "ai-agent-workflows": AIAgentWorkflows,
  "ai-agent-productivity": AIAgentProductivity,
  "ai-teammates-vs-ai-chatbots": AITeammatesVsAIChatbots,
  "ai-workspace-vs-chat": AIWorkspaceVsChat,
  "install-kiyahub-vps": InstallKiyaHubVPS,
  "import-hermes-agents": ImportHermesAgents,
  "import-grok-bot-agents": ImportGrokBotAgents,
  "ai-agents-examples": AIAgentsExamples,
  "ai-agents-vs-agentic-ai": AIAgentsVsAgenticAI,
  "agentic-ai-definition": AgenticAIDefinition,
  "what-are-ai-agents": WhatAreAIAgents,
  "kiyahub-101": KiyaHub101,
  "kiyahub-hosted-servers": KiyaHubHostedServers,
  "kiyahub-marketplace": KiyaHubMarketplace,
  "wtf-is-kiyahub": WtfIsKiyaHub,
};
