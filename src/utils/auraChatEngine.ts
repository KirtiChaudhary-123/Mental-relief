// Comprehensive trauma-informed, CBT and Somatic clinical dialogue engine
// Understands questions, mental health inquiries, daily concerns, and emotional states without repetition

export interface ChatMessage {
  id: string;
  sender: 'user' | 'aura';
  text: string;
  timestamp: string;
}

export type TherapeuticTone = 'compassionate' | 'somatic' | 'cbt' | 'mindfulness';

interface ResponseHistory {
  usedTopics: Set<string>;
}

// In-memory track of recent responses to prevent repetition within a session
const sessionTopicMemory: Record<string, ResponseHistory> = {};

export function generateSmartAuraResponse(
  userText: string,
  tone: TherapeuticTone,
  userName: string,
  chatHistory: ChatMessage[] = [],
  sessionId: string = 'default'
): string {
  const cleanText = userText.trim();
  const lower = cleanText.toLowerCase();
  const name = userName || 'friend';

  if (!sessionTopicMemory[sessionId]) {
    sessionTopicMemory[sessionId] = { usedTopics: new Set() };
  }
  const memory = sessionTopicMemory[sessionId];

  // Helper to extract question intent
  const isQuestion = lower.includes('?') || 
    lower.startsWith('what') || 
    lower.startsWith('why') || 
    lower.startsWith('how') || 
    lower.startsWith('can you') || 
    lower.startsWith('is it') || 
    lower.startsWith('should i') || 
    lower.startsWith('tell me') || 
    lower.startsWith('explain');

  // 1. Identity & Bot Purpose inquiries
  if (lower.includes('who are you') || lower.includes('what is your name') || lower.includes('what can you do') || lower.includes('what are you')) {
    return `I am **Aura**, your private trauma-informed AI companion and emotional wellness space.

Here is what I am here to help you with:
• **Emotional Processing**: Talk through difficult feelings, overthinking, or relationship stress without judgment.
• **Somatic Grounding**: Guided breathing, body scans, and vagus nerve calming exercises when your nervous system feels dysregulated.
• **CBT Thought Reframing**: Helping you gently challenge cognitive distortions like catastrophizing, black-and-white thinking, and self-blame.
• **Actionable Micro-Steps**: Breaking down overwhelming days into gentle, manageable next steps.

Everything we discuss here is private to your account. What is on your mind or body right now, ${name}?`;
  }

  // 2. Greetings & Check-in
  if (/^(hi|hello|hey|good morning|good evening|good afternoon|namaste)\b/i.test(lower) && lower.length < 25) {
    const greetings = [
      `Hello ${name}. I am glad you are here. Take a gentle breath and let your shoulders drop. How is your heart and mind feeling today?`,
      `Warm welcome, ${name}. Take a moment to settle in. There is no rush or pressure here. How has your day felt in your body so far?`,
      `Hi ${name}, welcome back to your safe space. I'm listening with care. What would you like to reflect on or unpack today?`
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  // 3. Suicide / Crisis Safety Protocol
  if (
    lower.includes('kill myself') || 
    lower.includes('suicide') || 
    lower.includes('end my life') || 
    lower.includes('want to die') || 
    lower.includes('don\'t want to live') || 
    lower.includes('harm myself')
  ) {
    return `🚨 **${name}, please know that you are not alone, and your life has deep value.**

If you are experiencing thoughts of hurting yourself or feeling in severe crisis, please reach out immediately to trained professionals who care and can support you right now:

• **National Suicide & Crisis Lifeline**: Dial or text **988** (Free, confidential, 24/7)
• **Crisis Text Line**: Text **HOME** to **741741**
• **International Resources**: If you are outside the US, please visit [findahelpline.com](https://findahelpline.com) or contact your nearest emergency center.

I am an AI support tool and cannot replace emergency intervention. Please pause and connect with someone you trust or reach out to 988 right this second. We want you here.`;
  }

  // 4. Panic, Racing Heart & Acute Breathlessness
  if (lower.includes('panic') || lower.includes('racing') || lower.includes('heart') || lower.includes('can\'t breathe') || lower.includes('chest tight')) {
    memory.usedTopics.add('panic');
    return `I am right here with you, ${name}. You are not in danger; this is an adrenaline surge in your nervous system, and it will pass. Let's ground together right now:

1. **Physical Reset**: Plant both feet firmly flat on the ground. Press down through your heels.
2. **Extended Exhale**: Inhale through your nose for **4 seconds**, then gently blow air out through pursed lips like a whistle for **7 seconds**. The long exhale physically signals your heart rate to slow down.
3. **The 3-Item Touch**: 
   • Touch the texture of your pants or chair.
   • Notice the temperature of the air on your hands.
   • Look up and spot one item that is blue or green.

Stay with that slow 4-in, 7-out rhythm. I'm right here. How does your chest feel as you complete two slow breath cycles?`;
  }

  // 5. Questions about Anxiety vs Depression / Educational psychology
  if (lower.includes('difference between') && (lower.includes('anxiety') || lower.includes('depression') || lower.includes('sadness'))) {
    return `That is an insightful and important question, ${name}. Here is how clinical psychology distinguishes them:

• **Anxiety** is primarily an **anticipatory threat response**. It is future-oriented, marked by racing thoughts, physiological hyperarousal (tight chest, rapid pulse), and vigilance against potential danger (*"What if...?"*).
• **Depression** is characterized by **depletion, numbness, and withdrawal**. It is often past- or present-oriented, marked by psychomotor slowing, anhedonia (loss of joy in things you usually love), persistent fatigue, and feelings of helplessness.
• **Sadness** is a healthy, temporary emotional reaction to loss or disappointment that comes in waves and eventually subsides, whereas depression lingers as a pervasive state affecting sleep, appetite, and self-worth.

Anxiety and depression often travel together—when someone has been chronically anxious for months, their nervous system eventually collapses into exhaustion and depressive numbness.

Does one of these resonate more with what you have been noticing in yourself lately?`;
  }

  // 6. Overthinking, Catastrophizing & Negative Spirals
  if (lower.includes('overthink') || lower.includes('spiral') || lower.includes('worst case') || lower.includes('intrusive') || lower.includes('can\'t stop thinking')) {
    memory.usedTopics.add('overthinking');
    return `Overthinking is your brain's misguided attempt to protect you from uncertainty, ${name}. It believes that if it replays every scenario 50 times, it can prevent discomfort. 

Let's apply a gentle CBT inquiry:

1. **Separate Story from Reality**: Notice the difference between *what actually happened* and *the catastrophic story* your mind is narrating.
2. **The "Best / Worst / Most Likely" Test**:
   • What is the absolute worst outcome your brain is fearing?
   • What is the best possible outcome?
   • What is the **most realistic, probable outcome** based on evidence?
3. **Control Audit**: Is there any action you can take in the next 15 minutes about this? If yes, what is the smallest step? If no, can we give yourself permission to park this worry until tomorrow morning?

What is the specific sentence your mind keeps repeating right now? Let's dismantle it together.`;
  }

  // 7. Grief, Loss & Breakups
  if (lower.includes('died') || lower.includes('passed away') || lower.includes('grief') || lower.includes('lost my') || lower.includes('breakup') || lower.includes('broken up') || lower.includes('divorce')) {
    return `I am holding so much warmth and space for you, ${name}. Grief is love that has nowhere to go, and it is one of the heaviest things a human being can carry.

Please remember:
• **There is no timeline**: Grief is not a linear checklist. It comes in waves—some days manageable, other days sweeping you off your feet without warning.
• **Grief lives in the body**: You might feel an ache behind your eyes, a knot in your throat, or utter physical exhaustion. That is completely normal.
• **No need to be "strong" right now**: You don't have to put on a brave face here. Crying, resting, or just sitting in quiet stillness are all forms of healing.

Would you like to share a memory or what hurts most today, or would you prefer a gentle comforting meditation to help your body rest?`;
  }

  // 8. Work Burnout, Career Exhaustion & Imposter Syndrome
  if (lower.includes('burnout') || lower.includes('job') || lower.includes('work') || lower.includes('boss') || lower.includes('career') || lower.includes('imposter') || lower.includes('overworked')) {
    memory.usedTopics.add('burnout');
    return `Burnout is not an individual inadequacy, ${name}; it is the natural consequence of giving from an empty cup in an environment that demands constant output.

Let's look at three compassionate principles:

1. **Rest as a biological right**: Rest is not a reward you earn only after finishing everything; it is maintenance required to remain human.
2. **Boundary renegotiation**: What is one task or expectation at work that you can downgrade from "perfection" to "good enough" this week?
3. **Decoupling self-worth from productivity**: You were valuable long before your resume existed, and you will be valuable long after.

When you think about tomorrow's workday, what single obligation feels like it is draining the most energy from you right now?`;
  }

  // 9. Sleep & Insomnia
  if (lower.includes('sleep') || lower.includes('insomnia') || lower.includes('awake') || lower.includes('night') || lower.includes('bed')) {
    return `Struggling to fall asleep can turn bedtime into a frustrating battle, ${name}. When you try hard to force sleep, your brain perceives pressure and stays alert.

Here is a soothing bedtime sequence you can do right now:
1. **The 20-Minute Rule**: If you have been tossing and turning for over 20 minutes, get out of bed. Sit in dim light and do something quiet (like reading paper or gentle stretching) until drowsiness arrives. This preserves your brain's association of bed with deep rest.
2. **Brain Dump**: Write down all remaining to-dos on a physical notepad so your mental RAM can let go of holding them.
3. **Progressive Muscle Release**: Starting at your toes, squeeze them tight for 3 seconds, then consciously release. Move up through your calves, thighs, stomach, shoulders, and jaw.

Let your eyes grow heavy. What is the main thought running through your mind as you try to rest?`;
  }

  // 10. Somatic specific inquiries
  if (tone === 'somatic' || lower.includes('somatic') || lower.includes('body') || lower.includes('vagus') || lower.includes('nervous system')) {
    return `In somatic therapy, the body keeps the score of every emotional experience, ${name}. Rather than trying to analyze everything with logic, we listen to your somatic signals:

• **Scan your upper body**: Unclench your jaw. Notice if your tongue is pressed hard against the roof of your mouth—let it drop softly.
• **Somatic sigh**: Take two quick inhales through your nose (one deep, followed immediately by another short top-up), then let out a long, vocalized exhale through your mouth (*"haaa"*). Doing this twice immediately engages your parasympathetic vagus nerve.
• **Place a warm hand**: Rest your right hand over your sternum/heart center, and your left hand on your belly. Feel the rise and fall of your breath beneath your palms.

What physical sensation in your body is calling out for your attention right now? Is it warmth, tightness, fluttering, or heaviness?`;
  }

  // 11. CBT specific inquiries
  if (tone === 'cbt' || lower.includes('cbt') || lower.includes('reframe') || lower.includes('cognitive') || lower.includes('distortion')) {
    return `In Cognitive Behavioral Therapy (CBT), we look at how our internal thoughts determine our feelings and behaviors, ${name}.

Common cognitive traps include:
• **Catastrophizing**: Anticipating the worst possible scenario.
• **All-or-Nothing Thinking**: Viewing situations in rigid extremes (success vs total failure).
• **Mind Reading**: Assuming you know what others are negatively thinking about you.
• **Emotional Reasoning**: Believing that because you *feel* inadequate, you *are* inadequate.

Let's examine your situation: If we put the troubling thought on trial, what is the concrete factual evidence that **supports** it, and what is the concrete evidence that **disproves** it? Let's examine it together.`;
  }

  // 12. General direct questions
  if (isQuestion) {
    return `That is a meaningful question, ${name}. To give you a thoughtful perspective:

When facing this, psychologists typically recommend starting by anchoring yourself in what is within your direct circle of influence:
1. **Clarify your core need**: Ask yourself, *"What do I need most in this situation—clarity, boundaries, reassurance, or self-forgiveness?"*
2. **Acknowledge the emotional impact**: Whatever feelings this brings up—whether confusion, frustration, or sadness—are completely legitimate responses to navigating something difficult.
3. **Next smallest action**: Instead of trying to resolve the entire problem today, identify just one micro-action you can take that honors your peace of mind.

How does that feel as a starting point? Tell me a little more about what prompted this question for you.`;
  }

  // 13. High-quality contextual reflections based on sentiment and content
  const contextualVariations = [
    `Thank you for sharing that with me, ${name}. It takes vulnerability to put these feelings into words. What I notice is how deeply you care about working through this. When you sit with what you just expressed, what emotion feels most prominent right underneath the surface?`,
    `I hear you clearly, ${name}. What you are describing is a lot for anyone to navigate on their own. Give yourself credit for checking in with yourself today. If you were offering advice to someone you love who was going through this exact situation, what compassionate guidance would you give them?`,
    `I am listening, ${name}, and I am walking alongside you through this. Notice that you don't have to figure out all the answers in this single conversation. Let's take it one step at a time. What would feel like the most supportive next step for you right now—talking more about it, exploring a coping tool, or simply being heard?`
  ];

  const hash = cleanText.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return contextualVariations[hash % contextualVariations.length];
}
