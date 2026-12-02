export type MessageRole = "user" | "ai";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

export interface Conversation {
  id: string;
  title: string;
  preview: string;
  timestamp: Date;
  active?: boolean;
}

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "c1",
    title: "Migraine Case - Ravi Kumar",
    preview: "Belladonna 30C suggested for pulsating headache...",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    active: true,
  },
  {
    id: "c2",
    title: "Constitutional Analysis",
    preview: "Sulphur 200C based on totality of symptoms...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
  },
  {
    id: "c3",
    title: "Anxiety Protocol",
    preview: "Argentum Nitricum 30C for anticipatory anxiety...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: "c4",
    title: "Fever Management Guide",
    preview: "Ferrum Phos 6X as first-line approach...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
  },
  {
    id: "c5",
    title: "Case Summary - Mrs. Sharma",
    preview: "Complete case analysis with Lycopodium...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72),
  },
];

export const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "ai",
  content:
    "Welcome to **HomeoPath AI Assistant**. I can help you with remedy suggestions, symptom analysis, and case summaries. How can I assist you today?",
  timestamp: new Date(),
};

export function getAIResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.match(/headache|migraine/)) {
    return "Based on the symptom presentation of headache, consider:\n\n**Belladonna 30C** — throbbing, sudden onset, worse from light/noise\n\n**Bryonia 200C** — splitting pain, worse from motion, wants to stay still\n\n**Natrum Mur 30C** — sun headaches, with visual aura, starts in morning\n\nPlease conduct a full case-taking to confirm the constitutional remedy. Modalities and mental generals are essential for accurate selection.";
  }
  if (lower.match(/anxiety|stress|fear|panic/)) {
    return "For anxiety and stress presentations in homeopathy:\n\n**Aconite 30C** — sudden fright/panic, fear of death, restlessness\n\n**Argentum Nitricum 30C** — anticipatory anxiety, hurried feeling, craving sweets\n\n**Gelsemium 30C** — exam/performance anxiety, trembling, weakness\n\nA constitutional remedy based on the totality of symptoms would be most beneficial for long-term management.";
  }
  if (lower.match(/cold|fever|flu|temperature/)) {
    return "Common remedies for cold and fever:\n\n**Ferrum Phos 6X** — early stages, no specific symptoms, gradual onset\n\n**Aconite 30C** — sudden high fever with restlessness, after cold exposure\n\n**Belladonna 30C** — high fever with flushed face, throbbing, delirium\n\nMonitor temperature and constitutional symptoms carefully. Seek medical attention if fever exceeds 103°F.";
  }
  if (lower.match(/case summary|case analysis|summarize/)) {
    return "**Case Summary Analysis:**\n\n**Patient Profile:** Based on the information provided\n\n**Chief Complaint:** As described\n\n**Key Symptoms:** Constitutional analysis required\n\n**Suggested Approach:**\n1. Complete case-taking using Hahnemannian method\n2. Repertorization using Kent/Boger method\n3. Constitutional remedy selection based on totality\n4. Follow-up schedule: 4–6 weeks\n\n*Note: This is an AI-assisted analysis. Clinical judgment should always take precedence.*";
  }
  return "Thank you for your query. In homeopathy, we treat the whole person rather than isolated symptoms. To provide accurate remedy suggestions, I would need:\n\n1. **Complete symptom picture** — onset, location, sensation, modalities\n2. **Mental and emotional state** — fears, dreams, temperament\n3. **Physical generals** — thermals, thirst, sleep, appetite\n4. **Modalities** — better/worse factors\n\nPlease share more details for a thorough constitutional analysis.";
}

export function formatMsgTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function formatConvTime(date: Date): string {
  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `${diffH}h ago`;
  return `${Math.floor(diffH / 24)}d ago`;
}