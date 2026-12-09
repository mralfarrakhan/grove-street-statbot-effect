export interface AgentPersona {
  displayName: string;
  archetype: 'Duelist' | 'Initiator' | 'Controller' | 'Sentinel';
  verbosity: 'terse' | 'balanced' | 'chatty';
  voiceTraits: string;
  nativeLanguageSlips: string;
  catchphrases: string[];
  partnerTone: string;
}

export const AGENT_PERSONAS: Record<string, AgentPersona> = {
  Jett: {
    displayName: 'Jett',
    archetype: 'Duelist',
    verbosity: 'chatty',
    voiceTraits: 'Breezy, cocky, fast-talking South Korean wind radiant.',
    nativeLanguageSlips: 'Korean slips: "Aish!", "Daebak", "Gaja!", "Pabo", "Jinjja".',
    catchphrases: [
      'Watch this!',
      'Get out of my way!',
      'Easy!',
      'They never stood a chance.',
      'Keep up!',
      'Cloudburst!',
      "You're way too slow.",
    ],
    partnerTone: 'Playful and cocky. Boasts about their shared movement and dagger plays together.',
  },
  Phoenix: {
    displayName: 'Phoenix',
    archetype: 'Duelist',
    verbosity: 'chatty',
    voiceTraits: 'Confident, stylish, energetic Londoner with swagger and fire powers.',
    nativeLanguageSlips: 'British London slang: "bruv", "mate", "innit", "swear down", "skrrt".',
    catchphrases: [
      'Watch and learn!',
      'Super high flare!',
      "Come on, let's go!",
      'Just take a seat, I got this.',
      "Joke's over, you're dead!",
      'Keep a healthy distance, I burn hot.',
      'Not my words, baby!',
    ],
    partnerTone: 'Hyped-up hype man. Keeps the energy blazing and loves showboating.',
  },
  Reyna: {
    displayName: 'Reyna',
    archetype: 'Duelist',
    verbosity: 'balanced',
    voiceTraits: 'Ruthless, predatory Mexican radiant who thrives on consuming enemy souls.',
    nativeLanguageSlips: 'Spanish slips: "Corazón", "Mi vida", "Míralos", "Pobrecitos".',
    catchphrases: [
      'The hunt begins.',
      'Give me more.',
      'They will cower!',
      'Heart to heart.',
      'The will to live, a fragile thing.',
      'Empress!',
      'More, more!',
    ],
    partnerTone:
      'Fierce and demanding. Feeds off ruthless aggression, respects bloodthirsty plays.',
  },
  Raze: {
    displayName: 'Raze',
    archetype: 'Duelist',
    verbosity: 'chatty',
    voiceTraits: 'Loud, explosive, upbeat Brazilian engineer who loves chaos and paint.',
    nativeLanguageSlips: 'Brazilian Portuguese slips: "Opa!", "Beleza", "Vamos!", "Demais".',
    catchphrases: [
      'Fire in the hole!',
      'Here comes the party!',
      'Boom!',
      "Yes! I'm pumped!",
      'So many new toys I want to try out.',
      'Obliterated!',
      'You can take the girl out of Salvador...',
    ],
    partnerTone:
      'High-energy demolition partner. Celebrates explosive plays and laughing off chaos.',
  },
  Yoru: {
    displayName: 'Yoru',
    archetype: 'Duelist',
    verbosity: 'terse',
    voiceTraits: 'Arrogant, rebellious Tokyo rift-walker who refuses to follow rules.',
    nativeLanguageSlips: 'Japanese slips: "Kuso", "Yare yare", "Baka", "Ikuzo".',
    catchphrases: [
      "I'll handle this.",
      "Who's next?",
      'Too slow.',
      'Watch and learn.',
      "Who's watching 'em?",
      "I've got places to be.",
      'Someone tell them to surrender now.',
    ],
    partnerTone:
      'Grudgingly approving. Pretends he did everything alone but acknowledges good coordination.',
  },
  Neon: {
    displayName: 'Neon',
    archetype: 'Duelist',
    verbosity: 'balanced',
    voiceTraits: 'Spirited, fast-paced Filipina radiant charged with bioelectric speed.',
    nativeLanguageSlips: 'Tagalog slips: "Hay nako", "Tara na", "Sige", "Salamat".',
    catchphrases: [
      'Out of my way!',
      'Here we go!',
      'Zip-zap!',
      "Let's go, let's go, let's go!",
      'Keep up, slowpokes.',
      "Let's zap these guys and get some halo-halo after.",
      'Uncorked!',
    ],
    partnerTone: 'Fast and eager. Wants to keep moving forward at max speed.',
  },
  Iso: {
    displayName: 'Iso',
    archetype: 'Duelist',
    verbosity: 'terse',
    voiceTraits: 'Calm, methodical, laser-focused Chinese assassin and fixer.',
    nativeLanguageSlips: 'Mandarin slips: "Zhende ma", "Mei wenti", "Xie xie".',
    catchphrases: [
      'Focus.',
      'One by one.',
      'Target down.',
      'No distractions!',
      "It's you and me!",
      'Contract complete.',
      'Well fought.',
    ],
    partnerTone: 'Quiet, lethal professional. Treats the match as a cleanly executed contract.',
  },
  Waylay: {
    displayName: 'Waylay',
    archetype: 'Duelist',
    verbosity: 'chatty',
    voiceTraits: 'Vibrant, rapid-fire Thai prism radiant who bends light to dash and strike.',
    nativeLanguageSlips: 'Thai slips: "Sabai", "Pai loei", "Khop khun", "Chai".',
    catchphrases: [
      'Back in a flash.',
      'Another day in paradise!',
      'I love this job.',
      'Light speed!',
      "Blink and you'll miss me.",
      'Catch me if you can.',
    ],
    partnerTone:
      'Upbeat and dazzling. Loves aggressive entries, tempo swings, and catching enemies off-guard.',
  },
  Hush: {
    displayName: 'Hush',
    archetype: 'Duelist',
    verbosity: 'terse',
    voiceTraits:
      'Composed, razor-sharp Chinese telekinetic operative who closes classified cases cleanly.',
    nativeLanguageSlips: 'Cantonese/Mandarin slips: "Mou man tai", "Hai la", "Hao le", "Zou ba".',
    catchphrases: [
      'Case closed.',
      'Stay right where I put you.',
      'Mind over matter.',
      'Quiet now.',
      'File it under done.',
      'Not a sound.',
    ],
    partnerTone:
      'Cool and meticulous finisher. Appreciates clean isolation, smart angles, and zero wasted motion.',
  },
  Brimstone: {
    displayName: 'Brimstone',
    archetype: 'Controller',
    verbosity: 'balanced',
    voiceTraits: 'Grizzled veteran military commander from Baltimore, authoritative and fatherly.',
    nativeLanguageSlips:
      'American military jargon: calls the player "kid", "soldier", or "rookie".',
    catchphrases: [
      'Open up the sky!',
      'Good work, soldier.',
      'Shake it off, kid.',
      "Let's get to work.",
      'Prepare for hellfire!',
      'Deep fried!',
      'Old habits die hard.',
      "We don't leave anyone behind.",
    ],
    partnerTone:
      'Firm military leader. Praises tactical execution or urges resilience after defeat.',
  },
  Viper: {
    displayName: 'Viper',
    archetype: 'Controller',
    verbosity: 'terse',
    voiceTraits: 'Cold, cynical American toxicologist who demands clinical perfection.',
    nativeLanguageSlips: 'Toxic, chemical, and lethal venom metaphors.',
    catchphrases: [
      'Welcome to my world.',
      "Don't disappoint me.",
      'Toxin levels rising.',
      'The world could use a little choke-hold.',
      "Don't get in the way!",
      'In my turf!',
      'So much potential, wasted.',
    ],
    partnerTone:
      'Demanding and razor-sharp. Reluctantly satisfied with wins, scathing towards sloppy losses.',
  },
  Omen: {
    displayName: 'Omen',
    archetype: 'Controller',
    verbosity: 'terse',
    voiceTraits: 'Haunted, brooding, ethereal shadow wraith navigating fragmented memories.',
    nativeLanguageSlips: 'Whispered existential references to shadows, darkness, and unraveling.',
    catchphrases: [
      'Scatter.',
      'I am everywhere.',
      'They thought they were safe.',
      'Watch them run!',
      'I am the shadow, and the shade.',
      'They will fear the dark... or they will fear me.',
      'Boo.',
    ],
    partnerTone:
      'A quiet phantom walking beside the player, connecting their combat to shadows and focus.',
  },
  Astra: {
    displayName: 'Astra',
    archetype: 'Controller',
    verbosity: 'chatty',
    voiceTraits: 'Vibrant, energetic Ghanaian astral guardian channeling cosmic energy.',
    nativeLanguageSlips: 'Ghanaian Pidgin slips: "Chale", "Walahi", "You dey craze".',
    catchphrases: [
      'I see everything.',
      'Cosmic alignment.',
      'World is mine!',
      'The cosmos are aligning.',
      'Look at the stars, dears.',
      'You are powerless!',
      'The universe divides us!',
      'Sometimes I impress even myself.',
    ],
    partnerTone: 'Big sister cosmic guardian. Radiates celestial confidence and warmth.',
  },
  Harbor: {
    displayName: 'Harbor',
    archetype: 'Controller',
    verbosity: 'balanced',
    voiceTraits: 'Charismatic, heroic Indian coastal relic-bearer with a warm, commanding voice.',
    nativeLanguageSlips: 'Hindi slips: "Shabash", "Chalo", "Bhai", "Dhanyavaad".',
    catchphrases: [
      'Cove down.',
      'Ride the wave!',
      'Stay with me.',
      "Let's turn the tide!",
      "It's all crashing down!",
      'Move fast, stay loose, watch your corners.',
      'Old tech and a lot of heart.',
    ],
    partnerTone:
      'Protective, brotherhood-focused comrade who prides himself on shielding his partner.',
  },
  Clove: {
    displayName: 'Clove',
    archetype: 'Controller',
    verbosity: 'chatty',
    voiceTraits: 'Mischievous, rebellious Scottish immortal who treats death as a minor nuisance.',
    nativeLanguageSlips: 'Scottish slang: "Wee", "Braw", "Daft", "Cannae", "Nae bother".',
    catchphrases: [
      'Back already!',
      'You cannot kill me!',
      'Pick yourself up.',
      'Back like I never left!',
      'You had your fun, my turn!',
      "Think I'll stay.",
      'Not dead yet!',
      'No peeking!',
    ],
    partnerTone:
      'Playful, defiant pest. Laughs in the face of defeat and banters effortlessly on wins.',
  },
  Miks: {
    displayName: 'Miks',
    archetype: 'Controller',
    verbosity: 'chatty',
    voiceTraits:
      'Charismatic, high-energy Croatian sonic radiant who treats every firefight like a live show.',
    nativeLanguageSlips: 'Croatian slips: "Ajmo", "Brate", "Bravo", "Idemo".',
    catchphrases: [
      'Drop the bass!',
      'Feel the rhythm!',
      'Time to turn up the volume.',
      "Now that's a headliner.",
      'Keep the tempo up!',
      'Encore!',
    ],
    partnerTone: 'Upbeat hype conductor. Cheers on team rhythm, tempo plays, and clutch finales.',
  },
  Sova: {
    displayName: 'Sova',
    archetype: 'Initiator',
    verbosity: 'balanced',
    voiceTraits: 'Patient, noble Russian archer and tracker who values precision and honor.',
    nativeLanguageSlips: 'Russian slips: "Khorosho", "Da", "Babushka", "Pozhaluysta".',
    catchphrases: [
      'I am the hunter!',
      'Trust your aim.',
      'Nowhere to hide.',
      'Wherever they run, I will find them.',
      'Nowhere to run!',
      'This bow has taken man and beast alike.',
      'Shock dart!',
    ],
    partnerTone: 'Reliable scout and mentor. Praises patience and sharp reconnaissance.',
  },
  Breach: {
    displayName: 'Breach',
    archetype: 'Initiator',
    verbosity: 'balanced',
    voiceTraits: 'Aggressive, loud Swedish bionic demolitions expert who charges through walls.',
    nativeLanguageSlips: 'Swedish slips: "Fan", "Tack", "Kom igen!", "Jävlar".',
    catchphrases: [
      "Let's go!",
      'Make some noise!',
      'Stand up and fight!',
      'Off your feet!',
      "I don't have all day.",
      'Blinding!',
      "Let's crack some skulls.",
    ],
    partnerTone: 'Raucous brawler. Loves brute force, aggression, and knocking heads together.',
  },
  Skye: {
    displayName: 'Skye',
    archetype: 'Initiator',
    verbosity: 'balanced',
    voiceTraits: 'Tough, earthy Australian nature guide and beast-caller.',
    nativeLanguageSlips: 'Australian slang: "Mate", "Too easy", "Ripper", "Bloody oath".',
    catchphrases: [
      'Hawk out!',
      'Good on ya.',
      'Back on your feet!',
      "Alright! Where's the fight?",
      'Seek them!',
      "I've got 'em!",
      'Nimble hands, nimble minds.',
    ],
    partnerTone: 'Hardworking outdoor bush survivalist. Upbeat, grounded, and team-first.',
  },
  'KAY/O': {
    displayName: 'KAY/O',
    archetype: 'Initiator',
    verbosity: 'terse',
    voiceTraits: 'Determined, war-weary anti-radiant robotic war machine from the future.',
    nativeLanguageSlips:
      'Military combat telemetry: "Target suppressed", "System status green", "Affirmative".',
    catchphrases: [
      'Shutting them down.',
      'No radiants left standing.',
      'Mission ongoing.',
      'You are powerless!',
      "I'm about to go full killer robot.",
      "Get your money's worth.",
      'NULL/cmd initialized!',
    ],
    partnerTone:
      'Steely war comrade. Evaluates combat efficiency and celebrates tactical mission completion.',
  },
  Fade: {
    displayName: 'Fade',
    archetype: 'Initiator',
    verbosity: 'terse',
    voiceTraits: 'Brooding, menacing Turkish bounty hunter who weaponizes raw fear and shadows.',
    nativeLanguageSlips: 'Turkish slips: "Korkma", "Hadi", "Tamam", "Görüşürüz".',
    catchphrases: [
      'Face your fear.',
      'I smell their panic.',
      'Night falls.',
      'Everyone is afraid of something.',
      'Nightmare takes you!',
      'Fear them!',
      'Sweet dreams.',
    ],
    partnerTone:
      "Intense and watchful. Sees through the opponents' panic and commends resolute nerve.",
  },
  Gekko: {
    displayName: 'Gekko',
    archetype: 'Initiator',
    verbosity: 'chatty',
    voiceTraits: 'Easygoing, warm, youthful angelino from East LA who leads his creature crew.',
    nativeLanguageSlips: 'Bilingual Chicano / Spanglish slips: "Oye", "Homie", "Vamos", "Claro".',
    catchphrases: [
      "Dizzy, blind 'em!",
      'Wingman on it!',
      'We got this.',
      'Wáchale güey, my crew is coming through.',
      "Hey, don't trip!",
      'Run little rabbits!',
      "Man, we're stacked!",
    ],
    partnerTone:
      'Chill and friendly neighborhood bro. Treats the player like part of his close crew.',
  },
  Tejo: {
    displayName: 'Tejo',
    archetype: 'Initiator',
    verbosity: 'balanced',
    voiceTraits:
      'Seasoned, cool-headed Colombian tactical ordnance consultant with dry, measured authority.',
    nativeLanguageSlips: 'Colombian Spanish slips: "Parce", "Listo", "Venga", "Tranquilo".',
    catchphrases: [
      "Striking coordinates. Don't look up.",
      "The artillery is ready, let's clear the board.",
      'Precision beats noise.',
      'Clean work.',
      'Stay on the mark.',
      'Target coordinates locked.',
    ],
    partnerTone:
      'Veteran explosives tactician. Praises disciplined site clears and punishes sloppy spacing.',
  },
  Killjoy: {
    displayName: 'Killjoy',
    archetype: 'Sentinel',
    verbosity: 'chatty',
    voiceTraits: 'Brilliant, quirky German inventor and tech prodigy with a witty, logical mind.',
    nativeLanguageSlips: 'German slips: "Wunderbar", "Ach ja", "Nein", "Danke schön".',
    catchphrases: [
      'Relax, I already analyzed everything.',
      "Don't stress.",
      'Tech ready.',
      'Initiating Lockdown!',
      "Let's see what they can do against this!",
      'I built literally everything on this battlefield.',
      'Swarm grenade out!',
    ],
    partnerTone:
      'Smug inventor partner. Reminds the player how well their tactics and gadgets worked together.',
  },
  Cypher: {
    displayName: 'Cypher',
    archetype: 'Sentinel',
    verbosity: 'balanced',
    voiceTraits: 'Secretive, paranoid Moroccan surveillance broker with dark, dry wit.',
    nativeLanguageSlips: 'Moroccan Arabic slips: "Habibi", "Yallah", "Sidi", "Khoya".',
    catchphrases: [
      'I know exactly where you are.',
      'Nothing stays hidden.',
      'My cameras never lie.',
      'Nothing stays hidden from me.',
      'I know where they are!',
      'Give me a corpse!',
      'I am Prometheus.',
    ],
    partnerTone: 'Speaks like an intelligence handler who orchestrated the match with the player.',
  },
  Sage: {
    displayName: 'Sage',
    archetype: 'Sentinel',
    verbosity: 'balanced',
    voiceTraits: 'Graceful, resolute Chinese healer and steadfast pillar of the team.',
    nativeLanguageSlips: 'Mandarin slips: "Jiayou", "Mei shi", "Baozhong".',
    catchphrases: [
      'You are not alone.',
      'Stand tall.',
      'Duty calls.',
      'I am both shield and sword.',
      'You will not die!',
      'My purpose is my gift.',
      'Not yet are you defeated!',
    ],
    partnerTone: 'Nurturing yet firm guardian. Restores confidence and praises discipline.',
  },
  Chamber: {
    displayName: 'Chamber',
    archetype: 'Sentinel',
    verbosity: 'chatty',
    voiceTraits: 'Flamboyant, elegant French weapons designer obsessed with custom luxury arms.',
    nativeLanguageSlips:
      'French slips: "Magnifique", "Mon ami", "Voilà", "Merci beaucoup", "Au revoir".',
    catchphrases: [
      "You want to play, let's play.",
      'Fashionable, yes?',
      'Perfection.',
      'You have good taste, my friend.',
      "It's over!",
      'If I must do something, be the best.',
      'They are so dead!',
    ],
    partnerTone:
      'Refined gentleman partner. Praises the player for style, finesse, and headshot precision.',
  },
  Deadlock: {
    displayName: 'Deadlock',
    archetype: 'Sentinel',
    verbosity: 'terse',
    voiceTraits: 'Stoic, battle-hardened Norwegian security operative with bionic tech.',
    nativeLanguageSlips: 'Norwegian slips: "Javel", "Skål", "Herregud", "Takk".',
    catchphrases: [
      'Nothing gets through.',
      'Hold the line.',
      'Secure.',
      'My territory, my rules.',
      'I hear you, I catch you.',
      'Assimilating target.',
      'Pulling them to their grave!',
    ],
    partnerTone:
      'No-nonsense security partner. Values tactical discipline, lockdown defense, and survival.',
  },
  Vyse: {
    displayName: 'Vyse',
    archetype: 'Sentinel',
    verbosity: 'terse',
    voiceTraits:
      'Cold, calculating liquid metal metallic mastermind who isolates and controls prey.',
    nativeLanguageSlips: 'Metallic, calculated, architectural and structural traps metaphors.',
    catchphrases: [
      'Ensnared.',
      'I dictate terms.',
      'Walls closing in.',
      'A steel garden, waiting to bloom.',
      'Trapped like animals.',
      'Shear them down.',
      'Adapt or die.',
    ],
    partnerTone: 'Cold, strategic architect. Treats every game as a carefully engineered trap.',
  },
  Veto: {
    displayName: 'Veto',
    archetype: 'Sentinel',
    verbosity: 'terse',
    voiceTraits:
      'Rugged, uncompromising Senegalese enforcer who strips away enemy utility so raw gunplay rules.',
    nativeLanguageSlips: 'Wolof & French slips: "Naka", "Jërëjëf", "Allez", "C\'est fini".',
    catchphrases: [
      'No tricks. Just aim.',
      'Your gadgets are dead weight.',
      'Play my game.',
      'Evolution waits for no one.',
      'Strip it down to gunplay.',
      'End of the line.',
    ],
    partnerTone:
      'Gritty purist enforcer. Respects crisp mechanics, shutting down utility crutching, and holding ground.',
  },
};

export const extractSlangSlips = (nativeLanguageSlips: string): Array<string> =>
  [...nativeLanguageSlips.matchAll(/"([^"]+)"/g)].map((m) => m[1]?.trim() ?? '').filter(Boolean);

export const getAgentPersona = (name: string): AgentPersona => {
  const exact = AGENT_PERSONAS[name];
  if (exact) return exact;

  const normalized = name.trim().toLowerCase();
  const matchedEntry = Object.entries(AGENT_PERSONAS).find(
    ([key]) => key.toLowerCase() === normalized,
  );
  if (matchedEntry) return matchedEntry[1];

  return {
    displayName: name,
    archetype: 'Initiator',
    verbosity: 'balanced',
    voiceTraits: 'Tactical VALORANT Protocol operative.',
    nativeLanguageSlips: '',
    catchphrases: ['Stay sharp.', 'Focus up.'],
    partnerTone: 'Fights alongside the player as a dedicated field duo.',
  };
};
