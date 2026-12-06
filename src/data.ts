declare global { interface Window { xianjiPreviewMedia?: Record<string,string> } }
export const media = (name: string) => window.xianjiPreviewMedia?.[name] ?? import.meta.env.BASE_URL + 'media/' + name

export const scenarios = [
  {
    name: 'War Thunder', file: 'armor', label: 'ARMORED ENGAGEMENT',
    events: [
      { time: 3, name: 'First contact', evidence: 'A contact enters the northern route while the player is still screened by the ridge.', advice: 'Pause just below the ridgeline and scan the approach before advancing.', alternative: 'Hold the lower route and wait for the contact to cross open ground.', confidence: 89 },
      { time: 9, name: 'Exposed crossing', evidence: 'The crossing gives the eastern contact an uninterrupted line of sight for several seconds.', advice: 'Use the ridge to break line of sight before making the crossing.', alternative: 'Take the longer western approach under cover.', confidence: 78 },
      { time: 15, name: 'Return to cover', evidence: 'The vehicle moves back behind the ridge after exposing its flank.', advice: 'Plan a reverse route before peeking so you can retreat without turning.', alternative: 'Hold at the previous position and wait for an opening.', confidence: 84 },
    ],
    metrics: [['Time exposed', '6.2 s', '9.4 s'], ['Cover opportunities', '2 of 3', '1 of 3']],
    mechanics: 'Sightlines, cover, vehicle positioning and route choice.',
    features: 'Illustrative contact markers, exposure review and route comparison.',
    contribution: 'Propose a replay annotation format and label examples of safe crossings.'
  },
  {
    name: 'Illegal Soccer', file: 'pitch', label: 'TRANSITION PLAY',
    events: [
      { time: 3, name: 'Possession recovered', evidence: 'The ball changes possession near the center line and an outlet opens on the left.', advice: 'Scan the wide lane before receiving so the first pass can release pressure.', alternative: 'Recycle possession through the nearest supporting teammate.', confidence: 87 },
      { time: 9, name: 'Passing lane closes', evidence: 'A defender steps between the ball carrier and the central runner.', advice: 'Switch play wide while support can still receive facing forward.', alternative: 'Retain possession and wait for the runner to check back.', confidence: 73 },
      { time: 15, name: 'Overload on the wing', evidence: 'Two attackers draw one defender toward the touchline, opening space inside.', advice: 'Use the extra attacker to pull the defender out before playing inside.', alternative: 'Keep the ball wide and reset if the second defender recovers.', confidence: 81 },
    ],
    metrics: [['Passing lanes seen', '2 of 3', '1 of 3'], ['Support runs', '4', '2']],
    mechanics: 'Possession, passing lanes, support runs and transitions.',
    features: 'Illustrative turnovers, spacing review and alternative passing choices.',
    contribution: 'Share consented clips and tag moments where a passing lane opens or closes.'
  },
]

export const stages = [
  { name: 'Gameplay capture', icon: 'capture', detail: 'Collect a local replay, clip, or sequence of frames for review after a match.', stack: 'Candidate inputs include replay files and platform capture APIs.', hardware: 'Local storage for the source media.', limit: 'Replay and capture formats vary by game.' },
  { name: 'Event detection', icon: 'pulse', detail: 'Find moments worth reviewing and attach a time range to the source footage.', stack: 'Temporal sampling and game-specific labeling rules.', hardware: 'CPU decoding and memory for sampled frames.', limit: 'HUD changes or missing context can affect detection.' },
  { name: 'Local vision inference', icon: 'eye', detail: 'Describe what is visible in selected frames and preserve evidence for review.', stack: 'A locally bundled vision model and compatible inference runtime are candidates.', hardware: 'Available memory and acceleration depend on the selected runtime.', limit: 'Occlusion and ambiguous scenes can reduce confidence.' },
  { name: 'Tactical reasoning', icon: 'nodes', detail: 'Connect observations to game mechanics and compare plausible decisions.', stack: 'Pack-specific rules and structured observations.', hardware: 'Depends on the selected reasoning and vision runtimes.', limit: 'Player intent is often absent from the footage.' },
  { name: 'Personalised coaching', icon: 'spark', detail: 'Turn the review into evidence-linked feedback and small goals for future matches.', stack: 'Local review history and evidence-backed recommendation templates.', hardware: 'Local storage for reviews and preferences.', limit: 'Longitudinal improvement requires comparable matches and reliable labels.' },
]
export const hardware = [
  {name: 'CPU', summary: 'A potential fallback for devices without a compatible GPU. Review sampled frames after the match.', resource: 'System RAM and CPU time', mode: 'Post-match batch processing'},
  {name: 'Integrated graphics', summary: 'Potential acceleration on compatible drivers and runtimes. Model buffers may share memory with the system.', resource: 'Shared system memory', mode: 'Hardware-aware post-match review'},
  {name: 'Dedicated GPU', summary: 'Potential acceleration with a supported runtime. The selected model and frame budget determine memory use.', resource: 'Dedicated video memory', mode: 'GPU-accelerated post-match review'},
]
export const research = [
  { name: 'Benchmark methods', type: 'Methodology', text: 'Use labeled clips with known event timestamps. Report event precision and recall, seek error, runtime, and peak memory by hardware and model. Record the model version, capture format, resolution, and driver alongside every run.' },
  { name: 'Capture-to-coaching pipeline', type: 'Technical design', text: 'The proposed pipeline samples evidence from local footage, detects events, and connects observations to coaching. Keep frame timestamps and source evidence available for human review.' },
  { name: 'Known limitations', type: 'Research notes', text: 'Occlusion, unfamiliar HUDs, and missing team context make intent and outcomes difficult to infer. Mark uncertain moments for review and measure false positives on negative clips.' },
  { name: 'Experiment and benchmark register', type: 'Awaiting evidence', text: 'This register currently has no verified experiment logs, failed runs, benchmark results, or engine development updates. Record negative results alongside successful runs when the project makes evidence available.' },
]
export const milestones = [
  { name: 'Interactive research website', status: 'Implemented here', text: 'The website includes local illustrative clips, event-linked coaching, and the proposed architecture.' },
  { name: 'First local replay pipeline', status: 'Proposed', text: 'Import a replay or clip, sample frames locally, and build a timestamped event index.' },
  { name: 'Validate vision and reasoning', status: 'Proposed', text: 'Build a labeled evaluation set and record accuracy, runtime, and peak memory across hardware tiers.' },
  { name: 'Publish the first intelligence pack', status: 'Proposed', text: 'Define support criteria and validate a pack on representative footage before listing it as implemented.' },
]

