import { CommunicationTopicModule } from '../types/eduPath';

export const COMMUNICATION_MODULES: CommunicationTopicModule[] = [
  {
    id: 'english-speaking-practice',
    title: 'English Speaking Practice',
    category: 'Speaking & Fluency',
    summary:
      'Build natural spoken rhythm, reduce hesitation pauses, and express everyday thoughts clearly at Beginner, Intermediate, and Advanced levels.',
    levels: {
      Beginner: {
        objective: 'Form complete Subject–Verb–Object sentences aloud without translating word-by-word.',
        keyRules: [
          'Keep sentences short (6–10 words) before joining ideas with "and", "but", or "because".',
          'Replace long silences with calm thinking phrases like "Let me think for a moment."',
          'Speak at 80% of your rushing speed so every consonant ending is crisp.',
        ],
        examples: [
          {
            label: 'Simple Daily Update',
            sample: 'Today I practiced Python loops for forty minutes, and tomorrow I will review functions.',
            note: 'Clear past + future structure with zero filler words.',
          },
          {
            label: 'Asking for Clarification',
            sample: 'Could you please explain that example one more time a bit more slowly?',
            note: 'Polite, confident request instead of staying silent.',
          },
        ],
        listenPhrase: 'Today I practiced coding for forty minutes because I want to build strong problem-solving habits.',
        exercisePrompt:
          'Speak or write 3–4 sentences describing what you studied today and one goal for tomorrow.',
        quickCheck: {
          question: 'Which opening helps you sound natural when you need 2 seconds to think while speaking?',
          options: [
            'Saying "uhh... ummm..." repeatedly',
            '"That is a great question—let me organize my thought briefly."',
            'Stopping mid-sentence and looking away',
            'Speaking twice as fast to finish quickly',
          ],
          correctIndex: 1,
          explanation:
            'A short bridging phrase keeps listener engagement high while buying calm thinking time.',
        },
      },
      Intermediate: {
        objective: 'Connect multi-part thoughts smoothly using transition markers and real examples.',
        keyRules: [
          'Use signposts: "First...", "On top of that...", "As a result...".',
          'Support every opinion with one concrete example from your coursework or project.',
          'Vary sentence openings instead of starting every line with "I think".',
        ],
        examples: [
          {
            label: 'Structured Explanation',
            sample:
              'Consistent daily practice works better than weekend cramming. For instance, solving three problems daily builds steady recall.',
            note: 'Claim + "For instance" bridge + measurable example.',
          },
        ],
        listenPhrase:
          'Consistent daily practice works far better than cramming; for example, twenty minutes a day builds lasting fluency.',
        exercisePrompt:
          'Explain why teamwork matters in college projects in 4–5 connected sentences using at least two transition words.',
        quickCheck: {
          question: 'Which transition best introduces a contrasting viewpoint politely?',
          options: ['However, on the other hand...', 'And also...', 'Because of that...', 'First of all...'],
          correctIndex: 0,
          explanation: '"However" signals a clear, logical contrast without sounding abrupt.',
        },
      },
      Advanced: {
        objective: 'Articulate nuanced trade-offs persuasively with executive conciseness.',
        keyRules: [
          'Lead with the bottom-line conclusion first, then unpack two supporting pillars.',
          'Quantify impact and acknowledge constraints proactively.',
          'Trim redundant qualifiers like "basically", "actually", and "kind of".',
        ],
        examples: [
          {
            label: 'Executive Summary Style',
            sample:
              'We chose PostgreSQL over NoSQL because relational integrity mattered most, though we added caching to keep read latency under 20ms.',
            note: 'Decision + rationale + acknowledged trade-off in one crisp sentence.',
          },
        ],
        listenPhrase:
          'We prioritized reliability first, while introducing smart caching to maintain rapid response times under load.',
        exercisePrompt:
          'Deliver a 4-sentence persuasive argument comparing remote learning versus classroom learning with one clear trade-off.',
        quickCheck: {
          question: 'What defines high-level executive speaking clarity?',
          options: [
            'Using rare vocabulary in every clause',
            'Leading with the key takeaway followed by concise evidence and trade-offs',
            'Speaking non-stop for five minutes without pausing',
            'Avoiding concrete numbers',
          ],
          correctIndex: 1,
          explanation: 'Conclusion-first framing makes complex ideas effortless for busy audiences to follow.',
        },
      },
    },
  },
  {
    id: 'daily-conversation-practice',
    title: 'Daily Conversation Practice',
    category: 'Speaking & Fluency',
    summary:
      'Navigate everyday greetings, campus/office small talk, polite turn-taking, and natural follow-up questions.',
    levels: {
      Beginner: {
        objective: 'Start and maintain friendly two-way conversations using open questions.',
        keyRules: [
          'Answer with more than one word: give a short answer + ask a friendly follow-up.',
          'Use "How about you?" or "What are you working on?" to keep dialogue flowing.',
        ],
        examples: [
          {
            label: 'Peer Greeting',
            sample: 'Hi Riya! Good morning. How is your exam preparation going this week?',
            note: 'Warm greeting + open-ended question.',
          },
        ],
        listenPhrase: 'Hi Riya, good morning! How is your project coming along this week?',
        exercisePrompt:
          'Write a short 4-line dialogue greeting a classmate or colleague and asking about their weekend plans.',
        quickCheck: {
          question: 'Why is "How was your week?" better than "Did you have a good week?"',
          options: [
            'It invites a richer story instead of a one-word Yes/No answer',
            'It is grammatically shorter',
            'It avoids polite tone',
            'It forces the conversation to end faster',
          ],
          correctIndex: 0,
          explanation: 'Open questions (How/What) invite natural details that keep conversations alive.',
        },
      },
      Intermediate: {
        objective: 'Practice active listening, paraphrasing, and polite disagreement in everyday chats.',
        keyRules: [
          'Echo key words ("So you found the lab session helpful?") to show genuine attention.',
          'Share brief relatable experiences without hijacking the conversation.',
        ],
        examples: [
          {
            label: 'Active Follow-Up',
            sample: 'That sounds intense! Which part of the hackathon took the longest for your team?',
            note: 'Empathy + focused follow-up.',
          },
        ],
        listenPhrase: 'That sounds really interesting! What surprised you most during the workshop?',
        exercisePrompt:
          'Respond to a friend who says: "I am nervous about speaking in front of my new study group." Write a supportive 3–4 sentence reply.',
        quickCheck: {
          question: 'Which response best demonstrates active listening?',
          options: [
            'Immediately changing the subject to yourself',
            'Reflecting what they shared and asking one thoughtful follow-up question',
            'Checking your phone while nodding',
            'Giving a one-word "Cool." reply',
          ],
          correctIndex: 1,
          explanation: 'Reflecting and asking a relevant follow-up confirms understanding and warmth.',
        },
      },
      Advanced: {
        objective: 'Build rapport effortlessly across diverse cultural and professional settings.',
        keyRules: [
          'Read conversational energy and transition smoothly from casual rapport to purposeful collaboration.',
          'Bridge topics gracefully when wrapping up ("I will let you get back to your prep—great catching up!").',
        ],
        examples: [
          {
            label: 'Graceful Exit',
            sample: 'It was great hearing about your research—let us catch up after Friday’s seminar!',
            note: 'Positive appreciation + clear next touchpoint.',
          },
        ],
        listenPhrase: 'It was genuinely helpful chatting with you—let us reconnect right after Friday’s seminar.',
        exercisePrompt:
          'Write a natural 5-line networking conversation introducing yourself to a guest speaker after a tech talk and closing politely.',
        quickCheck: {
          question: 'What makes a conversation exit feel natural and professional?',
          options: [
            'Walking away silently',
            'Summarizing one specific takeaway and thanking them for their time',
            'Apologizing repeatedly for talking',
            'Asking five unrelated questions at the door',
          ],
          correctIndex: 1,
          explanation: 'Referencing a specific point shows genuine attention and closes warmly.',
        },
      },
    },
  },
  {
    id: 'professional-communication',
    title: 'Professional Communication',
    category: 'Career & Public Speaking',
    summary:
      'Communicate clearly with managers, mentors, and teammates using structured updates, tactful requests, and accountability.',
    levels: {
      Beginner: {
        objective: 'Replace vague workplace updates with clear status, blocker, and next-step phrasing.',
        keyRules: [
          'State what is done, what is next, and if anything is blocking you.',
          'Keep tone respectful, calm, and solution-oriented.',
        ],
        examples: [
          {
            label: 'Project Status Update',
            sample: 'I completed the login UI today. Next, I am wiring validation and expect to finish by 4 PM.',
            note: 'Specific milestone + clear timeline.',
          },
        ],
        listenPhrase: 'I completed the database setup today, and next I will test the API routes by 4 PM.',
        exercisePrompt:
          'Write a concise 3-sentence standup update telling your mentor what you finished, what is next, and one question you need help with.',
        quickCheck: {
          question: 'Which message is clearest when asking a mentor for help?',
          options: [
            '"Nothing works, help!"',
            '"I tested the login endpoint and got a 401 error after checking headers. Could we review lines 40–55 for 5 minutes?"',
            '"Can you fix my project?"',
            '"I am stuck somewhere."',
          ],
          correctIndex: 1,
          explanation: 'Sharing what you already tried plus a specific ask respects everyone’s time.',
        },
      },
      Intermediate: {
        objective: 'Give and receive constructive feedback without defensiveness.',
        keyRules: [
          'Focus feedback on observable behavior or code/work output—never personal traits.',
          'Use the Situation–Behavior–Impact (SBI) model.',
        ],
        examples: [
          {
            label: 'Constructive Peer Feedback',
            sample:
              'In yesterday’s demo, skipping the problem statement made the solution harder to follow. Adding a 20-second intro slide will make your work shine.',
            note: 'Objective observation + actionable suggestion.',
          },
        ],
        listenPhrase: 'Adding a brief twenty-second context slide will help the audience appreciate your solution immediately.',
        exercisePrompt:
          'Use Situation–Behavior–Impact to write constructive feedback for a teammate who submitted slides without clear headings.',
        quickCheck: {
          question: 'What should constructive feedback target?',
          options: [
            'The person’s personality',
            'Specific observable work and how to improve its impact',
            'Public criticism in front of everyone',
            'Vague complaints without examples',
          ],
          correctIndex: 1,
          explanation: 'Actionable, behavior-focused feedback builds trust and faster improvement.',
        },
      },
      Advanced: {
        objective: 'Navigate deadline changes, stakeholder alignment, and upward communication diplomatically.',
        keyRules: [
          'Flag risks early with two realistic options rather than surprises at deadline.',
          'Align recommendations with team priorities and user impact.',
        ],
        examples: [
          {
            label: 'Proactive Scope Alignment',
            sample:
              'Testing uncovered an edge case requiring one extra day. Option A: ship core features Friday and patch Monday; Option B: deliver the full tested release Monday.',
            note: 'Transparent risk + clear decision options.',
          },
        ],
        listenPhrase: 'We identified an edge case early and prepared two clear delivery options for your review.',
        exercisePrompt:
          'Draft a short message informing a project lead that a feature will take 2 extra days, proposing two practical options.',
        quickCheck: {
          question: 'When a deadline slips, what builds the highest professional credibility?',
          options: [
            'Waiting until the deadline passes to mention it',
            'Notifying stakeholders early with root cause and clear recovery options',
            'Blaming external tools',
            'Silently cutting quality checks',
          ],
          correctIndex: 1,
          explanation: 'Early transparency paired with options turns setbacks into collaborative problem-solving.',
        },
      },
    },
  },
  {
    id: 'interview-preparation',
    title: 'Interview Preparation',
    category: 'Career & Public Speaking',
    summary:
      'Master "Tell me about yourself", behavioral STAR stories, and clear technical explanations under interview pressure.',
    levels: {
      Beginner: {
        objective: 'Deliver a confident 60-second "Tell me about yourself" pitch using Present–Past–Future.',
        keyRules: [
          'Present: Your current degree/role and core focus.',
          'Past: One meaningful project or achievement.',
          'Future: Why this role or opportunity excites you.',
        ],
        examples: [
          {
            label: '60-Second Self-Intro',
            sample:
              'I am a second-year Computer Science student passionate about web apps. Recently I built a student study planner in React, and I am eager to apply these skills in a collaborative internship.',
            note: 'Focused, energetic, zero rambling.',
          },
        ],
        listenPhrase: 'I am a Computer Science student who recently built a study planner app, and I am excited to contribute as an intern.',
        exercisePrompt:
          'Write your own 60-second "Tell me about yourself" introduction following Present–Past–Future.',
        quickCheck: {
          question: 'Which structure works best for "Tell me about yourself"?',
          options: [
            'Reciting your entire childhood history',
            'Present role → Relevant past project/skill → Future goal with the company',
            'Reading every line of your resume verbatim',
            'Saying "It is all on my CV"',
          ],
          correctIndex: 1,
          explanation: 'Present–Past–Future connects your background directly to the interviewer’s role.',
        },
      },
      Intermediate: {
        objective: 'Answer behavioral questions concisely using the STAR method (Situation, Task, Action, Result).',
        keyRules: [
          'Spend 60% of your answer on YOUR specific Action ("I debugged...", "I proposed...").',
          'Close with a measurable or concrete Result.',
        ],
        examples: [
          {
            label: 'STAR Action & Result',
            sample:
              'When our group API timed out before demo day (S/T), I profiled the slow query and added an index (A), cutting response time from 3s to 120ms (R).',
            note: 'Personal ownership ("I") + quantifiable outcome.',
          },
        ],
        listenPhrase: 'I profiled the slow database query and added an index, reducing load time from three seconds to 120 milliseconds.',
        exercisePrompt:
          'Write a STAR response to: "Tell me about a time you solved a difficult problem or disagreement in a team."',
        quickCheck: {
          question: 'Which part of a STAR interview answer deserves the most detail?',
          options: [
            'Background backstory of the company',
            'The specific Actions YOU took and the measurable Result',
            'What your teammates failed to do',
            'Unrelated hobbies',
          ],
          correctIndex: 1,
          explanation: 'Interviewers hire based on your personal decision-making and impact.',
        },
      },
      Advanced: {
        objective: 'Explain technical architectures, handle unknown questions honestly, and ask insightful closing questions.',
        keyRules: [
          'Think aloud clearly when solving unfamiliar problems; state assumptions first.',
          'Ask thoughtful questions about team engineering culture, mentorship, and 90-day impact.',
        ],
        examples: [
          {
            label: 'Handling an Unknown Question',
            sample:
              'I have not used Redis Streams in production yet, though based on pub-sub queues I would expect ordered consumer groups—could you share how your team uses it?',
            note: 'Honest boundary + relevant mental model + curiosity.',
          },
        ],
        listenPhrase: 'I have not deployed that tool in production yet, though I understand the underlying pattern and would love to hear how your team applies it.',
        exercisePrompt:
          'Write how you would respond honestly if an interviewer asks about a technology you have not used yet, plus 2 strong questions to ask them.',
        quickCheck: {
          question: 'What is the strongest approach if you do not know an interview question?',
          options: [
            'Guessing confidently with made-up facts',
            'Admitting the gap honestly, connecting related fundamentals, and reasoning through it',
            'Going completely silent',
            'Changing the subject',
          ],
          correctIndex: 1,
          explanation: 'Intellectual honesty plus structured reasoning signals strong engineering maturity.',
        },
      },
    },
  },
  {
    id: 'group-discussion-practice',
    title: 'Group Discussion Practice',
    category: 'Career & Public Speaking',
    summary:
      'Speak confidently in placement and academic group discussions—initiating topics, building on peers, and summarizing cleanly.',
    levels: {
      Beginner: {
        objective: 'Enter a group discussion smoothly without interrupting others aggressively.',
        keyRules: [
          'Wait for a micro-pause and enter with a respectful bridge: "Building on what Ananya mentioned...".',
          'Make one clear point in 20–30 seconds rather than dominating the table.',
        ],
        examples: [
          {
            label: 'Constructive Entry',
            sample: 'Building on Arjun’s point about AI automation, I believe upskilling students in critical thinking matters equally.',
            note: 'Credits peer + adds fresh angle.',
          },
        ],
        listenPhrase: 'Building on that earlier point, I believe practical upskilling helps students adapt alongside new tools.',
        exercisePrompt:
          'Topic: "Should AI tools be allowed in university exams?" Write a balanced 3-sentence opening statement.',
        quickCheck: {
          question: 'Which behavior earns top evaluation marks in a Group Discussion?',
          options: [
            'Shouting over everyone to speak first',
            'Listening to peers, acknowledging strong points, and contributing clear structured ideas',
            'Staying silent until the moderator calls your name',
            'Repeating what the previous speaker just said word for word',
          ],
          correctIndex: 1,
          explanation: 'Evaluators reward collaborative leadership, clarity, and active listening.',
        },
      },
      Intermediate: {
        objective: 'Use PESTEL (Political, Economic, Social, Tech, Environmental, Legal) angles to deepen GD points.',
        keyRules: [
          'If the discussion gets stuck on one angle, introduce an overlooked perspective (e.g., cost, ethics, or rural access).',
          'Disagree with ideas respectfully: "I see the benefit of X, though in practice Y..."',
        ],
        examples: [
          {
            label: 'Adding a New Dimension',
            sample: 'While we focused on urban productivity, we should also consider accessibility and digital infrastructure in smaller towns.',
            note: 'Expands discussion depth.',
          },
        ],
        listenPhrase: 'Alongside urban productivity, we also need to evaluate affordability and connectivity across smaller towns.',
        exercisePrompt:
          'Write a polite counter-argument to someone claiming "Remote work will completely replace offices."',
        quickCheck: {
          question: 'How should you disagree in a professional Group Discussion?',
          options: [
            'Saying "You are completely wrong"',
            'Validating part of their logic and introducing evidence for another angle',
            'Ignoring their point entirely',
            'Pointing fingers across the table',
          ],
          correctIndex: 1,
          explanation: 'Respectful nuance keeps the group constructive and positions you as a mature leader.',
        },
      },
      Advanced: {
        objective: 'Synthesize conflicting viewpoints and deliver a memorable 30-second GD conclusion.',
        keyRules: [
          'Take brief notes on 2–3 key themes raised by different teammates.',
          'Never introduce brand-new arguments inside a final summary—unify what the group explored.',
        ],
        examples: [
          {
            label: 'Balanced GD Summary',
            sample:
              'To summarize our discussion, we agreed AI enhances speed, yet human judgment, clear guardrails, and equitable training remain essential for responsible adoption.',
            note: 'Captures both sides + consensus takeaway.',
          },
        ],
        listenPhrase: 'To summarize our discussion, speed gains are clear, provided we pair them with human oversight and equitable training.',
        exercisePrompt:
          'Write a 3-sentence balanced conclusion summarizing pros and cons of social media in education.',
        quickCheck: {
          question: 'What is the main purpose of a Group Discussion summary?',
          options: [
            'To declare yourself the winner',
            'To synthesize key points from both sides into a cohesive group takeaway',
            'To introduce an unrelated new topic',
            'To criticize quiet participants',
          ],
          correctIndex: 1,
          explanation: 'Strong summarizers elevate the entire group’s dialogue cleanly.',
        },
      },
    },
  },
  {
    id: 'public-speaking',
    title: 'Public Speaking',
    category: 'Career & Public Speaking',
    summary:
      'Overcome stage nervousness, hook listeners in the first 15 seconds, and command vocal variety and pacing.',
    levels: {
      Beginner: {
        objective: 'Open a short talk with a clear hook instead of "Today my topic is..." and pause deliberately.',
        keyRules: [
          'Open with a relatable question, surprising fact, or brief story.',
          'Pause for 1–2 seconds after key points—silence feels longer to you than to the audience.',
        ],
        examples: [
          {
            label: 'Engaging Hook',
            sample: 'Raise your hand if you have ever forgotten a word right in the middle of an important presentation.',
            note: 'Immediate audience connection.',
          },
        ],
        listenPhrase: 'Have you ever forgotten your main point right when everyone turned to look at you? Today we fix that in three steps.',
        exercisePrompt:
          'Write an engaging 2-sentence hook for a 3-minute talk about "Why Continuous Learning Matters."',
        quickCheck: {
          question: 'Why are deliberate 1-second pauses powerful in public speaking?',
          options: [
            'They make listeners think you forgot everything',
            'They let key ideas sink in, replace "um" fillers, and help you breathe',
            'They waste stage time',
            'They lower vocal clarity',
          ],
          correctIndex: 1,
          explanation: 'Purposeful pauses project calm confidence and boost listener comprehension.',
        },
      },
      Intermediate: {
        objective: 'Use the Rule of Three and vocal emphasis to keep audiences engaged.',
        keyRules: [
          'Group supporting ideas into three memorable pillars.',
          'Vary pitch and pace—slow down slightly when delivering your core message.',
        ],
        examples: [
          {
            label: 'Rule of Three Framing',
            sample: 'Great speakers focus on three habits: clear structure, vivid stories, and audience empathy.',
            note: 'Rhythmic and easy to recall.',
          },
        ],
        listenPhrase: 'Memorable talks rely on three pillars: clear structure, relatable stories, and calm pacing.',
        exercisePrompt:
          'Outline a 2-minute speech using a Hook, 3 Main Points, and a Call to Action on a topic you enjoy.',
        quickCheck: {
          question: 'How does the Rule of Three improve speeches?',
          options: [
            'Listeners remember three structured ideas far more easily than seven scattered points',
            'It doubles the speech duration',
            'It removes the need for an introduction',
            'It prevents eye contact',
          ],
          correctIndex: 0,
          explanation: 'Three is the cognitive sweet spot for rhythmic recall.',
        },
      },
      Advanced: {
        objective: 'Deliver persuasive keynotes with storytelling arcs and spontaneous Q&A poise.',
        keyRules: [
          'Use contrast and micro-stories ("Before the change... After the change...") to create emotional resonance.',
          'Bridge difficult Q&A questions calmly: Answer → Evidence → Tie back to core theme.',
        ],
        examples: [
          {
            label: 'Contrast Ending',
            sample: 'Do not wait until confidence arrives to speak—speak with preparation, and confidence will meet you halfway.',
            note: 'Memorable closing cadence.',
          },
        ],
        listenPhrase: 'Preparation creates clarity, and clarity builds lasting confidence every time you step up to speak.',
        exercisePrompt:
          'Write a memorable 3-sentence closing call-to-action for a graduation or tech community talk.',
        quickCheck: {
          question: 'When answering a tough audience question on stage, what comes first?',
          options: [
            'Arguing defensively',
            'Listening fully, acknowledging the question respectfully, and giving a concise direct answer',
            'Changing slides rapidly',
            'Ignoring the questioner',
          ],
          correctIndex: 1,
          explanation: 'Composure and directness turn challenging Q&A moments into trust builders.',
        },
      },
    },
  },
  {
    id: 'presentation-skills',
    title: 'Presentation Skills',
    category: 'Career & Public Speaking',
    summary:
      'Structure technical demos and academic slides with narrative flow, clean slide headlines, and smooth transitions.',
    levels: {
      Beginner: {
        objective: 'Replace text-heavy slides with one clear takeaway per slide and speak to the audience, not the screen.',
        keyRules: [
          'Slide headlines should state the insight ("Login Errors Dropped 40%"), not just a label ("Results").',
          'Maintain a 6x6 guideline: concise bullets while your voice tells the story.',
        ],
        examples: [
          {
            label: 'Insight-Driven Slide Title',
            sample: 'Instead of "Database Metrics", title the slide: "Indexing Cut Search Latency by 75%".',
            note: 'Audience grasps the point in 2 seconds.',
          },
        ],
        listenPhrase: 'As you can see on this chart, adding query indexing reduced average search latency by seventy-five percent.',
        exercisePrompt:
          'Rewrite 3 vague slide titles ("Introduction", "Architecture", "Conclusion") into clear action/insight titles for a project presentation.',
        quickCheck: {
          question: 'What is the biggest mistake when presenting slides?',
          options: [
            'Using visuals and charts',
            'Filling slides with dense paragraphs and reading them word-for-word facing the screen',
            'Making eye contact with the room',
            'Summarizing next steps at the end',
          ],
          correctIndex: 1,
          explanation: 'Slides support your voice visually; they should never be a teleprompter wall of text.',
        },
      },
      Intermediate: {
        objective: 'Structure persuasive project demos using Problem → Solution → Live Demo → Impact.',
        keyRules: [
          'Always explain WHY the problem matters before showing code or features.',
          'Narrate what viewers should look at before clicking in a live demo.',
        ],
        examples: [
          {
            label: 'Demo Narration',
            sample: 'Watch the top-right accuracy card as I submit these five answers—it updates live without refreshing.',
            note: 'Guides audience eyes intentionally.',
          },
        ],
        listenPhrase: 'Before I click submit, notice the accuracy indicator on the right—watch how it updates immediately.',
        exercisePrompt:
          'Write a 4-step presentation outline (Problem, Solution, Demo Flow, Impact) for your favorite project or study topic.',
        quickCheck: {
          question: 'Why should you direct the audience’s eyes before clicking during a live demo?',
          options: [
            'So they know where the important change happens in real time',
            'To slow down the computer',
            'To skip explaining the problem',
            'To hide bugs',
          ],
          correctIndex: 0,
          explanation: 'Guiding attention prevents viewers from missing fast UI interactions.',
        },
      },
      Advanced: {
        objective: 'Adapt technical depth dynamically for mixed executive and engineering audiences.',
        keyRules: [
          'Lead every section with business/user impact before diving into implementation trade-offs.',
          'Keep backup appendix slides ready for deep technical Q&A.',
        ],
        examples: [
          {
            label: 'Layered Framing',
            sample: 'For users, this means instant offline notes; under the hood, we sync deltas safely when connectivity returns.',
            note: 'Bridges user value and architecture seamlessly.',
          },
        ],
        listenPhrase: 'At the user level this delivers instant feedback, while under the hood our pipeline guarantees schema reliability.',
        exercisePrompt:
          'Explain a technical feature you admire in two versions: 2 sentences for a non-technical manager and 2 sentences for an engineer.',
        quickCheck: {
          question: 'How do great presenters handle deep technical questions during a high-level review?',
          options: [
            'Answer briefly at the high level and offer to walk through appendix details right after',
            'Spend 15 minutes reading raw config files aloud',
            'Say "That is not important"',
            'End the presentation early',
          ],
          correctIndex: 0,
          explanation: 'Parking deep dives respects the whole room while proving technical depth.',
        },
      },
    },
  },
  {
    id: 'vocabulary-improvement',
    title: 'Vocabulary Improvement',
    category: 'Language Foundations',
    summary:
      'Upgrade repetitive everyday words into precise, natural academic and workplace vocabulary using context and collocations.',
    levels: {
      Beginner: {
        objective: 'Replace overused generic words ("good", "bad", "very", "thing") with clear specific words.',
        keyRules: [
          'Learn words in natural pairs (collocations) like "make progress", "conduct research", "meet a deadline".',
          'Choose clarity over complexity—use words you can pronounce and explain naturally.',
        ],
        examples: [
          {
            label: 'Word Upgrade',
            sample: 'Weak: "The session was very good." → Clear: "The session was practical and insightful."',
            note: 'Specific adjectives communicate exact value.',
          },
        ],
        listenPhrase: 'The workshop was highly practical, clear, and immediately useful for our upcoming project.',
        exercisePrompt:
          'Rewrite these 3 phrases with stronger specific vocabulary: "very big problem", "do a mistake", "good idea".',
        quickCheck: {
          question: 'Which verb naturally collocates with "a mistake" in standard English?',
          options: ['do a mistake', 'make a mistake', 'create a mistake', 'build a mistake'],
          correctIndex: 1,
          explanation: '"Make a mistake" is the natural English collocation (never "do a mistake").',
        },
      },
      Intermediate: {
        objective: 'Use strong action verbs and precise transitions in resumes, essays, and discussions.',
        keyRules: [
          'Swap passive phrasing ("worked on") with accurate action verbs ("designed", "streamlined", "analyzed", "collaborated").',
          'Learn word families together (analyze, analysis, analytical).',
        ],
        examples: [
          {
            label: 'Resume & Discussion Upgrade',
            sample: 'Weak: "I helped with the event." → Strong: "I coordinated registrations for 120 attendees."',
            note: 'Action verb + concrete scale.',
          },
        ],
        listenPhrase: 'I coordinated event registrations for 120 participants and streamlined the check-in workflow.',
        exercisePrompt:
          'Write 3 sentences describing your study or project work using strong action verbs (analyzed, implemented, collaborated).',
        quickCheck: {
          question: 'Which verb best replaces "looked at the data carefully to find patterns"?',
          options: ['glanced', 'analyzed', 'guessed', 'ignored'],
          correctIndex: 1,
          explanation: '"Analyzed" concisely expresses systematic examination.',
        },
      },
      Advanced: {
        objective: 'Master nuanced precision, idioms in professional prose, and register control.',
        keyRules: [
          'Distinguish subtle synonyms (e.g., "mitigate" vs "eliminate", "feasible" vs "optimal").',
          'Avoid pompous jargon ("utilize" → "use", "leverage synergies" → "work together").',
        ],
        examples: [
          {
            label: 'Precision Without Bloat',
            sample: 'Adding automated tests mitigated regressions without slowing down our weekly deployment cadence.',
            note: '"Mitigated" accurately means reduced severity/risk.',
          },
        ],
        listenPhrase: 'Automated checks mitigated recurring defects while preserving a steady weekly release schedule.',
        exercisePrompt:
          'Write a short paragraph using three precise words: "feasible", "mitigate", and "prioritize" naturally in context.',
        quickCheck: {
          question: 'What does "mitigate a risk" mean accurately?',
          options: [
            'Ignore the risk completely',
            'Reduce the likelihood or severity of a risk',
            'Double the risk',
            'Postpone the project indefinitely',
          ],
          correctIndex: 1,
          explanation: 'Mitigate means to make less severe or less painful, not necessarily eliminate completely.',
        },
      },
    },
  },
  {
    id: 'grammar-exercises',
    title: 'Grammar Exercises',
    category: 'Language Foundations',
    summary:
      'Eliminate common spoken and written grammar mistakes across tenses, subject-verb agreement, prepositions, and sentence clarity.',
    levels: {
      Beginner: {
        objective: 'Master subject-verb agreement and present vs past tense consistency.',
        keyRules: [
          'Singular subjects take singular verbs ("She works", "The team is"); plural subjects take plural verbs ("They work").',
          'Never use "didn’t" with a past-tense verb ("I didn’t go", NOT "I didn’t went").',
        ],
        examples: [
          {
            label: 'Common Fix',
            sample: 'Incorrect: "She don’t like waiting." → Correct: "She doesn’t like waiting."',
            note: 'Third-person singular uses doesn’t.',
          },
        ],
        listenPhrase: 'She does not enjoy waiting, so she always arrives ten minutes early.',
        exercisePrompt:
          'Fix the grammar in these sentences and explain why: (1) "He didn’t went to class." (2) "Everyone are ready." (3) "I am good in Python."',
        quickCheck: {
          question: 'Choose the grammatically correct sentence:',
          options: [
            'Each of the students have a laptop.',
            'Each of the students has a laptop.',
            'Each of the student have laptops.',
            'Each students has a laptop.',
          ],
          correctIndex: 1,
          explanation: '"Each" is singular, so it takes the singular verb "has".',
        },
      },
      Intermediate: {
        objective: 'Use prepositions, articles (a/an/the), and present perfect ("have done") vs simple past ("did") accurately.',
        keyRules: [
          'Use simple past for finished times ("I finished it yesterday"); use present perfect for life experience or ongoing relevance ("I have completed three modules so far").',
          'Choose "a" before consonant sounds ("a university") and "an" before vowel sounds ("an hour").',
        ],
        examples: [
          {
            label: 'Sound-Based Article Rule',
            sample: 'It takes an hour to reach a university campus by bus.',
            note: '"hour" starts with silent h (vowel sound); "university" starts with "yoo" (consonant sound).',
          },
        ],
        listenPhrase: 'I have completed two modules so far, and I finished the coding exercise yesterday evening.',
        exercisePrompt:
          'Write 3 sentences contrasting Simple Past ("yesterday/last week") with Present Perfect ("already/so far/since").',
        quickCheck: {
          question: 'Which sentence uses the correct article before "honest" and "unique"?',
          options: [
            'a honest answer and an unique approach',
            'an honest answer and a unique approach',
            'an honest answer and an unique approach',
            'a honest answer and a unique approach',
          ],
          correctIndex: 1,
          explanation: 'Articles follow spoken sound: silent h → "an honest"; "yoo" sound → "a unique".',
        },
      },
      Advanced: {
        objective: 'Master active voice, parallel structure, conditionals, and concise complex sentences.',
        keyRules: [
          'Keep lists parallel in form ("reading books, writing notes, and practicing aloud").',
          'Prefer active voice ("Our team tested the prototype") over clunky passive phrasing when ownership is clear.',
        ],
        examples: [
          {
            label: 'Parallel Structure',
            sample: 'Good communicators listen attentively, organize ideas clearly, and respond constructively.',
            note: 'Three matching base verbs create effortless rhythm.',
          },
        ],
        listenPhrase: 'Strong communicators listen carefully, structure ideas concisely, and respond with genuine clarity.',
        exercisePrompt:
          'Write 3 sentences demonstrating (1) parallel structure, (2) a Type 2 conditional ("If I had..."), and (3) converting passive voice to active voice.',
        quickCheck: {
          question: 'Which sentence demonstrates proper parallel grammatical structure?',
          options: [
            'She likes coding, to read books, and hiking.',
            'She enjoys coding, reading books, and hiking.',
            'She enjoys to code, reading, and hike.',
            'She like coding, reading, and to hike.',
          ],
          correctIndex: 1,
          explanation: 'All three items consistently use the -ing gerund form.',
        },
      },
    },
  },
  {
    id: 'pronunciation-practice',
    title: 'Pronunciation Practice',
    category: 'Language Foundations',
    summary:
      'Practice word stress, troublesome consonant pairs (v/w, th, s/sh), silent letters, and clear rhythm using audio playback.',
    levels: {
      Beginner: {
        objective: 'Pronounce crisp word endings and distinguish commonly confused sound pairs like V vs W and S vs SH.',
        keyRules: [
          'For V ("very", "video"), gently touch upper teeth to lower lip; for W ("water", "work"), round your lips in a circle without touching teeth.',
          'Do not drop final consonants like -t, -d, -s, or -k ("test", "worked", "books").',
        ],
        examples: [
          {
            label: 'Minimal Pair Drill',
            sample: 'vine vs wine · vest vs west · seat vs sheet · three vs tree',
            note: 'Click Listen to hear clear mouth-position contrast.',
          },
        ],
        listenPhrase: 'Very warm water works well. Three thin thinkers thought through the theory.',
        exercisePrompt:
          'Practice saying "Very warm water" and "Three thin thinkers" aloud, then note which sound feels trickiest so AI can give tongue/lip placement tips.',
        quickCheck: {
          question: 'How do you pronounce the English "W" sound cleanly (as in "work")?',
          options: [
            'Biting your lower lip with your upper teeth',
            'Rounding your lips into a small circle without teeth touching lip',
            'Pressing your tongue against your front teeth',
            'Dropping the sound completely',
          ],
          correctIndex: 1,
          explanation: 'Rounded lips produce W; upper teeth on lower lip produce V.',
        },
      },
      Intermediate: {
        objective: 'Master syllable stress patterns (PROject noun vs proJECT verb) and -ed past endings (/t/, /d/, /ɪd/).',
        keyRules: [
          'Two-syllable nouns usually stress the 1st syllable (REcord, PREsent); verbs often stress the 2nd (reCORD, preSENT).',
          'Past -ed only adds an extra syllable (/ɪd/) after t or d ("wanted", "decided")—NOT in "worked" (/wɜːrkt/).',
        ],
        examples: [
          {
            label: 'Stress Shift',
            sample: 'We will preSENT our PROject data and reCORD a clean REcord.',
            note: 'Listening to syllable stress instantly makes speech sound natural.',
          },
        ],
        listenPhrase: 'We worked all morning, decided on a clear design, and will present our project today.',
        exercisePrompt:
          'Group these verbs by -ed pronunciation (/t/, /d/, /ɪd/): worked, played, started, helped, needed, watched, and use 3 in sentences.',
        quickCheck: {
          question: 'How many syllables does the past-tense verb "worked" have?',
          options: ['2 syllables (work-ed)', '1 syllable (/wɜːrkt/)', '3 syllables', 'Silent k'],
          correctIndex: 1,
          explanation: 'After voiceless /k/, -ed sounds like a crisp /t/ inside the same single syllable.',
        },
      },
      Advanced: {
        objective: 'Use sentence-level stress, intonation contours, and thought-group chunking for maximum clarity.',
        keyRules: [
          'Stress content words (nouns, main verbs, key numbers) while lightly gliding through function words (to, of, and, the).',
          'Use rising intonation for open checking and falling intonation to sound decisive on statements.',
        ],
        examples: [
          {
            label: 'Thought-Group Chunking',
            sample: 'If we automate testing / before Friday’s release / we prevent costly rollbacks.',
            note: 'Short natural chunks make long sentences effortless to follow.',
          },
        ],
        listenPhrase: 'If we automate testing, before Friday’s release, we prevent costly rollbacks.',
        exercisePrompt:
          'Mark where you would pause and which 3 words you would emphasize in: "Although deadlines are tight, clear testing protects our users."',
        quickCheck: {
          question: 'Which words normally receive primary stress in an English sentence?',
          options: [
            'Articles like "a" and "the"',
            'Content words carrying core meaning (nouns, main verbs, key contrasts)',
            'Prepositions like "of" and "in"',
            'Every single syllable equally',
          ],
          correctIndex: 1,
          explanation: 'Stressing meaning-carrying words creates natural English rhythm and focus.',
        },
      },
    },
  },
  {
    id: 'listening-speaking-activities',
    title: 'Listening & Speaking Activities',
    category: 'Speaking & Fluency',
    summary:
      'Listen to realistic audio prompts, shadow natural phrasing, and practice spoken or typed responses with AI coaching.',
    levels: {
      Beginner: {
        objective: 'Listen closely to a short message and respond accurately without missing key details.',
        keyRules: [
          'Listen once for the main topic, and a second time for specific names, times, and actions.',
          'Repeat the speaker’s rhythm aloud (shadowing) right after listening.',
        ],
        examples: [
          {
            label: 'Campus Audio Prompt',
            sample: '"Hey! Our study group moved from Room 204 to the Library 2nd Floor at 5 PM. Can you bring your notes?"',
            note: 'Click Play Prompt above to practice listening + answering.',
          },
        ],
        listenPhrase:
          'Hey, quick update! Our study group moved from Room 204 to the Library second floor at 5 PM today. Could you bring your summary notes?',
        exercisePrompt:
          'Click "Listen to Prompt" above, then speak (using Voice Mic) or type a polite 2–3 sentence reply confirming the new room, time, and notes.',
        quickCheck: {
          question: 'What is "shadowing" in language speaking practice?',
          options: [
            'Memorizing grammar tables silently',
            'Listening to a speaker and repeating their rhythm and pronunciation aloud right behind them',
            'Turning off audio completely',
            'Writing only single words',
          ],
          correctIndex: 1,
          explanation: 'Shadowing trains mouth muscles, intonation, and listening focus simultaneously.',
        },
      },
      Intermediate: {
        objective: 'Paraphrase spoken information accurately and ask a relevant clarifying question.',
        keyRules: [
          'Confirm key commitments aloud ("Just to confirm, we submit slides by Thursday noon?").',
          'Listen for contrast cues ("actually", "instead", "except") that modify earlier details.',
        ],
        examples: [
          {
            label: 'Client/Mentor Audio Scenario',
            sample: '"Thanks for the draft—let us skip section three for now and focus Friday’s review on user onboarding."',
            note: 'Practice summarizing what changed.',
          },
        ],
        listenPhrase:
          'Thanks for sending the draft. Let us postpone section three until next sprint and focus Friday’s review entirely on user onboarding.',
        exercisePrompt:
          'Listen to the prompt above, then write or speak a clear confirmation reply summarizing the updated plan for Friday.',
        quickCheck: {
          question: 'Why should you paraphrase back instructions after a verbal briefing?',
          options: [
            'To catch misunderstandings immediately before spending hours on the wrong task',
            'To sound repetitive',
            'To extend the meeting unnecessarily',
            'To avoid taking notes',
          ],
          correctIndex: 0,
          explanation: 'A 10-second confirmation prevents costly rework.',
        },
      },
      Advanced: {
        objective: 'Synthesize rapid multi-point audio briefs and respond persuasively on the spot.',
        keyRules: [
          'Capture 3 bullet triggers while listening rather than trying to transcribe every word.',
          'Respond in structured order: Acknowledge → Address Priority 1 → Propose Next Step.',
        ],
        examples: [
          {
            label: 'Rapid Decision Brief',
            sample: '"Latency spiked after noon, two users reported timeout errors, and marketing launches tomorrow—what is our plan?"',
            note: 'Respond calmly in 3 structured sentences.',
          },
        ],
        listenPhrase:
          'Traffic doubled after noon, two checkout requests timed out, and our webinar starts tomorrow morning. Walk me through our immediate plan.',
        exercisePrompt:
          'Listen to the rapid brief above and deliver a calm, 3-sentence action plan addressing diagnosis, safety, and tomorrow’s readiness.',
        quickCheck: {
          question: 'What note-taking habit helps most during fast spoken meetings?',
          options: [
            'Trying to type every single word verbatim',
            'Jotting brief keywords grouped into Decisions, Questions, and Action Owners',
            'Not listening until the end',
            'Drawing unrelated doodles',
          ],
          correctIndex: 1,
          explanation: 'Keyword buckets free mental attention for active listening and smart follow-ups.',
        },
      },
    },
  },
  {
    id: 'confidence-building-activities',
    title: 'Confidence-Building Activities',
    category: 'Speaking & Fluency',
    summary:
      'Replace fear of mistakes with structured 60-second speaking frameworks (PREP & What/So What/Now What) and practical mindset drills.',
    levels: {
      Beginner: {
        objective: 'Speak for 30–60 seconds continuously without self-criticizing minor grammar slips.',
        keyRules: [
          'Perfection is not the prerequisite for speaking—clarity and kindness to your audience come first.',
          'If you make a tiny slip, smile, fix it naturally once, and keep moving forward.',
        ],
        examples: [
          {
            label: 'Self-Correction Without Panic',
            sample: '"Yesterday I go—sorry, yesterday I went to the tech meetup and met two mentors."',
            note: 'Calm one-word fix keeps momentum intact.',
          },
        ],
        listenPhrase: 'Communication improves through practice, not silence. Every clear sentence builds real confidence.',
        exercisePrompt:
          '60-Second Impromptu Challenge: Write or speak 4 honest sentences on "One skill I am proud of learning recently and why."',
        quickCheck: {
          question: 'What is the healthiest reaction if you make a small grammar slip while speaking?',
          options: [
            'Stop speaking and apologize five times',
            'Briefly correct yourself if needed for clarity and continue calmly',
            'Switch off your camera/mic',
            'Memorize a dictionary before ever speaking again',
          ],
          correctIndex: 1,
          explanation: 'Listeners care about your message far more than minor slips.',
        },
      },
      Intermediate: {
        objective: 'Use the PREP framework (Point, Reason, Example, Point) to speak confidently without memorizing scripts.',
        keyRules: [
          'P: State your main Point in 1 sentence.',
          'R: Give 1 clear Reason why.',
          'E: Share 1 short Example.',
          'P: Restate your Point smoothly.',
        ],
        examples: [
          {
            label: 'PREP Example',
            sample:
              'Daily reading builds better writing (P) because you absorb natural phrasing (R). Even 10 pages a day noticeably improves vocabulary (E). That is why daily reading is my top writing habit (P).',
            note: 'Never go blank in Q&A again.',
          },
        ],
        listenPhrase: 'Point, Reason, Example, Point gives any impromptu answer an instant beginning, middle, and confident ending.',
        exercisePrompt:
          'Use PREP (Point, Reason, Example, Point) to answer: "Should every student learn basic coding?"',
        quickCheck: {
          question: 'In the PREP speaking framework, what does the "E" stand for?',
          options: ['Emotion', 'Example (concrete evidence or mini story)', 'Exaggeration', 'Exit'],
          correctIndex: 1,
          explanation: 'One vivid Example turns an abstract opinion into a memorable point.',
        },
      },
      Advanced: {
        objective: 'Maintain composure in high-stakes panels, debates, and unfamiliar rooms.',
        keyRules: [
          'Reframe adrenaline ("I am nervous") as readiness ("I am energized to help this audience").',
          'Slow your first two sentences intentionally and anchor eye contact with friendly faces.',
        ],
        examples: [
          {
            label: 'Composure Under Pressure',
            sample: '"That is an important perspective—let me address both the short-term cost and long-term benefit."',
            note: 'Calm tone signals authority immediately.',
          },
        ],
        listenPhrase: 'Channel nervous energy into deliberate pacing on your opening two sentences, and the room settles with you.',
        exercisePrompt:
          'Write a 4-sentence confident response defending a project decision when someone challenges its timeline in a review.',
        quickCheck: {
          question: 'Which physical habit immediately slows racing speaking speed under pressure?',
          options: [
            'Holding your breath',
            'Taking one steady exhale before starting and pausing at punctuation',
            'Reading faster to finish early',
            'Crossing your arms tightly',
          ],
          correctIndex: 1,
          explanation: 'A steady exhale lowers heart rate and sets an authoritative cadence.',
        },
      },
    },
  },
  {
    id: 'email-professional-writing',
    title: 'Email & Professional Writing',
    category: 'Writing & Clarity',
    summary:
      'Write crisp subject lines, polite internship outreach, meeting follow-ups, and scannable workplace emails.',
    levels: {
      Beginner: {
        objective: 'Structure a polite, easy-to-read email with a clear Subject, Greeting, Purpose, Ask, and Sign-off.',
        keyRules: [
          'Write specific subject lines ("Request for Python Lab Feedback – Aarav Mehta") instead of "Hi" or "Doubt".',
          'Keep paragraphs to 2–3 lines max and state your ask in the first two sentences.',
        ],
        examples: [
          {
            label: 'Email to Professor/Mentor',
            sample:
              'Subject: Question on Week 4 Assignment Deadline\n\nDear Dr. Sharma,\nI hope you are well. Could you please clarify whether the diagram should be included inside the PDF or uploaded separately?\n\nThank you,\nAarav Mehta',
            note: 'Polite, concise, immediately answerable.',
          },
        ],
        listenPhrase: 'A specific subject line and a clear two-sentence ask ensure your email gets read and answered quickly.',
        exercisePrompt:
          'Write a complete email (with Subject, Greeting, Body, Sign-off) asking a professor or mentor for a 15-minute project review.',
        quickCheck: {
          question: 'Which email subject line is most professional and effective?',
          options: [
            'Urgent doubt pls reply!!',
            'Hi',
            'Internship Application – Frontend Engineering (Aarav Mehta)',
            'Question',
          ],
          correctIndex: 2,
          explanation: 'Specific subject lines tell recipients the exact topic and sender at a glance.',
        },
      },
      Intermediate: {
        objective: 'Write persuasive internship outreach, polite follow-ups, and clean bulleted action summaries.',
        keyRules: [
          'Lead with value: mention a specific project or reason you are reaching out.',
          'Wait 4–5 business days before sending a brief, gracious follow-up.',
        ],
        examples: [
          {
            label: 'Polite Follow-Up',
            sample:
              'I wanted to follow up briefly on my internship application sent last Tuesday. I remain very enthusiastic about contributing to your backend team and would welcome a brief conversation.',
            note: 'Zero guilt-tripping, high professionalism.',
          },
        ],
        listenPhrase: 'I wanted to follow up briefly on my application from last Tuesday and reiterate my enthusiasm for contributing to your team.',
        exercisePrompt:
          'Write a 4–5 sentence internship outreach email highlighting 1 relevant skill/project and requesting a brief chat.',
        quickCheck: {
          question: 'When following up on an unanswered professional email, what tone works best?',
          options: [
            'Demanding why they have not replied yet',
            'Brief, polite, restating context and clear next step',
            'Sending five emails in one day',
            'Writing in all capital letters',
          ],
          correctIndex: 1,
          explanation: 'A courteous, concise bump respects busy schedules while keeping you top of mind.',
        },
      },
      Advanced: {
        objective: 'Draft executive-ready memos, BLUF (Bottom Line Up Front) updates, and sensitive escalations.',
        keyRules: [
          'Put the decision, deadline, or key takeaway in the very first sentence (BLUF).',
          'Use bold action owners and dates in multi-team recaps so nothing slips.',
        ],
        examples: [
          {
            label: 'BLUF Executive Update',
            sample:
              'Bottom Line: We are on track for Friday’s release pending final QA sign-off by Thursday 3 PM.\n\n• Completed: API rate limiting\n• Action Needed: Design sign-off (Priya, Wed 5 PM)',
            note: 'Scannable in 10 seconds by busy leaders.',
          },
        ],
        listenPhrase: 'Bottom line up front: we are on track for Friday’s launch, with one final sign-off scheduled for Thursday afternoon.',
        exercisePrompt:
          'Write a BLUF project update email summarizing 2 completed milestones, 1 risk, and 1 clear action item with owner and date.',
        quickCheck: {
          question: 'What does BLUF stand for in professional writing?',
          options: [
            'Build Long Unstructured Feedback',
            'Bottom Line Up Front (putting the core conclusion or ask first)',
            'Brief Letters Under Footnotes',
            'Begin Late Until Finalized',
          ],
          correctIndex: 1,
          explanation: 'BLUF ensures busy readers immediately grasp the key message even if they skim.',
        },
      },
    },
  },
];
