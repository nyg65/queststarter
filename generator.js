'use strict';
// Template-based generator. Swap `generate` for an LLM call later; keep the returned shape.

const TYPES = {
  bot: {
    label: 'Bot', kw: ['bot', 'discord', 'telegram', 'slack', 'twitch'],
    stack: [['Node.js + discord.js (or Telegram/Slack SDK)', 'Best docs and examples for chat bots; easy for AI tools to write.'], ['SQLite (better-sqlite3)', 'Zero-setup storage for user data and stats.'], ['Railway / Fly.io', 'Cheap always-on hosting; bots need a long-running process.'], ['dotenv', 'Keep tokens out of the repo.']],
    must: ['Connect the bot and respond to one slash command', 'Store per-user data in SQLite', 'One useful command that delivers the core value', 'Help command listing everything'],
    boss: 'Reliable data ingestion / API integration without hitting rate limits',
  },
  game: {
    label: 'Game', kw: ['game', 'platformer', 'rpg', 'roguelike', 'shooter', 'puzzle', 'arcade', 'tower defense', 'tower defence', 'card game', 'multiplayer', 'unity', 'godot', 'flight sim', 'racing sim', 'city builder', 'colony sim', 'life sim', 'tycoon', 'escape room', 'vr game', 'sim game', 'farming sim', 'fishing sim', 'cozy sim', 'space sim', 'driving sim', 'simulator', 'roblox', 'obby', 'unreal', 'deckbuilder', 'board game', 'chess', 'tic tac toe', 'strategy game', 'turn-based', 'turn based', 'text adventure', 'trivia game', 'word game', 'visual novel', 'dating sim', 'vampire survivors', 'survivors-like', 'survivorslike', 'bullet heaven', 'horde survival'],
    stack: [['Phaser 3 + Vite', 'Fast 2D browser game framework; huge example base AI knows well.'], ['TypeScript', 'Catches bugs in game-state logic early.'], ['Itch.io / Netlify', 'Free, instant sharing of playable builds.'], ['Kenney.nl assets', 'Free CC0 art/sound so you can ship without an artist.']],
    must: ['Player character that moves and has a goal', 'One enemy or obstacle type', 'Win / lose condition and restart', 'Score or progress display'],
    boss: 'Game feel: collision, difficulty curve, and juice (sound, particles, screen shake)',
  },
  agent: {
    label: 'AI Agent', kw: ['agent', 'agentic', 'autonomous', 'assistant', 'copilot', 'llm', 'gpt', 'chatbot', 'rag', 'ai '],
    stack: [['TypeScript or Python', 'Both have first-class LLM SDKs.'], ['OpenAI / Anthropic / xAI API (behind one wrapper)', 'Keep the model swappable.'], ['Tool-calling with JSON schemas', 'Agents = LLM + tools + a loop; start with 2 tools.'], ['SQLite or Postgres for memory/logs', 'Log every step so you can debug runs.'], ['Zod / Pydantic', 'Validate model output before acting on it.']],
    must: ['A single-goal agent loop (plan, act, observe, stop)', 'Two real tools the agent can call', 'Step-by-step run log visible to the user', 'Hard limits: max steps, max cost, human confirmation for risky actions'],
    boss: 'Making the agent reliable: bad tool calls, loops, and hallucinated results',
  },
  mcp: {
    label: 'MCP Server', kw: ['mcp', 'model context protocol'],
    stack: [['TypeScript + @modelcontextprotocol/sdk', 'Official MCP SDK; Claude Code and Cursor can scaffold a server with it in one prompt.'], ['stdio transport first (HTTP later)', 'Runs locally from Claude Desktop, Claude Code or Cursor with no hosting.'], ['Zod schemas for every tool input', 'Clear, validated inputs are what make the model call your tools correctly.'], ['MCP Inspector', 'Test each tool by hand before wiring it into an AI client.']],
    must: ['One tool with a clear name, description and input schema', 'Connect it to Claude Code, Claude Desktop or Cursor and call it from chat', 'Read secrets (API tokens) from env vars, never from tool input', 'README with the copy-paste client config snippet'],
    boss: 'Tool design: descriptions and schemas the model actually calls correctly, plus safe auth to the service',
  },
  mcmod: {
    label: 'Minecraft Plugin', kw: ['minecraft plugin', 'minecraft server plugin', 'minecraft mod', 'paper plugin', 'spigot', 'bukkit', 'fabric mod', 'forge mod', 'datapack', 'minecraft server mod'],
    stack: [['Paper API (Java 21) + Gradle', 'The standard for server plugins; works on Paper and Purpur servers and AI tools know the Bukkit API well. Use Fabric instead for a client-side mod.'], ['A local Paper test server', 'Drop the built jar in plugins/ and restart; the fastest way to try every change.'], ['config.yml + a YAML or SQLite data file', 'Server owners expect settings in config.yml; player progress needs to survive restarts.'], ['Modrinth / Hangar', 'Free places server owners already search for plugins.']],
    must: ['One command registered in plugin.yml with permission checks', 'One event listener that drives the core mechanic', 'Settings in config.yml with sensible defaults', 'Player data saved so it survives a server restart'],
    boss: 'Version compatibility and server performance: no blocking work on the main thread, and test on the Minecraft version you target',
  },
  cli: {
    label: 'CLI Tool', kw: ['cli', 'command line', 'command-line', 'terminal tool', 'terminal app', 'npx', 'python script', 'bash script', 'shell script', 'zsh script', 'powershell script', 'node script', 'tui', 'terminal ui'],
    stack: [['Node.js + TypeScript', 'Runs anywhere npm does; AI tools write solid Node CLIs.'], ['commander + @clack/prompts', 'Argument parsing and friendly interactive prompts without reinventing either.'], ['tsup', 'Bundles to one file with a shebang so it runs with npx.'], ['npm (publish as an npx command)', 'Anyone can try it with one command, no install step.']],
    must: ['One command that does the core job, with --help', 'Clear errors and non-zero exit codes when something fails', 'Read options from flags first, then a config file or env vars', 'Runnable with npx from a fresh folder'],
    boss: 'Working the same on macOS, Windows and Linux (paths, shells, line endings) with error messages people can act on',
  },
  lib: {
    label: 'Library / Package', kw: [],
    stack: [['TypeScript + tsup', 'Ships ESM, CJS and .d.ts type declarations from one tiny config; AI tools write clean TypeScript libraries.'], ['Vitest', 'Fast unit tests for happy paths and ugly edge cases.'], ['Changesets or npm version', 'Clean semver releases and changelogs without manual edits.'], ['npm (publish with provenance)', 'Standard registry; keep runtime dependencies at zero if you can.']],
    must: ['A tiny, well-typed public API (1-3 exported functions or one client class) that solves the core job', 'Unit tests covering happy paths, malformed inputs and edge cases', 'Clean package build (ESM + CJS + .d.ts types) with zero unnecessary runtime dependencies', 'README with install command, 5-line quickstart, API reference and a runnable example'],
    boss: 'API ergonomics, edge cases and packaging: a surface small enough not to regret in v2, tests for weird inputs, and a build that imports cleanly in real projects',
  },
  overlay: {
    label: 'Stream Overlay', kw: ['overlay', 'browser source', 'obs '],
    stack: [['Vite + TypeScript (a static page)', 'An OBS Browser Source is just a web page: no server, login or database needed.'], ['Transparent CSS on a fixed 1920x1080 canvas', 'Lines up exactly with the OBS scene so you can position it once and forget it.'], ['URL query params for settings', 'Each streamer configures it by editing the link, with no account.'], ['GitHub Pages / Netlify', 'Free static hosting; paste the URL into an OBS Browser Source.']],
    must: ['A page with a transparent background that looks right as an OBS Browser Source at 1920x1080', 'The core display updates live without a page refresh', 'Settings (colors, position, channel) read from URL params', 'State kept in localStorage so it survives OBS reloading the source'],
    boss: 'Running all stream long: reconnecting when the data source drops, and staying light so OBS does not drop frames',
  },
  extension: {
    label: 'Browser Extension', kw: ['extension', 'chrome', 'browser plugin', 'userscript', 'firefox add'],
    stack: [['Chrome Extension MV3 + Vite (CRXJS)', 'Modern manifest with hot reload.'], ['TypeScript', 'Safer message passing between scripts.'], ['chrome.storage', 'Built-in persistence.']],
    must: ['Manifest + popup that opens', 'Content script that does one thing on one site', 'Settings saved in chrome.storage'],
    boss: 'Handling sites that change their DOM, and MV3 service worker lifecycle',
  },
  mobile: {
    label: 'Mobile App', kw: ['mobile', 'ios', 'android', 'iphone', 'phone app', 'for my phone', 'on my phone'],
    stack: [['Expo (React Native) + TypeScript', 'One codebase, test instantly on your phone.'], ['Expo Router', 'File-based navigation.'], ['Supabase', 'Auth + database without writing a backend.']],
    must: ['Two screens with navigation', 'Core action that works offline-first with local state', 'Run on a real device via Expo Go'],
    boss: 'Auth, permissions, and store submission',
  },
  data: {
    label: 'Data / API Tool', kw: ['tracker', 'dashboard', 'scraper', 'api', 'analytics', 'stats', 'monitor', 'alerts', 'digest', 'news', 'deal', 'patch'],
    stack: [['Node.js or Python (FastAPI)', 'Quick to build fetchers and endpoints.'], ['SQLite / Postgres', 'Store snapshots to diff over time.'], ['Cron (GitHub Actions or Railway cron)', 'Scheduled runs without a server.'], ['Resend / Discord webhook', 'Deliver alerts where users already are.']],
    must: ['Fetch data from one reliable source', 'Store and diff against the last snapshot', 'Deliver one alert or digest', 'Simple page or command to view current state'],
    boss: 'Source reliability: rate limits, changing formats, and de-duplicating alerts',
  },
  rag: {
    label: 'RAG Chatbot', kw: [],
    stack: [['TypeScript or Python', 'Both have mature LLM and embedding SDKs.'], ['OpenAI / Anthropic / xAI API (behind one wrapper)', 'Keep the chat model swappable.'], ['An embeddings model + a local vector store (pgvector, sqlite-vec or Chroma)', 'Turns your documents into searchable chunks; no hosted vector database needed to start.'], ['A loader + text splitter for your source (Markdown, PDF or HTML)', 'Clean chunks that keep their title and link are most of the answer quality.'], ['A small eval set (10-20 real questions with the expected source)', 'Shows whether a change to chunking or the prompt made answers better or worse.']],
    must: ['Ingest: load your documents, split them into chunks and store embeddings with each chunk\'s source and title', 'Retrieve: for a question, fetch the few best-matching chunks', 'Answer only from the retrieved chunks, citing the source of each claim', 'Say it could not find the answer in your documents instead of guessing'],
    boss: 'Retrieval quality: chunking, finding the right passages, and refusing to answer when the documents do not say',
  },
  persona: {
    label: 'AI Chatbot', kw: [],
    stack: [['Next.js + TypeScript + the Vercel AI SDK', 'Streams replies token by token into a chat UI with a few lines of code.'], ['OpenAI / Anthropic / xAI API (behind one wrapper)', 'Keep the chat model swappable.'], ['A versioned system prompt file (persona, voice, rules, 3-5 example exchanges)', 'The character lives in the prompt, so keep it in git and test changes against saved chats.'], ['localStorage or SQLite for chat history', 'The bot needs the conversation so far to stay in character; trim or summarize old turns to control cost.']],
    must: ['A system prompt that defines the character: voice, backstory, what it knows and what it will not do', 'A chat UI that streams replies', 'Conversation history sent with each message (trimmed to a token budget)', 'A reset button and a per-user message limit'],
    boss: 'Staying in character over long chats without drifting, repeating itself or being talked out of its rules',
  },
  aiapp: {
    label: 'AI Web App', kw: [],
    stack: [['Next.js + TypeScript + the Vercel AI SDK', 'One API route calls the model and streams or returns the result; no agent framework needed.'], ['OpenAI / Anthropic / xAI API (behind one wrapper)', 'Keep the model swappable.'], ['A versioned prompt file + Zod schema for the output (generateObject)', 'Structured output the UI can render, checked before it is shown.'], ['Vercel', 'Free deploy on every push; keep the API key in an env var on the server, never in the browser.']],
    must: ['One input form for what the user gives you (text, a few options, or an upload)', 'One server-side LLM call with a versioned prompt that returns structured output, validated with Zod', 'A result view with copy and regenerate buttons', 'A per-user rate limit and a max-tokens cap so a stranger cannot run up your bill'],
    boss: 'Output quality: a prompt that gives consistent, useful results on 10 real inputs, plus structured output that never breaks the UI',
  },
  web: {
    label: 'Web App', kw: ['web', 'website', 'app', 'site', 'saas', 'platform', 'landing', 'portfolio', 'tool'],
    stack: [['Next.js (App Router) + TypeScript', 'Most-documented stack for AI coding tools.'], ['Tailwind CSS + shadcn/ui', 'Good-looking UI with minimal design work.'], ['Supabase (Postgres + Auth)', 'Backend in an afternoon.'], ['Vercel', 'Free deploy on every push.']],
    must: ['Landing view explaining the value in one sentence', 'The one core flow, end to end', 'Persist data (Supabase or localStorage first)', 'Deploy to a public URL'],
    boss: 'Auth and data model — get the schema right before adding features',
  },
};

// Engine override for games: Phaser by default; Unity, Godot or Three.js when the idea asks for them (3D in a browser gets Three.js, other 3D gets Godot).
const GAME_ENGINES = {
  unity: [['Unity 6 (C#)', 'Industry-standard engine; AI tools write solid C# for it.'], ['Unity MCP server for Claude Code / Cursor', 'Lets your AI tool create scenes, objects, and scripts inside the editor instead of you copy-pasting.'], ['Git + Git LFS', 'Unity projects have big binary assets; LFS keeps the repo usable.'], ['Itch.io (WebGL or desktop build)', 'Free, instant sharing of playable builds.']],
  three: [['Three.js + Vite', '3D that runs in any browser from a link; AI tools know Three.js well enough to build whole games in one chat.'], ['TypeScript', 'Catches bugs in game-state and physics logic early.'], ['Itch.io / Netlify', 'Free, instant sharing of playable builds; no download for players.'], ['Free glTF models (Kenney, Poly Pizza)', 'CC0 3D assets so you can ship without a modeler.']],
  roblox: [['Roblox Studio (Luau)', 'Free engine with players on every device already; Luau is small and AI tools write it well.'], ['Roblox Studio MCP server for Claude Code / Cursor', 'Lets your AI tool read your place, write scripts and start playtests inside Studio.'], ['Rojo + Git', 'Syncs scripts from your editor into Studio, so AI edits live in normal files you can diff and undo.'], ['Publish to Roblox (start private, then public)', 'Free hosting and discovery; no store or download step for players.']],
  unreal: [['Unreal Engine 5 (Blueprints + C++)', 'High-end 3D and lighting out of the box; start in Blueprints and add C++ only where needed.'], ['An Unreal MCP plugin for Claude Code / Cursor', 'Lets your AI tool spawn actors, edit levels and wire Blueprints inside the editor.'], ['Git + Git LFS', 'Unreal assets are big binaries; LFS keeps the repo usable.'], ['Itch.io (desktop build)', 'Free, instant sharing of playable builds; Steam playtest later.']],
  ink: [['Ink (inkle) + the Inky editor', 'A scripting language made for branching stories; AI tools write it well and you can play-test every branch in Inky.'], ['inkjs + Vite', 'Runs your Ink story in a web page you style yourself.'], ['TypeScript', 'For any state beyond the story itself, like inventory or stats.'], ['Itch.io', 'Free hosting with a big interactive fiction audience.']],
  pico8: [['PICO-8 fantasy console (Lua, 128x128, 16 colors)', 'A tiny all-in-one game machine (about $15 from Lexaloffle; TIC-80 is a free alternative) whose hard limits keep the scope small; AI tools write its Lua API (_init, _update, _draw, btn, spr, map) well.'], ['The built-in sprite, map, sound and music editors', 'Art, levels and chiptune audio live inside the same cart, so there is no asset pipeline to set up.'], ['VS Code + a PICO-8 Lua extension + Git', '.p8 carts are plain text, so your AI tool can edit the code tab directly and every change is a readable diff.'], ['Lexaloffle BBS + itch.io (HTML export)', 'Post the .p8.png cart on the PICO-8 BBS (where players and Splore find it) and upload the export -f index.html web build to itch.io.']],
  godot: [['Godot 4 (GDScript)', 'Free, open-source, lightweight; GDScript is simple for AI tools to write.'], ['Godot MCP server for Claude Code / Cursor', 'Lets your AI tool run the project and edit scenes and scripts directly.'], ['Git', 'Godot scenes are text files, so diffs and AI edits stay readable.'], ['Itch.io (HTML5 or desktop export)', 'Free, instant sharing of playable builds.']],
};
// Cozy, sandbox and sim games don't need combat; give them a core-loop + progression MVP instead.
// Client-side Minecraft mods (Fabric/Forge) instead of server plugins (Paper)
const MCMOD_FABRIC = [['Fabric API (Java 21) + Fabric Loom (Gradle)', 'The lightweight, fast-updating mod loader; AI tools know its registries and mixins. Use NeoForge if your modpack needs it.'], ['Loom runClient dev setup', 'Launches a test Minecraft client with your mod in one command.'], ['A JSON config + data generators', 'Players expect a config file; datagen writes recipes and models so you do not hand-edit JSON.'], ['Modrinth / CurseForge', 'Where players already search for mods.']];
const MCMOD_FABRIC_MUST = ['One new thing registered (an item, block, or command) that works in a test world', 'The core mechanic driven by one event or mixin', 'A config file with sensible defaults', 'Runs in a clean Fabric install with only Fabric API alongside'];
const COZY = /\b(cozy|cosy|farming|farm|sim|simulator|sandbox|life sim|idle|incremental|tycoon|management|builder|city builder|crafting|walking sim|relaxing)\b/;
// Gentle themes (cooking, serving, collecting, delivering, gardening) are cozy loops too, unless the idea names combat or another game genre.
const GENTLE = /\b(clean|cleans|cleaning|wash|washes|washing|scrub|scrubs|scrubbing|cook|cooks|cooking|bake|bakes|baking|serve|serves|serving|restaurant|cafe|bakery|ramen|tea shop|coffee shop|garden|gardening|collect|collects|collecting|gather|gathers|gathering|deliver|delivers|delivering|delivery|mail|decorate|decorates|decorating|fishing|paint|paints|painting|graffiti|draw|draws|drawing|sculpt|sculpts|sculpting)\b/;
const NOT_GENTLE = /\b(shoot|shoots|shooter|fight|fights|fighting|enemy|enemies|zombie|zombies|kill|kills|boss|bosses|battle|combat|gun|guns|sword|swords|war|survive|survival|dungeon|roguelike|roguelite|platformer|tower defen[cs]e|racing|race|puzzle|match-3|card game|deckbuilder|chess|trivia|word game|escape room|multiplayer|turn-based|turn based|strategy|rpg|obby|horror)\b/;
function cozyLoop(lower) {
  if (/\blighthouses?\b/.test(lower)) return 'A core loop the player repeats (keep the lamp lit and fuelled, spot ships in the fog or storm, guide them past the rocks, earn supplies for upgrades)';
  // "a cooking game where you wash dishes": a restaurant loop with a dish station, not only scrubbing
  if (/\b(cook|cooks|cooking|restaurant|cafe|diner|kitchen|bakery|ramen|burgers?|chef)\b/.test(lower) && /\b(dish|dishes|plates?)\b/.test(lower) && /\b(wash|washes|washing|clean|cleans|cleaning|scrub|scrubs|scrubbing)\b/.test(lower) && !/\b(cleaning|washing) game\b/.test(lower)) return 'A core loop the player repeats (take an order, cook it, serve it, earn tips, and wash the dirty plates at the dish station before you run out)';
  if (/\b(clean|cleans|cleaning|wash|washes|washing|scrub|scrubs|scrubbing)\b/.test(lower)) return 'A core loop the player repeats (a dirty pile or room arrives, scrub it clean with satisfying sound and sparkle, earn coins or stars, unlock new tools and places)';
  if (/\b(cook|cooks|cooking|bake|bakes|baking|serve|serves|serving|restaurant|cafe|bakery|ramen|tea shop|coffee shop)\b/.test(lower)) return 'A core loop the player repeats (take an order, cook or prepare it, serve it, earn tips)';
  if (/\b(deliver|delivers|delivering|delivery|mail)\b/.test(lower)) return 'A core loop the player repeats (pick up, travel, deliver, get paid or thanked)';
  if (/\b(collect|collects|collecting|gather|gathers|gathering)\b/.test(lower)) return 'A core loop the player repeats (explore, collect, bring it back, unlock a new area)';
  if (/\b(paint|paints|painting|graffiti|draw|draws|drawing|sculpt|sculpts|sculpting)\b/.test(lower)) return 'A core loop the player repeats (pick a spot, create the piece, step back to see it, unlock new colors or tools)';
  if (/\b(fishing)\b/.test(lower)) return 'A core loop the player repeats (cast, wait, reel in, sell or log the catch)';
  if (MGMT_GAME.test(lower)) return 'A core loop the player repeats (visitors or jobs arrive, you handle them, earn money or reputation, spend it on upgrades)';
  return null;
}
const COZY_MUST = ['A core loop the player repeats (e.g. plant, wait, harvest, sell)', 'One progression system (unlocks, upgrades, or money)', 'Save and load so progress survives a restart', 'A clear on-screen goal for the first 5 minutes'];
const ROBLOX_MUST = ['Spawn point, checkpoints and respawn when a player falls or dies', 'Progress checked on the server, never trusted from the client', 'Progress saved with DataStoreService so it survives rejoining', 'A leaderstats display (stage, coins or wins)'];
const ROBLOX_BOSS = 'Server/client split and DataStore reliability: exploit-proof progress that saves without data loss';
const COZY_BOSS = 'Pacing and progression: making the loop satisfying for 10+ minutes without combat';
function gameEngine(lower) {
  if (/\bpico[- ]?8\b/.test(lower)) return 'pico8';
  if (/\broblox\b|\bobby\b/.test(lower)) return 'roblox';
  if (/\bunreal\b|\bue5\b/.test(lower)) return 'unreal';
  if (/\bunity\b/.test(lower)) return 'unity';
  if (/\bgodot\b/.test(lower)) return 'godot';
  if (/\bthree\.?js\b/.test(lower)) return 'three';
  if (/\b(vr|virtual reality|quest 3)\b/.test(lower)) return 'unity';
  if (/\b(text adventure|text-based adventure|interactive fiction|choose your own adventure|text game)\b/.test(lower)) return 'ink';
  if (/\b(3d|three dimensional)\b/.test(lower) && /\b(browser|web|webgl|online)\b/.test(lower)) return 'three';
  if (/\b3d\b|\bthree dimensional\b/.test(lower)) return 'godot';
  return null;
}

const FLAVOR = [
  { kw: ['game', 'gaming', 'gamer', 'steam', 'xbox', 'playstation', 'esports', 'twitch', 'minecraft', 'speedrun'], loot: ['Steam / game API integration', 'Leaderboards', 'Discord share button', 'Achievement badges'] },
  { kw: ['ai', 'llm', 'gpt', 'agent', 'prompt', 'chatbot', 'rag'], loot: ['Model picker', 'Conversation memory', 'Cost / token meter', 'Eval set to test quality'] },
  { kw: ['social', 'community', 'friends', 'chat', 'multiplayer'], loot: ['Friend lists', 'Realtime updates (WebSockets)', 'Moderation tools'] },
  { kw: ['money', 'budget', 'finance', 'crypto', 'trading', 'bet'], loot: ['CSV export', 'Charts', 'Disclaimer page (not financial advice)'] },
];

const VSCODE = /\b(vs ?code|vscode|visual studio code|cursor extension)\b/;
const VSCODE_STACK = [['VS Code Extension API + TypeScript (yo code)', 'Official scaffold; the same extension also runs in Cursor and Windsurf.'], ['esbuild', 'Fast bundling that the official template supports.'], ['VS Code Marketplace + Open VSX', 'Publish to both so Cursor and other VS Code forks can install it.']];
const VSCODE_MUST = ['One command in the Command Palette that runs the core action', 'Show the result in the editor (hover, panel, or inline decoration)', 'Settings via contributes.configuration', 'Test it in the Extension Development Host (F5)'];
const VSCODE_BOSS = 'Extension host lifecycle and keeping the editor fast (activation events, async work)';
// Raycast (macOS launcher) extensions are React + TypeScript commands built on @raycast/api, not Chrome MV3
const RAYCAST = /\braycast\b/;
const RAYCAST_STACK = [['Raycast API (@raycast/api) + React + TypeScript (npm create raycast-extension)', 'The official template; each command is a React component (List, Detail or Form) and `npm run dev` hot-reloads it inside Raycast.'], ['@raycast/utils (useFetch, usePromise, useCachedPromise, OAuth helpers)', 'Loading states, caching and OAuth in a few lines, so results show instantly the second time.'], ['Extension preferences (password type for API tokens)', 'Raycast stores secrets in the macOS keychain; never hardcode a token.'], ['Raycast Store (npm run publish)', 'Opens a pull request to raycast/extensions; reviewers check it before anyone can install it.']];
const RAYCAST_MUST = ['One command in package.json that opens a List view from the Raycast root search', 'Load the data with useCachedPromise or useFetch, with a loading state, an empty view and a clear error toast', 'An ActionPanel on each item (open in browser, copy, and the one action that matters)', 'API token read from a password preference, never hardcoded'];
const RAYCAST_BOSS = 'Feeling instant inside Raycast: cached results, API rate limits and auth (OAuth PKCE via @raycast/utils or a token preference), plus passing the Raycast Store review';
// Figma plugins run in Figma's sandbox (Plugin API + manifest.json + a UI iframe), not a web app or Chrome extension
const FIGMA = /\b(figma|figjam) plugins?\b|\bplugins? for (figma|figjam)\b/;
const FIGMA_STACK = [['Figma Plugin API + TypeScript (@figma/plugin-typings, from the Figma desktop "New plugin" template or create-figma-plugin)', 'The official typings and template; the main code runs in Figma\'s sandbox with access to the open file.'], ['manifest.json (editorType, documentAccess: "dynamic-page", networkAccess)', 'Declares where it runs (Figma, FigJam, Dev Mode) and which domains it may call; Figma blocks requests to anything not listed.'], ['A UI iframe (figma.showUI with plain HTML or Preact) + postMessage', 'The UI has no access to the document and the main code has no DOM, so the two talk through figma.ui.postMessage and onmessage.'], ['Figma Community (publish from the desktop app)', 'Where designers find plugins; Figma reviews each submission before it is listed.']];
const FIGMA_MUST = ['Runs from Plugins > Development in the Figma desktop app on the current selection, with a clear message when nothing is selected', 'The core action in the main code with the Plugin API (read or change nodes, styles or variables), using the async APIs that dynamic-page access requires', 'A small UI (figma.showUI) that sends options to the main code and shows the result, with copy to clipboard', 'Settings remembered with figma.clientStorage'];
const FIGMA_BOSS = 'The two-world model and big files: main code vs UI iframe messaging, async node and style APIs, staying fast on files with thousands of layers, and network calls limited to the domains in manifest.json, plus passing Figma Community review';
// Turn-based, card, board, puzzle and text games have no moving character or collision
const TURN = /\b(turn[- ]based|card game|deckbuilder|deck builder|board game|chess|checkers|tic tac toe|strategy game|tactics|trivia|quiz game|word game|wordle|text adventure|interactive fiction|visual novel|sudoku)\b/;
const TURN_MUST = ['Game state model (board, hand, or story position) that the UI reads from', 'One full turn: player acts, game resolves, opponent or game responds', 'Win / lose condition and restart', 'Clear feedback on what just happened each turn'];
const TURN_BOSS = 'Rules and balance: making every turn resolve correctly and choices feel meaningful';
const VEHICLE = /\b(racing|racer|kart|karts|drift\w*|driving|flight sim\w*|flying game|plane game|planes)\b/;
const VEHICLE_MUST = ['A vehicle with tuned handling (acceleration, braking, steering or drifting)', 'One track or course with checkpoints and a finish (lap line, gate or landing)', 'A run timer with the best time saved', 'A ghost of your best run or one AI opponent to race against'];
const VEHICLE_BOSS = 'Handling and camera feel at speed, plus checkpoints that stop players cutting the course';
const TOWER = /\b(tower[- ]defen[cs]e|td game|defend (the|your|a) (base|castle|lane))\b/;
const TOWER_MUST = ['A path (or grid) that enemies walk from spawn to your base', 'Placing towers on allowed tiles, each with range, damage and fire rate', 'Waves that ramp up, with lives lost when an enemy reaches the base', 'Money from kills to buy and upgrade towers between waves'];
const TOWER_BOSS = 'Wave balance and the economy: difficulty that ramps fairly, towers that each have a use, and pathing/targeting that stays fast with 100+ enemies';
const FABRIC_BOSS = 'Version compatibility: Minecraft updates break mods, so pin one version, keep mixins small and test in a clean instance';
const PERSONAL = /\b(habits?|workouts?|gym|exercises?|mood|water intake|sleep|reading|journal|study|streaks?|meditation|fitness|calories?|weight|chores?|goals?)\b/;
const RAG_DOCS = '(notes|docs|documents|pdfs?|files|wiki|knowledge ?base|articles|help ?center|handbook|manuals?|vault|transcripts|papers|textbooks?|codebase|readme|documentation)';
const RAG = new RegExp('\\b(rag|retrieval[- ]augmented|retrieval)\\b|\\b(over|about|from|on|for|with|across|using|of|in)\\s+(my|our|your|the|their|a|all)?\\s*([a-z0-9]+\\s+){0,3}' + RAG_DOCS + '\\b|\\b(chat with|talk to|ask|question)\\s+(my|our|your|a|any)?\\s*([a-z0-9]+\\s+){0,2}' + RAG_DOCS + '\\b');
const SUPPORT = /\b(customer (support|service|questions)|support|help ?desk|faqs?)\b|\banswers? (customer |common |simple )?questions (for|about|on) (my|our)\b/;
// identifying or recognizing something by its sound (bird songs, songs playing, a dog barking)
const AUDIO_ID = /\b(identif\w*|recogni[sz]\w*|detects?|detecting|tells? me what|names? the)\b.*\b(songs?|birdsongs?|sounds?|calls?|audio|recordings?|hum|humming|whistl\w*|chirps?|barks?|barking|music|playing)\b|\bshazam for\b/;
const BIZ = /\b(store|shop|business|saas|website|site|app|product|restaurant|server|company|startup|customers?|etsy|shopify|woocommerce|clinic|salon|gym|course)\b/;
const STORE = /\b(store|shop|etsy|shopify|woocommerce|ecommerce|e-commerce|orders?)\b/;
const PERSONA = /\b(role ?plays?|roleplaying|persona|companion|pretends? to be|in character|(talks?|speaks?|acts?|chats?) (like|as) (a|an|my|the)\b)/;
// transcribing speech ("transcribes my voice notes", "a meeting transcriber with whisper api"); a bare "whisper" (chat app, horror game) does not count
const STT = /\b(transcrib\w*|transcriptions?|speech[- ]to[- ]text|dictation)\b|\b(with|using|uses?|via|and) (openai'?s? )?whisper\b|\bwhisper (api|model)\b/;
// chat with a model running on your machine (Ollama, LM Studio); a usage monitor stays a data tool
const LOCAL_LLM = /\b(ollama|lm studio|lmstudio|lm-studio|localai|local-ai|llama\.?cpp|gpt4all)\b|\blocal (llms?|models?)\b/;
const TABLETOP = /\b(ttrpgs?|d&d|dnd|dungeons (and|&) dragons|tabletop|pathfinder|initiative|character sheets?|dungeon master|game master)\b/;
// a Go or Rust HTTP backend ("a go web server", "a rust web api", "a rest api in golang", "an axum server")
const GO_RUST_WEB = /\b(go|golang|rust)\s+(web\s+)?(servers?|apis?|backends?|http servers?|rest apis?|web services?|microservices?|web apps?)\b|\b(web servers?|apis?|backends?|http servers?|rest apis?|web services?|microservices?) (in|with|using|written in) (go|golang|rust)\b|\b(axum|actix|actix-web|go-chi|gin-gonic)\b/;
function goRustWeb(t) { return GO_RUST_WEB.test(t) && !/\b(discord|telegram|slack|twitch|bot|minecraft|game|games|cli|tui|command line|terminal|mcp|extension|plugin|plugins|mods?|players?|wipes?|oxide|umod|raid\w*)\b/.test(t); }
// a game played in chat by a bot ("a twitch bot that runs a trivia game")
const CHAT_GAME = /\b(trivia|quiz\w*|hangman|word games?|guessing games?|guess the \w+|wordle|riddles?|would you rather|bingo|rock paper scissors)\b/;
// a plugin for Rust the game (Oxide/uMod, Carbon); "a rust web server" / "a rust cli" stay Rust the language
const RUST_GAME_PLUGIN = /\brust (game )?servers? (plugins?|mods?)\b|\b(plugins?|mods?) for (my |our |a |the )?rust (game )?servers?\b|\b(oxide|umod)\b(?! (cleaner|remover|layer|film))|\brust (game )?(plugins?|mods?)\b.*\b(players?|wipes?|raid\w*|bases?|loot|clans?|kits?|teleport\w*)\b/;
// "a game where you run a lighthouse" / "... manage a zoo": a management game about a place, not "Lighthouse Runner"
const MGMT_GAME = /\b(?:where|in which) (?:you|players?|the player) (?:run|runs|manage|manages|operate|operates|keep|keeps|tend|tends|own|owns|look after|looks after) (?:a|an|the|your|their|my|our)? ?(?:little |small |tiny |cozy |cosy |haunted |floating |busy |remote |lonely |seaside )?(lighthouse|cafe|coffee shop|tea shop|shop|store|restaurant|bakery|farm|zoo|aquarium|hotel|inn|tavern|bar|pub|museum|hospital|theme park|amusement park|airport|space station|train station|station|bookshop|bookstore|library|colony|town|village|school|ranch|food truck|pizzeria|arcade|motel|spa|pet shop|flower shop|florist|lemonade stand|island|factory|brewery|vineyard|campsite|laundromat|diner|ramen shop|noodle shop|potion shop|garden|greenhouse|pizza shop|pizza place|sushi bar|sushi restaurant|burger joint|ice cream shop|candy shop|toy shop|toy store|game store|bike shop|pet store|grocery store|supermarket|gas station|car wash|bookstore cafe|cat cafe)s?\b/;
const STOP = new Set('a an the to for of and or that i my me with on in it is be build make create want app project idea simple'.split(' '));

function detectTypes(text) {
  const t = ' ' + text.toLowerCase() + ' ';
  const scored = [];
  for (const [key, def] of Object.entries(TYPES)) {
    let s = 0;
    const tt = key === 'game' ? t.replace(/\bgam(er|ers|ing)\b/g, ' ') : t;
    // match keywords at the start of a word so "community" is not "unity" and "dispatch" is not "patch";
    // short keywords must also end the word (plural/version ok) so "clip", "clinic" and "click" are not "cli" and "bottle" is not "bot" ("web"/"app" stay prefixes: webapp, apps)
    for (const k of def.kw) if (k.length <= 3 ? (k === 'web' || k === 'app' || /[^a-z0-9]/.test(k) ? tt.includes(' ' + k) : new RegExp('[^a-z0-9]' + k + '(s|\\d+)?(?![a-z0-9])').test(tt)) : new RegExp('(^|[^a-z0-9])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(tt)) s += k.length > 3 ? 2 : 1;
    if (s) scored.push([key, s]);
  }
  // "a lighthouse keeper sim" / "a cozy bookshop sim where ...": "<noun> sim" names a game, but not sim racing, a SIM card, an eSIM or a stock market simulator web app
  if (!scored.find(x => x[0] === 'game') && /\b(?!(?:a|an|the|my|our|your|for|of|esim)\b)[a-z]+ (sim|simulator)s?\b(?! (card|cards|racing|racer|rig|rigs|league|wheel|swap|data|only|tray))/.test(t) && !/\b(stock|trading|market|investing|investment|portfolio|budget|retirement|loan|mortgage|monte carlo|physics|circuit|network|esim)\b/.test(t)) scored.push(['game', 2]);
  scored.sort((a, b) => b[1] - a[1]);
  const keys = scored.map(x => x[0]);
  // "a twitch bot that runs a trivia game": a chat game played in Twitch/Discord chat is a bot, not a Phaser game
  if (keys.includes('bot') && keys.includes('game') && CHAT_GAME.test(t) && /\b(twitch|discord|telegram|slack|whatsapp|chat) bots?\b/.test(t) && !/\b(unity|godot|phaser|roblox|unreal|three\.?js|pico-?8)\b/.test(t)) keys.splice(keys.indexOf('game'), 1);
  // generic "app/web/tool" shouldn't beat specific types
  if (keys.length > 1 && keys[0] === 'web') keys.push(keys.shift());
  // "app"/"tool" alone is just a noun, not a web-app signal when a specific type was found
  if (keys.length > 1 && keys[0] !== 'web' && !/\b(web|website|site|saas|platform|landing|portfolio)\b/.test(t)) { const i = keys.indexOf('web'); if (i > 0) keys.splice(i, 1); }
  // an app that picks/tracks/recommends games is a web/data tool about games, not a game to build
  const gameGenre = /\b(game|sim|simulator|visual novel) (where|about|in which|set)\b|\bvisual novel\b|\b(platformer|rpg|roguelike|shooter|puzzle|arcade|tower defense|card game|deckbuilder|multiplayer|level|player|enemy|enemies|npc|npcs|dungeon|escape room)\b/.test(t);
  // a game with AI features ("an rpg where the npcs are llm agents") is a game first, with an AI component
  if (keys[0] === 'agent' && keys.includes('game') && gameGenre) { keys.splice(keys.indexOf('game'), 1); keys.unshift('game'); }
  // "a turn based strategy game with a turn timer": a real genre plus a timer is still a game to build
  const timerGame = /\b(turn[- ]based|strategy|4x|rts|tactics|tactical|survival|horror|fighting|rhythm|racing|sandbox|idle|clicker|party|stealth|war|trivia|quiz|word) (\w+ )?games?\b/.test(t) && /\bgames? (with|that has|and) an? (\w+ )?(timers?|clocks?|countdowns?)\b/.test(t) && !/\b(bots?|discord|twitch|slack|telegram|trackers?|websites?|dashboards?)\b/.test(t);
  if (keys[0] === 'game' && !gameGenre && !timerGame && /\b(pick|picks|recommend\w*|suggest\w*|choose|finder|track\w*|backlog|library|wishlist|review\w*|deals?|rat(e|es|ing|ings)|timer|stats|compar\w*|performance|benchmarks?|generator|sprites?|assets?|overlay|splits|wiki|guides?|launcher|lists?|tier ?lists?|collections?|catalog(ue)?s?|favou?rites?|vot(e|es|ing)|polls?)\b/.test(t) || (keys[0] === 'game' && !gameGenre && /\b(leaderboards?|standings|elo|rankings?|tournaments?|brackets?|schedul\w*)\b/.test(t) && /\b(website|site|web ?app|app|page|tracker|dashboard|for (my|our)|schedulers?|planners?|leaderboards? (for|of))\b/.test(t) && !/\bgames? (with|where|about|in which|that has)\b/.test(t))) { keys.shift(); if (!keys.includes('web') && !keys.includes('data')) keys.unshift('web'); }
  // a bot/tool that is merely about games ("tracks my friends' game wins") shouldn't also get a game engine
  if (keys[0] !== 'game' && keys.includes('game') && !gameGenre && !/\b(unity|godot|three\.?js)\b/.test(t)) keys.splice(keys.indexOf('game'), 1);
  // "an MCP server that lets my coding agent read X": the agent is the client, so plan only the MCP server
  if (keys.includes('mcp') && /^\s*(an? |my |the )?(\w+ ){0,2}mcp server\b/.test(t)) { const i = keys.indexOf('agent'); if (i >= 0) keys.splice(i, 1); keys.splice(keys.indexOf('mcp'), 1); keys.unshift('mcp'); }
  // an OBS / stream overlay is a static page loaded as a Browser Source, not a full web app or a bot
  if (keys.includes('overlay') && /\b(overlay|browser source)\b/.test(t) && /\b(obs|stream|streaming|streamer|streams|twitch|kick|streamlabs|browser source|youtube live|livestream\w*|speedrun\w*|splits)\b/.test(t)) { keys.length = 0; keys.push('overlay'); }
  else if (keys.includes('overlay')) keys.splice(keys.indexOf('overlay'), 1);
  // a personal tracker ("a habit tracker app", "a workout log") is an app the user fills in, not a data fetcher
  // and "a habit tracker for my android phone" is a mobile app, so the word "tracker" shouldn't add a data / API tool component either
  if (keys.length > 1 && keys[0] !== 'data' && keys.includes('data') && PERSONAL.test(t) && !/\b(scrap\w*|alerts?|api|monitor\w*|prices?|deals?|patch\w*|news|digest|feed|spend\w*|costs?|dashboards?|stats|analytics|fitbit|strava|garmin|goodreads|sync\w*|imports?)\b/.test(t)) keys.splice(keys.indexOf('data'), 1);
  if (keys[0] === 'data' && PERSONAL.test(t) && !/\b(scrap\w*|alerts?|api|monitor\w*|prices?|deals?|patch\w*|news|digest|feed|spend\w*|costs?)\b/.test(t)) { keys.shift(); const m = /\b(mobile|ios|android|iphone|phone)\b/.test(t) ? 'mobile' : 'web'; if (!keys.includes(m)) keys.unshift(m); else { keys.splice(keys.indexOf(m), 1); keys.unshift(m); } }
  // "a ttrpg initiative tracker" / "a d&d character sheet tracker": a table-side tool the group fills in, not a data fetcher with cron and email alerts
  if (keys[0] === 'data' && TABLETOP.test(t) && !/\b(scrap\w*|alerts?|api|monitor\w*|prices?|deals?|news|digest|feed|stock)\b/.test(t)) { keys.shift(); const w = keys.indexOf('web'); if (w >= 0) keys.splice(w, 1); keys.unshift('web'); }
  // "a meeting transcriber with whisper api": "api" names the speech-to-text service, not a data fetcher; a transcriber is a record/upload app
  if (keys.includes('data') && STT.test(t) && !/\b(trackers?|dashboards?|scrap\w*|analytics|stats|monitor\w*|alerts?|digests?|news|deals?|patch\w*)\b/.test(t)) { keys.splice(keys.indexOf('data'), 1); if (!keys.length) keys.push(/\b(mobile|ios|android|iphone|phone)\b/.test(t) ? 'mobile' : 'web'); }
  // chat or Q&A over the user's own documents is retrieval (ingest, retrieve, cite), not a tool-calling agent loop
  if (keys.includes('agent') && RAG.test(t) && /\b(rag|retrieval|chat\w*|ask\w*|answer\w*|questions?|q&a|search\w*|tutor|quiz\w*|talk to|trained on|knowledge)\b/.test(t)) keys[keys.indexOf('agent')] = 'rag';
  // a support / FAQ chatbot for a store or product answers from that business's FAQ and policies: retrieval, not an agent loop
  if (SUPPORT.test(t) && BIZ.test(t) && /\b(chat\w*|bots?|assistant|agent|answers?)\b/.test(t) && !/\b(files?|sends?|books?|posts?|schedules?|refunds?|deploys?|creates? (issues|tickets|bugs))\b/.test(t)) {
    if (keys.includes('agent')) keys[keys.indexOf('agent')] = 'rag';
    else if (keys[0] === 'bot' && !keys.includes('rag')) keys.splice(1, 1, 'rag');
  }
  // a character or roleplay chatbot just talks: a persona prompt, chat history and a streaming UI, no tools or agent loop
  if (keys[0] === 'agent' && PERSONA.test(t) && !/\b(files?|sends?|books?|posts?|reads? my|emails?|schedules?|orders?|buys?|deploys?|creates? (issues|tickets|bugs))\b/.test(t)) keys[0] = 'persona';
  // "a local llm chatbot that runs on my laptop with ollama": chat with a local model, not a cloud tool-calling agent
  if (LOCAL_LLM.test(t) && /\b(chat\w*|assistant|conversation|talks?)\b/.test(t) && !/\b(monitor\w*|dashboards?|usage|trackers?|costs?|spend\w*|alerts?)\b/.test(t)) {
    if (keys.includes('agent')) keys[keys.indexOf('agent')] = 'persona';
    else if (keys[0] === 'web' && !keys.includes('persona')) keys[0] = 'persona';
    else if (!keys.includes('persona') && !keys.includes('rag')) keys.unshift('persona');
  }
  // "a newsletter signup landing page for my podcast" / "a waitlist landing page for my saas": one static page with an email form, not a data fetcher or a Supabase app
  if (landingPage(t)) { keys.length = 0; keys.push('web'); }
  // "a landing page for my ai startup" is a marketing site, not an agent; a portfolio with a chatbot is a site plus a chat widget
  if (keys.includes('agent') && /\b(landing pages?|portfolios?)\b/.test(t) && !/\b(chatbots?|agents?|assistants?|copilots?)\b/.test(t)) {
    keys.splice(keys.indexOf('agent'), 1);
    if (!keys.includes('web')) keys.unshift('web');
    else { keys.splice(keys.indexOf('web'), 1); keys.unshift('web'); }
  } else if (keys.includes('agent') && /\b(landing pages?|portfolios?)\b/.test(t) && /\bchatbots?\b/.test(t) && !/\b(files?|sends?|books?|posts?|reads? my|emails?|schedules?|orders?|buys?|deploys?|creates? (issues|tickets|bugs))\b/.test(t)) {
    keys[keys.indexOf('agent')] = 'persona';
  }
  // "a meal planner that uses ai to suggest recipes" is one LLM call behind a form, not a tool-calling agent loop
  // "a workout tracker that uses ai to plan my week" / "a recipe site that uses claude to write recipes": a web app whose core is that one AI call is an AI Web App too
  const ai1 = keys.indexOf('agent');
  // "a tiktok caption generator" / "a fantasy name generator": a generator or writer of short text is one LLM call even without the word "ai"
  const TEXTGEN = /\b(captions?|bios?|slogans?|taglines?|tweets?|hashtags?|(?<!file |domain )names?|titles?|headlines?|poems?|lyrics|jokes?|excuses?|cover letters?|descriptions?|pick ?up lines?|stor(y|ies)|prompts?|ideas?|puns?|essays?|quotes?|rhymes?|raps?|limericks?|haikus?) (generator|writer|maker)s?\b/;
  if (!keys.length && TEXTGEN.test(t)) keys.push('web');
  // "an app that writes my d&d session recaps" / "an app that summarizes my podcast episodes": writing or summarizing text is one LLM call even without the word "ai"
  const TEXTVERB = /\b(app|tool|site|website|web app|webapp|page|thing)s? (that|which|to) (writes?|drafts?|summari[sz]es?|rewrites?)\b/;
  const aiUse = ai1 >= 0 || (keys[0] === 'web' && (/\b(ai|gpt|chatgpt|claude|llm|openai|gemini|grok)\b/.test(t) || TEXTGEN.test(t) || TEXTVERB.test(t)));
  if (aiUse && !/\b(agents?|agentic|autonomous\w*|assistants?|copilots?|chatbots?|chat|bots?|rag|files?|sends?|books?|(?<!blog |social media |each |every |per |the |a |my |your |our )posts?|reads? my|emails?|inbox|schedules?|orders?|buys?|deploys?|browses?|controls?|automat\w*|monitors?|smart home|creates? (issues|tickets|bugs)|opens? (prs?|pull requests))\b/.test(t) && /\b(suggest\w*|generat\w*|writ(e|es|er|ers|ing)|summar\w*|review\w*|maker|makes|names?|tags?|explain\w*|rewrit\w*|translat\w*|plans?|planner|captions?|descriptions?|turns?|converts?|grades?|scores?|critiques?|roasts?|feedback|ideas|prioriti[sz]\w*|rate|rates|rating|rank|ranks|sort|sorts|categori[sz]\w*|classif\w*|identif\w*|recogni[sz]\w*|detects?|transcrib\w*|extracts?|scans?|counts?|estimat\w*|analy[sz]\w*|calculat\w*|finds?|finder|finding|renam\w*)\b/.test(t)) {
    // a phone app, extension, bot, CLI or game with one AI feature stays that kind of project; the AI call is a feature, not an agent
    if (ai1 >= 0 && keys.some(k => /^(mobile|extension|bot|cli|game|mcmod|overlay)$/.test(k))) keys.splice(ai1, 1);
    else if (ai1 === 0 || keys[0] === 'web') { if (ai1 > 0) keys.splice(ai1, 1); keys[0] = 'aiapp'; const w = keys.indexOf('web'); if (w > 0) keys.splice(w, 1); } else keys.splice(ai1, 1);
  }
  // "a chess game against an ai that trash talks": a turn-based game whose opponent talks; the LLM is a feature, not a tool-calling agent loop
  if (keys[0] === 'game' && keys.includes('agent') && /\b(against|vs\.?|versus) (an? |the )?(ai|computer|bot|llm|cpu)\b(?! (bosses|enem(y|ies)|monsters?|robots?|zombies?|aliens?|minions?|soldiers?|arm(y|ies)|swarms?|hordes?|drones?|waves?))|\b(trash[- ]?talk\w*|banter\w*|taunt\w*|smack[- ]talk\w*)\b/.test(t)) keys.splice(keys.indexOf('agent'), 1);
  // "a roguelike where you hack ai robots" / "a game about an ai uprising": AI is the theme of the game, not an LLM component
  if (keys[0] === 'game' && keys.includes('agent') && aiTheme(t)) keys.splice(keys.indexOf('agent'), 1);
  // "a fighting game against ai bosses" / "a shooter against ai enemies": enemy AI is game logic (state machines), not an LLM agent
  if (keys[0] === 'game' && keys.includes('agent') && /\b(ai|computer|cpu) (bosses|boss|enem(y|ies)|opponents?|drivers?|racers?|monsters?|bots?|soldiers?|units?|zombies?|guards?)\b/.test(t) && !/\b(llm|llms|gpt|chatgpt|claude|language models?|agents?|talk\w*|chat\w*|convers\w*|dialog\w*|banter\w*|trash[- ]?talk\w*)\b/.test(t)) keys.splice(keys.indexOf('agent'), 1);
  // "a site that's a directory of ai tools": a listing site about AI, not an agent or an LLM app
  if (/\b(directory|directories|list|catalog|catalogue|collection|database|gallery|showcase|marketplace|aggregator) (of|for) (the |all |top |best |free |new |cool |useful )*(ai|llm|gpt|chatgpt|mcp)\b/.test(t) && !/\b(chatbots?|agents? that|assistants? that|uses? (ai|gpt|claude|an llm)|summar\w*|generat\w*)\b/.test(t)) { for (const k of ['agent', 'aiapp', 'persona', 'rag', 'mcp']) { const i = keys.indexOf(k); if (i >= 0) keys.splice(i, 1); } if (!keys.includes('web')) keys.unshift('web'); }
  // "a website where people vote on the best ai tools": a voting/ranking site about AI, not an agent or an LLM app
  if (/\b(vot(e|es|ing)|upvot\w*|polls?|rank(s|ing)?) (on|for) (the |which |what )?(best |top |favou?rite |coolest |most useful |new )*(ai|llm|llms|gpt|chatgpt|mcp)\b/.test(t) && !/\b(uses? (ai|gpt|claude|an llm)|summar\w*|generat\w*|chatbots?|agents? that)\b/.test(t)) { for (const k of ['agent', 'aiapp', 'persona', 'rag', 'mcp']) { const i = keys.indexOf(k); if (i >= 0) keys.splice(i, 1); } if (!keys.includes('web')) keys.unshift('web'); }
  // "a go web server that shortens urls" / "a rust web api for my todo app": a Go or Rust HTTP backend, not a Next.js app or a cron data fetcher
  if (goRustWeb(t)) { keys.length = 0; keys.push('web'); }
  // "a rust server plugin" / "an oxide plugin that adds kits": a C# plugin for Rust the game (Oxide/uMod or Carbon), planned on its own stack
  if (RUST_GAME_PLUGIN.test(t)) { keys.length = 0; keys.push('web'); }
  // "a raycast extension for my notion tasks" is a Raycast (macOS launcher) extension, not a browser extension or a web app
  if (/\braycast (extensions?|plugins?|commands?|scripts?)\b|\bextensions? for raycast\b|\bfor raycast\b/.test(t)) { for (const k of ['extension', 'web', 'mobile', 'cli', 'data']) { const i = keys.indexOf(k); if (i >= 0) keys.splice(i, 1); } keys.unshift('extension'); }
  // "a godot dialogue editor plugin" / "a unity editor tool for dialogue": an engine editor plugin or package, not a game with a player / enemy loop
  if (engineTool(t)) { keys.length = 0; keys.push('extension'); }
  // "a minecraft bot that mines diamonds (with ai)": a Mineflayer bot (with an LLM planner if AI is asked for), one type
  if (mcInGame(t)) { keys.length = 0; keys.push(mcAi(t) ? 'agent' : 'bot'); }
  // "an ai agent that plays pokemon": an emulator agent, one AI Agent type (not a game)
  if (emuAgent(t)) { keys.length = 0; keys.push('agent'); }
  // "a reddit scraper that alerts me about game deals": one scheduled script over the subreddit, one type
  if (redditDeals(t)) { keys.length = 0; keys.push('data'); }
  // "a figma plugin that exports colors as tailwind config" is a Figma plugin, not a web app or a browser extension
  if (FIGMA.test(t)) { for (const k of ['extension', 'web', 'mobile', 'cli', 'data', 'aiapp', 'agent']) { const i = keys.indexOf(k); if (i >= 0) keys.splice(i, 1); } keys.unshift('extension'); }
  // "a mobile app that shows which twitch streamers are live": an app about Twitch, not a Twitch chat bot
  if (keys[0] === 'bot' && /\btwitch\b/.test(t) && !/\b(bots?|chatbot|discord|slack|telegram|chat|commands?|overlay)\b/.test(t) && /\b(streamers?|channels?|streams?)\b/.test(t) && /\b(live|online)\b/.test(t) && /\b(apps?|website|site|page|dashboard|ios|iphone|android)\b/.test(t)) { const m = keys.includes('mobile') || /\b(mobile|ios|iphone|android)\b/.test(t) ? 'mobile' : 'web'; keys.length = 0; keys.push(m); }
  // "a discord bot that posts when my favorite streamer goes live": a chat bot fed by Twitch, one type
  if (keys[0] === 'bot' && streamLiveBot(t)) { keys.length = 0; keys.push('bot'); }
  if (keys[0] === 'bot' && gameStatBot(t)) { keys.length = 0; keys.push('bot'); }
  // "a twitch bot that tracks fortnite stats": a Twitch chat bot with a !stats command, not a bot plus a data tool
  if (keys[0] === 'bot' && twitchFnStats(t)) { keys.length = 0; keys.push('bot'); }
  // "a game deals tracker": the IsThereAnyDeal price-tracker web app, not a generic data fetcher
  if (keys[0] === 'data' && keys.length === 1 && gameDealIdea(t)) { keys.length = 0; keys.push('web'); }
  // "a steam bot that tracks game prices": a price-alert bot, not a web app + bot
  if (keys.includes('bot') && /\bbots?\b/.test(t) && steamPrice(t)) { keys.length = 0; keys.push('bot'); }
  // "a tetris clone" / "a sudoku app" / "a choose your own adventure game": a classic game to play, not a web app with accounts
  if (CLASSIC.test(t) && !/\b(solv\w*|stats|statistics|trackers?|tracks?|tracking|leaderboards? (for|of)|ranks?|rankings?|bots?|cli|command line|terminal|extensions?|plugins?|mods?|overlay|scrap\w*|analy\w*|tips|guides?|wiki|cheats?|helpers?|teachers?|printables?|worksheets?|classroom|tournaments?|speedrun\w*|ai that (learns|plays)|learns to play|neural|reinforcement)\b/.test(t) && (!keys.length || /^(web|mobile|game|data)$/.test(keys[0]))) { const m = keys.includes('mobile') || /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push('game'); if (m) keys.push('mobile'); }
  // "a riichi mahjong score calculator": a calculator tool, not the game
  if (mahjongCalc(t)) { const mob = /\b(phone|iphone|ios|android|mobile app)\b/.test(t); keys.length = 0; keys.push(mob ? 'mobile' : 'web'); }
  // "a flappy bird clone with ai that learns to play": a game whose AI is a small neural network trained by the game, not an LLM agent
  if (learnerGame(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push('game'); if (m) keys.push('mobile'); }
  // "a portfolio site for my game dev work" / "a landing page for my indie game": a website about a game, not a game to build
  if (keys.includes('game') && /\b(portfolios?|landing pages?|press kits?|devlogs?|steam page mockups?)\b/.test(t) && !/\b(game|sim|simulator) (where|about|in which|set in)\b|\b(playable|interactive|platformer|rpg|roguelike|shooter|mini ?games?|where you|explore)\b/.test(t)) { keys.length = 0; keys.push('web'); }
  // "a website that tracks my twitch follower count": a stats site fed by the Twitch API, not a chat bot
  if (keys[0] === 'bot' && /\btwitch\b/.test(t) && !/\b(bots?|chatbot|discord|slack|telegram|chat|commands?|overlay|alerts?|notif\w*)\b/.test(t) && /\b(followers?|follows?)\b/.test(t) && /\b(track\w*|counts?|counters?|growth|history|charts?|graphs?|dashboards?|stats|compar\w*)\b/.test(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t) ? 'mobile' : 'web'; keys.length = 0; keys.push(m); }
  // "a chess clock app": a two-sided timer app, not a chess game
  if ((/\b(chess|game|board game|tournament) (clock|timer)s?\b/.test(t) || turnTimer(t)) && !/\b(bots?|discord|twitch|cli|extensions?)\b/.test(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a dice roller app": a dice-notation roller on the device, not a web app with accounts
  if (diceApp(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a board game collection tracker": a BoardGameGeek collection import and shelf, not a fetch / snapshot / alert pipeline
  if (bggShelf(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a watch collection tracker app" / "a mobile app for tracking my wine collection": a catalog you fill in, not a data fetcher ("watch" is the item, not a verb)
  if (collTrack(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a budget tracker web app" / "an expense tracker app for my phone": transactions you enter or import, not a fetch / alert pipeline
  if (finTrack(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a car maintenance tracker" / "an app to track oil changes for my cars": a service log with reminders you fill in, not a fetch / alert pipeline
  if (carMaint(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a local-first bookmark manager with full-text search" / "a semantic search engine for my bookmarks" / "an offline-first markdown note-taking app": on-device storage + search, not a fetch/alert data tool
  if (bookmarkApp(t) || localNotesApp(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a podcast transcript search engine" / "a youtube transcript search engine" / "a meal prep planner for macro tracking" / "a macro tracker for cutting and bulking": search/planning apps, not fetch/alert data pipelines
  if (transcriptSearchApp(t) || mealMacroApp(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a bicycle maintenance tracker" / "a vehicle mileage log for taxes": personal tracker apps, not fetch/alert data pipelines
  if (bikeMaint(t) || mileageLogApp(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a golf score tracker app" / "a stock portfolio tracker": per-hole scorecards / holdings with cost basis and quotes, not fetch / snapshot / alert data pipelines
  if (golfScoreApp(t) || stockPortApp(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a daily journal app with ai prompts": a private journal with one optional LLM reflection-prompt call, not an AI agent loop
  if (aiJournalApp(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // Backlog 220 rest / 222 rest: die-cast collections, dealership stock and couples budgets are apps you fill in, not fetch / snapshot / alert data pipelines
  // 2026-12-24 weak fallbacks: subscription / baby feeding / job application trackers and toy / model car collections are apps you fill in
  if (fridgeMeal(t) || petSitBook(t) || ffDraft(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // Backlog 224: baby trackers are apps a parent fills in; Discord stock price alert bots are one bot; a bare metroidvania is a game
  if (babyTrackAny(t) && !babyFeed(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  if (dcStockBot(t) && keys.includes('bot')) { keys.length = 0; keys.push('bot'); }
  if (metroBare(t) && keys[0] !== 'game') { keys.length = 0; keys.push('game'); }
  if (subsTrack(t) || babyFeed(t) || jobAppTrack(t) || toyCarColl(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  if (diecastColl(t) || dealerInv(t) || coupleBudget(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a telegram bot that tracks crypto prices" / "a discord bot for crypto price alerts": one price-alert bot, not bot + data tool
  if (keys.includes('bot') && cryptoPriceBot(t)) { keys.length = 0; keys.push('bot'); }
  // "a npm package for date formatting" / "a typescript sdk for my billing api" / "a python package for parsing bank csvs" / "an open source rust crate for json schema validation"
  if (libPkg(t)) { keys.length = 0; keys.push('lib'); }
  // "a geoguessr clone": a guess-the-place game on street-level photos and a map, not a web app with accounts
  if (/\bgeo ?guessr\b|\bguess (where|the (location|country|place|city))\b/.test(t) && !/\b(bots?|discord|twitch|cli|extensions?|cheats?|helpers?|solv\w*|overlay|trainers?|stats|trackers?)\b/.test(t)) { keys.length = 0; keys.push('game'); }
  // "a valorant stats tracker website" / "a league of legends match tracker" / "an elden ring build planner": one site on the game's own data, not a data tool + web app
  if ((gameStatTrack(t) || eldenPlan(t) || chessSite(t)) && (!keys.length || /^(web|data|mobile)$/.test(keys[0]))) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a lichess clone" / "a chess.com clone": a chess game to play (board, engine, online rooms), not a web app with accounts
  if (/\b(lichess|chess\.com|chesscom) clones?\b/.test(t) && !/\b(bots?|discord|telegram|slack|twitch|extensions?|cli)\b/.test(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push('game'); if (m) keys.push('mobile'); }
  // "a poker night score tracker": buy-ins, cash-outs and who owes whom, not a data pipeline
  if (pokerLedger(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a game night score tracker" / "an app that tracks who won our board games": players, games and winners on one score sheet, not a data pipeline
  if (gameNightSheet(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // "a cursor rules generator" / "an agents.md generator for my repo": a form that writes rules files from templates, not an AI agent or an app with accounts
  if (rulesGen(t)) { keys.length = 0; keys.push('web'); }
  // "an ai npc dialogue generator for my game" / "a dialogue tree editor for my game": a dev tool that exports dialogue for an engine, not a game to play
  if (dialogueTool(t)) { keys.length = 0; keys.push('web'); }
  // "a random steam game picker": picks from the games you own on Steam, not a game to build
  if (keys[0] === 'game' && /\bsteam\b/.test(t) && /\b(pickers?|choosers?|roulette|randomi[sz]ers?|what (game )?(to|should i) play)\b/.test(t) && !/\b(bots?|discord|twitch|telegram|slack)\b/.test(t)) { keys.length = 0; keys.push(/\b(mobile|ios|iphone|android|phone)\b/.test(t) ? 'mobile' : 'web'); }
  // "a discord bot that plays trivia with ai questions": a chat trivia bot whose questions come from an LLM, not a tool-calling agent
  if (keys[0] === 'bot' && keys.includes('agent') && CHAT_GAME.test(t) && !/\b(agents?|agentic|autonomous|assistants?|chatbots?|copilot|rag)\b/.test(t)) keys.splice(keys.indexOf('agent'), 1);
  // "a steam sales tracker": the same Steam deal site as "a website that tracks steam sales", not a bare data pipeline
  if (keys[0] === 'data' && steamPrice(t) && !/\b(bots?|discord|telegram|slack|twitch|cli|scripts?|command line|terminal|api)\b/.test(t)) { keys.length = 0; keys.push(/\b(mobile|ios|iphone|android|phone)\b/.test(t) ? 'mobile' : 'web'); }
  // "a steam price alert script": a small scheduled script with a webhook, not a web app
  if (steamPrice(t) && /\bscripts?\b/.test(t) && !/\b(bots?|discord|telegram|slack|twitch|websites?|web ?apps?|sites?|apps?|extensions?)\b/.test(t)) { keys.length = 0; keys.push('data'); }
  // "a website for my game studio": a static studio site, not a game
  if (studioSite(t)) { keys.length = 0; keys.push('web'); }
  // Backlog 225: pet health record trackers and running pace trackers are logs you fill in, not fetch / snapshot / alert data pipelines
  if (petHealthApp(t) || runPaceApp(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  // Backlog 226: pet trackers and running trackers are logs you fill in, not fetch / snapshot / alert data pipelines
  if (goodreadsStats(t) && !/\b(websites?|dashboards?)\b/.test(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  if (tgStationBot(t)) { keys.length = 0; keys.push('bot'); }
  if (petTrackApp(t) || runTrackApp(t)) { const m = /\b(mobile|ios|iphone|android|phone)\b/.test(t); keys.length = 0; keys.push(m ? 'mobile' : 'web'); }
  return keys.length ? keys.slice(0, 2) : ['web'];
}
function turnTimer(t) { return /\bturn (timers?|clocks?)\b/.test(t) && /\b(board ?games?|tabletop|game ?nights?|games?|players?|table)\b/.test(t) && !/\b(turn[- ]based|bots?|discord|twitch|slack|telegram|cli|extensions?)\b/.test(t); }
function diceApp(t) { return /\b(dice (rollers?|rolling|apps?|roll apps?)|roll(s|ing)? (the )?dice|virtual dice)\b/.test(t) && !/\b(bots?|discord|telegram|slack|twitch|liar'?s|yahtzee|poker|farkle|craps|casino|gambl\w*|bet\w*|dice games?|games? (of|with|where|about)|dungeon masters?|ai|gpt|llm|3d game|physics game|extensions?|cli|overlay)\b/.test(t) && !/(?<!(board|tabletop|rpg|dnd|d&d|role ?playing) )\bgames?\b/.test(t); }
function bggShelf(t) { return /\b(board ?games?|boardgamegeek|bgg)\b/.test(t) && /\b(collections?|shelf|shelves|library|libraries|what (should|to|can) we play)\b/.test(t) && !/\b(bots?|discord|telegram|slack|twitch|prices?|deals?|sell\w*|trad(e|es|ing)|marketplace|score\w*|scoreboards?|leaderboards?|games? (with|where|about|in which))\b/.test(t); }
function gameNightSheet(t) { return /\b(game ?nights?|board ?games?|card games?|family games?|tabletop games?|party games?)\b/.test(t) && (/\b(score ?(trackers?|keepers?|sheets?|cards?|boards?)|scorekeep\w*|scoreboards?|keep\w* (track of )?(the )?scores?|track\w* (our |the |my |who )?(scores?|wins?|winners?|won)|wins? (trackers?|tally|tallies)|tally|tallies|who won)\b/.test(t) || /\bgame ?nights? (leaderboards?|standings|trackers?)\b/.test(t)) && !/\b(bots?|discord|telegram|slack|twitch|poker|mahjongg?|riichi|steam|bgg|boardgamegeek|calculat\w*|collections?|prices?|deals?|sales?|api|apex|valorant|fortnite|chess|online|multiplayer)\b/.test(t) && !/\b(games?|game) (with|where|that|like|about|set in|for (two|2|\d) players)\b/.test(t.replace(/\bwho won (our|the|my) (board |card )?games?\b/, '')); }
function pokerLedger(t) { return /\bpoker\b/.test(t) && /\b(nights?|home games?|buy-?ins?|cash-?outs?|ledgers?|who owes|score ?(trackers?|keepers?|sheets?)|scoreboards?|settle\w*)\b/.test(t) && /\b(track\w*|keep\w*|sheets?|ledgers?|scoreboards?|who owes|settle\w*|calculat\w*|split\w*)\b/.test(t) && !/\b(bots?|discord|telegram|slack|twitch|odds|equity|solvers?|hud|hand histor\w*|bankroll|game with|games? (for|against)|clone|play\w*)\b/.test(t); }

const ACRO = { html: 'HTML', crm: 'CRM', s3: 'S3', gif: 'GIF', gifs: 'GIFs', dnd: 'D&D', ttrpg: 'TTRPG', ttrpgs: 'TTRPGs', tui: 'TUI', ai: 'AI', rag: 'RAG', mcp: 'MCP', cli: 'CLI', pdfs: 'PDFs', obsidian: 'Obsidian', saas: 'SaaS', claude: 'Claude', cursor: 'Cursor', vscode: 'VS Code', turnbased: 'Turn-Based', api: 'API', llm: 'LLM', gpt: 'GPT', ios: 'iOS', iphone: 'iPhone', mvp: 'MVP', rpg: 'RPG', ui: 'UI', '2d': '2D', '3d': '3D', npc: 'NPC', mmo: 'MMO', fps: 'FPS', pc: 'PC', vr: 'VR', ar: 'AR', youtube: 'YouTube', github: 'GitHub', tiktok: 'TikTok', gpu: 'GPU', cpu: 'CPU', pdf: 'PDF', seo: 'SEO', sql: 'SQL', npcs: 'NPCs', unity: 'Unity', godot: 'Godot', unreal: 'Unreal', ue5: 'UE5', obby: 'Obby', threejs: 'Three.js', webgl: 'WebGL', discord: 'Discord', telegram: 'Telegram', slack: 'Slack', twitter: 'Twitter', reddit: 'Reddit', steam: 'Steam', chrome: 'Chrome', android: 'Android', notion: 'Notion', spotify: 'Spotify', twitch: 'Twitch', minecraft: 'Minecraft', roblox: 'Roblox', xbox: 'Xbox', playstation: 'PlayStation', openai: 'OpenAI', chatgpt: 'ChatGPT', nextjs: 'Next.js', obs: 'OBS', csv: 'CSV', json: 'JSON', npx: 'npx', woocommerce: 'WooCommerce', ollama: 'Ollama', todoist: 'Todoist', raycast: 'Raycast', figma: 'Figma', figjam: 'FigJam', tailwind: 'Tailwind', pico8: 'PICO-8', jira: 'Jira', heic: 'HEIC', jpg: 'JPG', png: 'PNG', url: 'URL', urls: 'URLs', pr: 'PR', prs: 'PRs', rust: 'Rust', golang: 'Go', linkedin: 'LinkedIn', whatsapp: 'WhatsApp', gitlab: 'GitLab', elo: 'Elo', sqlite: 'SQLite', dns: 'DNS', ssl: 'SSL', tls: 'TLS', http: 'HTTP', https: 'HTTPS', javascript: 'JavaScript', typescript: 'TypeScript', rss: 'RSS', sdk: 'SDK', sdks: 'SDKs', csvs: 'CSVs', npm: 'npm', pypi: 'PyPI', yaml: 'YAML', xml: 'XML', graphql: 'GraphQL', oauth: 'OAuth', jwt: 'JWT' };
// app names that are also common words ("linear", "stripe"): only treated as brands when naming an MCP server, so "a linear progression game" keeps its lowercase word
const MCP_BRANDS = { linear: 'Linear', gitlab: 'GitLab', asana: 'Asana', trello: 'Trello', stripe: 'Stripe', shopify: 'Shopify', gmail: 'Gmail', postgres: 'Postgres', postgresql: 'PostgreSQL', supabase: 'Supabase', airtable: 'Airtable', sentry: 'Sentry', vercel: 'Vercel', cloudflare: 'Cloudflare', zotero: 'Zotero', hubspot: 'HubSpot', salesforce: 'Salesforce', confluence: 'Confluence', clickup: 'ClickUp', plex: 'Plex', jellyfin: 'Jellyfin', kubernetes: 'Kubernetes', docker: 'Docker', mongodb: 'MongoDB', redis: 'Redis', anki: 'Anki', readwise: 'Readwise', strava: 'Strava', zendesk: 'Zendesk', intercom: 'Intercom', calendly: 'Calendly', dropbox: 'Dropbox', bluesky: 'Bluesky', mastodon: 'Mastodon', grafana: 'Grafana', datadog: 'Datadog', posthog: 'PostHog', mailchimp: 'Mailchimp', quickbooks: 'QuickBooks', ynab: 'YNAB', basecamp: 'Basecamp', miro: 'Miro', excalidraw: 'Excalidraw', logseq: 'Logseq', raindrop: 'Raindrop', instapaper: 'Instapaper' };
// classic games people clone to learn: each gets its own loop instead of a player and an enemy
const MULTI_RE = /\b(multiplayer|online|battle royale|io game|slither\.io|agar\.io|vs|versus|battles?|two players|2 players|2-player|two-player|co-?op|mmo|with friends|against friends)\b/;
const CLASSIC = /\b((?:chinese|hong kong|cantonese) (?:mahjongg?|mah jong)(?! (?:scor\w*|calculators?|counters?|tiles? sets?|solitaire))|tetris|flappy ?bird|sudoku|minesweeper|wordle|pac-?man|snake (game|clone)|(classic|retro) snake|breakout (game|clone)|brick breaker|arkanoid|(?<!ping[- ])pong|ping[- ]?pong (game|clone)s?|2048|crosswords?|word ?search(es)?|choose[- ]your[- ]own[- ]adventure|cyoa|hangman|(?<!simon (says )?)memory (card )?(matching |match )?games?|memory match\w*|(card |pairs? )?matching (card |pairs )?games?|concentration (card )?games?|(?<!(spider|freecell|free cell|pyramid|tripeaks|tri peaks|golf|yukon|mahjong|mahjongg|mah jong) )solitaire|klondike|tic[- ]?tac[- ]?toe|noughts and crosses|connect (four|4)|spider solitaire|free ?cell( solitaire)?|blackjack|yahtzee|dominoes|domino games?|rock[- ]paper[- ]scissors|battleships? (games?|clone)|battleship (against|vs|online|with)|simon( says)?( memory)? games?|simon says|checkers|draughts|reversi|othello|backgammon|(texas )?hold ?'?em|poker (games?|clone|night|with|against|vs|online)|uno( card)? games?|uno clone|crazy eights|crazy 8s|go fish|mastermind|code ?breaker games?|pyramid solitaire|(mahjongg?|mah jong) solitaire|(?<!(chinese|hong kong|cantonese|american|taiwanese|sichuan|filipino|vietnamese) )(mahjongg?|mah jong) (games?|apps?|clone)|mahjongg? (tile )?(matching|match|connect) games?|riichi|japanese mahjongg?|(4|four)[- ]player mahjongg?|mahjongg? (games? )?(against|vs\.?|with) (\d|three) (computer|ai|cpu|bot)|mahjongg? (games? )?(with|against) friends|(online|multiplayer) mahjongg?|baduk|weiqi|game of go|go (board )?games?|go (against|vs\.?|versus) (an? |the )?(ai|computer|cpu))\b/;
// "a flappy bird clone with ai that learns to play" / "a racing game where ai learns to drive": a game plus a small neural network the game trains, not an LLM agent
const LEARNER = /\b(ai|a\.i\.|bots?|agents?|computer|neural (?:net|network)s?|networks?|cars?|birds?|snakes?)s? (?:that |which |who )?(learns?|teaches itself|trains? itself|evolves?) (?:to |how to )?(play|beat|drive|race|jump|fly|win|dodge|survive|walk)\b|\blearns? to play (?:it|itself|the game)\b|\b(neuroevolution|neat (?:algorithm|ai)|reinforcement learning|deep q[- ]learning|q[- ]learning|genetic algorithms?|self[- ]playing ai|ai plays? itself)\b/;
function learnerGame(t) { return LEARNER.test(t) && (CLASSIC.test(t) || /\b(games?|platformer|racing|racer|runner|dino|mario|flappy|snake|tetris|pong)\b/.test(t)) && !/\b(llm|llms|gpt|chatgpt|claude|language models?|chatbots?|discord|twitch|telegram|slack|steam|teach(es)? me|helps? (me|you|kids) learn|chess|poker)\b/.test(t); }
function classicKind(t) {
  if (/\bspider solitaire\b/.test(t)) return 'spider';
  if (/\bfree ?cell\b/.test(t)) return 'freecell';
  if (/\bsimon( says)?( memory)? games?\b|\bsimon says\b/.test(t)) return 'simon';
  if (/\b(mahjongg?|mah jong) solitaire\b|\bmahjongg? (tile )?(matching|match|connect) games?\b/.test(t)) return 'mahjong';
  if (/\bpyramid solitaire\b/.test(t)) return 'pyramid';
  if (/\b(chinese|hong kong|cantonese) (mahjongg?|mah jong)\b/.test(t) && !/\b(solitaire|scor\w*|calculators?|counters?|tiles? sets?)\b/.test(t)) return 'hkmahjong';
  if (/\b(riichi|japanese mahjongg?|(4|four)[- ]player mahjongg?|mahjongg? (games? )?(against|vs\.?|with) (\d|three) (computer|ai|cpu|bot)|mahjongg? (games? )?(with|against) friends|(online|multiplayer) mahjongg?)\b/.test(t) && !/\bsolitaire\b/.test(t)) return 'riichi';
  if (/\b(mahjongg?|mah jong) (games?|apps?|clone)\b/.test(t) && !/\b(chinese|hong kong|cantonese|american|taiwanese|sichuan|filipino|vietnamese|friends|online|multiplayer|players?|tiles? sets?|scor\w*|calculators?)\b/.test(t)) return 'mahjong';
  if (/\b(baduk|weiqi|game of go|go (board )?games?|go (against|vs\.?|versus) (an? |the )?(ai|computer|cpu))\b/.test(t) && !/\b(pok[eé]mon go|golang|in go|written in go|using go)\b/.test(t)) return 'go';
  const b = t.match(/\b(checkers|draughts|reversi|othello|backgammon|(?:texas )?hold ?'?em|poker(?= (?:games?|clone|night|with|against|vs|online))|uno(?=( card)? games?| clone)|crazy (?:eights|8s)|go fish|mastermind|code ?breaker(?= games?))\b/);
  if (b) return /^(checkers|draughts)$/.test(b[1]) ? 'checkers' : /^(reversi|othello)$/.test(b[1]) ? 'reversi' : /^(texas|hold|poker)/.test(b[1]) ? 'poker' : /^(uno|crazy)/.test(b[1]) ? 'uno' : /^go fish$/.test(b[1]) ? 'gofish' : /^(mastermind|code)/.test(b[1]) ? 'mastermind' : b[1];
  const m = t.match(/\b(blackjack|yahtzee|dominoes|domino(?= games?)|rock[- ]paper[- ]scissors|battleships?(?= (?:games?|clone|against|vs|online|with))|tetris|flappy ?bird|sudoku|minesweeper|wordle|pac-?man|snake|breakout|brick breaker|arkanoid|(?<!ping[- ])pong|ping[- ]?pong(?= (?:game|clone))|2048|crosswords?|word ?search(?:es)?|choose[- ]your[- ]own[- ]adventure|cyoa|hangman|memory|matching|concentration|solitaire|klondike|tic[- ]?tac[- ]?toe|noughts and crosses|connect (?:four|4))\b/);
  if (!m) return null;
  const k = m[1];
  return /^flappy/.test(k) ? 'flappy' : /^pac/.test(k) ? 'pacman' : /^(breakout|brick breaker|arkanoid)$/.test(k) ? 'breakout' : /^crossword/.test(k) ? 'crossword' : /^word ?search/.test(k) ? 'wordsearch' : /^(choose|cyoa)/.test(k) ? 'cyoa' : /^ping/.test(k) ? 'pong' : /^(memory|matching|concentration)$/.test(k) ? 'memory' : /^(solitaire|klondike)$/.test(k) ? 'solitaire' : /^(tic|noughts)/.test(k) ? 'tictactoe' : /^connect/.test(k) ? 'connectfour' : /^domino/.test(k) ? 'dominoes' : /^rock/.test(k) ? 'rps' : /^battleship/.test(k) ? 'battleship' : k;
}
// "a discord bot that posts when my favorite streamer goes live" / "... alerts my server when i go live on twitch": live alerts from the Twitch API
function streamLiveBot(t) { return /\b(discord|slack|telegram|guilded)\b/.test(t) && /\b(go|goes|going|went|is|are|gets?) live\b|\blive (alerts?|notifications?|pings?|announcements?)\b|\bstream (alerts?|notifications?)\b/.test(t) && /\b(streamers?|twitch|streams?|streaming|i go|i'm)\b/.test(t) && !(/\b(youtube|kick)\b/.test(t) && !/\btwitch\b/.test(t)) && !/\b(overlay|obs)\b/.test(t); }
// "a steam bot that tracks game prices" / "a website that tracks steam game prices": Steam store prices (and IsThereAnyDeal), not a generic scraper
function rulesGen(t) { return /\b(cursor ?rules?|\.cursorrules|cursorrules|\.mdc|claude\.md|agents\.md|copilot[- ]instructions|rules files?|ai coding rules)\b/.test(t) && /\b(generat\w*|builders?|makers?|creators?|wizards?|writers?)\b/.test(t) && !/\b(bots?|discord|slack|telegram|twitch|cli|command line|terminal|extensions?|mcp)\b/.test(t); }
function dialogueTool(t) { return /\b(dialog(ue)?s?|conversations?|barks?) (trees? |scripts? |lines? )?(generators?|editors?|writers?|makers?|tools?|builders?|designers?)\b/.test(t) && /\b(games?|npcs?|godot|unity|unreal|rpgs?|visual novels?|characters?)\b/.test(t) && !/\b(bots?|discord|twitch|telegram|slack|mods?|plugins?)\b/.test(t) && !/\b(game|rpg|visual novel) (where|about|in which)\b/.test(t); }
function studioSite(t) { return /\b(game|indie|games) (dev )?studios?\b|\bstudio\b.*\bgames?\b|\bgames?\b.*\bstudio\b/.test(t) && /\b(websites?|sites?|homepage|home page|landing pages?|portfolio site)\b/.test(t) && !/\b(bots?|discord|playable|engine|builder|generator|tycoon|sim|simulator|game where|game about)\b/.test(t); }
function steamPrice(t) { return /\bsteam\b/.test(t) && /\b(prices?|sales?|deals?|discounts?|on sale)\b/.test(t) && /\b(track\w*|alerts?|notif\w*|watch\w*|tells?|pings?|posts?|checks?|monitors?|drops?|wishlist|price tracker)\b/.test(t) && !/\b(skins?|items?|market|cs2|csgo|tf2|trading|inventory|stocks?|crypto)\b/.test(t); }
// "a league of legends match tracker" / "a valorant stats tracker website": match history from Riot (or HenrikDev) data
function gameStatTrack(t) { return /\b(valorant|league of legends|lol (?=match|stats|rank|tracker))\b/.test(t) && /\b(track\w*|stats|matches|match history|rank\w*|elo|lp|rr|k\/?d|kda)\b/.test(t) && !/\b(bots?|discord|twitch|overlay|crosshair|aim trainer|lineups?|esports|pro (matches|teams?|players?)|betting|bets?|fantasy)\b/.test(t); }
// "an elden ring build planner": stats, weapon scaling and attack rating from a bundled data file
// "a website that tracks my chess.com rating": one site (or app) on the Chess.com / Lichess public APIs
function chessSite(t) { return /\b(chess\.com|chesscom|lichess)\b/.test(t) && /\b(ratings?|elo|track\w*|stats|rating history|progress)\b/.test(t) && !/\b(bots?|discord|telegram|slack|twitch|clone|puzzles?|leaderboards?|ladder|club|clocks?|extensions?|cli|overlay)\b/.test(t); }
function eldenPlan(t) { return /\belden ring\b/.test(t) && /\b(builds?|build planner|planner|calculator|stats? (planner|calculator)|scaling|attack rating|ar calc\w*)\b/.test(t) && !/\b(bots?|discord|mods?|wiki|boss (tracker|checklist)|checklists?|maps?|trackers?)\b/.test(t); }
// "an elden ring boss checklist": a bundled boss list with progress, not a to-do app
function eldenBossList(t) { return /\belden ring\b/.test(t) && /\b(boss(es)? (tracker|checklist|list|progress)|checklists?|bosses (i|you) (have )?(beat|killed|defeated))\b/.test(t) && !/\b(bots?|discord|mods?|builds?|planner)\b/.test(t); }
// "a discord bot that tracks valorant matches" / "... posts my fortnite stats" / "... tracks my steam achievements": per-game stat polling bots
// "a godot inventory plugin" / "a unity editor window for quests": 'godot' or 'unity' when the idea is a tool for the engine's editor, not a game
function engineTool(t) {
  const m = t.match(/\b(godot|unity|unreal|ue5|ue4)\b/);
  if (!m || /\b(mcp|discord|telegram|slack|twitch|bots?|websites?|vs ?code|chrome|browser)\b/.test(t)) return null;
  if (!/\b(plugins?|addons?|add-ons?|editor (tools?|windows?|extensions?|scripts?|utilit(y|ies))|(tools?|extensions?) for (the )?(godot|unity|unreal|ue5|ue4)( engine)?( editor)?|upm packages?|fab (plugins?|tools?)|(godot|unity|unreal|ue5|ue4) tools?|editor utility widgets?|unity packages?|asset store (tools?|packages?)|asset library (plugins?|addons?))\b/.test(t)) return null;
  if (/\b(games?|platformer|rpg|roguelike|shooter|puzzle|arcade|simulator|sim|tower defen[cs]e|deckbuilder|visual novel|metroidvania|jam)\b/.test(t) && !/\b(for (my|our|any|your|a|an) (\w+ )?(games?|rpg|platformer|roguelike))\b/.test(t)) return null;
  return /^(unreal|ue5|ue4)$/.test(m[1]) ? 'unreal' : m[1];
}
// "a minecraft bot that mines diamonds" / "a mineflayer bot that follows me": a bot that joins a Minecraft world as a player (Mineflayer), not a Discord bot
function mcInGame(t) { return (/\bmineflayer\b/.test(t) || (/\bminecraft\b/.test(t) && /\b(bots?|agents?)\b/.test(t) && /\b(plays?|playing|builds?|building|mines?|mining|explor\w*|survives?|speedrun\w*|beats?|gathers?|farms?|farming|follows?|following|fish\w*|afk|guards?|chops?|collects?|crafts?|fights?|walks?|pathfind\w*)\b/.test(t))) && !/\b(mcp|plugins?|mods?|datapacks?|discord|twitch|telegram|slack|whatsapp|websites?|site|status|whitelist\w*|server list|uptime|online players|player count)\b/.test(t); }
function mcAi(t) { return /\b(ai|llm|llms|gpt|chatgpt|claude|agents?|agentic|autonomous\w*|language models?)\b/.test(t); }
// "a reddit scraper that alerts me about game deals" / "a bot that watches r/gamedeals": the Reddit API (or /new.json) polled for new posts, one alert per post
function redditDeals(t) { return ((/\b(reddit|subreddits?)\b/.test(t) && /\b(game|games|gaming|steam|pc) (deals?|sales?|discounts?)\b|\bdeals? (on|for) (pc |video )?games\b|\bfree games\b/.test(t)) || /\br\/(gamedeals|freegamefindings|freegames|steamdeals|nintendoswitchdeals|ps4deals|psdeals|xboxdeals)\b/.test(t)) && !/\b(discord|telegram|slack|twitch|whatsapp|websites?|site|apps?|extension)\b/.test(t); }
// "a roguelike where you hack ai robots": AI as the setting or the enemies of a game
const AI_THEME = /\b(ai|a\.i\.) (robots?|uprising|overlords?|apocalypse|takeover|rebellion|cores?|androids?|drones?|machines?|virus(es)?|dystopia|city|world|mainframe|network)\b|\b(hack|hacks|hacking|fight|fights|fighting|escape|escapes|escaping|defeat|defeats|destroy|destroys|outsmart|outsmarts|shut down|shuts down|stop|stops) (an? |the )?(rogue |evil |corrupt(ed)? |giant |all-powerful )?(ai|a\.i\.)\b/;
// AI that is only the setting or the enemies of a game (no LLM asked for): "hack ai robots", "ai enemies"
function aiTheme(t) { return (AI_THEME.test(t) || /\b(ai|computer|cpu) (bosses|boss|enem(y|ies)|opponents?|drivers?|racers?|monsters?|bots?|soldiers?|units?|zombies?|guards?)\b/.test(t)) && !/\b(llm|llms|gpt|chatgpt|claude|language models?|agents?|agentic|chatbots?|talk\w*|chat\w*|convers\w*|dialog\w*|banter\w*|narrat\w*|generat\w*|learns?|dungeon master|game master|companions?|trash[- ]?talk\w*)\b/.test(t); }
function twitchFnStats(t) { return /\btwitch\b/.test(t) && /\bfortnite\b/.test(t) && /\b(stats|wins?|kills|k\/?d|track\w*|ranked|rank|levels?)\b/.test(t) && !/\b(discord|telegram|slack|item shop|shop|skins?|store|overlay|obs)\b/.test(t); }
function gameDealIdea(t) { return /\b(game|games|video game|video games|pc game|pc games)( deals?| prices?)\b|\bprices? (of|for) (pc |video )?games\b/.test(t) && /\b(track\w*|alerts?|notif\w*|watch\w*|compar\w*|drops?|lowest)\b/.test(t) && !/\b(bots?|discord|telegram|slack|twitch|steam|board games?|card games?|tcg|pokemon|magic|mtg|amiibo|retro|used|ebay|scripts?|cli|python|cron|api|scrap\w*|reddit|rss|feeds?)\b/.test(t); }
// "a whatsapp bot for my barbershop bookings": a booking flow over the WhatsApp Cloud API, not a generic command bot
function waBooking(t) { return /\bwhatsapp\b/.test(t) && /\b(bookings?|book(s|ing)? (an? )?(appointments?|slots?|tables?|sessions?)|appointments?|reservations?|reserve)\b/.test(t) && !/\b(discord|telegram|slack|twitch|websites?|site|extension|mcp)\b/.test(t); }
// "an ai agent that plays pokemon": an LLM agent that plays a retro game in an emulator (PyBoy / mGBA), reading the screen and RAM
function emuAgent(t) { return /\b(agents?|agentic|ai|a\.i\.|llms?|gpt|chatgpt|claude|gemini)\b/.test(t) && /\b(plays?|playing|beats?|beating|completes?|speedruns?|finishes|finish)\b/.test(t) && /\b(pok[eé]mon|game ?boy( advance| color)?|gba|gbc|nintendo|nes|snes|super mario|mario|zelda|tetris|retro games?|emulators?|pyboy|mgba)\b/.test(t) && !/\b(minecraft|discord|twitch|telegram|slack|whatsapp|cards?|tcg|pocket|go|unite|team builder|trivia|quiz|chess|websites?|clone)\b/.test(t) && !/\b(learns?|learning|neural|reinforcement|evolves?|trains?|trained)\b/.test(t); }
// "a newsletter signup landing page for my podcast" / "a waitlist landing page for my saas" / "a coming soon page with email signup"
function landingPage(t) { return (/\b(landing|waitlist|wait list|coming soon|pre-?launch|launch) pages?\b/.test(t) || (/\b(sign ?up|signup) pages?\b/.test(t) && /\b(newsletter|email|waitlist|mailing list)\b/.test(t)) || /\bwaitlist (site|website)\b/.test(t)) && !/\b(bots?|discord|telegram|slack|twitch|whatsapp|extensions?|plugins?|mcp|cli|games?|mobile|ios|android|agents?|chatbots?|assistants?|copilots?|builders?|generators?|makers?|templates? (gallery|marketplace)|a\/b|analytics|dashboards?|crm|saas (that|which|for managing)|stripe|payments?|checkout|log ?ins?|accounts?|auth)\b/.test(t) && !/\b(ai|llm|gpt)\b/.test(t); }
// "a telegram bot for booking appointments at my barbershop" / "a telegram bot for booking yoga classes": the booking flow on Telegram inline keyboards
function tgBooking(t) { return /\btelegram\b/.test(t) && /\b(bookings?|book(s|ing)? (an? )?([a-z]+ )?(appointments?|slots?|tables?|sessions?|classes|class|lessons?|rooms?|courts?)|appointments?|reservations?|reserve)\b/.test(t) && !/\b(whatsapp|discord|slack|twitch|websites?|site|extension|mcp|flights?|hotels?)\b/.test(t); }
// "a discord bot for d&d session scheduling" / "a discord bot that schedules raid nights": an availability poll that locks a date and reminds the group
function dcSched(t) { return /\bdiscord\b/.test(t) && /\b(schedul\w*|availability|when ?2 ?meet|plan(s|ning)? (our |the )?(next )?(sessions?|raids?|game nights?))\b/.test(t) && /\b(sessions?|raids?|raid nights?|game nights?|movie nights?|d&d|dnd|ttrpg|campaigns?|scrims?|matches|events?|nights?|meetups?|tournaments?)\b/.test(t) && !/\b(telegram|slack|twitch|whatsapp|messages?|posts?|tweets?|announcements?)\b/.test(t); }
// "a watch collection tracker app" / "a wine cellar app": items with photos, details and value you add by hand
const COLL_ITEM = '(wines?|watch(?:es)?|sneakers?|vinyl|records?|comics?|comic books?|coins?|stamps?|trading cards?|pokemon cards?|sports cards?|baseball cards?|lego(?: sets?)?|whiske?y|bourbon|cigars?|funko(?: pops?)?|knives|knife|guitars?|cameras?|perfumes?|fragrances?|sake|spirits)';
function collTrack(t) { return (new RegExp('\\b' + COLL_ITEM + ' (collections?|cellar|inventory)\\b').test(t) || new RegExp('\\bcollection of (my )?' + COLL_ITEM + '\\b').test(t) || /\bwine cellar\b/.test(t) || carColl(t)) && !/\b(bots?|discord|telegram|slack|twitch|whatsapp|extensions?|plugins?|mcp|cli|agents?|games?|scrap\w*|alerts?|marketplace|directory|newsletter|landing|price comparison)\b/.test(t); }
// "a car collection tracker app": a collector's garage (VIN, mileage, title / registration, insurance, service, value), not a dealer's car inventory
// "a garage app for my porsche and ferrari": named makes in a garage / tracker are a collector's cars too
const CAR_MAKE = '(porsches?|ferraris?|lamborghinis?|mclarens?|aston martins?|bentleys?|rolls[- ]royces?|maseratis?|bugattis?|corvettes?|mustangs?|camaros?|bmws?|mercedes|audis?|jaguars?|lotus|paganis?|koenigseggs?|teslas?)';
function carMakes(t) { return [...new Set((t.match(new RegExp('\\b' + CAR_MAKE + '\\b', 'g')) || []).map(w => w.replace(/(?<!s)s$/, '').replace(/^mercede$/, 'mercedes')))]; }
function carGarage(t) { return !/\b(maintenance|service|servicing|oil|repairs?|garage (doors?|sales?|openers?)|parking|racing|race|prices?|deals?|listings?|auctions?|buy|buying)\b/.test(t) && (/\bgarage\b/.test(t) && (/\bmy (cars|vehicles|motorcycles)\b/.test(t) || carMakes(t).length > 0) || /\b(track|tracker|tracking|catalog|catalogue)\b/.test(t) && carMakes(t).length >= 2); }
function carColl(t) { return (/\b(cars?|motorcycles?|motorbikes?|vehicles?|autos?) collections?\b/.test(t) || /\bcollection of (my |our )?((classic|exotic|vintage|collector|sports|muscle) )?(cars|motorcycles|motorbikes|vehicles)\b/.test(t) || carGarage(t)) && !/\b(dealers?|dealerships?|lots?|for sale|sales|rentals?|fleets?|customers?|clients?|shops?|garbage|trash|waste|toy|toys|hot wheels|matchbox|diecast|die-cast|models?|lego)\b/.test(t); }
function collItem(t) { if (carColl(t)) return /\b(motorcycles?|motorbikes?)\b/.test(t) ? 'motorcycle' : 'car'; const m = t.match(new RegExp('\\b' + COLL_ITEM + '(?= (collections?|cellar|inventory)\\b)')) || t.match(new RegExp('\\bcollection of (?:my )?' + COLL_ITEM + '\\b')); const w = m ? m[1] : 'wine'; return /^wine/.test(w) || /\bwine cellar\b/.test(t) && !m ? 'wine' : /^watch/.test(w) ? 'watch' : /^(sneaker)/.test(w) ? 'sneaker' : /^(vinyl|record)/.test(w) ? 'vinyl' : /^(trading|pokemon|sports|baseball) cards?$/.test(w) ? w.replace(/s$/, '') : w === 'knives' ? 'knife' : w.replace(/(?<!s)s$/, '').replace(/ sets?$/, '').replace(/ pops?$/, ''); }
// "a budget tracker web app" / "a personal finance dashboard": transactions, categories, monthly budgets, CSV bank import
function finTrack(t) { return (/\b(budget(ing)?|expenses?|spending|personal finances?|household finances?|my finances|money) ?(tracker|tracking|planner|dashboard|manager|app|log)\b/.test(t) || /\btrack (my |our )?(spending|expenses|budget|money|finances)\b/.test(t)) && !/\b(bots?|discord|telegram|slack|twitch|whatsapp|extensions?|plugins?|mcp|cli|agents?|games?|scrap\w*|alerts?|stocks?|crypto|marketplace|split\w*|friends|roommates|business|company|invoices?|ai|llm|gpt)\b/.test(t); }
function finName(t) { return /\bbudget/.test(t) ? 'Budget Tracker' : /\bexpenses?\b/.test(t) ? 'Expense Tracker' : /\bspending\b/.test(t) ? 'Spending Tracker' : /\bdashboard\b/.test(t) ? 'Personal Finance Dashboard' : 'Personal Finance Tracker'; }
// "a car maintenance tracker": vehicles, a service log with mileage, reminders due by date or miles, receipts
function libPkg(t) {
  if (/\b(cli|command[- ]?line|terminal (tool|app)|npx|discord|telegram|slack|twitch|bot|chrome extension|browser extension|vscode|vs code|figma|raycast|minecraft|plugin|game|web ?app|website|mobile app|iphone|android)\b/.test(t)) return null;
  const isLib = /\b(npm|node|js|javascript|ts|typescript) (packages?|librar(y|ies)|modules?|sdks?|clients?)\b/.test(t)
    || /\b(python|pip|pypi) (packages?|librar(y|ies)|modules?|sdks?|clients?)\b/.test(t)
    || /\b(rust|cargo) (crates?|librar(y|ies)|sdks?)\b/.test(t)
    || /\b(go|golang) (modules?|packages?|librar(y|ies)|sdks?)\b/.test(t)
    || (/\b(open[- ]?source )?(packages?|librar(y|ies)|crates?|sdks?)\b/.test(t) && /\b(for|that|to)\b/.test(t) && !/\b(apps?|sites?|websites?|dashboards?|trackers?|managers?|readers?|editors?|builders?|platforms?|saas|tools?|deliver\w*|shipping|books?|music|photos?|videos?|movies?|games?)\b/.test(t))
    || (/\bsdk\b/.test(t) && /\b(for|to|api|client|wrapper)\b/.test(t));
  if (!isLib) return null;
  if (/\b(python|pip|pypi)\b/.test(t)) return 'python';
  if (/\b(rust|cargo|crates?)\b/.test(t)) return 'rust';
  if (/\b(go|golang)\b/.test(t)) return 'go';
  return 'npm';
}
function carMaint(t) { return /\b(cars?|vehicles?|trucks?|motorcycles?|motorbikes?|autos?|suvs?|rvs?|boats?)\b/.test(t) && (/\b(maintenance|service|servicing|oil changes?|repairs?)( (tracker|tracking|log|logs|logbook|history|records?|reminders?|app|manager|planner|schedule))?\b/.test(t) && /\b(track\w*|log\w*|history|records?|reminders?|remind|app|manager|planner|schedule)\b/.test(t)) && !/\b(bots?|discord|telegram|slack|twitch|whatsapp|extensions?|plugins?|mcp|cli|agents?|games?|sim|simulator|scrap\w*|alerts?|marketplace|booking|book|bookings|shops?|garages? (business|software)|my (auto )?(repair )?business|customers?|clients?|dealers?\w*|rentals?|fleet|parts store|prices?|ai|llm|gpt|obd\w*|dongle|diagnos\w*|bike shares?|bicycles?|ebikes?|e-bikes?)\b/.test(t); }
function carName(t) { const v = /\bmotorcycles?|motorbikes?\b/.test(t) ? 'Motorcycle' : /\btrucks?\b/.test(t) ? 'Truck' : /\bboats?\b/.test(t) ? 'Boat' : /\brvs?\b/.test(t) ? 'RV' : /\bvehicles?\b/.test(t) ? 'Vehicle' : 'Car'; return v + (/\boil changes?\b/.test(t) && !/\bmaintenance\b/.test(t) ? ' Oil Change Tracker' : ' Maintenance Tracker'); }
function isLocalFirst(t) { return /\b(local[- ]?first|offline[- ]?first|works? offline)\b/.test(t); }
function bookmarkApp(t) { return /\bbookmarks?\b/.test(t) && /\b(managers?|organi[sz]ers?|search( engine)?|semantic|full[- ]?text|local[- ]?first|offline[- ]?first|app|web ?app|tool|library|saver|archive)\b/.test(t) && !/\b(bots?|discord|telegram|slack|twitch|whatsapp|extensions?|plugins?|mcp|cli|agents?|games?|scrap\w*|marketplace|social|sharing site|twitter|x\.com)\b/.test(t); }
function localNotesApp(t) { return isLocalFirst(t) && /\b(notes?|note[- ]?taking|markdown|knowledge ?base|second brain|wiki|journal)\b/.test(t) && !/\b(bots?|discord|telegram|slack|twitch|whatsapp|extensions?|plugins?|mcp|cli|agents?|chatbots?|rag|games?|voice|whisper|transcrib\w*)\b/.test(t); }
function transcriptSearchApp(t) { return /\btranscripts?\b/.test(t) && /\b(podcasts?|episodes?|youtube|videos?|lectures?|sermons?|interviews?|shows?|audio)\b/.test(t) && /\b(search(able|ing)?|search engine|archive|index|explorer|finder|lookup)\b/.test(t) && !/\b(bots?|discord|telegram|slack|twitch|whatsapp|extensions?|plugins?|mcp|cli|agents?|chatbots?|rag|games?|scrap\w*|marketplace|clips? maker|summariz\w*)\b/.test(t); }
function cryptoPriceBot(t) { return /\b(bots?|discord|telegram|slack|whatsapp)\b/.test(t) && /\b(crypto(currenc\w*)?|bitcoin|btc|ethereum|eth|solana|sol|altcoins?|dogecoin|doge|tokens?|coins?)\b/.test(t) && /\b(prices?|alerts?|track\w*|watch\w*|notif\w*|pings?|tickers?|moves?|drops?|spikes?|pumps?|thresholds?)\b/.test(t) && !/\b(trad(e|ing|er)|buy(ing)?|sell(ing)?|swap\w*|arbitrage|sniper|mev|copy[- ]?trad\w*|rebalanc\w*|auto[- ]?invest|dca|airdrop|nft|mint\w*|games?|sim|simulator|scrap\w*|agents?|extensions?|cli|wallet|portfolio app)\b/.test(t); }
function bikeMaint(t) { return /\b(bicycles?|bikes?|ebikes?|e-bikes?|road bikes?|mountain bikes?|mtb|gravel bikes?|cycling)\b/.test(t) && /\b(maintenance|service|servicing|repairs?|wear|chain|tires?|brakes?|tune[- ]?ups?|components?|parts?)\b/.test(t) && /\b(track\w*|log\w*|history|records?|reminders?|remind|app|manager|planner|schedule)\b/.test(t) && !/\b(motorbikes?|motorcycles?|bike shares?|rentals?|shops?|business|customers?|clients?|bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|sim|simulator|marketplace|scrap\w*|prices?)\b/.test(t); }
function mileageLogApp(t) { return /\b(mileage|miles|odometer|trips?)\b/.test(t) && /\b(tax(es|able)?|irs|deductions?|business|reimburse\w*|write[- ]?offs?|mileage log)\b/.test(t) && /\b(log\w*|track\w*|app|web ?app|tool|records?|report\w*|export)\b/.test(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|fleet|dispatch|delivery|uber|saas|b2b|clients?|scrap\w*)\b/.test(t); }
// "a golf score tracker app" / "a golf handicap tracker": a round scorecard you fill in hole by hole
function golfScoreApp(t) { return /\bgolf\b/.test(t) && /\b(scores?|scorecards?|score ?cards?|handicaps?|rounds?|stats?|track\w*|log\w*)\b/.test(t) && !/\b(mini[- ]?golf|disc golf|frisbee|topgolf|games?|sim|simulator|clones?|courses? (finder|reviews?|booking)|tee times?|book\w*|lessons?|coaches?|coaching|swing|bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|bets?|betting)\b/.test(t); }
// "a stock portfolio tracker": holdings, lots and cost basis with cached quotes, never a trading / execution bot
function stockPortApp(t) { return /\b(stocks?|equit(y|ies)|etfs?|shares|investments?|brokerage)\b/.test(t) && /\bportfolios?\b/.test(t) && /\b(track\w*|tracker|app|holdings?|dashboard|manager|log|monitor\w*|view)\b/.test(t) && !/\b(trad(e|es|ing|er)|bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|sim|simulator|arbitrage|auto[- ]?invest\w*|automated|execution|execut\w*|buy(ing)?|sell(ing)?|paper trad\w*|crypto|bitcoin|portfolio (site|website|page)|developer portfolio)\b/.test(t); }
// "a daily journal app with ai prompts": journaling with an optional one-shot AI reflection prompt
function aiJournalApp(t) { return /\b(journals?|journaling|diary|diaries)\b/.test(t) && /\b(ai|llm|gpt|claude|gemini)\b/.test(t) && /\bprompts?\b/.test(t) && !/\b(agents?|agentic|autonomous\w*|chatbots?|chat|bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|therap(y|ist)|coach\w*|games?)\b/.test(t); }
// Backlog 220 rest: "a hot wheels collection tracker" / "a matchbox collection tracker": a die-cast catalog you fill in (casting, series, year, card condition), not a fetch / alert data tool and not the real-car garage plan
// Backlog 218 rest: "a weather dashboard for my city": a forecast view (current, hourly, daily), not a snapshot / diff / alert pipeline
function weatherDash(t) { return /\bweather\b/.test(t) && /\b(dashboards?|forecasts?)\b/.test(t) && !/\b(alerts?|notif\w*|warnings?|severe|bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|scrap\w*|stations?|sensors?|iot|raspberry|arduino|esp32)\b/.test(t); }
// Backlog 218 rest: "a discord bot that tracks my expenses": personal expenses logged with slash commands, not the generic slash-command bot
function dcExpenseBot(t) { return /\bdiscord\b/.test(t) && /\bbots?\b/.test(t) && /\b(expenses?|spending)\b/.test(t) && /\b(track\w*|log\w*|record\w*|keep\w*|manage\w*|tracker)\b/.test(t) && !/\b(split\w*|owes?|settle\w*|stocks?|crypto|portfolio|couples?|roommates?|trips?)\b/.test(t); }
// Backlog 218 rest: "a discord bot that tracks stock prices": /quote, a watchlist and price alerts in Discord
function dcStockBot(t) { return /\bdiscord\b/.test(t) && /\bbots?\b/.test(t) && /\b(stocks?|tickers?|share prices?)\b/.test(t) && /\b(prices?|quotes?|track\w*|watch\w*|alerts?)\b/.test(t) && !/\b(trad(e|es|ing)|portfolio|crypto|bitcoin|games?|inventory|in stock)\b/.test(t); }
// Backlog 218 rest: "a twitter bot that posts daily quotes": a scheduled X post, not slash commands
function xQuoteBot(t) { return /\bbots?\b/.test(t) && /\bquotes?\b/.test(t) && /\b(posts?|posting|tweets?|daily|every day)\b/.test(t) && (/\b(twitter|tweets?)\b/.test(t) || /\bx bot\b/.test(t) || /\bon x\b/.test(t)) && !/\b(discord|telegram|slack|stocks?|crypto|prices?)\b/.test(t); }
// Backlog 218 rest: "a space shooter game in phaser": ship, bullets, waves, lives and score
function spaceShooterGame(t) { return (/\bspace shooters?\b/.test(t) || /\bshmups?\b/.test(t) || /\bshoot[- ']?em[- ]?ups?\b/.test(t)) && !/\b(plugins?|mods?|editors?|level editor|bots?|discord|ai that plays|assets?)\b/.test(t); }
// Backlog 218 rest: "a 2d metroidvania in godot": exploration, abilities that unlock areas, map and saves
function metroidvaniaGame(t) { return /\bmetroidvania\b/.test(t) && !/\b(plugins?|editors?|tools?|map maker|bots?|discord|assets?)\b/.test(t); }
// Backlog 224: bare "a metroidvania" (no "game" / engine word) is still a game to build
function metroBare(t) { return metroidvaniaGame(t) && !/\b(trackers?|maps? tracker|wiki|reviews?|tier ?lists?|guides?)\b/.test(t); }
// Backlog 224: "a mobile baby tracker app" / "a baby tracker": feeds, diapers, sleep and growth logged by a parent, not a fetch / snapshot / alert data pipeline
function babyTrackAny(t) { return /\b(baby|babies|infant|newborn)\b/.test(t) && /\b(trackers?|tracking|track|log|logs|logger)\b/.test(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|names?|cameras?|monitors?|recipes?|pregnan\w*|sleep)\b/.test(t); }
// Backlog 224: "a discord bot that posts daily quotes": a scheduled channel post, not slash commands
function dcQuoteBot(t) { return /\bdiscord\b/.test(t) && /\bbots?\b/.test(t) && /\bquotes?\b/.test(t) && /\b(posts?|posting|daily|every day|each day|schedul\w*)\b/.test(t) && !/\b(stocks?|crypto|prices?|games?|trivia|generators?)\b/.test(t); }
// Backlog 225: weak fallbacks that keep generic must-haves or get the fetch / snapshot / alert data tool
const B225_NOT = /\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?)\b/;
function readingListApp(t) { return /\breading lists?\b/.test(t) && !B225_NOT.test(t) && !/\b(generators?|recommend\w*|ai|kids?|children)\b/.test(t); }
function mealPlannerApp(t) { return /\b(meal plann(er|ers|ing)|weekly meal plans?)\b/.test(t) && !mealMacroApp(t) && !fridgeMeal(t) && !B225_NOT.test(t) && !/\b(ai|llm|gpt|claude|gemini|generators?|prep)\b/.test(t); }
function urlShortApp(t) { return /\b(url|links?) shorten\w*\b/.test(t) && !B225_NOT.test(t); }
function stockAlertApp(t) { return /\bstocks?\b/.test(t) && /\b(price )?alerts?\b/.test(t) && /\b(apps?|web ?apps?|websites?|sites?|dashboards?)\b/.test(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|crypto|games?|portfolios?)\b/.test(t); }
function recipeShareApp(t) { return /\brecipes?\b/.test(t) && /\b(shar\w*|community)\b/.test(t) && !fridgeMeal(t) && !B225_NOT.test(t) && !/\b(ai|generators?)\b/.test(t); }
function flashcardApp(t) { return /\bflash ?cards?\b/.test(t) && !B225_NOT.test(t) && !/\b(ai|llm|gpt|claude|generators?|generat\w*|convert\w*|from)\b/.test(t); }
function metroEditor(t) { return /\bmetroidvania\b/.test(t) && /\b(level|map|room) (editors?|designers?|builders?|makers?)\b/.test(t) && !/\b(plugins?|bots?|discord)\b/.test(t); }
function petHealthApp(t) { return /\b(pets?|dogs?|cats?|pupp\w*|kittens?)\b/.test(t) && /\b(health|medical|vet|vets|veterinary|vaccin\w*|medications?|meds)\b/.test(t) && /\b(records?|track\w*|logs?|history|journal|app)\b/.test(t) && !petSitBook(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|insurance|sitters?|sitting|gps|lost|collars?)\b/.test(t); }
function runPaceApp(t) { return /\b(running|runs?|jogging)\b/.test(t) && /\bpaces?\b/.test(t) && /\b(track\w*|logs?|app|calculator)\b/.test(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|servers?|processes|services?|containers?|scripts?|programs?|background)\b/.test(t); }
function tgWeatherBot(t) { return /\btelegram\b/.test(t) && /\bbots?\b/.test(t) && /\bweather\b/.test(t) && !/\bweather stations?\b/.test(t) && !/\b(discord|slack|games?|ai|llm)\b/.test(t); }
function dcWelcomeBot(t) { return /\bdiscord\b/.test(t) && /\b(welcom\w*|greets?|greeting)\b/.test(t) && /\b(bots?|members?|users?|joins?)\b/.test(t) && !/\b(telegram|slack|games?|websites?|pages?)\b/.test(t); }
function dcVerseBot(t) { return /\bdiscord\b/.test(t) && /\bbots?\b/.test(t) && /\b(bible|scriptures?|verses?)\b/.test(t) && /\b(posts?|posting|daily|every day|each day|schedul\w*)\b/.test(t) && !/\b(trivia|quiz\w*|games?)\b/.test(t); }
function mdPdfName(t) { return /\bmarkdown\s+(to|into|2)\s+pdf\b/.test(t) && /\bconverters?\b/.test(t); }
// Backlog 226: weak fallbacks that keep generic web / log / bot must-haves or get the fetch / snapshot / alert data tool
const B226_NOT = /\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?)\b/;
function roommateBudget(t) { return /\b(roommates?|housemates?|flatmates?)\b/.test(t) && /\b(budgets?|budgeting|expenses?|spending|bills?|costs?|rent)\b/.test(t) && !B226_NOT.test(t) && !/\b(couples?|ai|splitwise clone)\b/.test(t); }
function recipeBoxApp(t) { return (/\brecipes?\b/.test(t) || /\bcook ?books?\b/.test(t)) && (/\b(apps?|web ?apps?|websites?|sites?|box|books?|collections?|organi[sz]ers?|managers?|keepers?|savers?)\b/.test(t) || /^\s*(an? |my |the )?cook ?books?\s*$/.test(t)) && !fridgeMeal(t) && !mealPlannerApp(t) && !mealMacroApp(t) && !recipeShareApp(t) && !B226_NOT.test(t) && !/\b(ai|llm|gpt|claude|gemini|generators?|generat\w*|recommend\w*|planners?|planning|prep|shar\w*|community|subscri\w*|delivery|finders?|randomi[sz]ers?|pickers?|bab(y|ies)|dogs?|pets?|cats?|cocktails?|drinks?)\b/.test(t); }
function groceryListApp(t) { return /\b(grocery|groceries|shopping) lists?\b/.test(t) && !mealPlannerApp(t) && !B226_NOT.test(t) && !/\b(ai|generators?|meal|recipes?|price\w*|compar\w*|deals?|scrap\w*|optimi[sz]\w*)\b/.test(t); }
function movieWatchlistApp(t) { return /\b(movies?|films?)\b/.test(t) && /\bwatch ?lists?\b/.test(t) && !B226_NOT.test(t) && !/\b(vot\w*|recommend\w*|ai|night|pickers?|randomi[sz]ers?|letters?boxd stats)\b/.test(t); }
function goodreadsStats(t) { return /\bgoodreads\b/.test(t) && /\b(stats|statistics|reading|books?|tracker|year)\b/.test(t) && !B226_NOT.test(t) && !/\b(scrap\w*|alerts?|recommend\w*|ai)\b/.test(t); }
function flashcardLog(t) { return /\bflash ?cards?\b/.test(t) && /\b(logs?|journal)\b/.test(t) && flashcardApp(t); }
function petTrackApp(t) { return /\b(pets?|dogs?|cats?|pupp(y|ies)|kittens?)\b/.test(t) && /\b(trackers?|tracking)\b/.test(t) && !petHealthApp(t) && !petSitBook(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|gps|lost|collars?|location|adoption|shelters?|insurance|sitters?|sitting|walkers?|food prices?|prices?)\b/.test(t); }
function runTrackApp(t) { return /\b(running|run) (trackers?|logs?|loggers?|journal)\b/.test(t) && !runPaceApp(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|servers?|process(es)?|services?|containers?|scripts?|programs?|background|jobs?|tasks?|commands?|code|tests?|cron|pipelines?|uptime|strava|garmin)\b/.test(t); }
function tgStationBot(t) { return /\btelegram\b/.test(t) && /\bbots?\b/.test(t) && /\bweather stations?\b/.test(t) && !/\b(discord|slack|games?|ai|llm)\b/.test(t); }
function dcRoleBot(t) { return /\bdiscord\b/.test(t) && /\broles?\b/.test(t) && (/\b(assign\w*|gives?|grant\w*|reaction|self[- ]?assign\w*|pick\w*|choose|buttons?)\b/.test(t) || /\broles? bot\b/.test(t)) && !/\b(telegram|slack|games?|level(l)?ing|xp|welcom\w*|music|moderat\w*)\b/.test(t); }
// 2026-12-24 weak fallbacks: personal trackers you fill in, not fetch / snapshot / alert data pipelines
function subsTrack(t) { return /\bsubscriptions?\b/.test(t) && /\b(track\w*|tracker|manager|management|log|organi[sz]er)\b/.test(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|newsletters?|youtube|twitch|channels?|scrap\w*|games?|business|saas|stripe|billing|payments?|webhooks?|events?|pub\/?sub|push|subscription box(es)?|boxes)\b/.test(t); }
function babyFeed(t) { return /\b(baby|babies|infant|newborn|breastfeed\w*)\b/.test(t) && /\b(feed\w*|feeding|feeds|diapers?|nursing|bottles?)\b/.test(t) && /\b(track\w*|tracker|log\w*|app|journal)\b/.test(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|names?|cameras?|recipes?)\b/.test(t); }
function jobAppTrack(t) { return /\bjob (applications?|search|hunt\w*)\b/.test(t) && /\b(track\w*|tracker|log\w*|pipeline|board|organi[sz]er|manager)\b/.test(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|auto[- ]?apply|resume|cover letters?|scrap\w*|alerts?|finder|search engine|games?)\b/.test(t); }
function toyCarColl(t) { return /\b(toy|model) cars?\b/.test(t) && /\b(collections?|track\w*|catalog(ue)?s?|inventor(y|ies))\b/.test(t) && !diecastColl(t) && !/\b(prices?|values?|deals?|alerts?|scrap\w*|bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|racing|race|marketplace|sell\w*|store|shop|directory|dealers?)\b/.test(t); }
// 2026-12-24 weak fallbacks: fridge-to-meal recipes, pet sitting bookings, fantasy draft helpers
function fridgeMeal(t) { return (/\bfridge[- ]to[- ]meal\b/.test(t) || (/\b(fridge|pantry|ingredients (i|you|we) have|what('s| is) in my (fridge|pantry))\b/.test(t) && /\b(recipes?|meals?)\b/.test(t)) || (/\brecipes?\b/.test(t) && /\bingredients (i|you|we) (already )?have\b/.test(t))) && /\b(apps?|web ?app|tool|finder|suggester|generator|recipes?|meals?|planner)\b/.test(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|delivery|grocery delivery|inventory tracker|expiry|expiration)\b/.test(t); }
function petSitBook(t) { return /\b(pet[- ]?sitt\w*|pet sitters?|dog walk\w*|dog sitters?|cat sitters?)\b/.test(t) && /\b(book\w*|schedul\w*|appointments?|reserv\w*)\b/.test(t) && !/\b(bots?|discord|telegram|slack|whatsapp|extensions?|plugins?|mcp|cli|agents?|games?|marketplace for|directory)\b/.test(t); }
function ffDraft(t) { return /\bfantasy (football|basketball|baseball|hockey|nfl|nba|mlb|nhl)\b/.test(t) && /\b(drafts?|mock drafts?)\b/.test(t) && /\b(helpers?|assistants?|tools?|apps?|boards?|prep|guide|planner|mock)\b/.test(t) && !/\b(bots?|discord|telegram|slack|twitch|extensions?|cli|dfs|draftkings|fanduel|agents? that|autonomous)\b/.test(t); }
function diecastColl(t) { return /\b(hot ?wheels|matchbox|die[- ]?cast( cars?)?|tomica)\b/.test(t) && /\b(collections?|inventor(y|ies)|track\w*|catalog(ue)?s?|shelf|shelves|library)\b/.test(t) && !/\b(prices?|values?|deals?|alerts?|scrap\w*|bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|racing|race|marketplace|sell\w*|store|shop|directory)\b/.test(t); }
// Backlog 220 rest: "a car dealership inventory tracker" / "a car inventory app for my dealership": dealer stock (VIN intake, status, pricing, days on lot), not a fetch / alert data tool
function dealerInv(t) { return /\b(dealerships?|dealers?|car lots?|auto lots?)\b/.test(t) && /\b(inventor(y|ies)|stock)\b/.test(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|scrap\w*|alerts?|games?|marketplace|directory|parts|service department|crm|leads?|hot ?wheels|matchbox|die[- ]?cast|models?|toys?)\b/.test(t); }
// Backlog 222 rest: "a budget app for couples": a shared household budget with who paid and who owes whom
function coupleBudget(t) { return /\b(couples?|partners?|spouses?)\b/.test(t) && /\b(budgets?|budgeting|expenses?|spending|finances?|money)\b/.test(t) && /\b(apps?|trackers?|tracking|planners?|managers?|tools?|dashboards?|logs?)\b/.test(t) && !/\b(bots?|discord|telegram|slack|extensions?|plugins?|mcp|cli|agents?|games?|splitwise|roommates?|therap\w*|quiz|ai|llm|gpt|business partners?)\b/.test(t); }
function mealMacroApp(t) { return (/\bmacros?\b/.test(t) && /\b(track\w*|plan\w*|meal prep\w*|log\w*|count\w*|calc\w*|app|web ?app|tool|cutting|bulking|diet|nutrition|protein|calories?)\b/.test(t) || /\bmeal prep\w*\b/.test(t) && /\b(plan\w*|track\w*|macros?|calories?|protein|nutrition|weekly|schedule|app|web ?app|tool|grocery)\b/.test(t)) && !/\b(ai|llm|gpt|claude|openai|suggest recipes?|bots?|discord|telegram|slack|twitch|whatsapp|extensions?|plugins?|mcp|cli|agents?|chatbots?|games?|marketplace|delivery|catering|restaurants?|clients?|coaches?|business|saas|b2b)\b/.test(t); }
// "an ai agent that researches stocks for me" -> "Stock Research Agent" (was just "AI Agent")
function agentName(t) {
  const m = t.match(/\bagents? (?:that|which|who|to) ([a-z]+) (.*)$/); if (!m) return null;
  const verb = m[1], words = m[2].replace(/[^a-z0-9\s'-]/g, ' ').trim().split(/\s+/), obj = [];
  if (/^appl(y|ies)$/.test(verb) && words[0] === 'to') words.shift();
  for (const w of words) { if (BREAK.test(w)) { if (obj.length) break; else continue; } if (STOP.has(w) || FILLER.has(w) || /^(me|us|our|your|all|new|any|every)$/.test(w)) continue; obj.push(w); if (obj.length === 2) break; }
  if (!obj.length || obj.some(w => VERB[w])) return null;
  const l = obj.length - 1; if (!/(ss|us|is)$/.test(obj[l])) obj[l] = obj[l].replace(/ies$/, 'y').replace(/s$/, '');
  const suf = { research: 'Research', researches: 'Research', apply: 'Application', applies: 'Application', file: 'Filing', files: 'Filing', book: 'Booking', books: 'Booking', triage: 'Triage', triages: 'Triage' }[verb];
  return titleCase(obj.join(' ') + (suf ? ' ' + suf.toLowerCase() : '')) + ' Agent';
}
// "a fantasy football waiver wire helper" / "a fantasy hockey start sit helper": rank pickups or this week's starters for your roster
function ffHelp(t) { return /\bfantasy (football|basketball|baseball|hockey|nfl|nba|mlb|nhl)\b/.test(t) && /\b(waivers?|waiver wire|pick ?ups?|free agents?|start[ /-]?(or[ /-]?)?sit|sit[ /-]?(or[ /-]?)?start|lineup (helper|optimi[sz]er|advisor|tool)|who (to|should i) start)\b/.test(t) && !/\b(drafts?|trades?|bots?|discord|telegram|slack|twitch|extensions?|cli|dfs|draftkings|fanduel)\b/.test(t); }
function ffSport(t) { const m = t.match(/\bfantasy (football|basketball|baseball|hockey|nfl|nba|mlb|nhl)\b/); const s = m ? m[1] : 'football'; return { nfl: 'football', nba: 'basketball', mlb: 'baseball', nhl: 'hockey' }[s] || s; }
// "a fantasy football trade analyzer": two sides of a trade compared by player value, not a generic web app
function ffTrade(t) { return /\bfantasy (football|basketball|baseball|hockey|league|leagues)\b/.test(t) && /\btrades?\b/.test(t) && /\b(analy[sz]\w*|calculat\w*|evaluat\w*|grad(e|es|er|ing)|rat(e|es|ing)|check\w*|valu\w*|compar\w*|helpers?|tools?)\b/.test(t) && !/\b(bots?|discord|telegram|slack|twitch|extensions?|cli)\b/.test(t); }
// "a website that compares gpu prices": prices for one product across retailers, with affiliate links
function priceCompare(t) { return /\b(compar\w*|comparison)\b/.test(t) && /\bprices?\b/.test(t) && /\b(across|between|retailers?|stores?|shops?|amazon|ebay|best buy|newegg|deals?)\b|\bprices? (compar\w*|comparison)\b|\b(price|prices) compar\w*\b|\bcompar\w* (\w+ ){1,3}prices?\b/.test(t) && !/\b(games?|steam|bots?|discord|telegram|slack|twitch|extensions?|cli|scripts?|python|(trading|pokemon|sports|tcg|collectible) cards?|pokemon|tcg|mtg|magic|crypto|stocks?|coins?|skins?|flights?|hotels?|groceries|grocery|gas|fuel|scrap\w*)\b/.test(t); }
function gameStatBot(t) {
  if (!/\b(discord|slack|telegram)\b/.test(t) || /\b(music|trivia|quiz|lfg|looking for group|giveaways?|memes?)\b/.test(t)) return null;
  if (/\bvalorant\b/.test(t) && /\b(track\w*|matches|match history|games?|results?|stats|posts?|announc\w*|ranks?|rr|elo)\b/.test(t) && !/\b(esports?|vct|pro (matches|games)|lineups?|crosshairs?|league of legends)\b/.test(t)) return 'valorant';
  if (/\bfortnite\b/.test(t) && /\b(stats|wins?|kills|k\/?d|track\w*|matches|ranked|rank|levels?)\b/.test(t) && !/\b(item shop|shop|skins?|store|map codes?|creative|map rotations?|rotations?)\b/.test(t)) return 'fortnite';
  if (/\bsteam\b/.test(t) && /\bachievements?\b/.test(t) && !/\b(sales?|deals?|prices?|discounts?|wishlists?|free games?)\b/.test(t)) return 'steam';
  if (/\bsteam\b/.test(t) && /\b(playing|now playing|in[- ]game|starts? playing|started playing|goes online|come online|comes online|online)\b/.test(t) && !/\b(sales?|deals?|prices?|discounts?|wishlists?|free games?|achievements?|music)\b/.test(t)) return 'steamnow';
  if (/\bapex( legends)?\b/.test(t) && /\b(stats|track\w*|ranks?|ranked|rp|kills|damage|levels?|matches)\b/.test(t) && !/\b(map rotation|rotation|crafting|news|patch notes|store|shop)\b/.test(t)) return 'apex';
  if (/\bapex( legends)?\b/.test(t) && /\b(map rotations?|rotations?|current maps?|which maps?|maps? (changes?|rotat\w*|schedule))\b/.test(t) && !/\b(crafting|news|patch notes|store|shop)\b/.test(t)) return 'apexmap';
  if (/\boverwatch( 2)?\b/.test(t) && /\b(stats|track\w*|ranks?|ranked|competitive|sr|matches|heroes|wins?)\b/.test(t) && !/\b(esports?|owl|overwatch league|patch notes|news|workshop|shop|store)\b/.test(t)) return 'overwatch';
  if (/\brocket league\b/.test(t) && /\b(ranks?|ranked|mmr|stats|track\w*|matches|replays?|goals?)\b/.test(t) && !/\b(esports?|rlcs|item shop|shop|trading|trades?|prices?|items?)\b/.test(t)) return 'rocketleague';
  if (/\b(cs2|cs ?go|counter[- ]strike( 2)?)\b/.test(t) && /\bpremier\b/.test(t) && !/\bfaceit\b/.test(t) && !/\b(skins?|items?|market|cases?|trading|prices?|inventory|esports?|hltv|pro (matches|teams?))\b/.test(t)) return 'cs2premier';
  if (/\b(rainbow six( siege)?|r6( siege)?|r6s)\b/.test(t) && /\b(stats|track\w*|ranks?|ranked|mmr|rp|k\/?d|matches|operators?|levels?)\b/.test(t) && !/\b(esports?|pro league|siege x|patch notes|news|shop|store|marketplace)\b/.test(t)) return 'r6';
  if (/\b(chess\.com|chesscom|lichess)\b/.test(t) && /\b(ratings?|elo|track\w*|stats|games?|rating changes?|posts?|announc\w*|leaderboards?)\b/.test(t) && !/\b(puzzles? only|plays? chess|play against|engine)\b/.test(t)) return 'chess';
  if (/\b(cs2|cs ?go|counter[- ]strike( 2)?|faceit)\b/.test(t) && /\b(ranks?|ranked|elo|stats|track\w*|matches|premier|k\/?d|games?|levels?)\b/.test(t) && !/\b(skins?|items?|market|cases?|trading|prices?|inventory|esports?|hltv|pro (matches|teams?))\b/.test(t)) return 'cs2';
  if (/\bdota( 2)?\b/.test(t) && /\b(matches|match history|stats|track\w*|ranks?|mmr|games?|results?)\b/.test(t) && !/\b(esports?|pro (matches|teams?)|patch notes|item builds?|builds?)\b/.test(t)) return 'dota';
  if (/\bdiscord\b/.test(t) && !/\bsteam\b/.test(t) && /\b(starts? playing|started playing|begins? playing|now playing|what (my )?(friends|everyone|people|members|we) (are|is) playing|who('s| is) playing|game activity)\b/.test(t) && !/\b(music|songs?|spotify|youtube|radio|playlists?|podcasts?)\b/.test(t)) return 'presence';
  return null;
}
// "a hong kong mahjong scoring calculator" / "a riichi score calculator": a no-accounts calculator, not a game or a CRUD app
function mahjongCalc(t) { return /\b(mahjongg?|mah jong|riichi)\b/.test(t) && /\b(scor\w*|calculators?|calc|counters?|faan|fan|han|fu|points?)\b/.test(t) && /\b(calculators?|calc|counters?|scor(e|es|ing) (app|tool|sheet|helper|calculator|counter|tracker|keeper)|scorekeeper|score keeper|work out|calculate\w*|count\w*)\b/.test(t) && !/\b(bots?|discord|solitaire)\b/.test(t); }
// "a minecraft seed finder for villages near spawn": search many seeds for conditions, not a map of one seed
function mcSeedFinder(t) { return /\bminecraft\b/.test(t) && /\bseeds?\b/.test(t) && /\b(seed (finder|search\w*|hunt\w*)|find(s|ing)? (me )?(a |the )?seeds?|search(es|ing)? (for )?seeds?|seeds? (with|where|that have)|near spawn|at spawn|by spawn)\b/.test(t) && !/\b(bots?|discord|mods?|plugins?|servers?|datapacks?)\b/.test(t); }
function titleCase(s) { return s.split(' ').map(w => ACRO[w] || (/'s$/.test(w) && ACRO[w.slice(0, -2)] ? ACRO[w.slice(0, -2)] + "'s" : w.replace(/(^|[^a-z0-9'])([a-z0-9])/g, (m, a, c) => a + c.toUpperCase()))).join(' '); }
function hasWord(text, k) { return new RegExp('(^|[^a-z0-9])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])').test(text); }
function lbl(l) { return l.toLowerCase().replace(/\bai\b/g, 'AI').replace(/\bapi\b/g, 'API').replace(/\bmcp\b/g, 'MCP').replace(/\bvs code\b/g, 'VS Code').replace(/\bminecraft\b/g, 'Minecraft').replace(/\bcli\b/g, 'CLI').replace(/\brag\b/g, 'RAG').replace(/\bfigma\b/g, 'Figma').replace(/\bgo\b/g, 'Go').replace(/\brust\b/g, 'Rust').replace(/\bpython\b/g, 'Python').replace(/\btypescript\b/g, 'TypeScript').replace(/\bsdk\b/g, 'SDK').replace(/\bkick\b/g, 'Kick').replace(/\bobsidian\b/g, 'Obsidian').replace(/\bgithub\b/g, 'GitHub'); }
function article(w) { if (/^RAG\b/.test(w)) return 'a'; if (/^npm\b/i.test(w)) return 'an'; if (/^[A-Z]{2,}/.test(w)) return /^[AEFHILMNORSX]/.test(w) ? 'an' : 'a'; return /^(uni([^n]|$)|use|user|util)/i.test(w) ? 'a' : /^[aeiou]/i.test(w) ? 'an' : 'a'; }

const FILLER = new Set('helps help lets let allows allow can will you your which who where when using use uses via from into just some every all also really like new built made so tells shows gives are was were has have get gets play plays playing style'.split(' '));
const KIND = new Set('cli bot tool extension plugin agent website site webapp saas platform thing chrome browser discord telegram slack mobile ios android iphone web'.split(' '));
const VERB = { track: 'Tracker', tracks: 'Tracker', summarize: 'Summarizer', summarizes: 'Summarizer', review: 'Reviewer', reviews: 'Reviewer', pick: 'Picker', picks: 'Picker', find: 'Finder', finds: 'Finder', recommend: 'Recommender', recommends: 'Recommender', suggest: 'Suggester', suggests: 'Suggester', plan: 'Planner', plans: 'Planner', generate: 'Generator', generates: 'Generator', monitor: 'Monitor', monitors: 'Monitor', alert: 'Alerts', alerts: 'Alerts', organize: 'Organizer', organizes: 'Organizer', schedule: 'Scheduler', schedules: 'Scheduler', compare: 'Comparer', compares: 'Comparer', translate: 'Translator', translates: 'Translator', scrape: 'Scraper', scrapes: 'Scraper', log: 'Logger', logs: 'Logger', remind: 'Reminder', reminds: 'Reminder', count: 'Counter', counts: 'Counter', rate: 'Rater', rates: 'Rater', write: 'Writer', writes: 'Writer', build: 'Builder', builds: 'Builder', create: 'Creator', creates: 'Creator', explain: 'Explainer', explains: 'Explainer', analyze: 'Analyzer', analyzes: 'Analyzer', post: 'Poster', posts: 'Poster', send: 'Sender', sends: 'Sender', watch: 'Watcher', watches: 'Watcher', run: 'Runner', runs: 'Runner', show: 'Viewer', shows: 'Viewer', turn: 'Converter', turns: 'Converter', block: 'Blocker', blocks: 'Blocker', book: 'Booker', books: 'Booker', teach: 'Tutor', teaches: 'Tutor', convert: 'Converter', converts: 'Converter', rename: 'Renamer', renames: 'Renamer', hide: 'Hider', hides: 'Hider', triage: 'Triager', triages: 'Triager', scaffold: 'Scaffolder', scaffolds: 'Scaffolder', check: 'Checker', checks: 'Checker', identify: 'Identifier', identifies: 'Identifier', recognize: 'Identifier', recognizes: 'Identifier', scan: 'Scanner', scans: 'Scanner', roast: 'Roaster', roasts: 'Roaster', grade: 'Grader', grades: 'Grader', rank: 'Ranker', ranks: 'Ranker', estimate: 'Estimator', estimates: 'Estimator', calculate: 'Calculator', calculates: 'Calculator', transcribe: 'Transcriber', transcribes: 'Transcriber', clean: 'Cleaner', cleans: 'Cleaner', cleanup: 'Cleaner', delete: 'Deleter', deletes: 'Deleter', remove: 'Remover', removes: 'Remover', backs: 'Backup', mutes: 'Muter', downloads: 'Downloader', exports: 'Exporter', resizes: 'Resizer', pings: 'Pinger', rotates: 'Rotator', collects: 'Collector', splits: 'Splitter', rolls: 'Roller', tails: 'Tailer', shorten: 'Shortener', shortens: 'Shortener', lists: 'List', bump: 'Bumper', bumps: 'Bumper', sort: 'Sorter', sorts: 'Sorter' };
const BREAK = /^(to|for|with|on|in|at|by|and|or|when|so|from|using|via|while|before|after|based|over|where|as|that|which|who|if|like|into|about|across|between|during|without|per|than|against)$/;

// "a discord bot that tracks my friends game wins" -> "Friends Game Wins Tracker" (falls back to the first 3 meaningful words)
function projectName(idea) {
  // "a meal planner that uses ai to suggest recipes" -> "AI Meal Planner": the thing comes before "that uses ai", the verb after it is a feature
  const um = idea.toLowerCase().match(/^(?:an?|my)\s+([a-z0-9 -]+?)\s+(?:that|which)\s+uses?\s+(?:ai|gpt|an llm|llms?|claude|chatgpt|openai)\s+to\b/);
  if (um) { const hw = um[1].split(/\s+/).filter(w => !STOP.has(w) && !FILLER.has(w)); if (hw.length >= 2 && hw.length <= 3 && !/^(app|tool|thing|website|site|webapp|cli|bot|extension|plugin)$/.test(hw[0])) return 'AI ' + titleCase(hw.join(' ')); }
  // "a mobile app that uses ai to identify plants" -> "AI Plant Identifier": no thing named before "that uses ai", so name it after the AI feature
  const aiFeat = !!um;
  const all = idea.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/^\s*(?:an?\s+)?(?:website|site|web app|webapp|page|app)\s+that(?:'s|\s+is)\s+(?:an?\s+)?(?=[a-z])/, '').replace(/\bd&d\b/g, 'dnd').replace(/\b(?:rust|golang|go)\s+(?=(?:cli|tui|command|terminal|script|program|binary|tool)\b)/g, '').replace(/\b(it|that|there|what|here|he|she|let|who)'s\b/g, '$1').replace(/\b(\w+)'(re|ll|ve|d|m)\b/g, '$1').replace(/\b(my|our|your|their|his|her)\s+(clan|guild|team|company|server|squad|crew|group|class|org|community|channel|discord|work|office|club|league)'s\b/g, '$1').replace(/\b([a-z0-9]+)'s\b/g, '$1\u0001s').replace(/\bpico[- ]8\b/g, 'pico8').replace(/\bthree\.js\b/g, 'threejs').replace(/\bnext\.?js\b/g, 'nextjs').replace(/\bunreal engine( \d)?\b/g, 'unreal').replace(/\bturn[- ]based\b/g, 'turnbased').replace(/\bvs ?code\b|\bvisual studio code\b/g, 'vscode').replace(/[^a-z0-9\s\u0001]/g, ' ').replace(/\u0001(?!s\b)/g, ' ').split(/\s+/).filter(Boolean).map(w => w.replace(/\u0001/g, "'"));
  // "an ai that names my d&d characters" -> "D&D Character Name Generator"
  const nm = all.join(' ').match(/^(?:an?|my)? ?(?:[a-z0-9]+ )?(?:ai|bot|tool|app|website|site|generator|thing|gpt|llm)(?: \w+)?? (?:that|which|to) names? (?:my|our|your|the|new)? ?((?:[a-z0-9']+ ){0,2}?[a-z0-9']+?)(?: (?:for|in|from|based|with|by|using)\b.*)?$/);
  if (nm) { const w = nm[1].split(' ').filter(x => !STOP.has(x) && !FILLER.has(x)); if (w.length && w.length <= 3) { const l = w.length - 1; if (!/(ss|us|is)$/.test(w[l])) w[l] = w[l].replace(/ies$/, 'y').replace(/([^s])s$/, '$1'); return titleCase(w.join(' ')) + ' Name Generator'; } }
  // "a directory of ai tools" / "a list of free game assets" -> "AI Tools Directory"
  const coll = all.join(' ').match(/^(?:an?|my|the)? ?(directory|list|catalog|catalogue|collection|database|gallery|showcase|archive|map|wiki|library|aggregator) (?:of|for) (?:the |all |top |best |cool |useful )*((?:[a-z0-9']+ ){0,2}[a-z0-9']+?)(?: (?:that|which|with|for|in|from|where|by|so|to)\b.*)?$/);
  if (coll) { const w = coll[2].split(' ').filter(x => !STOP.has(x) && !FILLER.has(x)); if (w.length && w.length <= 3) return titleCase(w.join(' ') + ' ' + coll[1].replace('catalogue', 'catalog')); }
  // a base-form verb word used as a noun ("a workout log for my phone", "a meal plan app") is part of the name, not the action
  const nounUse = i => !/s$/.test(all[i]) && i > 0 && !STOP.has(all[i - 1]) && !FILLER.has(all[i - 1]) && !BREAK.test(all[i - 1]) && !/^(i|we|you|they|people|users|gamers|players|can|will|to)$/.test(all[i - 1]) && (i === all.length - 1 || BREAK.test(all[i + 1]) || KIND.has(all[i + 1]) || all[i + 1] === 'app' || /^(generator|maker|builder|creator|planner|tracker|writer)$/.test(all[i + 1]));
  // newer verbs name tools ("pings my servers"), not games ("a game where a wizard rotates the world")
  const gameIdea = /\b(game|platformer|roguelike|roguelite|metroidvania|rpg|shooter|sim|simulator|visual novel)\b/.test(all.join(' '));
  const vi = all.findIndex((w, i) => VERB[w] && i > 0 && !nounUse(i) && !(/^turns?$/.test(w) && /^(timers?|clocks?|based|order|orders|counters?|trackers?|limits?|structure)$/.test(all[i + 1] || '')) && !(w === 'rolls' && /^(back|out|over|up)$/.test(all[i + 1] || '')) && !(w === 'watch' && /^(apple|smart|galaxy|pixel|garmin|luxury|wrist|pocket|dive|dress|vintage|my|a|the)$/.test(all[i - 1] || '')) && !(w === 'books' && /^(sort|sorts|sorting|read|reads|reading|shelve|shelves|shelving|stack|stacks|stacking|organize|organizes|organizing|return|returns|returning|stamp|stamps|collect|collects|collecting|my|our|your|the|old|rare|library|comic|picture)$/.test(all[i - 1] || '')) && !(/^(pings|rotates|collects|splits|rolls|tails|sorts?)$/.test(w) && (gameIdea || !(/^(that|which|who|it|and)$/.test(all[i - 1]) || (w === 'sort' && all[i - 1] === 'to')))));
  if (vi > 0) {
    // "tracks how much I spend on Claude Code each day" -> "Claude Code Spend Tracker"
    const rest = all.slice(vi + 1);
    if (rest[0] === 'how' && /^(much|many|long)$/.test(rest[1]) && rest.indexOf('on') > 1) {
      const tgt = [];
      for (const w of rest.slice(rest.indexOf('on') + 1)) {
        if (BREAK.test(w) || /^(each|every|per|day|daily|week|weekly|month|monthly|today)$/.test(w)) break;
        if (STOP.has(w) || FILLER.has(w)) continue;
        tgt.push(w); if (tgt.length === 2) break;
      }
      const noun = rest.includes('time') || rest[1] === 'long' ? 'Time' : rest.some(w => /^(spend|spent|spending|pay|paid|cost|costs|money)$/.test(w)) ? 'Spend' : '';
      if (tgt.length) return titleCase(tgt.join(' ')) + (noun ? ' ' + noun : '') + ' ' + VERB[all[vi]];
    }
    const obj = [];
    let oi = vi + 1, last = -1, first = -1;
    while (/^(up|out|off|away|down)$/.test(all[oi] || '')) oi++; // "cleans up my downloads" -> skip "up"
    for (let j = oi; j < all.length; j++) {
      const w = all[j];
      if (BREAK.test(w)) { if (obj.length) break; else continue; }
      if (STOP.has(w) || FILLER.has(w) || KIND.has(w)) continue;
      obj.push(w); last = j; if (first < 0) first = j;
      if (obj.length === 3) break;
    }
    // "uses whisper to transcribe and summarize": the object is another verb, not a thing to name the project after
    if (obj.every(w => VERB[w]) && !(obj.length === 1 && first > 0 && /^(my|our|your|the|all)$/.test(all[first - 1]) && /s$/.test(obj[0])) && !(/^(Scheduler|Writer|Generator|Planner|Sender|Organizer|Summarizer)$/.test(VERB[all[vi]]) && obj.length === 1 && /^(posts|logs|alerts|reviews|lists|plans|books)$/.test(obj[0]))) obj.length = 0;
    // "writes my dungeon master session recaps" -> "Session Recap Writer": a long noun phrase keeps its last two words (the head noun and one modifier)
    if (obj.length === 3 && /^(Writer|Generator|Summarizer)$/.test(VERB[all[vi]]) && last >= 0 && all[last + 1] && !BREAK.test(all[last + 1]) && !STOP.has(all[last + 1]) && !FILLER.has(all[last + 1]) && !KIND.has(all[last + 1]) && !VERB[all[last + 1]]) { obj.splice(0, 3, obj[2], all[last + 1]); last++; }
    // "writes my blog posts" -> "Blog Post Writer", "writes cover letters" -> "Cover Letter Writer"
    if (obj.length && /^(Writer|Scheduler|Summarizer)$/.test(VERB[all[vi]]) && /[^s]s$/.test(obj[obj.length - 1]) && !/(us|is)$/.test(obj[obj.length - 1]) && !/^(lyrics|news|minutes|docs|notes|series|status|thanks|terms|stats|specs|ads|dms|prs|faqs|rules)$/.test(obj[obj.length - 1])) obj[obj.length - 1] = obj[obj.length - 1].replace(/ies$/, 'y').replace(/s$/, '');
    // "schedules posts on twitter" -> "Twitter Post Scheduler"; "schedules tweets" -> "Tweet Scheduler"
    if (obj.length === 1 && /^(Scheduler|Poster)$/.test(VERB[all[vi]]) && /^(posts?|tweets?|threads?|reels?|videos?|stories)$/.test(obj[0])) { const pf = all.slice(last + 1).find(w => /^(twitter|x|instagram|linkedin|bluesky|threads|mastodon|facebook|tiktok|reddit|youtube|pinterest)$/.test(w)); obj[0] = obj[0].replace(/ies$/, 'y').replace(/s$/, ''); if (pf && obj[0] !== 'tweet') obj.unshift(pf === 'x' ? 'X' : pf); }
    // "reminds my family about birthdays" -> "Family Birthday Reminder"
    if (obj.length === 1 && VERB[all[vi]] === 'Reminder' && /^(about|of)$/.test(all[last + 1] || '') && all[last + 2] && !BREAK.test(all[last + 2]) && !STOP.has(all[last + 2]) && !FILLER.has(all[last + 2]) && !/^(it|this|that|things?|stuff)$/.test(all[last + 2])) { const ab = [all[last + 2]]; const n3 = all[last + 3]; if (n3 && !BREAK.test(n3) && !STOP.has(n3) && !FILLER.has(n3) && !KIND.has(n3) && (!VERB[n3] || !all[last + 4] || BREAK.test(all[last + 4])) && !/^(every|each|daily|weekly|today|tomorrow|tonight|morning|night|week|day)$/.test(n3)) ab.push(n3); ab[ab.length - 1] = ab[ab.length - 1].replace(/ies$/, 'y').replace(/([^s])s$/, '$1'); obj.push(...ab); }
    if (obj.length === 1 && VERB[all[vi]] === 'Reminder' && /^(team|group|clan|guild|channel|squad|crew|class|staff|employees|coworkers|colleagues|family|friends|roommates|housemates|kids|students|members|everyone|users|server)$/.test(obj[0]) && all[last + 1] === 'to' && all[last + 2]) {
      const tv = []; let k = last + 3;
      while (/^(out|up|in|on|off|their|our|his|her|its|the|a|an|my|your)$/.test(all[k] || '')) k++;
      for (; k < all.length; k++) { const w = all[k]; if (BREAK.test(w) || /^(every|each|daily|weekly|today|tomorrow|tonight|before|by|their|our)$/.test(w)) { if (tv.length) break; else continue; } if (STOP.has(w) || FILLER.has(w) || KIND.has(w)) continue; tv.push(w); if (tv.length === 2) break; }
      if (tv.length) { const l = tv.length - 1; if (!/(ss|us|is)$/.test(tv[l])) tv[l] = tv[l].replace(/ies$/, 'y').replace(/([^s])s$/, '$1'); if (/^(vote|review|check|update|backup|stretch|workout|call)$/.test(all[last + 2])) tv.push(all[last + 2]); obj.splice(0, 1, ...tv); }
    }
    if (obj.length && aiFeat) { const last = obj.length - 1; if (!/(ss|us|is)$/.test(obj[last])) obj[last] = obj[last].replace(/(calor|zomb|cook|mov|self|smooth|goal|pix|brown)ies$/, '$1ie').replace(/ies$/, 'y').replace(/([^s])s$/, '$1'); return 'AI ' + titleCase(obj.join(' ')) + ' ' + VERB[all[vi]]; }
    // "turns my git log into a changelog" -> "Changelog Generator"; "converts markdown to html" -> "Markdown to HTML Converter"
    if (obj.length && obj.length <= 2 && VERB[all[vi]] === 'Converter' && (all[last + 1] === 'into' || (all[last + 1] === 'to' && /^converts?$/.test(all[vi])))) {
      const tg = [];
      for (const w of all.slice(last + 2)) { if (BREAK.test(w)) { if (tg.length) break; else continue; } if (STOP.has(w) || FILLER.has(w) || KIND.has(w)) continue; tg.push(w); if (tg.length === 2) break; }
      if (tg.length) {
        const GEN = /^(changelogs?|release notes|flashcards?|quiz|quizzes|summary|summaries|podcasts?|threads?|newsletters?|playlists?|slides|presentations?|blog posts?|memes?|stickers?|wallpapers?)$/;
        if (GEN.test(tg.join(' '))) return titleCase(tg.join(' ').replace(/^(flashcard|podcast|thread|newsletter|playlist|presentation|meme|sticker|wallpaper|changelog)s$/, '$1').replace(/^(blog post)s$/, '$1').replace(/^quizzes$/, 'quiz').replace(/^summaries$/, 'summary')) + ' Generator';
        return titleCase(obj.join(' ')) + ' to ' + titleCase(tg.join(' ')) + ' Converter';
      }
    }
    // "shows price per ounce on amazon" -> "Price per Ounce Calculator"
    if (obj.length && obj.length < 3 && all[last + 1] === 'per' && /^(ounce|oz|pound|lb|gram|kg|kilo|liter|litre|unit|serving|item|load|mile|gallon|sheet|roll|count|square foot|sq)$/.test(all[last + 2] || '')) return titleCase(obj.join(' ')) + ' per ' + titleCase(all[last + 2]) + (VERB[all[vi]] === 'Viewer' ? ' Calculator' : ' ' + VERB[all[vi]]);
    // "tracks my dog's walks" -> "Dog Walk Tracker" (not "Dog's Walks Tracker")
    if (obj.length === 2 && /'s$/.test(obj[0]) && /[^s]s$/.test(obj[1]) && !/(ss|us|is)$/.test(obj[1])) { obj[0] = obj[0].slice(0, -2); obj[1] = obj[1].replace(/ies$/, 'y').replace(/s$/, ''); }
    // "renames my photos by date" -> "Photo Date Renamer", "downloads youtube transcripts" -> "YouTube Transcript Downloader"
    if (obj.length && /^(Renamer|Downloader|Resizer|Identifier|Scanner|Shortener|Sorter|Booker|Splitter)$/.test(VERB[all[vi]])) {
      const last = obj.length - 1;
      if (!/(ss|us|is)$|^downloads$/.test(obj[last])) obj[last] = obj[last].replace(/ies$/, 'y').replace(/([^s])s$/, '$1');
      const bi = all.indexOf('by', vi);
      if (VERB[all[vi]] === 'Renamer' && bi > vi && all[bi + 1] && /^(date|name|size|type|time|month|year|artist|album|title|camera|location)$/.test(all[bi + 1]) && obj.length < 3) obj.push(all[bi + 1]);
    }
    // "tracks crypto prices" -> "Crypto Price Tracker", "checks ssl certificates" -> "SSL Certificate Checker"
    if (obj.length && /^(Tracker|Checker|Monitor|Alerts|Watcher)$/.test(VERB[all[vi]]) && /^(prices|ranks|certificates|certs|links|domains)$/.test(obj[obj.length - 1])) obj[obj.length - 1] = obj[obj.length - 1].replace(/s$/, '');
    // "finds cheap flights" -> "Cheap Flight Finder", "finds recipes" -> "Recipe Finder"
    if (obj.length && VERB[all[vi]] === 'Finder' && /^(flights|recipes|jobs|deals|links|hotels|apartments|games|movies|books|restaurants|events|gigs|houses|cars|bugs|typos|coupons|internships|roommates|friends|teammates|players|podcasts|songs|tracks|shows|places|campsites|tickets)$/.test(obj[obj.length - 1])) obj[obj.length - 1] = obj[obj.length - 1].replace(/s$/, '');
    if (obj.length) return titleCase(obj.join(' ')) + ' ' + VERB[all[vi]];
  }
  const words = [];
  let stopAt = all.length;
  for (const [i, w] of all.entries()) {
    if (BREAK.test(w)) { if (words.length) { stopAt = i; break; } else continue; }
    if (STOP.has(w) || FILLER.has(w)) continue;
    if (KIND.has(w) && words.length >= 2) continue; // "youtube summarizer chrome extension" -> "YouTube Summarizer"
    words.push(w);
    if (words.length === 3) { const nx = all[i + 1]; if (nx && /^(generator|maker|builder|scheduler|tracker|planner|finder|picker|timer|counter|calculator|converter|randomizer|roller|leaderboard|bot|checker)$/.test(nx) && !words.includes(nx)) words.push(nx); break; }
  }
  // a lone generic word ("a game where you...", "a vr app for meditation") reads badly; prefix what comes after the break
  if (words.length === 2 && /^(threejs|unity|godot|phaser|roblox|unreal|pico8|browser|web|online|simple|small|tiny|little|fun|mobile|cozy|cosy|relaxing|chill|casual)$/.test(words[0]) && words[1] === 'game' && stopAt < all.length) words.shift();
  // "a unity vr game where you paint graffiti" -> "Graffiti Painting VR Game"
  let dimMod = '';
  if (words.length === 3 && /^(threejs|unity|godot|phaser|roblox|unreal|browser|web|mobile)$/.test(words[0]) && /^(vr|ar|3d|2d)$/.test(words[1]) && words[2] === 'game' && BREAK.test(all[all.indexOf('game') + 1] || '')) { stopAt = all.indexOf('game') + 1; dimMod = words[1]; words.splice(0, 2); }
  // "a godot puzzle game about light and mirrors" -> "Light and Mirrors Puzzle Game" (engine + genre alone says nothing about this game)
  const egi = all.indexOf('game');
  // "a horror game about a haunted school" / "a godot horror game set in an abandoned hospital" -> "Haunted School Horror Game" / "Abandoned Hospital Horror Game"
  const ENG_RE = /^(unity|godot|phaser|roblox|unreal|pico8|threejs)$/, GENRE_RE = /^(puzzle|horror|stealth|rhythm|physics|survival|strategy|card|word|racing|fighting|adventure|action|mystery|detective|cooking|fishing)$/;
  if (words.length === 3 && !ENG_RE.test(words[0]) && GENRE_RE.test(words[0]) && words[1] === 'game' && words[2] === 'set' && all[egi + 2] === 'in') words.pop();
  const setIn = egi > 0 && (all[egi + 1] === 'set' && /^(in|inside|on|aboard)$/.test(all[egi + 2] || '') ? 3 : /^(in|inside|aboard)$/.test(all[egi + 1] || '') ? 2 : 0);
  const gw = words.length === 3 && ENG_RE.test(words[0]) ? words.slice(1) : words.length === 2 && /^(horror|puzzle|stealth|mystery|detective)$/.test(words[0]) ? words : null;
  if (gw && GENRE_RE.test(gw[0]) && gw[1] === 'game' && egi > 0 && (/^(about|with|featuring|starring)$/.test(all[egi + 1] || '') && (words.length === 3 || all[egi + 1] === 'about') || setIn) && !(setIn && /^(vr|ar|3d|2d|mobile|browser|web|phones?|pc|steam|first|third|unity|godot|unreal|roblox|phaser|javascript|typescript|python|lua|c|gdscript|pixel|real|one|a|my|the)$/.test((all.slice(egi + setIn).find(w => !/^(an?|the)$/.test(w))) || '') && !/^(an?|the)$/.test(all[egi + setIn] || 'x'))) {
    const th = []; let and = false;
    for (const w of all.slice(egi + (setIn || 2))) { if (w === 'and' && th.length === 1 && !and) { and = true; continue; } if (BREAK.test(w) || /^(where|that|which|who|when|while)$/.test(w)) { if (th.length) break; else continue; } if (STOP.has(w) || FILLER.has(w) || KIND.has(w) || /^(you|player|players)$/.test(w)) continue; th.push(w); if (th.length === 2) break; }
    if (th.length === 1 && !/(ss|us|is)$|^(woods|backrooms|ruins|depths|outskirts|wilds|badlands)$/.test(th[0])) th[0] = th[0].replace(/(sh|ch|x)es$/, '$1').replace(/ies$/, 'y').replace(/([^s])s$/, '$1');
    if (th.length) return titleCase(th.join(and && th.length === 2 ? ' and ' : ' ') + ' ' + gw[0] + ' game').replace(/ And /, ' and ');
  }
  // "a godot platformer about a snail with a jetpack" -> "Snail Jetpack Platformer" (engine + genre alone says nothing about this game)
  if (words.length === 2 && /^(unity|godot|phaser|roblox|unreal|pico8|threejs)$/.test(words[0]) && /^(platformer|roguelike|roguelite|metroidvania|shooter|rpg|puzzler|deckbuilder|racer|runner|brawler|beat em up|soulslike|obby)$/.test(words[1]) && /^(about|where|with|starring|featuring|of)$/.test(all[stopAt] || '')) {
    const th = [];
    // "a roblox obby about escaping a haunted school" -> "Haunted School Escape Obby" (the action goes after the place)
    const GER = { escaping: 'escape', surviving: 'survival', climbing: 'climb', racing: 'race', running: 'run', jumping: 'jump', parkouring: 'parkour', hiding: 'hide and seek' };
    let ger = '';
    for (const w of all.slice(stopAt + 1)) { if (/^(where|that|which|who|when|while|to|for|in|on|at|and|or|but)$/.test(w) && th.length) break; if (BREAK.test(w) || STOP.has(w) || FILLER.has(w) || KIND.has(w) || /^(you|player|players)$/.test(w)) continue; if (GER[w] && !th.length && !ger) { ger = GER[w]; continue; } th.push(w); if (th.length === 2) break; }
    if (th.length) return titleCase(th.join(' ') + (ger ? ' ' + ger : '') + ' ' + words[1]);
  }
  // "an MCP server that reads my Notion roadmap" -> "Notion MCP Server"
  if (words.join(' ') === 'mcp server' && stopAt < all.length) { const rest = all.slice(stopAt); const brand = rest.find(w => ACRO[w] && !/^(ai|mcp|api|llm|gpt|claude|cursor|vscode|cli|ui|mvp|dns|ssl|tls|http|https)$/.test(w)); if (brand) return titleCase(brand + ' mcp server'); const hi = rest.join(' ').indexOf('home assistant'); if (hi >= 0) return 'Home Assistant MCP Server'; const cb = rest.find(w => MCP_BRANDS[w]); if (cb) return MCP_BRANDS[cb] + ' MCP Server'; }
  // "a tower defense game with zombies" -> "Zombie Tower Defense"
  if (/^tower defen[cs]e game$/.test(words.join(' ')) && /^(with|where|against|of|about|featuring)$/.test(all[all.indexOf('game') + 1] || '')) { const th = []; for (const w of all.slice(all.indexOf('game') + 2)) { if (BREAK.test(w) || /^(attack|invade|come|try|want)\w*$/.test(w)) break; if (!STOP.has(w) && !FILLER.has(w) && !KIND.has(w) && !/^(enem(y|ies)|waves?|towers?|levels?)$/.test(w)) th.push(w); } const theme = th[th.length - 1]; if (theme) return titleCase(theme.replace(/(zomb|cook|pix|goal)ies$/, '$1ie').replace(/ies$/, 'y').replace(/([^s])s$/, '$1') + ' ' + words.slice(0, 2).join(' ')); }
  if (words.length === 1 && stopAt < all.length) {
    const more = [];
    for (const w of all.slice(stopAt + 1)) {
      // "a pico-8 game about a cat that collects fish" -> "Cat Collects Fish Game" (not "Cat Game")
      if (/^(that|who|which)$/.test(w) && more.length === 1) continue;
      if (!more.length && /^(managing|organizing|organising|tracking|browsing|viewing|controlling|keeping)$/.test(w)) continue; // "a rust tui for managing my todo list" -> "Todo List TUI"
      if (BREAK.test(w)) { if (more.length) break; else continue; }
      if (STOP.has(w) || FILLER.has(w) || KIND.has(w) || w === words[0]) continue;
      more.push(w);
      if (more.length === 3) break;
    }
    const GERUND = { paint: 'painting', build: 'building', cook: 'cooking', grow: 'growing', draw: 'drawing', explore: 'exploring', fix: 'fixing', catch: 'catching', fly: 'flying', drive: 'driving', sculpt: 'sculpting', spray: 'spraying', dig: 'digging', mine: 'mining', fish: 'fishing', bake: 'baking', brew: 'brewing', tame: 'taming', sort: 'sorting', stack: 'stacking' };
    const NOUNV = { repair: 'repair', restore: 'restoration', deliver: 'delivery', rescue: 'rescue', clean: 'cleaning', wash: 'washing', decorate: 'decorating', knit: 'knitting', feed: 'feeding' };
    if (words[0] === 'game' && more.length === 3 && (GERUND[more[0]] || NOUNV[more[0]]) && /^(old|broken|ancient|rare|tiny|little|lost|magic|magical|cute|small|big|giant|wild|stray|abandoned|dusty|vintage|antique|damaged|hungry|sick|injured|dirty|fresh|hot|warm)$/.test(more[1]) && all[stopAt] === 'where' && /^(you|players?)$/.test(all[stopAt + 1] || '') && all[stopAt + 2] === more[0]) more.splice(1, 1);
    if (words[0] === 'game' && more.length === 2 && NOUNV[more[0]] && all[stopAt] === 'where' && /^(you|players?)$/.test(all[stopAt + 1] || '') && all[stopAt + 2] === more[0]) return titleCase((/(ss|us|is)$/.test(more[1]) ? more[1] : more[1].replace(/(zomb|cook|goal)ies$/, '$1ie').replace(/(sh|ch|x)es$/, '$1').replace(/ies$/, 'y').replace(/([^s])s$/, '$1')) + ' ' + NOUNV[more[0]] + (dimMod ? ' ' + dimMod : '') + ' game');
    if (words[0] === 'game' && more.length === 2 && GERUND[more[0]] && all[stopAt] === 'where' && /^(you|players?)$/.test(all[stopAt + 1] || '') && all[stopAt + 2] === more[0]) return titleCase((/(ss|us|is)$/.test(more[1]) ? more[1] : more[1].replace(/(sh|ch|x)es$/, '$1').replace(/ies$/, 'y').replace(/([^s])s$/, '$1')) + ' ' + GERUND[more[0]] + (dimMod ? ' ' + dimMod : '') + ' game');
    if (more.length) return titleCase(more.join(' ') + (dimMod ? ' ' + dimMod : '') + ' ' + words[0]);
  }
  if (words.length >= 2 && words[words.length - 2] === 'note' && words[words.length - 1] === 'taking') { words.splice(words.length - 2, 2, 'notes'); }
  return titleCase(words.join(' ')) || 'My Project';
}

function fixCase(s) { return s.replace(/\bgo (?=(web |http |rest )?(servers?|apis?|backends?|cli|tui|command|program|binary|tool|microservices?)\b)/gi, 'Go ').replace(/\bpico[- ]?8\b/gi, 'PICO-8').replace(/\bthree\.?js\b/g, 'Three.js').replace(/\bnext\.?js\b/gi, 'Next.js').replace(/\bunreal engine\b/gi, 'Unreal Engine').replace(/[A-Za-z0-9]+/g, (w, i, str) => (w === w.toLowerCase() && ACRO[w] && w !== 'ar' && str[i - 1] !== '.') ? ACRO[w] : w); }
function cap(s) { s = s.trim(); return /^[a-z][A-Z]/.test(s) ? s : s.charAt(0).toUpperCase() + s.slice(1); }

function generate(idea) {
  idea = String(idea || '').trim().slice(0, 600);
  if (idea.length < 4 || !/[a-z0-9]{2,}/i.test(idea)) throw new Error('Tell me a bit more about your idea (at least a few words).');
  const keys = detectTypes(idea);
  const engTool = keys[0] === 'extension' ? engineTool(idea.toLowerCase()) : null;
  let primary = engTool ? { ...TYPES.extension, label: engTool === 'godot' ? 'Godot Editor Plugin' : engTool === 'unreal' ? 'Unreal Editor Plugin' : 'Unity Editor Tool' } : keys[0] === 'extension' && VSCODE.test(idea.toLowerCase()) ? { ...TYPES.extension, label: 'VS Code Extension' } : keys[0] === 'extension' && RAYCAST.test(idea.toLowerCase()) ? { ...TYPES.extension, label: 'Raycast Extension' } : keys[0] === 'extension' && FIGMA.test(idea.toLowerCase()) ? { ...TYPES.extension, label: 'Figma Plugin' } : TYPES[keys[0]];
  let secondary = keys[1] ? TYPES[keys[1]] : null;
  const lower = idea.toLowerCase();
  let name = projectName(idea);
  // "a minecraft server plugin that adds quests" -> "Minecraft Quests Plugin"
  const mcAdds = keys[0] === 'mcmod' && lower.match(/\b(?:adds?|adding)\s+((?:(?:a|an|the|new|some|custom|more)\s+)*)([a-z0-9]+(?:\s+[a-z0-9]+)?)/);
  if (mcAdds) {
    const obj = mcAdds[2].split(' ').filter(w => !BREAK.test(w) && !STOP.has(w) && !FILLER.has(w) && !/^(to|for|players?)$/.test(w));
    const base = /\bminecraft\b/.test(lower) ? 'minecraft' : (lower.match(/\b(fabric|forge|neoforge|paper|spigot|bukkit)\b/) || ['minecraft'])[0];
    if (obj.length) name = titleCase(base + ' ' + obj.join(' ')) + (/\bmod\b/.test(lower) && !/\bplugin\b/.test(lower) ? ' Mod' : ' Plugin');
  }

  // "a rag chatbot over my obsidian notes" -> "Obsidian Notes Chat"
  const ragSrc = keys[0] === 'rag' && lower.match(new RegExp('\\b(?:over|about|from|on|for|with|across|using|of|in|chat with|talk to|ask)\\s+(?:my|our|your|the|their|a|all)?\\s*((?:[a-z0-9]+\\s+){0,3}' + RAG_DOCS + ')\\b'));
  if (ragSrc) { let w = ragSrc[1].split(/\s+/); const cut = w.map((x, i) => BREAK.test(x) || /^(my|our|your|the|their)$/.test(x) ? i : -1).reduce((m, i) => Math.max(m, i), -1); w = w.slice(cut + 1).filter(x => !/^(a|an|the|all|questions?|answers?|chat|chatbot|bot|ai|any|some)$/.test(x)).slice(-3); if (w.length) name = titleCase(w.join(' ')) + ' Chat'; }

  // "a customer support chatbot for my shopify store" -> "Shopify Store Support Chat"
  const supportFor = keys.includes('rag') && !ragSrc && SUPPORT.test(lower) && lower.match(/\b(?:for|on|of)\s+(?:my|our|a|the)\s+((?:[a-z0-9]+\s+){0,2}?)(store|shop|business|saas|website|site|app|product|restaurant|server|company|startup|clinic|salon|gym|course)\b/);
  if (supportFor) { let w = (supportFor[1].trim() + ' ' + supportFor[2]).trim().split(/\s+/).filter(x => !STOP.has(x) && !FILLER.has(x) && !/^(online|small|little|new)$/.test(x)); if (w.length > 1 && /^(website|site)$/.test(w[w.length - 1])) w.pop(); if (keys[0] === 'bot' && /\bdiscord\b/.test(lower) && w.join(' ') === 'server') w = ['discord', 'server']; if (w.length) name = titleCase(w.join(' ')) + (keys[0] === 'bot' ? ' Support Bot' : ' Support Chat'); }

  // "a chatbot that roleplays as a pirate" -> "Pirate Chatbot"
  const who = keys[0] === 'persona' && lower.match(/\b(?:role ?plays?|pretends? to be|talks?|speaks?|acts?|chats?)\s+(?:as|like)?\s*(?:a|an|my|the)?\s*(?:favou?rite\s+)?([a-z0-9]+(?:\s+[a-z0-9]+)?)/);
  if (who) { const w = who[1].split(' ').filter(x => !BREAK.test(x) && !STOP.has(x) && !FILLER.has(x)); if (w.length) name = titleCase(w.join(' ')) + ' Chatbot'; }

  const engine = keys[0] === 'game' ? gameEngine(lower) : null;
  const vscode = keys[0] === 'extension' && VSCODE.test(lower);
  const raycast = keys[0] === 'extension' && !vscode && RAYCAST.test(lower);
  const figma = keys[0] === 'extension' && !vscode && !raycast && FIGMA.test(lower);
  const fabric = keys[0] === 'mcmod' && /\b(mod|fabric|forge|neoforge|modpack)\b/.test(lower) && !/\b(plugin|paper|spigot|bukkit|server)\b/.test(lower);
  if (fabric) primary = { ...primary, label: 'Minecraft Mod' };
  const stack = (engine ? GAME_ENGINES[engine] : vscode ? VSCODE_STACK : raycast ? RAYCAST_STACK : figma ? FIGMA_STACK : fabric ? MCMOD_FABRIC : primary.stack).map(([tech, why]) => ({ tech, why }));
  if (engine && engine !== 'roblox' && (engine === 'unreal' || /\b(3d|three dimensional|vr|virtual reality)\b|\bthree\.?js\b/.test(lower))) stack.push({ tech: 'Blender + Blender MCP (optional)', why: 'Lets Claude Code or Cursor model and export simple 3D assets for you, so you are not stuck on art.' });
  const botSdk = () => {
    const sdk = /\bwhatsapp\b/.test(lower) ? ['Node.js + WhatsApp Cloud API (Meta) or Twilio for WhatsApp', 'The official ways to message on WhatsApp from code (Twilio has the easiest sandbox); messages you start outside a 24-hour reply window must use a pre-approved template.']
      : /\btelegram\b/.test(lower) ? ['Node.js + grammY (Telegram)', 'Modern, well-documented Telegram bot framework; easy for AI tools to write.']
      : /\bslack\b/.test(lower) ? ['Node.js + Slack Bolt', "Slack's official bot framework, with slash commands and events built in."]
      : /\btwitch\b/.test(lower) ? ['Node.js + tmi.js / Twurple (Twitch)', 'Reads and posts Twitch chat; Twurple also covers the Twitch API.']
      : /\bdiscord\b/.test(lower) ? ['Node.js + discord.js', 'Best docs and examples for Discord bots; easy for AI tools to write.']
      : /\b(twitter|x)\b/.test(lower) ? ['Node.js + twitter-api-v2 (X API)', 'Typed client for posting and reading on X; check the X API plan limits first.'] : null;
    const i = stack.findIndex(s => s.tech.startsWith(TYPES.bot.stack[0][0]));
    if (sdk && i >= 0) stack[i] = { tech: sdk[0], why: sdk[1] + (i > 0 ? ' (for the bot side)' : '') };
  };
  // "a godot game where you run a lighthouse and guide ships" -> "Lighthouse Keeper Game" with a gentle management loop
  const mgmt = keys[0] === 'game' && !NOT_GENTLE.test(lower) && lower.match(MGMT_GAME);
  if (mgmt) name = mgmt[1] === 'lighthouse' ? 'Lighthouse Keeper Game' : titleCase(mgmt[1]) + ' Management Game';
  const cozy = !!mgmt || keys[0] === 'game' && ((COZY.test(lower) && !/\b(flight|racing|driving|space|combat|battle|war|mech) (sim|simulator)\b/.test(lower)) || (GENTLE.test(lower) && !NOT_GENTLE.test(lower)));
  if (secondary) for (const [tech, why] of secondary.stack.slice(0, 2)) if (!stack.find(s => s.tech === tech)) stack.push({ tech, why: why + ' (for the ' + lbl(secondary.label) + ' side)' });
  if (keys[1] === 'rag' && !stack.find(s => s.tech === TYPES.rag.stack[2][0])) stack.push({ tech: TYPES.rag.stack[2][0], why: TYPES.rag.stack[2][1] + ' (for the RAG chatbot side)' });
  botSdk();
  if (keys[0] === 'overlay') {
    if (/\btwitch\b/.test(lower)) stack.push({ tech: 'tmi.js (read-only Twitch chat)', why: 'Reads chat anonymously from the page, so the overlay needs no login or server.' });
    if (/\bspotify\b/.test(lower)) stack.push({ tech: 'Spotify Web API (currently-playing endpoint)', why: 'Shows the song that is playing; needs a one-time Spotify login (PKCE) by the streamer.' });
  }
  if ((/\b(ai|llm|gpt|agent|smart|summar)/.test(lower) || (/\bgenerat/.test(lower) && !/\bprocedural/.test(lower))) && !keys.includes('agent') && !keys.includes('rag') && !keys.includes('persona') && !keys.includes('aiapp') && keys[0] !== 'mcp' && !(keys[0] === 'game' && aiTheme(lower))) stack.push(/\b(identif\w*|recogni[sz]\w*|detects?|scans?|photos?|images?|pictures?|camera)\b/.test(lower) ? { tech: 'A vision-capable model API (GPT-4o, Claude or Gemini) called from one server function', why: 'Send the photo, get structured JSON back; keep the API key on the server, never in the app.' } : { tech: 'An LLM API behind a single wrapper function', why: 'Your idea sounds AI-powered; keep the model swappable.' });

  const tower = keys[0] === 'game' && !cozy && TOWER.test(lower) && !(VEHICLE.test(lower) && lower.search(VEHICLE) < lower.search(TOWER));
  const turn = keys[0] === 'game' && !cozy && !tower && TURN.test(lower);
  const roblox = engine === 'roblox' && !cozy && !turn && !tower;
  const vehicle = keys[0] === 'game' && !cozy && !turn && !roblox && !tower && VEHICLE.test(lower);
  const must = cozy ? (cozyLoop(lower) ? [cozyLoop(lower), ...COZY_MUST.slice(1)] : [...COZY_MUST]) : tower ? [...TOWER_MUST] : turn ? [...TURN_MUST] : roblox ? [...ROBLOX_MUST] : vehicle ? [...VEHICLE_MUST] : fabric ? [...MCMOD_FABRIC_MUST] : vscode ? [...VSCODE_MUST] : raycast ? [...RAYCAST_MUST] : figma ? [...FIGMA_MUST] : [...primary.must];
  // "a vampire survivors clone": auto-firing weapons, a growing horde, XP gems and pick-1-of-3 upgrades
  const survivors = keys[0] === 'game' && !secondary && !cozy && !tower && !turn && !roblox && !vehicle && /\b(vampire survivors|survivors-?like|bullet heaven|horde survival)\b/.test(lower);
  if (survivors) { must.length = 0; must.push('A player that moves with WASD / a stick while weapons fire automatically on a cooldown', 'Enemies that spawn in waves from off-screen and walk toward the player, getting denser over time, with contact damage and HP', 'XP gems dropped by enemies; each level-up pauses the game and offers 1 of 3 random upgrades (a new weapon or +damage / +area / +speed)', 'A run timer (survive 10-15 minutes to win), death screen with time and kills, and restart'); }
  let boss = survivors ? 'Hundreds of enemies at 60 fps: object pooling instead of creating sprites, cheap collision (a spatial grid instead of checking every pair), and an upgrade and spawn curve that feels fair but gets frantic' : cozy ? COZY_BOSS : tower ? TOWER_BOSS : turn ? TURN_BOSS : roblox ? ROBLOX_BOSS : vehicle ? VEHICLE_BOSS : fabric ? FABRIC_BOSS : vscode ? VSCODE_BOSS : raycast ? RAYCAST_BOSS : figma ? FIGMA_BOSS : primary.boss;
  // "a npm package for date formatting" / "a typescript sdk for my billing api" / "a python package for parsing bank csvs" / "an open source rust crate for json schema validation"
  const libLang = keys[0] === 'lib' ? libPkg(lower) : null;
  if (libLang) {
    primary = { ...TYPES.lib, label: libLang === 'python' ? 'Python Package' : libLang === 'rust' ? 'Rust Crate' : libLang === 'go' ? 'Go Module' : /\bsdk\b/.test(lower) ? 'TypeScript SDK' : 'npm Package' };
    if (libLang === 'python') {
      stack.length = 0;
      stack.push(
        { tech: 'Python 3.11+ with pyproject.toml (uv / hatchling)', why: 'Modern Python packaging with type hints and a py.typed marker; AI tools write clean typed Python libraries.' },
        { tech: 'pytest', why: 'Fast unit tests and parametrized fixtures for weird inputs and edge cases.' },
        { tech: 'ruff + mypy', why: 'Linting, formatting and static type checking in one fast pass.' },
        { tech: 'PyPI (trusted publishing via GitHub Actions)', why: 'Automated releases on git tags with no long-lived API tokens.' }
      );
      must[2] = 'Clean package build (pyproject.toml, wheel + sdist, py.typed marker) with zero unnecessary dependencies';
    } else if (libLang === 'rust') {
      stack.length = 0;
      stack.push(
        { tech: 'Rust + Cargo (library crate)', why: 'Zero-cost library crate with lib.rs, strong types and rustdoc comments.' },
        { tech: 'cargo test (unit tests + doctests)', why: 'Every example in your docs is compiled and tested automatically.' },
        { tech: 'clippy + rustfmt', why: 'Idiomatic Rust lints and formatting before every release.' },
        { tech: 'crates.io (with docs.rs docs)', why: 'Standard Rust registry with automatic API documentation on publish.' }
      );
      must[2] = 'Clean Cargo.toml metadata, rustdoc examples that pass cargo test --doc, and minimal feature-gated dependencies';
    } else if (libLang === 'go') {
      stack.length = 0;
      stack.push(
        { tech: 'Go (standard library first)', why: 'Idiomatic Go module with go.mod and zero extra dependencies.' },
        { tech: 'go test (table-driven tests + Example functions)', why: 'Testable examples that render directly on pkg.go.dev.' },
        { tech: 'golangci-lint', why: 'Catches subtle error-handling, concurrency and style bugs early.' },
        { tech: 'Git tags + pkg.go.dev', why: 'Tag v0.1.0 and Go users can go get it with automatic docs.' }
      );
      must[2] = 'Clean go.mod, idiomatic exported error values, and testable Example functions for pkg.go.dev';
    }
    const lm = lower.match(/\b(?:for|that|to)\s+(.+)/);
    if (lm) {
      const subj = lm[1].split(/\b(?:with|using|written in|in typescript|in python|in rust|in go|for node|for browsers?)\b|[,.;!?]/)[0].trim();
      const sw = subj.replace(/[^a-z0-9'\s-]/g, ' ').split(/\s+/).filter(w => w && !/^(my|our|your|the|a|an|simple|small|tiny|lightweight|fast|open|source|modern|zero|dependency|dependencies)$/.test(w)).slice(0, 4);
      if (sw.length) {
        const suffix = /\bsdk\b/.test(lower) ? 'SDK' : /\bcrate\b/.test(lower) ? 'Crate' : /\bmodule\b/.test(lower) ? 'Module' : 'Library';
        const base = titleCase(sw.join(' '));
        name = new RegExp('\\b' + suffix + '$', 'i').test(base) ? base : base + ' ' + suffix;
      }
    }
  }
  // "a python script that renames my photos by date": a Python CLI (Typer + uv), not a Node/npx package
  if (keys[0] === 'cli' && /\bpython\b/.test(lower)) {
    const py = [['Python 3.12 + Typer', 'Type-hinted commands with --help for free; AI tools write clean Typer CLIs.'], ['Rich', 'Readable output, progress bars and friendly errors.'], ['uv', 'Creates the project, pins dependencies and runs it with one command.'], ['pipx / uvx (publish to PyPI when ready)', 'Anyone can install it as a command without touching their system Python.']];
    for (let k = 0; k < 4; k++) if (stack[k] && TYPES.cli.stack.some(([tech]) => tech === stack[k].tech)) stack[k] = { tech: py[k][0], why: py[k][1] };
    const ni = must.indexOf('Runnable with npx from a fresh folder');
    if (ni >= 0) must[ni] = 'Runnable with uvx (or pipx) from a fresh folder, with a --dry-run flag before it changes any files';
  }
  // "a bash script that backs up my server": one strict-mode Bash file checked by ShellCheck and tested with bats, not a Node/npx package
  const bashCli = keys[0] === 'cli' && /\b(bash|shell|zsh|sh) scripts?\b/.test(lower) && !/\b(python|node|powershell|typescript|javascript|rust|go)\b/.test(lower);
  if (bashCli) {
    const sh = [['Bash (#!/usr/bin/env bash + set -euo pipefail)', 'One file with no runtime to install; strict mode stops on the first error instead of carrying on.'], ['ShellCheck + shfmt', 'Catches quoting bugs and unsafe patterns before they bite, and keeps the style consistent; AI tools fix ShellCheck warnings well.'], ['bats-core', 'Tests for the script: the happy path, a missing argument and a failing command.'], ['One file in a GitHub repo (copy to your PATH, Homebrew tap later)', 'People install it by copying one file and running chmod +x; no package manager needed.']];
    for (let k = 0; k < 4; k++) if (stack[k] && TYPES.cli.stack.some(([tech]) => tech === stack[k].tech)) stack[k] = { tech: sh[k][0], why: sh[k][1] };
    if (/\b(s3|aws)\b/.test(lower)) stack.push({ tech: 'AWS CLI v2 (aws s3 sync / aws s3 cp)', why: 'Does the upload, retries and credentials for you; the script just calls it with the right flags.' });
    const oi = must.indexOf('Read options from flags first, then a config file or env vars');
    if (oi >= 0) must[oi] = 'Read options from flags (getopts) first, then env vars, and check required tools with command -v before doing anything';
    const ni = must.indexOf('Runnable with npx from a fresh folder');
    if (ni >= 0) must[ni] = 'Runs as one executable file (chmod +x) on a fresh machine, with -h usage text and a --dry-run flag before it changes or deletes anything';
    must.push('Passes shellcheck with no warnings and has bats tests for the happy path and one failure');
    // "a shell script that sets up my new mac" -> "Mac Setup Script" instead of "Shell Script"
    if (/^(Bash|Shell|Zsh|Sh) Script$/.test(name)) {
      const m = lower.match(/\bscripts?\s+(?:that|which|to)\s+(.*)$/);
      const ow = [];
      for (const w of (m ? m[1] : '').replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean).slice(1)) { if (/^(up|out|off|down)$/.test(w) && !ow.length) continue; if (BREAK.test(w)) { if (ow.length) break; else continue; } if (STOP.has(w) || FILLER.has(w) || KIND.has(w)) continue; ow.push(w); if (ow.length === 3) break; }
      if (ow.length) name = titleCase(ow.join(' ')) + (/\b(sets? up|setup|bootstraps?|installs?|configures?)\b/.test(lower) ? ' Setup Script' : ' Script');
    }
    boss = 'Portable, safe shell: quoting paths with spaces, macOS Bash 3.2 and BSD tools (sed -i, date, stat) vs GNU on Linux, cleanup with trap on errors, and never deleting the wrong thing when a variable is empty';
  }
  // "a rust cli that finds duplicate files" / "a go cli that checks my sites": one compiled binary (clap + cargo-dist, cobra + GoReleaser), not a Node/npx package
  const tui = keys[0] === 'cli' && /\b(tui|terminal ui)\b/.test(lower);
  const cliLang = keys[0] === 'cli' && !bashCli && !/\b(python|node|typescript|javascript|powershell)\b/.test(lower) ? (/\b(rust|cargo|ratatui)\b/.test(lower) ? 'rust' : /\b(golang|bubble ?tea)\b|\bgo (cli|tui|command|terminal|program|binary|tool)\b|\b(in|with|using|written in) go\b/.test(lower) ? 'go' : null) : null;
  if (cliLang) {
    const ls = cliLang === 'rust'
      ? [['Rust + clap (derive API)', 'Typed flags and subcommands with --help generated from your structs; AI tools write idiomatic clap well.'], tui ? ['ratatui + crossterm', 'The standard Rust TUI stack: immediate-mode widgets, with crossterm handling keys and the terminal on macOS, Linux and Windows.'] : ['anyhow + indicatif', 'Readable error chains and progress bars with almost no code.'], ['cargo fmt, clippy and test (+ assert_cmd)', 'Formatting, lints and tests are built in; assert_cmd runs your binary in tests the way a user would.'], ['cargo-dist (GitHub Releases) + crates.io', 'Builds prebuilt binaries for macOS, Linux and Windows with a shell/Homebrew installer, and cargo install works for Rust users.']]
      : [['Go + cobra (or the standard flag package for a single command)', 'Subcommands, flags and --help the way kubectl and gh do it; AI tools write solid Go CLIs.'], tui ? ['Bubble Tea + Lip Gloss (Charm)', 'The go-to Go TUI framework (Elm-style model, update, view) with styling; AI tools know it well.'] : ['One static binary (go build)', 'No runtime to install; cross-compile for macOS, Linux and Windows with GOOS/GOARCH.'], ['go test + golangci-lint', 'Tests and the common linters in one command each, easy to run in CI.'], ['GoReleaser + GitHub Releases (Homebrew tap)', 'Tag a version and it builds every platform\'s binary, checksums and a Homebrew formula; go install works for Go users.']];
    for (let k = 0; k < 4; k++) if (stack[k] && TYPES.cli.stack.some(([tech]) => tech === stack[k].tech)) stack[k] = { tech: ls[k][0], why: ls[k][1] };
    const ni = must.indexOf('Runnable with npx from a fresh folder');
    if (ni >= 0) must[ni] = cliLang === 'rust' ? 'Installs as one binary (cargo install or a cargo-dist release) and runs on a fresh machine with no runtime' : 'Installs as one static binary (go install or a GoReleaser release) and runs on a fresh machine with no runtime';
    boss = cliLang === 'rust' ? 'Shipping one fast binary everywhere: macOS, Linux and Windows builds in CI, paths and terminals that differ, and errors people can act on (keep data ownership simple so you are not fighting the borrow checker)' : 'Shipping one binary everywhere: cross-compiling for macOS (Intel and Apple Silicon), Linux and Windows, paths and line endings, and errors people can act on';
  }
  if (tui) {
    const ci = must.indexOf('One command that does the core job, with --help');
    if (ci >= 0) must[ci] = 'A full-screen terminal UI with keyboard navigation (arrows or j/k, enter, q to quit) and a --help flag';
    boss = 'Terminal UI edge cases: window resizes, restoring the terminal on a crash or Ctrl-C, and keys and colors that differ across terminals and Windows';
  }
  // "a pico-8 game about ...": PICO-8's limits are the real constraint, and it ships as a cart + web export
  if (engine === 'pico8') {
    must.push('Fits PICO-8\'s limits (8192 Lua tokens, 128 8x8 sprites plus a shared map, 64 sound effects) and ships as a .p8.png cart and an HTML web export');
    boss += '; all inside PICO-8\'s limits: watch the token count (ctrl-p / info) from day one and reuse sprites and functions before you run out';
  }
  if (tower && engine === 'roblox') must.push('Waves and money run on the server, saved with DataStoreService');
  if (keys.includes('rag') && SUPPORT.test(lower)) { must.push('Hand off to a human (email or ticket link) when the bot cannot answer or the customer asks for one'); if (STORE.test(lower)) must.push('One read-only order-status lookup by order number + email' + (/\bshopify\b/.test(lower) ? ' (Shopify Admin API)' : /\bwoocommerce\b/.test(lower) ? ' (WooCommerce REST API)' : '') + ', never refunds or edits'); }
  // "a mobile app that uses ai to identify plants": the core action is photo -> model -> result, not an offline-first local feature
  const visionAI = stack.some(x => /^A vision-capable model/.test(x.tech));
  if (keys[0] === 'mobile' && visionAI && !secondary) { const i = must.indexOf('Core action that works offline-first with local state'); if (i >= 0) must.splice(i, 1, 'Take or pick a photo (expo-image-picker), send it to your server function, and show the model\'s answer as a clear result card', 'Handle the camera permission being denied and a blurry or unrelated photo with a friendly retry message'); }
  // "a mobile app that uses ai to count calories from a photo of my food": the hard part is the answer being right on real photos, not store submission
  const photoAI = keys[0] === 'mobile' && visionAI && !secondary;
  if (photoAI) boss = /\b(calor\w*|food|meals?|nutrition|macros?|dish\w*)\b/.test(lower) ? 'Estimate accuracy on real meal photos: portion sizes, mixed dishes and hidden oil or sauce, so show an editable estimate with a range instead of one confident number' : 'Result accuracy on real photos: bad light, odd angles and look-alikes, plus a confidence threshold so it says "not sure" instead of guessing';
  // "an android app that translates street signs from the camera": camera -> read the text -> translate, even without the word "ai"
  const camTranslate = keys[0] === 'mobile' && !secondary && /\btranslat\w*/.test(lower) && /\b(camera|photos?|pictures?|images?|signs?|menus?|labels?|scan\w*|snap\w*)\b/.test(lower);
  if (camTranslate) {
    const tr = { tech: 'A vision-capable model API (GPT-4o, Claude or Gemini) called from one server function', why: 'Reads the text in the photo and translates it in one call; keep the API key on the server. (Offline option: ML Kit text recognition + ML Kit translation.)' };
    const vi = stack.findIndex(x => /^A vision-capable model/.test(x.tech) || /^An LLM API behind/.test(x.tech));
    if (vi >= 0) stack.splice(vi, 1, tr); else stack.push(tr);
    const flow = ['Point the camera at the text (expo-camera) or pick a photo, send it to your server function, and show the original text next to its translation', 'Handle a denied camera, blurry or angled text, and a photo with no text in it with a friendly retry message'];
    const i = must.indexOf('Core action that works offline-first with local state');
    if (i >= 0) must.splice(i, 1, ...flow);
    else { const j = must.findIndex(m => /^Take or pick a photo/.test(m)); if (j >= 0) must.splice(j, 2, ...flow); }
    const what = (lower.match(/\b(signs?|menus?|labels?)\b/) || [])[1];
    boss = 'Reading and translating ' + (what ? 'real ' + what.replace(/s?$/, 's') : 'text in real photos') + ': glare, angles, stylized fonts and mixed languages; show the detected text so users can spot a misread';
    name = name.replace(/\b(\w+)s Translator$/, (m, w) => /^(new|statu|bu|gla|ga|thi)$|(s|u|i)s$/i.test(w) ? m : w + ' Translator');
  }
  // "an iphone app that identifies birds from their songs": the core action is mic clip -> audio-ID model/API -> result, not a photo or an offline-first local feature
  const audioID = keys[0] === 'mobile' && !secondary && AUDIO_ID.test(lower) && !/\b(spam|phone|robo)\s*calls?\b/.test(lower);
  if (audioID) {
    const tech = /\bbirds?\b|\bbirdsong/.test(lower) ? { tech: 'BirdNET (bird sound ID model) behind one server function', why: 'Send a short clip, get the top species matches with confidence back; free for non-commercial use, check the license before you charge.' }
      : /\b(songs?|music|playing|hum|humming|whistl\w*)\b/.test(lower) ? { tech: 'A music recognition API (AudD or ACRCloud) called from one server function', why: 'Send a short clip, get the song match back; keep the API key on the server, never in the app.' }
      : { tech: 'An audio classification model (YAMNet, on-device with TensorFlow Lite or on one server function)', why: 'Labels short sounds like barks, alarms or crying with a confidence score; no training needed to start.' };
    const vi = stack.findIndex(x => /^A vision-capable model/.test(x.tech) || /^An LLM API behind/.test(x.tech));
    if (vi >= 0) stack.splice(vi, 1, tech); else stack.push(tech);
    const i = must.indexOf('Core action that works offline-first with local state');
    if (i >= 0) must.splice(i, 1, 'Record a 5-15 second clip with the microphone (expo-audio), send it to your server function, and show the top match with a confidence score as a result card', 'Handle the microphone permission being denied and a noisy or silent clip with a friendly retry message');
    boss = 'Identification quality on real recordings: background noise, short or quiet clips, and a confidence threshold so it says "not sure" instead of guessing';
    // "Birds Identifier" -> "Bird Song Identifier", "Bird Calls Identifier" -> "Bird Call Identifier", "What Song Phone" -> "Song Identifier"
    const snd = (lower.match(/\bfrom (?:their|its|the|a|my)?\s*(song|call|sound|chirp)s?\b/) || [])[1];
    if (/ Identifier$/.test(name)) { name = name.replace(/(\w+?)s Identifier$/, '$1 Identifier'); if (snd && name.split(' ').length === 2) name = name.replace(/ Identifier$/, ' ' + titleCase(snd) + ' Identifier'); }
    else if (/\bwhat song\b/.test(lower)) name = 'Song Identifier';
  }
  // "an app that transcribes my voice notes with whisper": the core step is audio -> speech-to-text API -> transcript, not a generic form or an offline-first local feature
  const stt = keys[0] !== 'game' && STT.test(lower) && !audioID;
  if (stt) {
    const srv = /^(mobile|web|aiapp)$/.test(keys[0]);
    const st = { tech: 'A speech-to-text API (OpenAI Whisper / gpt-4o-transcribe, or Deepgram)' + (srv ? ' called from one server function' : ''), why: 'Send the recording, get the transcript text back; keep the API key ' + (srv ? 'on the server' : 'in an env var') + ', and note the 25 MB per-file upload limit on OpenAI.' };
    const li = stack.findIndex(x => /^A vision-capable model/.test(x.tech));
    if (li >= 0) stack.splice(li, 1, st); else stack.push(st);
    const core = { mobile: 'Core action that works offline-first with local state', web: 'The one core flow, end to end', aiapp: 'One input form for what the user gives you (text, a few options, or an upload)' }[keys[0]];
    const i = core && !secondary ? must.indexOf(core) : -1;
    if (i >= 0) {
      must.splice(i, 1, 'Record a voice note' + (keys[0] === 'mobile' ? ' with the microphone (expo-audio)' : ' in the browser (MediaRecorder)') + ' or upload an audio file, send it to your server function, and show the transcript' + (/\bsummar\w*/.test(lower) ? ' plus a short summary' : '') + ' with a copy button', 'Handle a denied microphone, a silent clip, and a file over the size limit (split long recordings into chunks) with a clear message');
      boss = 'Transcription quality and cost on real recordings: background noise, names and jargon (pass a vocabulary prompt), long files split into chunks, and the per-minute API bill';
    }
  }
  // "a guitar tuner app for my phone": the core step is live mic audio -> pitch detection -> note and cents, not an offline-first form
  const tuner = /^(mobile|web)$/.test(keys[0]) && !secondary && /\b((guitar|ukulele|uke|bass|violin|cello|banjo|mandolin|instrument|chromatic) tuner|tunes? (my |a |your )?(guitar|ukulele|uke|bass|violin|cello|banjo|mandolin|instrument)s?|pitch detect\w*)\b/.test(lower);
  if (tuner) {
    const mob = keys[0] === 'mobile';
    stack.push({ tech: mob ? 'react-native-audio-api (live mic PCM) + pitchy (pitch detection), in an Expo development build' : 'Web Audio API (getUserMedia + AnalyserNode) + pitchy (pitch detection)', why: (mob ? 'Streams raw microphone samples on the phone (a native module, so it needs a dev build, not Expo Go); ' : 'Reads the microphone in the browser with no server; ') + 'pitchy finds the note frequency in each frame.' });
    const core = mob ? 'Core action that works offline-first with local state' : 'The one core flow, end to end';
    const i = must.indexOf(core);
    if (i >= 0) must.splice(i, 1, 'Listen through the microphone and show the nearest note and how many cents sharp or flat it is, updating live like a needle', 'Handle a denied microphone permission and a quiet or noisy room (show "play a string" instead of a jumping needle)');
    if (mob) { const j = must.indexOf('Run on a real device via Expo Go'); if (j >= 0) must[j] = 'Run on a real device with an Expo development build (live microphone audio needs a native module, so Expo Go is not enough)'; }
    boss = 'Pitch accuracy in a real room: low notes (the low E string on a guitar is about 82 Hz, so each frame needs enough samples), background noise, and smoothing so the needle does not jitter';
    const inst = (lower.match(/\b(guitar|ukulele|uke|bass|violin|cello|banjo|mandolin)\b/) || [])[1];
    if (!/ Tuner$/.test(name) && inst) name = titleCase(inst === 'uke' ? 'ukulele' : inst) + ' Tuner';
  }
  // "a metronome app for drummers": clicks scheduled ahead on the audio clock, not setInterval
  const metronome = !tuner && /^(mobile|web)$/.test(keys[0]) && !secondary && /\b(metronome|click track|bpm counter)\b/.test(lower);
  if (metronome) {
    const mob = keys[0] === 'mobile';
    stack.push({ tech: mob ? 'react-native-audio-api (Web Audio API for React Native), in an Expo development build' : 'Web Audio API (AudioContext + a lookahead scheduler)', why: 'Schedules each click on the audio clock a little ahead of time, so the beat stays sample-accurate instead of drifting like setInterval.' });
    const core = mob ? 'Core action that works offline-first with local state' : 'The one core flow, end to end';
    const i = must.indexOf(core);
    if (i >= 0) must.splice(i, 1, 'Play a click at the chosen BPM (40-240) scheduled on the audio clock (AudioContext.currentTime) with a short lookahead, never with setInterval or setTimeout alone', 'Tap tempo, an accented first beat, and a time signature picker (4/4, 3/4, 6/8)');
    if (mob) { const j = must.indexOf('Run on a real device via Expo Go'); if (j >= 0) must[j] = 'Run on a real device with an Expo development build (audio-clock scheduling needs a native module, so Expo Go is not enough)'; }
    boss = 'Timing accuracy: clicks that drift or stutter when ' + (mob ? 'the app goes to the background, the screen locks' : 'the tab is in the background') + ' or the CPU is busy, so schedule on the audio clock and check it against a reference metronome for 5 minutes';
    if (/\bdrum\w*\b/.test(lower)) name = 'Drum Metronome';
    { const si = stack.findIndex(x => /Supabase/.test(x.tech)); if (si >= 0) stack.splice(si, 1); const pi = must.findIndex(m => /^Persist data/.test(m)); if (pi >= 0) must[pi] = 'Remember the last BPM and time signature in localStorage'; }
  }
  // "a beat maker web app": Web Audio step sequencer (sample playback + lookahead), not Auth/Supabase
  const beatMaker = !metronome && !tuner && /^(web|mobile)$/.test(keys[0]) && !secondary && /\b(beat makers?|drum machines?|step sequencers?)\b/.test(lower);
  if (beatMaker) {
    const mob = keys[0] === 'mobile';
    stack.push({ tech: mob ? 'react-native-audio-api (Web Audio API for React Native), in an Expo development build' : 'Web Audio API (AudioContext + AudioBufferSourceNode + a lookahead scheduler)', why: 'Plays one-shot drum samples on the audio clock a little ahead of time, so the grid stays tight instead of drifting like setInterval.' });
    const core = mob ? 'Core action that works offline-first with local state' : 'The one core flow, end to end';
    const i = must.indexOf(core);
    if (i >= 0) must.splice(i, 1, 'A 16-step (or 8/16 toggle) grid for at least 4 drum pads (kick, snare, hat, clap) that plays on a loop at a chosen BPM', 'Schedule each hit on the audio clock (AudioContext.currentTime) with a short lookahead, never with setInterval alone, and let the user load or swap a sample per pad');
    if (mob) { const j = must.indexOf('Run on a real device via Expo Go'); if (j >= 0) must[j] = 'Run on a real device with an Expo development build (sample playback needs a native module, so Expo Go is not enough)'; }
    { const si = stack.findIndex(x => /Supabase/.test(x.tech)); if (si >= 0) stack.splice(si, 1); const pi = must.findIndex(m => /^Persist data/.test(m)); if (pi >= 0) must[pi] = 'Save the pattern, BPM and pad-to-sample map in localStorage so a refresh keeps the beat'; }
    boss = 'Tight timing under load: samples that fire late or double when the ' + (mob ? 'app is backgrounded or the CPU is busy' : 'tab is in the background or the main thread is busy') + ', so schedule on the audio clock and check a 16-step loop against a reference metronome for 2 minutes';
    if (/\bdrum machines?\b/.test(lower)) name = 'Drum Machine';
    else if (/\bstep sequencers?\b/.test(lower)) name = 'Step Sequencer';
    else name = 'Beat Maker';
  }
  // "a speedrun timer for my steam deck": a local-first stopwatch with splits, no accounts or database
  const runTimer = /^(web|mobile)$/.test(keys[0]) && !secondary && /\b(speed ?run\w* timer|split timer|livesplit)\b/.test(lower);
  if (runTimer) {
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    const local = { tech: 'localStorage (IndexedDB if runs get large)', why: 'A timer needs no account or server; runs, splits and personal bests stay on the device.' };
    if (si >= 0) stack.splice(si, 1, local); else stack.push(local);
    const core = keys[0] === 'mobile' ? 'Core action that works offline-first with local state' : 'The one core flow, end to end';
    const i = must.indexOf(core);
    if (i >= 0) must.splice(i, 1, 'Start, split and reset with one key each, plus big on-screen buttons' + (/\bsteam ?deck\b/.test(lower) ? ' for the Steam Deck touchscreen' : ' for a touchscreen'), 'Time from performance.now() differences, never by adding up setInterval ticks, and show each split against your personal best with a green or red delta');
    const pi = must.findIndex(m => /^Persist data/.test(m));
    if (pi >= 0) must[pi] = 'Save runs, splits and personal bests in localStorage so they survive a restart';
    if (/livesplit/i.test(name)) name = 'Split Timer';
    boss = 'Timing you can trust: no drift over a 1-hour run, and hotkeys that still work while the game has focus (a browser tab only hears keys when it is focused, so global hotkeys need a desktop wrapper like Tauri or Electron)';
  }
  // "a habit tracker for my android phone": check off today's habits and keep a streak, all on the device, no accounts
  const habit = !metronome && !runTimer && /^(mobile|web)$/.test(keys[0]) && !secondary && /\b(habits?|streaks?)\b/.test(lower) && /\b(track\w*|app|streaks?|log|checklist|builder)\b/.test(lower) && !/\b(ai|gpt|claude|llm|gemini|openai|friends?|leaderboards?|social|group|team|share\w*|accountability|multiplayer)\b/.test(lower);
  if (habit) {
    const mob = keys[0] === 'mobile';
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    const local = mob ? { tech: 'expo-sqlite (on-device database)', why: 'Habits and daily check-ins stay on the phone, so it works offline with no account or server.' } : { tech: 'localStorage (IndexedDB if history grows)', why: 'Habits and daily check-ins stay in the browser, so there is no account or server to build.' };
    if (si >= 0) stack.splice(si, 1, local); else stack.push(local);
    const core = mob ? 'Core action that works offline-first with local state' : 'The one core flow, end to end';
    const i = must.indexOf(core);
    if (i >= 0) must.splice(i, 1, 'Add a habit, then check it off for today with one tap and see the current streak', mob ? 'A daily reminder at a time you pick, as a local notification (expo-notifications), with no server' : 'A 30-day grid per habit so missed days are visible at a glance');
    const pi = must.findIndex(m => /^Persist data/.test(m));
    if (pi >= 0) must[pi] = 'Save habits and check-ins in localStorage so they survive a refresh';
    boss = 'Streak logic: store each check-in as a local date (YYYY-MM-DD), not a timestamp, so a late-night check-off, a missed day, daylight saving and travel across time zones never break or double-count a streak';
    // "a streak app for learning japanese every day" / "a japanese learning streak app" -> "Japanese Learning Streak"
    const learnJunk = /^(every|each|day|daily|week|weekly|month|a|an|the|my|our|apps?|streaks?|habits?|for|of|about|by|while|when|after|before|with|from|on|in|to)$/;
    const learnWords = raw => (raw || '').split(/\s+/).filter(w => w && !learnJunk.test(w));
    const learnAfter = learnWords((lower.match(/\b(?:learning|studying|practicing)\s+([a-z]+(?:\s+[a-z]+)?)/) || [])[1]);
    const learnBefore = learnWords((lower.match(/\b([a-z]+)\s+(?:learning|studying|practicing)\b/) || [])[1]);
    const subj = learnAfter.length ? learnAfter : learnBefore;
    if (subj.length) name = titleCase(subj.join(' ')) + ' Learning Streak';
    else if (/^Habits? (Tracker|App)$/.test(name) || name === 'Habit') name = 'Habit Tracker';
  }
  // "a pomodoro timer web app": focus/break countdown on the device, no accounts or database
  const pomo = !metronome && !runTimer && !habit && /^(web|mobile)$/.test(keys[0]) && !secondary && /\b(pomodoro|focus timer|tomato timer)\b/.test(lower);
  if (pomo) {
    const mob = keys[0] === 'mobile';
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    const local = mob ? { tech: 'expo-sqlite or AsyncStorage (on-device)', why: 'Timer settings and completed sessions stay on the phone, so there is no account or server.' } : { tech: 'localStorage', why: 'Timer settings and completed sessions stay in the browser; a pomodoro needs no account or database.' };
    if (si >= 0) stack.splice(si, 1, local); else stack.push(local);
    const core = mob ? 'Core action that works offline-first with local state' : 'The one core flow, end to end';
    const i = must.indexOf(core);
    if (i >= 0) must.splice(i, 1, 'Start, pause and reset a focus countdown (default 25 minutes) that switches into a short break, with editable focus and break lengths', 'Play a short sound or ' + (mob ? 'local notification' : 'browser notification') + ' when a focus or break ends (with permission handled)');
    const pi = must.findIndex(m => /^Persist data/.test(m));
    if (pi >= 0) must[pi] = 'Remember focus/break lengths and today\'s completed session count in ' + (mob ? 'on-device storage' : 'localStorage');
    boss = 'A countdown you can trust when ' + (mob ? 'the app is backgrounded or the screen locks' : 'the tab is in the background') + ': store the end timestamp and derive remaining time from Date.now(), never by counting setInterval ticks alone';
    if (/\bpomodoro\b/.test(lower)) name = 'Pomodoro Timer';
    else if (/\bfocus timer\b/.test(lower)) name = 'Focus Timer';
    else if (/\btomato timer\b/.test(lower)) name = 'Tomato Timer';
  }
  // "a pomodoro chrome extension": service-worker countdown + badge timer, not a generic content-script extension
  const pomoExt = !pomo && keys[0] === 'extension' && !vscode && !raycast && !secondary && /\b(pomodoro|focus timer|tomato timer)\b/.test(lower);
  if (pomoExt) {
    const i = must.indexOf('Manifest + popup that opens');
    if (i >= 0) must.splice(i, 1, 'Manifest V3 with a popup that shows start/pause/reset and the remaining time', 'A service worker that runs the countdown from an end timestamp (chrome.alarms + Date.now()), updates chrome.action.setBadgeText while a session is running, and fires a notification when a focus or break ends');
    const j = must.indexOf('Content script that does one thing on one site');
    if (j >= 0) must.splice(j, 1, 'Editable focus and break lengths; no content script required for the MVP');
    const k = must.indexOf('Settings saved in chrome.storage');
    if (k >= 0) must[k] = 'Remember focus/break lengths and today\'s completed session count in chrome.storage.local';
    boss = 'An accurate timer across MV3 service worker sleeps: store the end timestamp, use chrome.alarms so the worker wakes for the session end, and keep the badge time correct when Chrome throttles the worker';
    if (/\bpomodoro\b/.test(lower)) name = 'Pomodoro Timer';
    else if (/\bfocus timer\b/.test(lower)) name = 'Focus Timer';
    else if (/\btomato timer\b/.test(lower)) name = 'Tomato Timer';
  }
  // "a todo app" / "a simple todo list": add/complete tasks on the device, no Auth/Supabase
  const todo = !metronome && !runTimer && !habit && !pomo && !eldenBossList(lower) && /^(web|mobile)$/.test(keys[0]) && !secondary && /\b(to-?dos?|todo lists?|task lists?|checklist)\b/.test(lower) && !/\b(ai|gpt|claude|llm|gemini|openai|prioriti[sz]\w*|agents?|assistants?)\b/.test(lower);
  if (todo) {
    const mob = keys[0] === 'mobile';
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    const local = mob ? { tech: 'expo-sqlite or AsyncStorage (on-device)', why: 'Tasks stay on the phone, so the list works offline with no account or server.' } : { tech: 'localStorage (IndexedDB if the list grows)', why: 'Tasks stay in the browser; a personal todo list needs no account or database.' };
    if (si >= 0) stack.splice(si, 1, local); else stack.push(local);
    const core = mob ? 'Core action that works offline-first with local state' : 'The one core flow, end to end';
    const i = must.indexOf(core);
    if (i >= 0) must.splice(i, 1, 'Add a task, mark it done with one tap, and delete or clear completed tasks', 'Filter or show Active / Completed / All');
    const pi = must.findIndex(m => /^Persist data/.test(m));
    if (pi >= 0) must[pi] = 'Save tasks in ' + (mob ? 'on-device storage' : 'localStorage') + ' so they survive a restart';
    boss = 'Local data you can trust: tasks never silently disappear on refresh, and an export (JSON or CSV) lets you leave without lock-in';
    if (/^Todos?$/.test(name) || name === 'Todo List App') name = 'Todo List';
  }
  // "an iphone app that logs my espresso shots" / "a plant watering log app": any personal log of my own stuff
  const PERSONAL_LOG = /\b(logs?|logging|logger|journal)\s+(of\s+)?my\b|\b(log|journal)\s+(app|for)\b|\b(log|journal)$/;
  // "a workout tracker for my iphone" / "a sleep tracker app for my phone": personal logs stay on-device
  const personalLog = !habit && !pomo && !todo && /^(mobile|web)$/.test(keys[0]) && !secondary && ((/\b(workouts?|gym sessions?|exercises?|sleep|mood|water intake|weight|meditation)\b/.test(lower) && /\b(track\w*|log|logger|journal)\b/.test(lower)) || PERSONAL_LOG.test(lower)) && !/\b(server|error|api|console|crash|access|system|files?|parse\w*|viewer|analy\w+|webhooks?|requests?|deploy\w*|chat|discord|slack|twitch)\b/.test(lower) && !/\b(ai|gpt|claude|llm|gemini|openai|friends?|leaderboards?|social|group|team|share\w*|fitbit|strava|garmin|apple health|healthkit|google fit|vr|ar|game)\b/.test(lower);
  if (personalLog) {
    const mob = keys[0] === 'mobile';
    const kind = /\bsleep\b/.test(lower) ? 'sleep' : /\b(workouts?|gym|exercises?)\b/.test(lower) ? 'workout' : 'log';
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    const local = mob ? { tech: 'expo-sqlite (on-device database)', why: 'Personal ' + kind + ' entries stay on the phone, so it works offline with no account or server.' } : { tech: 'localStorage (IndexedDB if history grows)', why: 'Personal ' + kind + ' entries stay in the browser; no account or server to build.' };
    if (si >= 0) stack.splice(si, 1, local); else stack.push(local);
    const core = mob ? 'Core action that works offline-first with local state' : 'The one core flow, end to end';
    const i = must.indexOf(core);
    if (kind === 'workout' && i >= 0) must.splice(i, 1, 'Log a workout with date, exercise or type, and a duration or set count, then see a history list', mob ? 'A quick-add button on the home screen so logging takes under 15 seconds' : 'A simple weekly summary of sessions logged');
    else if (kind === 'sleep' && i >= 0) must.splice(i, 1, 'Log bedtime and wake time (or total hours) for a night and see a recent history', mob ? 'A local morning reminder to log last night (expo-notifications), with no server' : 'A 7-day bar chart of hours slept');
    else if (/\b(espresso|coffee|brews?|pour ?overs?|lattes?)\b/.test(lower) && i >= 0) must.splice(i, 1, 'Log a ' + (/\bespresso\b/.test(lower) ? 'shot' : 'brew') + ' with date, beans, dose (g), yield (g), time (s) and a 1-5 taste rating, then see recent entries', 'Prefill the next entry from the last one so dialing in only changes one variable');
    else if (i >= 0) must.splice(i, 1, 'Add a dated entry with the one field that matters, then browse recent history');
    const pi = must.findIndex(m => /^Persist data/.test(m));
    if (pi >= 0) must[pi] = 'Save entries in ' + (mob ? 'expo-sqlite' : 'localStorage') + ' so they survive a restart';
    boss = kind === 'sleep' ? 'Honest sleep math: store local dates and minutes, handle naps vs night sleep, and never trust a single timestamp across midnight or DST' : kind === 'workout' ? 'Logging that sticks: a session saved in under 15 seconds, edits that do not duplicate entries, and history that stays correct across time zones' : 'Local data you can trust across days, edits and time zone changes, with an export so nothing is locked in';
    if (mob) boss = boss.replace(/\.$/, '') + '; skip App Store / Play submission until the log loop works on a real device';
  }
  // "a raycast extension for my notion tasks": name it after what it shows, and add the service's API client
  if (raycast) {
    const svc = [[/\bnotion\b/, '@notionhq/client (Notion API)', 'Query your Notion database (filter by status) and update a page property to mark a task done; share the database with your integration, or use Notion OAuth via @raycast/utils.'],
      [/\bgithub\b/, '@octokit/rest (GitHub API)', 'Lists repos, issues or PRs with a personal access token from a password preference (or GitHub OAuth via @raycast/utils).'],
      [/\blinear\b/, '@linear/sdk (Linear API)', 'Typed client for issues and projects; use a personal API key preference or Linear OAuth.'],
      [/\btodoist\b/, 'Todoist REST API (@doist/todoist-api-typescript)', 'Read and complete tasks with an API token preference.'],
      [/\bspotify\b/, 'Spotify Web API (OAuth PKCE via @raycast/utils)', 'Control playback and search; Spotify requires a user login, so use the PKCE helper.']].find(([re]) => re.test(lower));
    if (svc) {
      stack.splice(2, 0, { tech: svc[1], why: svc[2] });
      if (/\bnotion\b/.test(lower) && /\b(tasks?|to-?dos?)\b/.test(lower)) must.splice(1, 1, 'List tasks from one Notion database (not done first, with status and due date), loaded with useCachedPromise so the list is instant on reopen');
    }
    const rm = lower.match(/raycast (?:extensions?|plugins?|commands?|scripts?)\s+(?:(?:that|which|to)\s+(?:uses?\s+(?:ai|gpt|chatgpt|claude|an llm|llms?|openai)\s+to\s+)?([a-z]+)\s+|for\s+)?(.*)$/);
    const nw = [];
    for (const w of (rm ? rm[2] : '').replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean)) { if (BREAK.test(w)) { if (nw.length) break; else continue; } if (STOP.has(w) || FILLER.has(w) || KIND.has(w) || w === 'raycast') continue; nw.push(w); if (nw.length === 3) break; }
    const rv = rm && rm[1] && VERB[rm[1]] && VERB[rm[1]] !== 'Viewer' ? ' ' + VERB[rm[1]] : '';
    name = nw.length ? (/\b(ai|gpt|chatgpt|claude|llm|openai)\b/.test(lower) ? 'AI ' : '') + titleCase(nw.join(' ')) + rv + ' for Raycast' : /^Raycast/.test(name) || !name ? 'Raycast Extension' : name;
  }
  // "a figma plugin that exports colors as tailwind config" -> "Tailwind Colors Exporter for Figma"
  if (figma) {
    if (/\btailwind\b/.test(lower) && /\b(colou?rs?|styles?|variables?|tokens?|theme)\b/.test(lower)) must.splice(1, 1, 'Read the local color styles and variables (getLocalPaintStylesAsync, figma.variables.getLocalVariablesAsync) and turn them into a Tailwind theme.colors config (plus CSS variables for Tailwind v4)');
    const ai = stack.findIndex(x => /^An LLM API behind/.test(x.tech));
    if (ai >= 0) stack[ai] = { tech: 'An LLM API called through your own small server function', why: 'Plugin code ships to every user, so an API key in it is public; send only the layer names or text the model needs, and add the server domain to networkAccess.' };
    let n = name.replace(/\s*\b(Figma )?(Plugins?|Widgets?)$/, '').replace(/^Figma$/, '');
    if (n && /\btailwind\b/.test(lower) && !/Tailwind/.test(n)) n = 'Tailwind ' + n;
    if (n && /\b(ai|gpt|chatgpt|claude|llm|openai)\b/.test(lower) && !/^AI\b/.test(n)) n = 'AI ' + n;
    const app = /\bfigjam\b/.test(lower) ? 'FigJam' : 'Figma';
    name = n ? (/Fig(ma|Jam)/.test(n) ? n : n + ' for ' + app) : app + ' Plugin';
  }
  // "an android app that reminds me to stretch": schedule local notifications from on-device settings, no accounts or store-submission boss
  const reminder = !habit && !pomo && !pomoExt && !todo && !personalLog && !metronome && !runTimer && !beatMaker && !tuner && !secondary && !vscode && !raycast && !figma && /^(mobile|web|extension|bot)$/.test(keys[0])
    && /\b(remind\w*|nudges? me)\b/.test(lower)
    && !/\b(ai|gpt|claude|llm|gemini|openai|calendar|emails?|inbox|meetings?|bills?|invoices?|share\w*|social|prices?|deals?|scrap\w*|api|stocks?|restocks?|releases?|drops?|news)\b/.test(lower)
    && !(keys[0] !== 'bot' && /\b(friends?|team|group)\b/.test(lower));
  // "a discord bot that reminds my team about standups": one reminder posted in a channel for the whole group, not per-user DMs
  const groupRemind = reminder && keys[0] === 'bot' && /\b(team|group|clan|guild|squad|crew|class|channel|server|friends|raid group|party)\b/.test(lower) && !/\bbirthdays?\b/.test(lower);
  if (reminder) {
    const k = keys[0];
    if (k === 'mobile') {
      const si = stack.findIndex(x => /Supabase/.test(x.tech));
      const tech = [{ tech: 'expo-notifications (local scheduled notifications)', why: 'Schedules repeating reminders on the phone itself, so there is no server, push token or account.' }, { tech: 'AsyncStorage (on-device settings)', why: 'Remembers what to remind you about, the interval and quiet hours.' }];
      if (si >= 0) stack.splice(si, 1, ...tech); else stack.push(...tech);
      const i = must.indexOf('Core action that works offline-first with local state');
      if (i >= 0) must.splice(i, 1, 'Pick the reminder and a schedule (every N minutes between set hours, or daily at a time), saved on the device', 'Schedule repeating local notifications with expo-notifications (no server or push tokens), with snooze, an on/off switch and a test-notification button');
      boss = 'Reminders that actually fire: the notification permission being denied (Android 13+ asks at runtime), Android battery savers and exact-alarm limits, iOS keeping only 64 pending notifications, and rescheduling after a time zone or daylight saving change; skip App Store / Play submission until it has reminded you reliably for a few days on a real device';
    } else if (k === 'web') {
      const si = stack.findIndex(x => /Supabase/.test(x.tech));
      const tech = { tech: 'localStorage + the Notification API', why: 'Reminder settings stay in the browser, and notifications need no server while the page is open.' };
      if (si >= 0) stack.splice(si, 1, tech); else stack.push(tech);
      const i = must.indexOf('The one core flow, end to end');
      if (i >= 0) must.splice(i, 1, 'Set what to be reminded about and when (every N minutes or at a time of day)', 'Show a browser notification when it is due, asking for permission from a button click, with an in-page fallback if it is denied');
      const pi = must.findIndex(m => /^Persist data/.test(m));
      if (pi >= 0) must[pi] = 'Save reminders in localStorage and compute the next due time from stored timestamps, not setInterval ticks';
      boss = 'Reminding you when the tab is closed or asleep: a web page can only notify while it is open, so start as an installed PWA or pinned tab that recomputes due times on wake, and add Web Push later only if you need it';
    } else if (k === 'extension') {
      const i = must.indexOf('Content script that does one thing on one site');
      if (i >= 0) must.splice(i, 1, 'A service worker that schedules the reminder with chrome.alarms and shows it with chrome.notifications (no content script needed)');
      const pi = must.indexOf('Manifest + popup that opens');
      if (pi >= 0) must[pi] = 'Manifest V3 with a popup to set the interval and turn reminders on or off';
      boss = 'Reminders across MV3 service worker sleeps: schedule with chrome.alarms (not setTimeout), keep state in chrome.storage, and use chrome.idle so it does not nag while you are away from the computer';
    } else if (k === 'bot') {
      const i = must.indexOf('One useful command that delivers the core value');
      if (i >= 0) must.splice(i, 1, 'A /remind command to set what and when (interval or time of day, in the user\'s time zone), plus /list and /stop');
      const j = must.indexOf('Store per-user data in SQLite');
      if (j >= 0) must[j] = 'Store each reminder and the user\'s time zone in SQLite, with the next due time';
      stack.splice(2, 0, { tech: 'A scheduler loop (node-cron or a 1-minute setInterval) that reads due reminders from SQLite', why: 'Reminders live in the database, so a restart or redeploy never loses them.' });
      boss = 'Reminders that fire on time for every user: per-user time zones and daylight saving, no lost or doubled reminders across restarts, and users who block the bot or leave the chat';
      if (groupRemind) {
        const gi = must.findIndex(m => /^A \/remind command/.test(m));
        if (gi >= 0) must[gi] = 'A /remind command to set what, when (a time of day and which weekdays, in the team\'s time zone) and which channel it posts in, plus /list and /stop';
        const gj = must.indexOf('Store each reminder and the user\'s time zone in SQLite, with the next due time');
        if (gj >= 0) must[gj] = 'Store each reminder with its channel and the server\'s time zone in SQLite, with the next due time';
        must.push('Skip days off: weekdays only by default, with a /pause for holidays');
        boss = 'Reminders that fire on time for the whole channel: one time zone per server and daylight saving, no lost or doubled posts across restarts, and the bot losing permission to post in that channel';
      }
    }
    name = name.replace(/^Take (\w+?)s? Reminder$/, '$1 Reminder').replace(/^Drink Water Reminder$/, 'Water Reminder').replace(/^([A-Z][a-z]+[^su])s Reminder$/, '$1 Reminder');
  }
  // "a twitch bot that runs a trivia game": rounds played in chat with points, not a Phaser game
  const chatGame = keys[0] === 'bot' && !secondary && !reminder && CHAT_GAME.test(lower) && !RAG.test(lower);
  if (chatGame) {
    const twitchy = /\btwitch\b/.test(lower);
    const g = (lower.match(CHAT_GAME) || ['trivia'])[0].replace(/^quiz\w*$/, 'quiz').replace(/^guess(ing games?| the \w+)$/, 'guessing game').replace(/^word games?$/, 'word game').replace(/^riddles?$/, 'riddle');
    const plat = (lower.match(/\b(twitch|discord|telegram|slack|whatsapp)\b/) || [])[1];
    name = titleCase(((plat ? plat + ' ' : '') + g).replace(/ game$/, '')) + ' Bot';
    const cmd = twitchy ? '!' : '/';
    must.length = 0;
    const qa = /^(trivia|quiz|riddle)$/.test(g);
    must.push(qa ? cmd + g + ' starts a round: the bot posts a question and accepts the first correct answer in chat within 30 seconds' : cmd + g.split(' ')[0] + ' starts a round in chat; players guess with a message and the bot replies with the result until someone wins or time runs out', 'Points per user saved in SQLite, with a ' + cmd + 'top leaderboard', qa ? 'A question bank from Open Trivia DB or your own JSON file, with no repeats until it runs out' : 'A word or puzzle list in a JSON file, with no repeats until it runs out', 'Mod-only start/stop and a cooldown so the game never floods chat');
    boss = 'Fair answers in a busy chat: matching answers despite case, typos and accents, deciding who was first under chat lag, and staying under the platform\'s message rate limits';
    if (qa && /\b(ai|llm|gpt|generat\w*|claude|openai|grok)\b/.test(lower)) {
      const bi = must.findIndex(m => /^A question bank/.test(m));
      if (bi >= 0) must[bi] = 'Questions written by an LLM per topic and difficulty as JSON (question, answer, accepted aliases, one-line fact), checked against a schema and cached in SQLite so each is generated once and never repeats';
      must.push(twitchy ? '!report right after a round flags a wrong question (mods confirm), which drops it from the cache' : 'A Report button under each question flags a wrong one, which drops it from the cache');
      if (!twitchy) must[0] = must[0].replace('accepts the first correct answer in chat within 30 seconds', 'shows four answer buttons (or accepts typed answers) for 30 seconds, then reveals the answer and who got it');
      boss = 'Questions you can trust: LLMs state wrong facts with confidence, so ask for multiple choice with one answer and a source fact, reject duplicates and ambiguous questions, cache and reuse good ones, let players report bad ones, cap the cost per round, and still match typed answers fairly under chat lag';
      name = name.replace(/ Bot$/, ' AI Trivia Bot').replace(/Trivia AI Trivia/, 'AI Trivia');
    }
  }
  // "a whatsapp bot that ...": a WhatsApp number on the Cloud API or Twilio, with no slash commands
  if (keys[0] === 'bot' && /\bwhatsapp\b/.test(lower)) {
    for (let k = 0; k < must.length; k++) must[k] = must[k].replace('Connect the bot and respond to one slash command', 'Connect a WhatsApp number (the Cloud API test number or the Twilio sandbox) and reply to one incoming message').replace(/^A \/remind command to set/, 'A "remind" message to set').replace(', plus /list and /stop', ', plus "list" and "stop" replies');
    boss += '; plus WhatsApp rules: messages you start outside the 24-hour reply window must use a pre-approved template, and group chats need the right API access';
  }
  // "a whatsapp bot that reminds my family about birthdays": once a year per person, not an every-N-minutes reminder
  if (keys[0] === 'bot' && /\bbirthdays?\b/.test(lower) && /\b(remind\w*|notif\w*|alerts?|wish\w*|announce\w*|posts?)\b/.test(lower)) {
    const ri = must.findIndex(m => /^A (\/remind|"remind") (command|message)/.test(m));
    if (ri >= 0) must[ri] = 'Add birthdays (name + date, year optional) with one command, and list the upcoming ones';
    must.push('A daily check at a set hour in the group\'s time zone that sends the birthday message on the day, with an optional heads-up a few days before');
    boss = boss.replace(/^Reminders that fire on time for (every user: per-user time zones|the whole channel: one time zone per server) and daylight saving/, 'Birthdays that fire on the right day every year: the group\'s time zone, February 29 birthdays');
  }
  // "Cleans Up Downloads CLI" -> "Downloads Cleaner CLI"; "backs up my dotfiles" -> "Dotfiles Backup CLI"; "backs up my files to s3" -> "S3 Backup Script"
  if (/\b(Cleaner|Backup)$/.test(name)) {
    name = name.replace(/\b(Folder|Directory|Dir) Cleaner$/, 'Cleaner');
    if (name === 'Files Backup' && /\bs3\b/.test(lower)) name = 'S3 Backup' + (/\bscript\b/.test(lower) ? ' Script' : '');
    if (keys[0] === 'cli' && !/\b(CLI|Script)$/.test(name)) name += ' CLI';
  }
  // "a local llm chatbot that runs on my laptop with ollama": talk to a model on your machine, no cloud API key
  const localLlm = LOCAL_LLM.test(lower) && /^(persona|aiapp|web)$/.test(keys[0]) && !secondary && /\b(chat\w*|assistant|conversation|talks?)\b/.test(lower) && !/\b(monitor\w*|dashboards?|usage|trackers?|costs?|spend\w*|alerts?)\b/.test(lower);
  if (localLlm) {
    const runner = /\blm[- ]?studio\b/.test(lower) && !/\bollama\b/.test(lower)
      ? { tech: "LM Studio's local OpenAI-compatible server (localhost)", why: 'Serves whatever model you loaded in LM Studio on your machine, so chats never leave your laptop.' }
      : { tech: 'Ollama running locally (HTTP API at localhost:11434)' + (/\blm[- ]?studio\b/.test(lower) ? ", or LM Studio's local OpenAI-compatible server" : ''), why: 'Serves the model on your machine so chats never leave your laptop. Pull a model with `ollama pull` (try llama3.2) before you start.' };
    const oai = stack.findIndex(x => /OpenAI \/ Anthropic/.test(x.tech) || /^An LLM API behind/.test(x.tech));
    if (oai >= 0) stack.splice(oai, 1, runner); else stack.push(runner);
    const vai = stack.findIndex(x => /Vercel AI SDK/.test(x.tech));
    if (vai >= 0) stack[vai] = { tech: 'Next.js + TypeScript + the Vercel AI SDK (ollama-ai-provider)', why: 'Streams tokens from your local Ollama (or LM Studio) server into a chat UI; the same SDK works later if you add a cloud model.' };
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    if (si >= 0) stack.splice(si, 1);
    const ve = stack.findIndex(x => x.tech === 'Vercel');
    if (ve >= 0) stack.splice(ve, 1);
    const coreIdx = must.findIndex(m => /^A system prompt that defines|^A chat UI that streams|^One input form for what the user|^The one core flow/.test(m));
    const localMust = [
      'A chat UI that streams tokens from Ollama at http://localhost:11434' + (/\blm[- ]?studio\b/.test(lower) ? " (or LM Studio's local OpenAI-compatible endpoint)" : ''),
      "A model picker filled from the local server's model list (Ollama GET /api/tags)",
      "Conversation history sent with each message, trimmed to the model's context window, plus a reset button",
      'A clear empty state when Ollama is not running or no model is pulled, with the exact command to start it and pull a model'
    ];
    if (coreIdx >= 0) must.splice(coreIdx, Math.min(4, must.length - coreIdx), ...localMust);
    else must.unshift(...localMust);
    boss = 'Staying fully local and usable: first-token latency on your hardware, context-window limits on smaller models, and a clear error when Ollama is not running or no model is pulled — never silently fall back to a cloud API';
    if (/\bollama\b/.test(lower)) name = 'Ollama Chat';
    else if (/\blm[- ]?studio\b/.test(lower)) name = 'LM Studio Chat';
    else name = 'Local LLM Chat';
  }
  // "a firefox extension that mutes autoplay videos": WebExtensions (browser.*) + web-ext + addons.mozilla.org, not Chrome MV3 + CRXJS
  const firefox = keys[0] === 'extension' && !vscode && !raycast && !figma && /\bfirefox\b/.test(lower);
  const crossBrowser = firefox && /\b(chrome|chromium|edge|brave|safari|all browsers|every browser|any browser|cross[- ]browser)\b/.test(lower);
  if (firefox) {
    primary = { ...primary, label: crossBrowser ? 'Browser Extension' : 'Firefox Extension' };
    const fs = crossBrowser
      ? [['WXT (Vite-based) + TypeScript', 'One codebase that builds both the Chrome MV3 and the Firefox package, using the promise-based browser.* API everywhere.'], ['web-ext (run, lint)', 'Mozilla\'s CLI: test the Firefox build in a clean profile and catch what addons.mozilla.org review rejects.'], ['browser.storage (WXT storage helper)', 'The same settings code works in both browsers.'], ['Chrome Web Store + addons.mozilla.org', 'Two listings, two reviews; WXT zips both builds for you.']]
      : [['WebExtensions (manifest.json with browser_specific_settings.gecko.id) + TypeScript', 'Firefox\'s extension API: the promise-based browser.* namespace (webextension-polyfill if you later port to Chrome).'], ['web-ext (run, lint, build)', 'Mozilla\'s CLI: web-ext run opens a clean Firefox profile with your add-on and reloads it on save; lint catches what review rejects.'], ['browser.storage', 'Built-in persistence; storage.sync follows the user across their Firefox installs.'], ['addons.mozilla.org (AMO)', 'Firefox only installs signed add-ons; list it on AMO (or self-distribute a signed .xpi) after a review.']];
    for (let k = 0; k < 3; k++) { const i = stack.findIndex(x => x.tech === TYPES.extension.stack[k][0]); if (i >= 0) stack[i] = { tech: fs[k][0], why: fs[k][1] }; }
    if (!stack.find(x => x.tech === fs[3][0])) stack.splice(3, 0, { tech: fs[3][0], why: fs[3][1] });
    for (let k = 0; k < must.length; k++) must[k] = must[k] === 'Settings saved in chrome.storage' ? (crossBrowser ? 'Settings saved with browser.storage so the same code runs in Chrome and Firefox' : 'Settings saved in browser.storage.sync') : crossBrowser ? must[k] : must[k].replace(/\bchrome\.(storage|alarms|notifications|idle|action)\b/g, 'browser.$1').replace(/\bChrome\b/g, 'Firefox').replace(/^A service worker that/, 'A background script (event page) that');
    must.push(crossBrowser ? 'Builds and loads in both Chrome and Firefox (wxt build -b firefox) and passes web-ext lint' : 'Loads with web-ext run in a clean Firefox profile and passes web-ext lint');
    if (boss === TYPES.extension.boss) boss = crossBrowser ? 'Handling sites that change their DOM, plus Chrome vs Firefox differences (service worker vs event-page background, manifest keys, API gaps) and passing two store reviews' : 'Handling sites that change their DOM, plus Firefox specifics: an event-page background script (not a Chrome service worker), the gecko add-on id, and passing addons.mozilla.org review (no remote code, readable source)';
    else if (!crossBrowser) boss = boss.replace(/\bchrome\.(storage|alarms|notifications|idle|action)\b/g, 'browser.$1').replace(/MV3 service worker sleeps/g, 'background script restarts').replace(/so the worker wakes/g, 'so the background script wakes').replace(/throttles the worker/g, 'suspends the background script').replace(/\bChrome\b/g, 'Firefox');
  }
  // "a ttrpg initiative tracker": turn order, HP and conditions at the table, kept in the browser (no login, server or cron)
  const initTracker = /^(web|mobile)$/.test(keys[0]) && !secondary && /\b(initiative|turn order|combat tracker|encounter tracker)\b/.test(lower) && (TABLETOP.test(lower) || /\b(combat|encounters?|monsters?)\b/.test(lower));
  if (initTracker) {
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    if (si >= 0) stack[si] = { tech: 'localStorage (or IndexedDB via Dexie)', why: 'Encounters live in the browser: no login or server at the table, and a refresh mid-fight loses nothing.' };
    must.length = 0;
    must.push('Add combatants (name, initiative roll, HP, AC) and sort them into turn order, with ties broken by a dex modifier', 'A next-turn button that highlights whose turn it is and counts rounds', 'Track HP (damage and healing) and conditions (poisoned, prone, concentrating) with durations that tick down each round', 'The encounter saved in localStorage so a refresh or a closed tab mid-fight loses nothing');
    boss = 'Table speed: adding monsters, ties, delayed turns and new arrivals in a few taps mid-fight without losing the turn order';
  }
  // "a go web server that shortens urls" / "a rust web api for my todo app": one Go (net/http + chi) or Rust (axum) binary with SQLite, not Next.js + Supabase
  const webLang = keys[0] === 'web' && !secondary && goRustWeb(lower) ? (/\b(rust|axum|actix|actix-web)\b/.test(lower) ? 'rust' : 'go') : null;
  const shortener = !!webLang && /\b(shorten\w*|short (links?|urls?)|url shortener)\b/.test(lower);
  if (webLang) {
    const apiOnly = /\b(apis?|backends?|rest|microservices?)\b/.test(lower) && !/\b(web ?apps?|pages?|website|site|dashboard|ui|frontend)\b/.test(lower);
    const ws = webLang === 'rust'
      ? [['Rust + axum + tokio', 'The most-used Rust web framework (from the tokio team): handlers are plain async functions with typed extractors, and AI tools write it well.'], ['SQLite with sqlx (migrations + compile-time checked queries)', 'One database file and no server to run; sqlx checks your SQL against the schema when you build.'], apiOnly ? ['serde JSON + tower-http (CORS, tracing, timeouts)', 'Typed request and response bodies, plus the middleware every API needs, in a few lines.'] : ['askama templates + htmx', 'Server-rendered pages checked at compile time, with a little interactivity and no JavaScript build step.'], ['One binary in a slim Docker image on Fly.io or Render (SQLite on a volume)', 'Build once, run anywhere; keep the database file on a persistent volume so a redeploy keeps your data.']]
      : [['Go 1.22+ net/http + chi router', 'The standard library already serves HTTP well; chi adds route groups and middleware without a framework, and AI tools write idiomatic Go handlers.'], ['SQLite (modernc.org/sqlite, no cgo) + sqlc', 'One database file and no server to run; sqlc turns plain SQL into typed Go functions.'], apiOnly ? ['encoding/json + chi middleware (logging, CORS, timeouts)', 'JSON in and out with no extra framework, plus the middleware every API needs.'] : ['html/template + htmx', 'Server-rendered pages with a little interactivity and no JavaScript build step.'], ['One static binary in a small Docker image on Fly.io or Render (SQLite on a volume)', 'Cross-compiles to a single file; keep the database file on a persistent volume so a redeploy keeps your data.']];
    stack.length = 0;
    for (const [tech, why] of ws) stack.push({ tech, why });
    primary = { ...primary, label: (webLang === 'rust' ? 'Rust' : 'Go') + (apiOnly ? ' Web API' : ' Web Server') };
    must.length = 0;
    must.push(shortener ? 'POST /shorten takes a URL, rejects invalid ones and returns a short code; GET /{code} redirects (302) to the original URL' : 'One route that does the core job end to end (create and read), with the right status codes (201, 400, 404)', 'Data saved in SQLite with a migration file, so a restart or redeploy loses nothing', webLang === 'rust' ? 'Handler tests with cargo test (tower::ServiceExt::oneshot against the router)' : 'Handler tests with go test and net/http/httptest', 'Input validated, errors returned as JSON with a clear message, and every request logged (' + (webLang === 'rust' ? 'tracing' : 'log/slog') + ')', 'Builds into one binary and deploys from a Dockerfile to a public URL');
    boss = (webLang === 'rust' ? 'Async Rust in a web server: shared state (Arc<AppState> with the sqlx pool), error types that turn into HTTP responses (IntoResponse), and keeping compile times sane' : 'Production basics in one binary: timeouts on the http.Server, graceful shutdown on SIGTERM, SQLite in WAL mode with one writer, and config from env vars') + (shortener ? '; plus short codes that never collide and redirects that stay fast' : '');
    if (shortener) name = 'URL Shortener';
    else if (/^(Go|Golang|Rust) (Web |REST |HTTP )?(Server|API|Backend|Service)$/.test(name)) { const fm = lower.match(/\bfor (?:my|our|a|the) ([a-z0-9]+(?: [a-z0-9]+)?) (?:app|site|website|game|project|blog|store)\b/); if (fm) name = titleCase(fm[1].split(' ').filter(w => !STOP.has(w) && !FILLER.has(w)).join(' ')) + ' API'; }
  }
  // "a board game night scheduler": find a date that works for the group, then RSVP; guests should not need an account
  const groupSched = /^(web|mobile)$/.test(keys[0]) && !secondary && /\b(schedul\w*|planners?|availability|when2meet|doodle|find a (date|time|day))\b/.test(lower) && /\b(game nights?|board games?|d&d|dnd|sessions?|ttrpgs?|raids?|lan part(y|ies)|poker nights?|movie nights?|trivia nights?|hangouts?|campaigns?|meetups?|band practice|book club|game days?)\b/.test(lower) && !/\b(workouts?|meals?|posts?|tweets?|study|classes|shifts?|employees?|appointments?|patients?)\b/.test(lower);
  if (groupSched) {
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    if (si >= 0) stack[si] = { tech: 'Supabase (Postgres; no login for guests)', why: 'Stores events, slots and votes; guests join from a share link with just a display name, so nobody has to sign up.' };
    must.length = 0;
    must.push('Create an event with 3-10 candidate dates and times and get a share link', 'Friends open the link, type a name and mark each slot yes / maybe / no, with no account', 'A grid showing who is free when, with the best slot highlighted', 'Lock in the date, then show an RSVP list (going / maybe / out) with an optional max table size and waitlist');
    boss = 'Time zones and identity without logins: slots stored in UTC and shown in each guest\'s zone, and a per-guest edit link so nobody can overwrite someone else\'s votes';
    if (/^Board Game Night$/.test(name) || / Night$/.test(name) && /\bschedul/.test(lower)) name += ' Scheduler';
  }
  // "a leaderboard for my friends' chess games": log results, update Elo, show standings
  const ratingBoard = /^(web|mobile)$/.test(keys[0]) && !secondary && /\b(leaderboards?|standings|elo|rankings?|ladder)\b/.test(lower) && /\b(games?|matches|chess|ping ?pong|table tennis|pool|billiards|smash|fifa|darts|foosball|mario kart|tennis|pickleball|padel|cornhole|league|club|office|friends?)\b/.test(lower) && !/\b(sales|stocks?|github|stars|crypto|steps|fitness|workouts?|students?|grades?)\b/.test(lower);
  if (ratingBoard) {
    must.length = 0;
    must.push('Record a match in a few taps: the players, the winner (or a draw) and the date', 'Ratings update with Elo (everyone starts at 1200, K = 32) and a standings table sorted by rating', 'A player page with rating history and recent results', 'Edit or delete a wrong result and recompute every rating from the match log');
    boss = 'Rating correctness: draws, new players (provisional until ~5 games), and replaying the whole match log after an edit so the standings stay right';
  }
  // "a web app where my friends vote on movie night": a share-link poll with no guest accounts (the scheduler flow, voting on options instead of dates)
  const groupVote = /^(web|mobile)$/.test(keys[0]) && !secondary && !groupSched && !ratingBoard && /\b(vot(e|es|ing)|polls?)\b/.test(lower) && /\b(friends?|family|group|we|our|us|roommates?|housemates?|flatmates?|coworkers?|co-workers?|colleagues?|office|classmates?|team|crew|squad|club|party|guests?|nights?)\b/.test(lower) && !/\b(elections?|ballots?|candidates?|politic\w*|surveys?|forms?|upvot\w*|downvot\w*|stack overflow|reddit|polling station)\b/.test(lower);
  if (groupVote) {
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    if (si >= 0) stack[si] = { tech: 'Supabase (Postgres + Realtime; no login for guests)', why: 'Stores polls, options and votes and pushes live results; friends vote from a share link with just a display name, so nobody signs up.' };
    must.length = 0;
    must.push('Create a poll with 2-10 options (movies, games, places or dishes) and get a share link', 'Friends open the link, type a name and vote with no account (one vote each, changeable until the poll closes)', 'Live results with the leader highlighted', 'Close the poll and announce the winner, with ties broken by a runoff or a coin flip');
    boss = 'One person, one vote without logins: a per-guest edit link or device token so nobody can vote twice or change someone else\'s vote, plus a fair tie-break everyone accepts';
    const ev = lower.match(/\b(movie|game|board game|pizza|trivia|karaoke|date|poker|d&d|dnd|book club) nights?\b/);
    const on = lower.match(/\b(?:vot\w*|polls?) (?:on|for|about) (?:the |our |a |which |what |where |tonight'?s? )?([a-z]+)/);
    if (ev) name = titleCase(ev[1].replace(/^d&d$/, 'dnd') + ' night') + (/\bpolls?\b/.test(lower) && !/\bvot/.test(lower) ? ' Poll' : ' Vote');
    else if (on && !STOP.has(on[1]) && !BREAK.test(on[1])) name = titleCase(on[1].replace(/ies$/, 'y').replace(/([^s])s$/, '$1')) + ' Vote';
    else { const fr = lower.match(/\b(?:vot\w*|polls?)\b.*?\bfor (?:our|my|the|a) ([a-z]+(?: [a-z]+)?)\b/); if (fr) name = titleCase(fr[1].split(' ').filter(w => !STOP.has(w) && !FILLER.has(w) && !BREAK.test(w)).join(' ')) + (/\bpolls?\b/.test(lower) && !/\bvot/.test(lower) ? ' Poll' : ' Vote'); }
  }
  // "a website where people vote on the best ai tools": a public vote/ranking board (entries, one vote per person, ranked list), not a friends' poll
  const crowdVote = keys[0] === 'web' && !secondary && !groupVote && !groupSched && !ratingBoard && /(\b(people|fans|users|visitors|readers|everyone|anyone|the community|community|players|gamers|viewers|devs|developers|the internet|you) (can )?(vote|votes|upvote|upvotes|rank|ranks)\b|\b(vote|voting|upvote) (site|website|board|page|app)\b)/.test(lower) && !/\b(elections?|ballots?|candidates?|politic\w*|surveys?|reddit|hacker news|clone|forum|posts|comments|threads)\b/.test(lower);
  if (crowdVote) {
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    if (si >= 0) stack[si] = { tech: 'Supabase (Postgres + Auth; a votes table with a unique (user, entry) key)', why: 'Sign-in by magic link or GitHub/Google, and the database itself refuses a second vote from the same person.' };
    stack.push({ tech: 'Cloudflare Turnstile + rate limits on the vote route', why: 'Stops bot and script votes without annoying real visitors.' });
    must.length = 0;
    must.push('A seeded list of entries (name, link, one-line description, image) plus a submit form that goes to a review queue', 'One vote per signed-in person per entry, with undo', 'A ranked board sorted by votes, with "this week" and "all time" tabs', 'Moderation: approve submissions, merge duplicates and remove spam');
    boss = 'Vote integrity in public: duplicate accounts, bots and vote brigades (auth, Turnstile and rate limits), plus a ranking that does not freeze the early leaders forever (a weekly board or time decay)';
    const vo = lower.match(/\b(?:vote|votes|upvote|upvotes|rank|ranks)\s+(?:on|for)\s+(?:the\s+|which\s+|what\s+)?((?:best|top|favou?rite|coolest|worst)\s+)?([a-z0-9'&]+(?:\s+[a-z0-9'&]+){0,2}?)(?=\s+(?:of|for|in|that|which|with|from|this|on|by|each|every|to|and)\b|\s*$)/);
    if (vo) { const w = vo[2].split(/\s+/).filter(x => !STOP.has(x) && !FILLER.has(x)); if (w.length) name = titleCase(((vo[1] || '').trim() + ' ' + w.join(' ')).trim().replace(/^favourite/, 'favorite')) + ' Vote'; }
  }
  // "a rust server plugin": Rust (the game) plugins are C# on Oxide/uMod (or Carbon), tested on a local dedicated server
  const rustPlugin = keys[0] === 'web' && !secondary && RUST_GAME_PLUGIN.test(lower);
  if (rustPlugin) {
    primary = { ...primary, label: 'Rust Server Plugin' };
    stack.length = 0;
    [['C# plugin for Oxide/uMod (works on Carbon too)', 'One .cs file the server compiles on load; Oxide hooks (OnPlayerConnected, OnEntityDeath, OnLootSpawn) and AI tools know the API from thousands of public plugins.'], ['A local Rust dedicated server via SteamCMD with Oxide installed', 'Test every change on your own box: drop the .cs into oxide/plugins and it hot-reloads, no client restarts.'], ['Visual Studio Code or Rider with the Oxide/Rust DLLs referenced', 'Autocomplete and compile errors before you upload, instead of reading the server console.'], ['uMod / Codefling (publish) + GitHub (source)', 'Where Rust server owners look for plugins.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    const cmdW = (lower.match(/\badds? (?:a |an |the |custom |new )?([a-z]+)/) || [])[1];
    must.push('One chat command' + (cmdW ? ' (/' + cmdW.replace(/s$/, '') + ')' : '') + ' registered with a permission (permission.RegisterPermission) that only granted players can use', 'One Oxide hook that drives the core mechanic', 'Settings in a JSON config file and messages in a lang file, both created with sensible defaults on first load', 'Player data saved to a data file so it survives restarts, and reset (or not) on purpose at a wipe');
    boss = 'Server performance and wipes: hooks run on the main thread, so no heavy work per tick or per entity, timers instead of loops, and data that behaves correctly after a monthly forced wipe and Rust update';
    const ad = lower.match(/\badds? (?:a |an |the |custom |new |more )?([a-z]+(?: [a-z]+)?)/);
    if (ad) { const w = ad[1].split(' ').filter(x => !STOP.has(x) && !FILLER.has(x) && !BREAK.test(x) && !/^(players?|to|commands?)$/.test(x)); name = 'Rust ' + titleCase(w.join(' ') || ad[1]) + ' Plugin'; } else name = 'Rust Server Plugin';
  }
  // "a rust game server wipe tracker": wipe times come from BattleMetrics + each server's schedule, with the monthly forced wipe computed, not a generic scraper
  const rustWipe = !rustPlugin && /^(data|web|bot)$/.test(keys[0]) && /\brust\b/.test(lower) && /\bwipe (trackers?|schedules?|calendars?|times?|days?|dates?|countdowns?|alerts?)\b|\btracks? (rust )?(server )?wipes?\b|\bwipes? (tracker|schedule|calendar)\b/.test(lower) && !/\b(cli|command line|terminal|disk|drive|files?)\b/.test(lower);
  if (rustWipe) {
    name = 'Rust Wipe ' + (/\bcalendar\b/.test(lower) ? 'Calendar' : 'Tracker');
    stack.splice(Math.min(2, stack.length), 0, { tech: 'BattleMetrics API (server name, players, last wipe)', why: 'The data source most Rust wipe sites use; free with an API token, cache it and stay under the rate limit.' });
    must.length = 0;
    must.push('Add servers by BattleMetrics ID (or IP:port) and fetch name, player count and last wipe from the BattleMetrics API', 'Work out each server\'s next wipe from its schedule (weekly, biweekly or monthly) and the monthly forced wipe (first Thursday, 19:00 UK time)', 'A list sorted by next wipe with a countdown, shown in the visitor\'s own time zone', 'An alert (Discord webhook or email) an hour before a followed server wipes');
    boss = 'Wipe times you can trust: servers change their schedule, BattleMetrics lags or misses a wipe, forced wipe moves with Rust update days, and every time has to be right in the user\'s time zone and across daylight saving';
  }
  // "a web app to schedule posts on twitter": compose, queue, and a worker that posts on time through the platform API
  const socialSched = /^(web|mobile)$/.test(keys[0]) && !secondary && !groupSched && /\b(schedul\w*|queue\w*)\b/.test(lower) && /\b(posts?|tweets?|threads?|reels?)\b/.test(lower) && /\b(twitter|x|tweets?|instagram|linkedin|bluesky|threads|mastodon|facebook|tiktok|social media|socials)\b/.test(lower);
  if (socialSched) {
    const api = /\binstagram\b/.test(lower) ? ['Instagram Graph API (content publishing)', 'The official way to publish posts; needs an Instagram business or creator account linked to a Facebook page.'] : /\blinkedin\b/.test(lower) ? ['LinkedIn Posts API (OAuth 2.0)', 'Posts to your profile with the w_member_social scope.'] : /\bbluesky\b/.test(lower) ? ['@atproto/api (Bluesky)', 'Free, open API; log in with an app password.'] : /\bmastodon\b/.test(lower) ? ['Mastodon REST API (masto.js)', 'Free API with native scheduled_at support on most servers.'] : ['X API v2 via twitter-api-v2 (OAuth 2.0 PKCE)', 'Typed client for posting on X; check the API plan limits (posting needs at least the free tier) before you build.'];
    stack.splice(2, 0, { tech: api[0], why: api[1] }, { tech: 'A cron job or queue worker (Vercel Cron, Inngest or a 1-minute loop)', why: 'Posts go out at their scheduled time even when nobody has the app open.' });
    must.length = 0;
    must.push('Write a post with a live character count and a preview', 'Pick a date and time in your own time zone and add it to the queue', 'A worker that publishes due posts through the API and marks each one posted or failed (with the error)', 'A queue view to edit, reschedule or delete upcoming posts');
    boss = 'Posting exactly once, on time: OAuth tokens that expire and refresh, API rate limits and paid tiers, retries that never double-post, and time zones / daylight saving in the schedule';
  }
  // "a trivia game about pokemon" -> "Pokemon Trivia Game"; a quiz loop (question bank, timer, streak) instead of a board/hand turn model
  const quizGame = keys[0] === 'game' && !cozy && /\b(trivia|quiz\w*)\b/.test(lower) && !/\b(card game|board game|deckbuilder|chess|rpg|shooter|platformer|roguelike)\b/.test(lower);
  if (quizGame) {
    const qk = /\btrivia\b/.test(lower) ? 'Trivia' : 'Quiz';
    const tp = lower.match(/\b(?:trivia|quiz\w*)(?:\s+games?)?(?:\s+questions)?\s+(?:about|on|of)\s+(?:the\s+|my\s+|our\s+|famous\s+|all\s+)?([a-z0-9'&]+(?:\s+[a-z0-9'&]+)?)/);
    if (tp) { const w = tp[1].split(/\s+/); const cut = w.findIndex(x => BREAK.test(x) || STOP.has(x) || FILLER.has(x)); const tw = cut >= 0 ? w.slice(0, cut) : w; if (tw.length) { const l = tw.length - 1; if (tw.length === 1 && !/(ss|us|is|ics)$|^(pokemon|anime|series|news|sports|movies)$/.test(tw[l])) tw[l] = tw[l].replace(/ies$/, 'y').replace(/([^s])s$/, '$1'); name = titleCase(tw.join(' ')) + ' ' + qk + ' Game'; } }
    const ti = must.indexOf(TURN_MUST[0]);
    if (ti >= 0) {
      must.length = 0;
      must.push('A question bank in a JSON file (50+ questions' + (tp ? ' on the topic' : '') + ', each with one right answer and three wrong ones)', 'One round: a question, four shuffled answers, a 15-second timer and instant right/wrong feedback', 'Score and streak, and an end screen after 10 questions with a restart', 'No repeated questions within a run');
      if (/\b(multiplayer|friends|online|party|versus|vs)\b/.test(lower)) must.push('A room code so friends join from their phones and answer the same question at the same time');
      boss = 'Good questions: a bank big enough not to repeat, answers that are actually right, and difficulty that ramps instead of jumping';
    }
  }
  // "a godot game where the npcs are llm agents" -> "LLM NPCs Game"
  const npcAI = keys[0] === 'game' && lower.match(/\b(npcs?|villagers?|characters?|citizens|townsfolk|townspeople|shopkeepers?|companions?|animals|pets?|enemies|opponents?)\s+(?:are|is|run on|runs on|use|uses|talk using|talk with|talk through|speak using|are powered by|powered by|are driven by|driven by|controlled by|are controlled by)\s+(?:an?\s+|the\s+|real\s+)?(llms?|ai|gpt|chatgpt|claude|language models?)\b/);
  if (npcAI) { const who = npcAI[1].replace(/^npcs?$/, 'npcs').replace(/^(villager|character|shopkeeper|companion|pet|opponent)$/, '$1s'); const by = { llm: 'llm', llms: 'llm', ai: 'ai', gpt: 'gpt', chatgpt: 'chatgpt', claude: 'claude' }[npcAI[2]] || 'llm'; const gen = (lower.match(/\b(rpg|platformer|roguelike|roguelite|shooter|sim|simulator|visual novel|mmo|metroidvania)\b/) || [, 'game'])[1]; name = titleCase(by + ' ' + who + ' ' + gen); }
  // "a shooter against ai enemies" -> "Shooter vs AI Enemies"
  const vsWho = keys[0] === 'game' && lower.match(/^(?:an?|my)\s+([a-z0-9 -]+?)\s+against\s+(?:the\s+)?(ai|computer|cpu)\s+(bosses|boss|enemy|enemies|opponents?|drivers?|racers?|monsters?|bots?|soldiers?|units?|zombies?|guards?)\s*$/);
  if (vsWho) { const g = vsWho[1].split(/\s+/).filter(x => !STOP.has(x) && !FILLER.has(x)); if (g.length && g.length <= 3) name = titleCase(g.join(' ')) + ' vs ' + titleCase(vsWho[2]) + ' ' + titleCase(vsWho[3]); }
  // "a game where you run from zombies" -> "Zombie Chase Game"; "... escape from a haunted house" -> "Haunted House Escape Game"
  const chase = keys[0] === 'game' && !mgmt && lower.match(/\b(?:where|in which)\s+(?:you|players?|the player)\s+(run away|runs away|run|runs|flee|flees|escape|escapes|hide|hides)\s+from\s+(?:an?\s+|the\s+|some\s+|hordes? of\s+|waves? of\s+)?([a-z0-9']+(?:\s+[a-z0-9']+)?)/);
  if (chase) {
    const w = chase[2].split(/\s+/); const cut = w.findIndex(x => BREAK.test(x) || STOP.has(x) || FILLER.has(x)); const tw = cut >= 0 ? w.slice(0, cut) : w;
    if (tw.length) { const l = tw.length - 1; if (!/(ss|us|is)$/.test(tw[l])) tw[l] = tw[l].replace(/(zomb|cook|goal)ies$/, '$1ie').replace(/ies$/, 'y').replace(/([^s])s$/, '$1'); const gen = (lower.match(/\b(platformer|runner|shooter|roguelike|roguelite|rpg|obby|metroidvania)\b/) || [, 'game'])[1]; const act = /^(escape|escapes)$/.test(chase[1]) ? 'escape' : /^hides?$/.test(chase[1]) ? 'hiding' : 'chase'; name = titleCase(tw.join(' ') + ' ' + act + ' ' + gen); }
  }
  // "a steam deck app that tracks my playtime": the Steam Web API has the hours (total, last 2 weeks, Deck vs desktop); daily snapshots make the history
  const steamPlay = /^(web|mobile|data)$/.test(keys[0]) && !secondary && /\bsteam\b/.test(lower) && /\b(playtime|play time|hours played|time played|hours|how long i play\w*)\b/.test(lower) && !/\b(bot|discord|twitch)\b/.test(lower);
  if (steamPlay) {
    name = 'Steam Playtime Tracker';
    primary = { ...primary, label: 'Web App' };
    stack.length = 0;
    [['Next.js (App Router) + TypeScript', 'One app for the pages and the server routes that call Steam; opens fine in the Steam Deck browser.'], ['Steam Web API (GetOwnedGames + GetRecentlyPlayedGames) with a server-side key', 'Total, last-two-weeks and Steam Deck playtime (playtime_deck_forever) per game for any public profile; the Web API key never reaches the browser.'], ['Supabase (Postgres) + a daily cron (Vercel Cron)', 'Steam only gives running totals, so a daily snapshot per game is what turns them into hours per day and week.'], ['Tailwind CSS + a chart library (Recharts)', 'A small, readable dashboard at the Deck\'s 1280x800.'], ['Optional later: a Decky Loader plugin (React + Python)', 'Shows the same stats in the Steam Deck quick access menu in Game Mode; ship the web app first.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('Sign in through Steam (OpenID) or paste a SteamID / profile URL, with a clear message when the profile or its game details are private', 'Fetch owned and recently played games from the Steam Web API and show hours per game: total, last 2 weeks, and Steam Deck vs desktop', 'A daily snapshot job that stores each game\'s playtime, so you can chart hours per day and per week', 'A dashboard sized for the Steam Deck browser: top games, this week vs last week, and longest streak');
    boss = 'Steam data limits: playtime only for public profiles, totals that update late, no per-session history (you build it from daily snapshots and their differences), and one server-side API key shared by every user under Steam\'s rate limit';
  }
  // "a website that shows when my favorite streamers are live": the Twitch Helix API (+ EventSub) answers "who is live", not a generic scraper
  const liveTrack = /^(web|mobile)$/.test(keys[0]) && !secondary && !steamPlay && /\b(streamers?|twitch channels?|twitch streams?|youtube channels?|youtubers?|youtube streams?)\b/.test(lower) && /\b(live|online|streaming|on air)\b/.test(lower) && !/\b(overlay|obs|chat|alerts? box|clips?)\b/.test(lower);
  if (liveTrack) {
    name = 'Streamer Live Tracker';
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    const tw = [{ tech: 'Twitch Helix API (Get Streams with up to 100 user_login values) via an app access token', why: 'One call says who is live, with title, game, viewers and start time; the client-credentials token stays on the server.' }, { tech: 'Twitch EventSub (stream.online / stream.offline webhooks)', why: 'Twitch tells you the moment someone goes live, instead of polling every minute.' }];
    if (si >= 0) stack.splice(si, 1, ...tw, { tech: 'localStorage for the followed list (Supabase later for accounts and alerts)', why: 'Nobody needs an account to follow a few streamers.' }); else stack.push(...tw);
    must.length = 0;
    must.push('Add streamers by Twitch username, checked with Get Users (avatar and display name), saved ' + (keys[0] === 'mobile' ? 'on the device' : 'in the browser'), 'Live now first: thumbnail, title, game, viewer count and uptime, each linking to the stream', 'One cached server route that asks Helix for every followed streamer in a single batched call, refreshed about once a minute', 'Offline streamers below with when they were last live');
    boss = 'Fresh live status without hammering Twitch: one cached, batched Helix call shared by all visitors (rate limits), app tokens that expire, and EventSub webhook signatures, challenges and revoked subscriptions';
    // "a website that shows when youtube streamers are live": YouTube has no Get Streams; channel RSS feeds + one batched videos.list call answer "who is live"
    if (/\byoutube\b/.test(lower)) {
      const both = /\btwitch\b/.test(lower);
      const yt = [{ tech: "Each channel's RSS feed (youtube.com/feeds/videos.xml?channel_id=...)", why: 'Lists the newest videos and scheduled or live streams for free, with no API quota.' }, { tech: 'YouTube Data API v3 (channels.list for @handles, videos.list for liveStreamingDetails)', why: 'videos.list costs 1 quota unit per 50 videos, so checking which feed videos are live stays inside the free 10,000 units a day; avoid search.list (100 units a call).' }];
      const ti = stack.findIndex(x => /^Twitch Helix/.test(x.tech));
      if (both) stack.splice(ti + 2, 0, ...yt); else { stack.splice(ti, 2, ...yt); }
      must.length = 0;
      must.push(both ? 'Add streamers by Twitch username or YouTube @handle (resolved with Get Users / channels.list), saved ' + (keys[0] === 'mobile' ? 'on the device' : 'in the browser') : 'Add channels by @handle or channel URL, resolved to a channel ID with channels.list (avatar and name), saved ' + (keys[0] === 'mobile' ? 'on the device' : 'in the browser'), 'Live now first: thumbnail, title, viewer count and uptime' + (both ? ' with a Twitch / YouTube badge' : '') + ', each linking to the stream', both ? 'One cached server route that makes one batched Helix Get Streams call for Twitch and, for YouTube, reads each channel\'s RSS feed and checks the newest video IDs with one batched videos.list call' : 'One cached server route that reads each channel\'s RSS feed and checks the newest video IDs with one batched videos.list call (liveBroadcastContent, actualStartTime), refreshed every few minutes', 'Upcoming scheduled streams next, then offline channels with when they were last live');
      boss = both ? 'Two platforms, two models: Twitch says who is live in one batched call, YouTube needs feeds plus videos.list inside a 10,000-unit daily quota; one cache shared by all visitors, and tokens and feeds that fail without breaking the other platform' : 'Quota, not code: the 10,000-unit daily Data API quota (search.list burns 100 per call), RSS feeds that lag a few minutes, scheduled streams that show up before they are live, and one cache shared by all visitors so refreshes do not multiply calls';
    }
  }
  // "a web app that splits restaurant bills": items, people, tax and tip, exact cents, and a share link, not accounts + a generic schema
  const billSplit = /^(web|mobile)$/.test(keys[0]) && !secondary && (/\bsplitwise\b/.test(lower) || (/\bsplit\w*\b/.test(lower) && /\b(bills?|checks?|tabs?|expenses?|costs?|dinner|restaurant|receipts?|rent|groceries)\b/.test(lower))) && !/\b(pdfs?|files?|videos?|audio|screens?|keyboards?|tests?|traffic|text)\b/.test(lower);
  if (billSplit) {
    const exp = /\b(expenses?|costs?|splitwise|trips?|rent|groceries|roommates?|housemates?|flatmates?)\b/.test(lower) && !/\b(bills?|checks?|tabs?|dinner|restaurant|receipts?)\b/.test(lower);
    if (/\bsplitwise\b/.test(lower)) name = 'Splitwise Clone'; else if (exp) name = /\brent\b/.test(lower) && !/\bexpenses?\b/.test(lower) ? 'Rent Splitter' : (/\btrips?\b/.test(lower) ? 'Trip ' : /\b(roommates?|housemates?|flatmates?)\b/.test(lower) ? 'Roommate ' : '') + 'Expense Splitter'; else name = 'Bill Splitter';
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    if (si >= 0) stack[si] = { tech: 'Supabase (Postgres; ' + (exp ? 'groups' : 'bills') + ' behind an unguessable share link, no sign-up)', why: 'Everyone opens the same link and sees the same numbers; amounts stored as integer cents.' };
    must.length = 0;
    if (exp) must.push('Create a group, add people by name and get a share link (no sign-up)', 'Add an expense: who paid, how much, and split evenly, by shares or by exact amounts', 'Balances: who owes whom, simplified to the fewest payments', 'Settle up: mark a payment as done, with an edit / delete history of every expense');
    const scanBill = !exp && /\b(scans?|scanning|photos?|camera|receipts?)\b/.test(lower);
    if (scanBill && !stack.some(x => /vision/.test(x.tech))) stack.push({ tech: 'A vision-capable model API (GPT-4o, Claude or Gemini) called from one server function', why: 'Send the receipt photo, get the items back as JSON; keep the API key on the server, never in the app.' });
    if (!exp) must.push(scanBill ? 'Snap or upload a receipt photo and read the items, prices, tax and tip with a vision model, editable before you split' : 'Enter the bill: items with prices (or just a total), plus tax and tip as % or an amount', 'Add the people and tap who had each item (shared items split between the people who had them)', 'Per-person totals with tax and tip split in proportion, rounded so the parts add up exactly to the bill', 'A share link (no sign-up) where everyone sees what they owe and can mark it paid');
    boss = 'Money math you can trust: integer cents, rounding remainders that still add up to the total, tax and tip split in proportion, and two people editing the same ' + (exp ? 'group' : 'bill') + ' at once';
  }
  // "an ai agent that books my flights": real fares from a flights API, and nothing is paid for without a yes
  const flightAgent = keys[0] === 'agent' && /\bflights?\b/.test(lower) && /\b(books?|booking|finds?|search\w*)\b/.test(lower);
  if (flightAgent) {
    stack.splice(3, 0, { tech: 'Duffel API (flight search, offers and orders; free test mode)', why: 'Real fares and bookings through one modern API; build everything against test mode before any real card is charged.' });
    const bk = /\b(books?|booking)\b/.test(lower);
    const ti = must.indexOf('Two real tools the agent can call');
    if (ti >= 0) must[ti] = bk ? 'Two real tools: search flights (Duffel offer requests) and book a chosen offer, both in Duffel test mode first' : 'Two real tools: search flights (Duffel offer requests) and save a route to re-check for price drops';
    const hi = must.findIndex(m => /^Hard limits/.test(m));
    if (hi >= 0 && bk) must[hi] = 'Hard limits: a max price and max steps, and the agent shows the exact flight, times and price and waits for your yes before it books';
    boss = bk ? 'Making the agent reliable with real money: offers that expire or change price, wrong dates or airports from a vague request, and never booking (or double-booking) without a confirmed yes' : 'Making the agent reliable: wrong dates or airports from a vague request, offers that expire or change price between searches, and search costs under control';
  }
  // "a typing speed game": a typing loop (words, live letter feedback, WPM + accuracy), not a player and an enemy
  const typingGame = keys[0] === 'game' && !cozy && !quizGame && /\b(typing|wpm|words per minute)\b/.test(lower);
  if (typingGame) {
    const foes = /\b(zombies?|enem(y|ies)|monsters?|aliens?|invaders?|asteroids?|meteors?|shoot\w*|ships?|defen[cs]e)\b/.test(lower);
    const fw = (lower.match(/\b(zombies?|monsters?|aliens?|invaders?|asteroids?|meteors?|ghosts?|robots?|dragons?)\b/) || [])[1];
    if (fw && name === 'Typing Game') name = titleCase(fw.replace(/(zomb)ies$/, '$1ie').replace(/([^s])s$/, '$1')) + ' Typing Game';
    must.length = 0;
    must.push(foes ? 'Enemies move toward you, each carrying a word; typing a word correctly destroys that enemy' : 'A word list (a few hundred common words in a JSON file) shown as a line of text to type', 'Live feedback: each letter turns green or red as you type, with backspace to fix mistakes', 'A timed run (30 or 60 seconds' + (foes ? ', or until an enemy reaches you' : '') + ') ending on a results screen with WPM, accuracy and your best score', 'Difficulty that ramps: longer words and less time as the run goes on');
    boss = 'Fair, responsive input: keydown handling with no missed or doubled letters, a WPM formula (correct characters / 5 per minute) that matches typing sites, and mobile / IME keyboards that do not send normal key events';
  }
  // "a roblox farming game": the cozy loop, but saves and money live on the server (DataStore), like any Roblox game
  if (engine === 'roblox' && cozy) {
    const si = must.indexOf(COZY_MUST[2]);
    if (si >= 0) must[si] = 'Progress (coins, upgrades, unlocks) saved with DataStoreService so it survives rejoining';
    must.push('Money and upgrades changed only on the server (RemoteEvents ask, the server checks), never trusted from the client');
    boss = COZY_BOSS + '; plus DataStore saves that never lose or duplicate progress, and a server that never trusts the client';
  }
  // "a godot puzzle game about light and mirrors": a puzzle loop (one mechanic, hand-made levels, undo), not a player and an enemy
  const plainGame = keys[0] === 'game' && must[0] === TYPES.game.must[0] && !quizGame && !typingGame;
  const horrorGame = plainGame && /\b(horror|scary|creepy|terrifying)\b/.test(lower) && !/\b(visual novel|card game|board game|shooter|fps|roguelike|roguelite|platformer|tower defen[cs]e|typing|trivia|quiz\w*|text adventure|chess|multiplayer)\b/.test(lower) && !/\b(?:where|in which) (?:you|players?) (?:run|runs|manage|manages|own|owns|build|builds) (?:an?|the|your|my) /.test(lower);
  const puzzleGame = plainGame && !horrorGame && /\b(puzzle|puzzles|puzzler|sokoban)\b/.test(lower) && !/\b(chess|lichess|match[- ]?3|jigsaw|sudoku|crossword|wordle|word|tetris|platformer|shooter|roguelike|roguelite|rpg|metroidvania|escape rooms?|multiplayer|chess)\b/.test(lower);
  if (puzzleGame) {
    must.length = 0;
    must.push('One core mechanic (push, rotate, connect, swap or reflect) that the first level teaches without any text', '10 hand-made levels stored as data (a JSON or tile-map file), each adding one new idea or twist to the mechanic', 'Undo (one step back) and reset (restart the level) on single keys, and a clear solved moment before the next level', 'A level select that unlocks levels in order and remembers which ones are solved (saved locally)');
    boss = 'Level design, not code: a difficulty curve where each level teaches one idea, no level that is unsolvable or solved by accident (playtest each one or write a tiny solver), and undo that restores the exact previous state';
  }
  // "a horror game in a haunted lighthouse": tension (darkness, sound, one stalker, hiding), not a score and an obstacle
  if (horrorGame) {
    if (/^(Scary|Creepy|Terrifying) Game$/.test(name)) name = 'Horror Game';
    must.length = 0;
    must.push('One small, dark map (a few rooms) explored with a flashlight that has limited battery', 'One stalker enemy that patrols, investigates noises and chases on sight; being caught ends the run', 'Hide spots (lockers, under beds, closets) and footstep noise the stalker can hear, quieter when you crouch', 'A goal that forces you to move: find 3-5 keys or items, then reach the exit');
    boss = 'Tension that stays fair: a stalker AI (patrol, investigate, chase, lose you) that is scary but beatable, lighting and 3D sound that tell you where danger is, and pacing between quiet stretches and chases';
  }
  // "a discord bot that posts when my favorite streamer goes live": Twitch Helix + EventSub tell the bot, it posts once per stream
  const liveBot = keys[0] === 'bot' && streamLiveBot(lower);
  if (liveBot) {
    name = 'Streamer Live Alerts';
    const pf = /\bdiscord\b/.test(lower) ? ['Node.js + discord.js', 'Best docs and examples for Discord bots; easy for AI tools to write.'] : /\btelegram\b/.test(lower) ? ['Node.js + grammY (Telegram)', 'Modern, well-documented Telegram bot framework; easy for AI tools to write.'] : /\bslack\b/.test(lower) ? ['Node.js + Slack Bolt', "Slack's official bot framework, with slash commands and events built in."] : null;
    if (pf) stack[0] = { tech: pf[0], why: pf[1] };
    stack.splice(1, 0, { tech: 'Twitch Helix API (Get Users, Get Streams) via an app access token', why: 'Checks usernames and fetches the title, game and thumbnail for the post; the client-credentials token stays on the server.' }, { tech: 'Twitch EventSub (stream.online / stream.offline webhooks)', why: 'Twitch tells the bot the moment a streamer goes live; poll Get Streams once a minute until the webhook works.' });
    must.length = 0;
    const sl = /\bdiscord\b/.test(lower) || /\bslack\b/.test(lower);
    must.push((sl ? '/follow <twitch username> in a channel' : '/follow <twitch username>') + ' (checked with Get Users), stored per ' + (/\bdiscord\b/.test(lower) ? 'server' : /\bslack\b/.test(lower) ? 'workspace' : 'chat') + ' in SQLite, plus /unfollow and /list', 'An EventSub stream.online subscription for each followed streamer (or a once-a-minute Get Streams poll to start)', 'A go-live post with the stream title, game, thumbnail and link' + (/\bdiscord\b/.test(lower) ? ', with an optional role ping' : ''), 'One post per stream: no duplicates when the bot restarts or Twitch resends the event');
    boss = 'EventSub done right: verifying webhook signatures and the challenge, resubscribing after revocations and restarts, de-duplicating stream.online events, and app tokens that expire';
  }
  // "a horror game where a monster hunts you in a hospital" / "a puzzle game where you rotate pipes" / "a racing game set in space": name the game after its place, mechanic or setting
  if (keys[0] === 'game' && name === 'Horror Game') {
    const hp = lower.match(/\b(?:in|inside|at|through|explore|explores|exploring|escape|escapes|escaping|from|around|of)\s+(?:an?|the|your|my|this|some)?\s*((?:abandoned|haunted|old|dark|empty|flooded|ruined|creepy|cursed|derelict|deserted|forgotten|underground|sunken|frozen|burning|lonely|silent)\s+)?(gas station|diner|pizzeria|supermarket|hospital|asylum|school|house|mansion|lighthouse|hotel|motel|forest|woods|mall|prison|space station|station|ship|cabin|church|cemetery|graveyard|factory|office|subway|sewers?|farmhouse|farm|castle|village|town|carnival|circus|apartment|basement|attic|bunker|lab|laboratory|mine|cave|island|submarine|orphanage|museum|library|theater|theatre|zoo|morgue|warehouse|train|backrooms)\b/);
    if (hp) name = titleCase(((hp[1] || '') + hp[2]).replace(/s$/, (m) => /sewers$/.test(hp[2]) ? '' : m)) + ' Horror Game';
  }
  if (keys[0] === 'game' && name === 'Puzzle Game') {
    const pm = lower.match(/\b(?:where|in which) (?:you|players?) (rotate|slide|push|connect|swap|stack|flip|reflect|redirect|arrange|guide|bend|untangle|pour|fold|link|merge|drop|tilt)s?\s+(?:the |a |an |some |your )?(?:(?:colou?red|wooden|tiny|little|broken|glowing)\s+)?([a-z]+)(?:\s+(beams?|rays?|lasers?|pipes?|blocks?|tiles?|gears?|wires?|cables?|balls?|marbles?|crates?|boxes|cubes?|trains?|tracks?|bridges?|circuits?|pieces?))?/);
    if (pm && !/^(things|stuff|objects|them|it|items|around|up|to|and|everything|pieces?)$/.test(pm[2])) { const obj = pm[2].replace(/(sh|ch|x)es$/, '$1').replace(/ies$/, 'y').replace(/([^s])s$/, '$1'); name = titleCase((pm[1] === 'slide' ? 'sliding ' : '') + obj + (pm[3] ? ' ' + pm[3].replace(/(x)es$/, '$1').replace(/([^s])s$/, '$1') : '')) + ' Puzzle Game'; }
  }
  if (keys[0] === 'game' && name === 'Racing Game') {
    const rv = lower.match(/\bwith (hover ?cars?|hovercrafts?|karts?|go[- ]karts?|bikes?|motorcycles?|motorbikes?|boats?|jet ?skis?|drones?|monster trucks?|trucks?|spaceships?|starships?|horses?|lawn ?mowers?|shopping carts?|tanks?|snails?|ducks?)\b/);
    const rs = lower.match(/\b(?:set )?(?:in|on|through|across|around|under)\s+(?:the |a |an )?(outer space|space|mars|the moon|moon|deserts?|neon city|cyberpunk city|city|mountains?|snow|jungle|ocean|underwater|sea|future|tokyo|beach|volcano|ice|sky|clouds|galaxy|sewers?|lava)\b/);
    if (rv) name = titleCase(rv[1].replace(/^hover ?cars?$/, 'hover car').replace(/^(go[- ]karts?|karts?)$/, 'kart').replace(/^(jet ?skis?)$/, 'jet ski').replace(/s$/, '')) + ' Racing Game';
    else if (rs) name = titleCase(rs[1].replace(/^outer space$/, 'space').replace(/^the moon$/, 'moon').replace(/^(deserts|mountains|sewers)$/, (m) => m.slice(0, -1))) + ' Racing Game';
  }
  // "a match-3 puzzle game" / "a jigsaw puzzle app" / "a horror visual novel": the genre's own loop, not a player and an enemy
  const genreBase = keys[0] === 'game' && !quizGame && !typingGame && !cozy && (must[0] === TYPES.game.must[0] || must[0] === TURN_MUST[0]);
  const match3 = genreBase && /\bmatch[- ]?(3|three)\b|\bcandy crush\b|\bbejeweled\b/.test(lower);
  const jigsaw = genreBase && !match3 && /\bjigsaws?\b/.test(lower);
  const vnGame = keys[0] === 'game' && !quizGame && !typingGame && !mgmt && engine !== 'roblox' && !match3 && !jigsaw && /\bvisual novels?\b|\bdating sims?\b/.test(lower) && !/\b(llm|gpt|chatgpt|claude|ai[- ]generated|ai characters?|ai npcs?|ai writes|generated by ai)\b/.test(lower);
  if (match3) {
    if (/^(?:(?:Godot|Unity|Phaser|Roblox|Unreal|PICO-8|Three\.js|Mobile|Browser|Web) )?Match 3(?: Puzzle| Game| Puzzle Game)?$/.test(name)) { const mt = lower.match(/\b(?:with|about|of)\s+(?:the |a |an )?(candy|candies|gems?|jewels?|fruits?|cats?|animals?|monsters?|cookies?|sweets|pets?|flowers?|food)\b/); name = (mt ? titleCase(mt[1].replace(/^candies$/, 'candy').replace(/^sweets$/, 'sweet').replace(/ies$/, 'y').replace(/([^s])s$/, '$1')) + ' ' : '') + 'Match-3 Game'; }
    must.length = 0;
    must.push('An 8x8 grid of 5-6 tile types, generated with no ready-made matches at the start', 'Swap two neighbouring tiles; the swap only stays if it makes a line of 3 or more, otherwise it slides back', 'Matched tiles clear, the tiles above fall, new ones drop in from the top, and cascades keep scoring until the board settles', 'A level goal: reach a target score (or clear N tiles of one colour) in a limited number of moves, with a reshuffle when no move is left');
    boss = 'Board logic in the right order: finding every match (lines of 3, 4, 5, L and T shapes), resolving clear, fall and refill as cascades while animations finish, and detecting when no valid move is left';
  }
  if (jigsaw) {
    must.length = 0;
    must.push('Load an image (built-in pictures or your own upload) and cut it into a grid of pieces, square first, classic tab shapes later', 'Drag and drop pieces with mouse and touch; a piece snaps into place when dropped close to its spot', 'A difficulty picker (12, 48 or 100 pieces), a timer and a completed-picture moment', 'Progress saved on the device so a half-done puzzle is still there tomorrow');
    boss = 'Pieces that feel right: cutting the image into tab shapes (canvas paths and masks), hit-testing irregular pieces, connected groups that move together, and staying smooth with 100+ pieces on a phone';
  }
  // "a tetris clone" / "a sudoku app" / "a snake game" / "a word search puzzle game" / "a choose your own adventure game": the classic's own loop
  const humanMulti = MULTI_RE.test(lower.replace(/\b(vs\.?|versus|against) (an? |the )?(ai|computer|cpu|bots?)\b/g, ''));
  const classic = keys[0] === 'game' && !quizGame && !typingGame && !cozy && !mgmt && engine !== 'roblox' && !match3 && !jigsaw && (!humanMulti || /^(snake|tetris|pong|flappy|pacman|sudoku|solitaire|tictactoe|connectfour|battleship|yahtzee|rps|poker|checkers|reversi|backgammon|uno|gofish|mastermind|dominoes|blackjack|hangman|memory|minesweeper|2048|wordle|go|riichi|hkmahjong)$/.test(classicKind(lower) || '')) && CLASSIC.test(lower) ? classicKind(lower) : null;
  const classicMulti = !!classic && humanMulti && !learnerGame(' ' + lower + ' ');
  let classicLoot = null;
  if (classic) {
    const C = {
      tetris: [['7 tetrominoes falling on a 10x20 grid, dealt from a shuffled bag of all 7, with a next-piece preview', 'Move, rotate (with wall kicks so pieces still turn next to a wall), soft drop and hard drop', 'Full lines clear and score more for 2, 3 or 4 at once, and the fall speed rises every 10 lines', 'Game over when a new piece cannot spawn, then an instant restart and a best score saved locally'], 'Rotation and timing that feel right: Super Rotation System wall kicks, a lock delay so a landed piece can still slide, and held-key auto-repeat (DAS) that is fast without being twitchy', ['Hold piece and a ghost piece showing where it lands', 'Sprint (40 lines) and marathon modes with local best times']],
      flappy: [['One-button flap: tap, click or space gives an upward kick against constant gravity, and the bird tilts with its speed', 'Pipe pairs with a random gap height scroll in at a steady pace and are recycled off-screen', 'Score +1 for each pipe passed; touching a pipe or the ground ends the run', 'A get-ready screen, a game-over screen with score and best (saved locally) and an instant restart'], 'Game feel in one button: gravity, flap strength and gap size tuned so the first pipes are fair, hitboxes a little smaller than the sprite, and the same physics at 60 and 144 Hz (a fixed timestep)', ['Medals for score milestones', 'Unlockable characters and day / night backgrounds']],
      snake: [['Grid movement on a fixed tick: the snake moves one cell per step in the last direction pressed and cannot reverse into itself', 'Food spawns on a random empty cell; eating it grows the tail by one and scores', 'Hitting a wall or your own tail ends the run (wrap-around walls as an option)', 'The speed ramps up every few foods, with a best score saved locally and an instant restart'], 'Input and timing on a grid: queue key presses so two quick turns in one tick both count without the snake reversing into itself, and only spawn food on empty cells as the board fills up', ['Maze and obstacle levels', 'Swipe controls for phones']],
      sudoku: [['A 9x9 board from a generator that only keeps puzzles with exactly one solution (a backtracking solver checks), in easy, medium and hard', 'Select a cell and type or tap a number; the given numbers are locked', 'Pencil notes, highlighting of conflicts in the same row, column and box, and undo', 'A timer, a solved check, and the current puzzle saved on the device'], 'Puzzle generation: removing numbers while keeping exactly one solution, rating difficulty by the techniques a player needs (not just how many cells are empty), and generating fast enough in a Web Worker', ['A daily puzzle that is the same for everyone', 'Hints that explain the next logical step instead of just filling a cell']],
      minesweeper: [['A grid whose mines are placed after the first click, so the first click is always safe', 'Revealing a cell shows how many neighbours are mines, and empty cells flood-fill open', 'Right-click or long-press to flag, and click a number to open its neighbours once enough flags are placed (chording)', 'Beginner, intermediate and expert sizes with a timer and a mine counter, best times saved locally'], 'Board logic and controls: a flood fill that does not blow the stack on big boards, first-click safety, and touch controls that tell a tap from a flag', ['No-guess boards (generated so logic alone always solves them)', 'A daily board that is the same for everyone']],
      2048: [['A 4x4 grid where arrow keys or swipes slide every tile as far as it can go', 'Equal tiles merge once per move (2 + 2 = 4) and the score adds each merged value', 'A new 2 (sometimes a 4) appears after every move that changed the board', 'A win tile at 2048 with a keep-playing option, game over when no move is left, best score saved locally'], 'Merge rules in the right order: each tile merges only once per move, rows processed from the far edge, and animations (slide, merge, pop-in) that always match the real board', ['Undo the last move', 'Bigger boards (5x5, 6x6) and themed tiles']],
      wordle: [['A hidden 5-letter word and 6 guesses; only real words from a word list are accepted', 'Each guess colours its letters green (right spot), yellow (in the word) or grey, with repeated letters handled correctly', 'An on-screen keyboard that shows letter colours, plus physical keyboard input', 'A daily word (the same for everyone, picked from the date) with streak and guess stats saved on the device and a share-as-emoji-grid button'], 'Scoring repeated letters correctly (two Es in the guess, one in the answer), a date-based daily word that flips at local midnight for everyone, and fair word lists (common answers, a bigger list of allowed guesses)', ['Hard mode (found letters must be reused)', 'Unlimited practice mode and other word lengths']],
      pong: [['Two paddles and a ball; the ball bounces off the walls and off the paddles at an angle that depends on where it hits', 'A computer paddle that follows the ball at a capped speed (or a second player on the same keyboard)', 'A point when the ball gets past a paddle, a serve after each point, first to 11 wins', 'The ball speeds up a little after every hit, with a restart after the match'], 'Collision and fairness: a fast ball that tunnels through a thin paddle (sweep or sub-step the movement), bounce angles that feel controllable, and a computer paddle that is beatable', ['Power-ups (bigger paddle, multi-ball)', 'Online play with a friend by link']],
      breakout: [['A paddle, a ball and rows of bricks; a brick breaks when the ball hits it', 'The bounce angle depends on where the ball hits the paddle, so you can aim', '3 lives, a level-cleared moment and a few hand-made brick layouts stored as data', 'Score and a best score saved locally, with a restart'], 'Collision and feel: the ball never tunnelling through bricks or the paddle at high speed, clean corner bounces, and aiming that feels skillful', ['Power-ups that drop from bricks (wide paddle, multi-ball, laser)', 'A level editor']],
      pacman: [['A tile maze with dots and power pellets; the player turns at intersections with buffered input', '4 ghosts that chase with simple targeting rules and scatter now and then', 'A power pellet makes the ghosts frightened and eatable for a few seconds', 'Lives, score, and a level complete when every dot is eaten, with the next level a little faster'], 'Ghost AI and grid movement: each ghost picking a target tile at every intersection (chase, scatter, frightened), smooth movement between tiles, and turns that feel responsive', ['Fruit bonuses and a high-score table', 'A maze editor']],
      crossword: [['A word list with clues (yours, or clues an LLM drafts that you review)', 'Grid generation: place words by crossing shared letters (backtracking) on a 13x13 or 15x15 grid, then number the across and down entries', 'A playable grid: type into cells, arrow keys and tab move along an entry, and the clue list highlights the current word', 'Check or reveal a letter or word, a solved moment, and each puzzle saved and shareable by link'], 'Filling the grid: placing words so every crossing is legal (no accidental two-letter words), backtracking when a placement dead-ends, and doing it fast enough for a 15x15 grid', ['A printable PDF version with the clue list', 'Themed puzzles from a pasted word list']],
      wordsearch: [['A 10x10 to 15x15 grid generated from a word list: words placed across, down and diagonally (backwards on hard), the gaps filled with random letters', 'Drag with a mouse or finger from the first to the last letter to select a straight line; a found word is crossed off', 'The word list beside the grid, a timer and an all-found moment', 'Themed word lists (animals, space, or your own) and a new puzzle every play'], 'Placing every word without conflicts (overlaps only on the same letter, retrying when a word will not fit) and touch selection that snaps to the 8 straight directions', ['A printable version', 'A daily themed puzzle']],
      cyoa: [['A story script (Ink or Twine) holding every passage and choice, kept out of the game code', 'One passage of text at a time with 2-3 choices; picking one moves the story on', 'Choices that set flags or items (a key, a friend\'s trust) that later passages check, leading to at least 3 endings', 'Auto-save at every choice, a restart, and a back button that undoes the last choice'], 'Keeping the branches under control: flags and endings you can actually test (a debug view that jumps to any passage), and choices that matter without the story exploding into too many paths', ['A map of passages and endings you have found', 'Pictures or sound for key scenes']],
      hangman: [['A word list in a JSON file, grouped by category (animals, movies, games) with easy and hard words, and one secret word picked per round', 'The word shown as blanks; guess letters with an on-screen keyboard or the physical keys, and each used letter is greyed out so it cannot be guessed twice', 'Each wrong guess draws the next part of the hangman (6 wrong guesses and the round is lost); every letter found reveals all its spots', 'A win or lose screen that shows the word, a streak and wins / losses saved locally, and an instant next round'], 'Fair words and clean input: word lists that are guessable (no obscure words on easy), phrases with spaces, hyphens and apostrophes shown up front, upper / lower case and accents treated as the same letter, and repeated or held keys that never cost a life', ['A two-player mode where a friend types the secret word', 'A daily word with an emoji share result']],
      memory: [['A grid of face-down cards holding pairs (8 pairs on a 4x4 board to start), shuffled with a Fisher-Yates shuffle every game', 'Click or tap to flip two cards: a pair stays face up, otherwise both flip back after a short pause', 'Input locked while two unmatched cards are showing, so a fast third click cannot break the board', 'A move counter and timer, an all-pairs-found moment, and the best moves / time saved locally with a restart'], 'The flip state machine: no third card, no double-clicking the same card, flip animations that always match the real state, and a shuffle that is truly random so the pairs are not guessable', ['Bigger boards (6x6) and themed card sets (emoji, your own photos)', 'Two players taking turns, with a point per pair found']],
      solitaire: [['A Klondike deal: 7 tableau piles with only the top card face up, a stock and waste pile (draw 1 or draw 3), and 4 empty foundations', 'Drag and drop cards and whole face-up runs with mouse and touch; only legal moves land (tableau: one lower, alternating colour, kings to empty piles; foundations: same suit from ace up), anything else snaps back', 'Double-click (or tap) a card to send it to its foundation, flip the next face-down card automatically, and undo any move', 'A win when all 52 cards are on the foundations, auto-complete once every card is face up, and moves, time and best results saved locally'], 'Rules and drag-and-drop together: moving a run of cards as one stack, checking every drop against the rules, undo that restores the exact state (stock, waste and flipped cards), and touch dragging that does not fight scrolling', ['Winnable deals only (seeds checked by a small solver) and a daily deal', 'Spider and FreeCell modes on the same card engine']],
      tictactoe: [['A 3x3 board held as an array of 9 cells; X and O take turns and a filled cell cannot be played again', 'A win check over the 8 lines (3 rows, 3 columns, 2 diagonals) that highlights the winning line, and a draw when the board is full', 'A computer opponent: easy (random moves) and unbeatable (minimax), or two players on one device', 'A running score for X, O and draws, with a next-round button that swaps who goes first'], 'A computer opponent worth playing: a correct minimax (it never loses), a medium mode that makes believable mistakes instead of random ones, and a reply that waits a moment so it feels like a turn', ['Online play with a friend by link', 'Ultimate tic tac toe (a 3x3 grid of boards)']],
      connectfour: [['A 7-column, 6-row board; clicking a column drops a disc into its lowest empty cell with a falling animation, and a full column cannot be played', 'Red and yellow take turns; a win check for four in a row across, down and both diagonals from the last disc, highlighting the four, and a draw when the board is full', 'A computer opponent: minimax with alpha-beta pruning to a depth set by the difficulty, trying centre columns first, or two players on one device', 'A score across rounds and a rematch button that swaps who goes first'], 'An AI that is quick and beatable: a board evaluation (open threes, centre control), alpha-beta and move ordering so a deep search still answers in a blink, run off the main thread, and easy levels that miss things a person would', ['Online play with a friend by link', 'Bigger boards and pop-out rules']],
      spider: [['A Spider deal: 104 cards (two decks) in 10 tableau piles, 54 dealt with only the top card of each pile face up, the other 50 in the stock; 1, 2 or 4 suits as the difficulty', 'Move any card onto one rank higher, but only move a run as one piece when it is all the same suit (K down to A); empty piles take anything', 'Click the stock to deal one card onto every pile (only when no pile is empty); a full K-to-A run of one suit leaves for the foundation, and 8 runs wins', 'Undo, a move counter and score (500 minus 1 per move, plus 100 per run), with the current game saved on the device'], 'One card engine done right: a deck / pile / run model shared with any later Klondike or FreeCell mode, drag-and-drop of runs that only lands on legal piles, an undo stack that also undoes deals and finished runs, and deals that stay the same for a given seed so a game can be replayed', ['A hint button that cycles through the legal moves', 'Numbered deals (and a daily deal) everyone can play']],
      freecell: [['A FreeCell deal: all 52 cards face up in 8 cascades (four of 7, four of 6), 4 free cells and 4 foundations, with numbered deals (the classic Microsoft deal #1-32000 generator) so game 11982 is the real game 11982', 'Drag a card to a free cell, a foundation (same suit, ace up) or a cascade (one lower, alternating colour); illegal drops snap back', 'Supermoves: drag a run of several cards at once when there is room for it ((free cells + 1) x 2 ^ empty cascades), done as single moves underneath', 'Safe cards move to the foundations by themselves, with undo, a move counter and a win screen; the game in progress saved on the device'], 'Rules a FreeCell player trusts: the supermove limit, auto-moving only cards that are safe (never one a lower card may still need), undo across auto-moves, and a deal generator that matches the classic numbering', ['A solver that says whether you can still win from here', 'A daily deal and best move counts per deal number']],
      blackjack: [['A shoe of 6 decks shuffled with Fisher-Yates and a cut card that triggers a reshuffle; you get two cards face up, the dealer one up and one face down', 'Hit, stand, double down and split (aces split once and get one card each); aces count as 1 or 11 so soft hands score right', 'The dealer reveals and draws to 17 (a stand-on-soft-17 setting); blackjack pays 3:2, a win 1:1, a tie pushes', 'A chip bankroll and bet picker saved on the device, with a reset when you go broke'], 'Getting the rules exactly right: soft and hard totals, splits and doubles after a split, the dealer peeking for blackjack, pushes and payouts, tested with stacked shoes (a seeded shuffle) so every rule has a test', ['A basic-strategy hint that says the right play for your hand and flags your mistakes', 'A card-counting trainer mode with the running and true count']],
      yahtzee: [['5 dice; roll up to 3 times a turn and click dice to hold them between rolls', 'A 13-box scorecard (ones to sixes, 3 and 4 of a kind, full house, small and large straight, Yahtzee, chance) that previews what each open box would score for the current dice', 'The upper-section bonus (35 for 63 or more) and Yahtzee bonuses (100 each), 13 rounds, and a final total with a high score saved locally', 'Pass-and-play for 2-4 players on one device, each with their own scorecard'], 'Scoring that never argues: straights found with repeated dice (1-2-3-4-4), full houses, Yahtzee bonus and joker rules, and previews that match the box you click, all checked by unit tests over hand-picked dice', ['Online play with friends in a room by link', 'A solo mode that suggests which dice to keep']],
      dominoes: [['A double-six set of 28 tiles, shuffled; each player draws 7 and the rest is the boneyard', 'Play a tile whose end matches one open end of the line (doubles placed crosswise); draw from the boneyard when you cannot play (or pass in the block game)', 'A line that turns at the edge of the table so a long game still fits on screen, with the two open ends always clear', 'A computer opponent (plays its heaviest matching tile), round scoring from the pips left in the losers\' hands, first to 100 wins'], 'Table logic and layout: matching and flipping tiles at each open end, a chain that snakes around the screen without overlapping, doubles and spinners, and spotting a blocked game (nobody can play) to score it fairly', ['All Fives (Muggins) scoring', 'Four players: two computer partners or online friends']],
      rps: [['Three big buttons (or keys 1, 2, 3) for rock, paper and scissors, with a "rock, paper, scissors, shoot" countdown', 'Both throws revealed at the same moment with a short animation, and the round result (rock beats scissors, scissors beats paper, paper beats rock)', 'A best-of-3 or best-of-5 match score, streaks, and lifetime wins / losses / draws saved locally', 'A computer opponent with two modes: fair random, and a predictor that learns your habits from your last few throws'], 'Making the computer fun to play: a small Markov-chain predictor over your last 1-2 throws that is beatable once you notice it, a truly random mode for fairness, and a reveal where neither side can see the other\'s throw first', ['Rock paper scissors lizard Spock', 'Online play with a friend by link']],
      battleship: [['Two 10x10 grids: your fleet and the enemy waters', 'Place 5 ships (5, 4, 3, 3 and 2 long) by dragging and rotating, or a random-placement button, never overlapping or off the board', 'Take turns firing at a cell: hit, miss and sunk markers, with the sunk ship named, and a win when a whole fleet is sunk', 'A computer opponent that hunts and targets: shots on a checkerboard pattern until a hit, then the neighbours along the ship\'s line'], 'A computer captain worth beating: hunt / target with parity, a hard mode that fires at the most likely cell (a probability heatmap of where ships can still fit), never the same cell twice, and its own fleet kept hidden from the page', ['Online play with a friend by link', 'A salvo mode (one shot per ship you still have)']],
      checkers: [['An 8x8 board with 12 pieces each on the dark squares; click (or drag) a piece to see its legal moves highlighted', 'Diagonal moves forward, jumps that capture, multi-jumps in one turn, and captures are forced when one is available', 'A piece that reaches the far row is crowned a king and moves both ways; you win when the opponent has no pieces or no legal moves', 'A computer opponent (minimax with alpha-beta pruning, 3 difficulty depths) or pass-and-play on one device'], 'The move generator: forced captures, multi-jump chains (and picking between them), kings, and a draw rule for endless king shuffles, with unit tests for each, and a minimax search that stays fast in a Web Worker', ['Undo and a move list', 'International (10x10) or Russian rules as a setting']],
      reversi: [['An 8x8 board starting with 4 discs in the centre; legal moves are highlighted for whoever is to play', 'Placing a disc flips every line of opponent discs it outflanks in all 8 directions, with a short flip animation', 'A player with no legal move passes; the game ends when neither can move, and the most discs wins', 'A computer opponent (minimax with alpha-beta and a corner / mobility score, 3 levels) or pass-and-play on one device'], 'Flipping and AI done right: all 8 directions checked from each move, passes and the end of game detected correctly, and an AI that values corners and mobility instead of grabbing the most discs right now', ['A move hint that shows the best square', 'Undo and a game replay']],
      backgammon: [['The board: 24 points, the bar and bear-off trays, 15 checkers each in the standard start', 'Two dice rolled with a click (doubles play four times); legal moves highlighted, and the rules that force you to use both dice (or the larger) when you can', 'Hitting a lone checker sends it to the bar, it must re-enter before anything else moves, and bearing off starts once all 15 are home', 'A computer opponent (picks the move with the best simple evaluation: blots, primes, pip count) or pass-and-play on one device, with the pip count shown'], 'The legal-move generator: every ordering of the two dice, doubles, entering from the bar, bearing off with higher dice, and the must-use-both-dice rule, tested with set-up positions', ['The doubling cube and match play to 5 or 7 points', 'Online play with a friend by link']],
      poker: [['Texas hold\'em for 2-6 seats: blinds, two hole cards each, then the flop, turn and river with a betting round after each', 'Fold, check, call, bet and raise with chip stacks, a minimum raise, and all-ins that make side pots', 'A hand evaluator that ranks the best 5 of 7 cards and splits pots on ties; the showdown shows each hand\'s name', 'Computer players that bet from their hand strength and position, with a play-money bankroll saved on the device'], 'Poker rules people argue about: side pots with several all-ins, the minimum raise, split pots and kickers, checked by unit tests with stacked decks, plus a hand evaluator fast enough for computer players to run odds', ['Online tables with friends (the server deals, so no one sees another hand)', 'A hand history and an odds-to-win meter']],
      uno: [['A 108-card deck (four colours 0-9, Skip, Reverse, Draw Two, Wild and Wild Draw Four), 7 cards each, one card face up to start', 'Play a card that matches the top card\'s colour or number (or a Wild); draw one when you cannot, and play it if it fits', 'Action cards do their thing (skip, reverse, draw two, choose a colour); call "UNO" at one card or draw two as a penalty', '2-4 players with computer opponents that pick a sensible card (keep Wilds for later), and round scoring from the cards left in hands'], 'Turn order and action cards: Reverse with two players, chaining draws if you allow it, reshuffling the discard pile when the draw pile runs out, and the UNO call window, all in one turn state machine with tests', ['House rules toggles (stacking, 7-0 swap, draw until you can play)', 'Online play with friends by link']],
      gofish: [['A 52-card deck, 7 cards each for 2 players (5 each for more), the rest as the pond', 'On your turn ask one opponent for a rank you hold; they hand over every card of that rank, or say "go fish" and you draw', 'Four of a rank make a book that goes face up; you keep asking while you get cards', 'Computer players that remember what everyone has asked for, and a winner with the most books when the cards run out'], 'Hidden hands and memory: each player sees only their own cards, computer players that remember asks (beatable on easy, sharp on hard), and turn rules (asking again after a catch or a lucky draw) that never stall the game', ['A kids mode with pictures and read-aloud asks', 'Online play with friends by link']],
      mastermind: [['The code: 4 pegs from 6 colours (duplicates allowed) picked at random, hidden from the player', 'Guess by picking 4 colours; 10 guesses to crack it', 'Each guess gets black pegs (right colour, right place) and white pegs (right colour, wrong place), counted correctly with duplicate colours', 'A win or reveal screen, a best score (fewest guesses) saved locally, and an easy / hard setting (fewer colours or 5 pegs)'], 'Scoring that is exactly right with repeated colours (count blacks first, then whites from the leftover counts), tested over many cases, and a hint that only suggests codes still consistent with every answer so far', ['A daily code everyone gets', 'Reverse mode: you set the code and the computer solves it (Knuth\'s five-guess method)']],
      pyramid: [['A 28-card pyramid of 7 rows (each card free once both cards below it are gone), with the rest as the stock and a waste pile', 'Click two free cards that add up to 13 to remove them (Jack 11, Queen 12); a King leaves alone', 'Deal from the stock to the waste and pair with its top card, with 1-3 passes through the stock as a setting', 'Clear the pyramid to win; undo, a move counter and a best score saved locally'], 'Which cards are free: the overlap model of the pyramid, pairs with the waste and the stock, a count of passes, and spotting a lost game early, with seeded deals so a deal can be replayed', ['A hint button that shows a pair', 'Numbered and daily deals']],
      mahjong: [['A turtle layout of 144 tiles stacked in layers, drawn with a little depth so you can see what is on top', 'A tile is free when nothing is on top of it and its left or right side is open; click two free matching tiles to remove them (any season or flower tile matches its group)', 'Shuffle when no pairs are left, a hint that shows one free pair, and undo', 'Clear all tiles to win, with a timer and best times per layout saved locally'], 'Layouts that can always be won: deal by playing the layout backwards (place tile pairs only on free spots) instead of shuffling at random, plus the free-tile rule with layers and half-tile offsets, and click targets that are right on stacked tiles', ['More layouts (and a layout file format)', 'A daily layout everyone gets']],
      simon: [['4 coloured pads, each with its own tone (Web Audio oscillators, no sound files needed)', 'The game plays a sequence (lighting each pad with its tone), then you repeat it by clicking, tapping or pressing keys 1-4; each round adds one more step', 'A wrong press ends the game (strict mode) or replays the sequence (normal mode); the sequence speeds up at rounds 5, 9 and 13', 'Your round count, a best score saved locally and an instant restart'], 'Timing and sound: playback scheduled on the Web Audio clock so each light matches its tone, input locked while the sequence plays, the audio unlocked on the first tap on phones, and presses read quickly enough for fast rounds', ['Reverse mode (repeat the sequence backwards)', 'Colour-blind mode with a shape on each pad']],
      riichi: [['A 136-tile set (red fives as an option), a shuffled wall with a dead wall, 13 tiles each and the dora indicator turned over', 'One turn loop: draw, then discard (or declare a win on your own draw); after each discard the others may call pon, kan or ron (chi only from the player on your left), with ron beating pon / kan beating chi', 'Riichi: declare with a closed hand one tile from winning for 1,000 points, then auto-discard until you win, plus furiten so you cannot ron on a tile you threw away', '3 computer players (keep pairs, work toward a ready hand, fold against a riichi), and scoring at the end of every hand with points moved across an east-south game'], 'Winning hands and scoring, with tests: splitting 14 tiles into 4 sets and a pair (plus seven pairs and thirteen orphans), the common yaku (riichi, tanyao, pinfu, yakuhai, honitsu), fu and han turned into points, and call priority when two players want the same discard', ['Online with friends: a 4-seat room where the server deals and each player only receives their own hand', 'A hand review that shows your waits and the most efficient discard each turn']],
      hkmahjong: [['A 144-tile set (136 plus 8 flowers and seasons), a shuffled wall, 13 tiles each, and flowers set aside with a replacement draw from the back of the wall', 'One turn loop: draw, then discard (or declare mahjong on your own draw); after each discard the others may call pung, kong or a win, and chow only from the player on your left, with a win beating pung / kong beating chow', 'Hong Kong scoring in faan: a win needs the table minimum (3 faan is common), counting the common patterns (all chows, all pungs, mixed one suit, pure one suit, dragon and seat / round wind pungs, self-drawn, concealed hand, flowers) and turning faan into points from a table where the discarder pays', '3 computer players (keep pairs, build toward a ready hand, stop feeding a player collecting one suit), and a 4-round game (east, south, west, north winds) with a running points tally'], 'Winning hands and faan, with tests: splitting 14 tiles into 4 sets and a pair (plus the special hands like thirteen orphans), counting faan when patterns overlap without double-counting, the faan minimum and cap, flower faan, who pays how much, and call priority when two players want the same discard', ['A faan breakdown at the end of every hand, so new players learn the patterns', 'House rules settings: the faan minimum, the faan cap and the points table']],
      go: [['A 9x9 board (13x13 and 19x19 as options): click an intersection to place a stone, black first, with the last move marked', 'Captures: a group with no liberties left is removed, suicide is illegal, and the ko rule stops an instant recapture (a hash of earlier positions)', 'Pass, and two passes in a row end the game: mark dead stones, then area scoring (Chinese rules) with 7.5 komi and a clear result', 'A computer opponent from a small Monte Carlo tree search in a Web Worker for 9x9 (or KataGo compiled to WASM for a strong one), plus two players on one device'], 'Go rules done right: group and liberty flood fills after every move, ko (and superko from position hashes), dead-stone marking and area scoring at the end, and a computer player that plays sensible 9x9 moves without freezing the page', ['SGF save / load and a move-by-move game review', 'Handicap stones and a strength setting for the computer']]
    }[classic];
    must.length = 0; must.push(...C[0]); boss = C[1]; classicLoot = C[2];
    if (classic === 'cyoa' && /Choose Own Adventure|Choose Your Own Adventure|Cyoa/i.test(name)) name = 'Choose Your Own Adventure Game';
    if (classic === 'pacman') name = name.replace(/\bPac ?Man\b/i, 'Pac-Man');
    if (classic === 'blackjack' && /\b(card counting|count(ing)? cards|hi-?lo count)\b/.test(lower)) { name = 'Blackjack Card Counting Trainer'; must[3] = 'A Hi-Lo counting trainer: you keep the running count in your head, a "what is the count?" check every few hands, and the true count (running count / decks left) with the bet it suggests'; classicLoot = ['A basic-strategy hint that says the right play for your hand and flags your mistakes', 'A speed drill: flip through a deck and call the count at the end']; }
    if (classic === 'simon' && /^Simon( Says)?( Memory)?$/.test(name)) name = 'Simon Says Memory Game';
    if (classic === 'mastermind' && /^(Mastermind|Code ?Breaker)/i.test(name)) name = 'Mastermind Code-Breaking Game';
    if (classic === 'poker' && /\bhold ?'?em\b/i.test(name)) name = 'Texas Hold\'em Poker';
    if (classic === 'uno' && /\bcrazy (eights|8s)\b/.test(lower)) { name = 'Crazy Eights Card Game'; must[0] = 'A standard 52-card deck, 5 cards each (7 with two players), one card face up to start'; must[1] = 'Play a card that matches the top card\'s suit or rank; draw until you can play (or up to 3 as a setting)'; must[2] = 'Any 8 is wild: play it and choose the next suit; the first player out of cards wins the round'; must[3] = '2-4 players with computer opponents that keep their 8s for later, and round scoring from the cards left in hands (8s count 50, faces 10)'; boss = 'One turn state machine with tests: matching, the chosen suit after an 8, drawing until a play and reshuffling the discard pile when the stock runs out, and computer players that are beatable but not silly'; classicLoot = ['House rules toggles (2s make the next player draw, Queen of spades skips)', 'Online play with friends by link']; }
    if (classic === 'gofish' && /^Go Fish( Card)?( Game)?$/.test(name)) name = 'Go Fish Card Game';
    if (classic === 'riichi') name = humanMulti ? 'Riichi Mahjong with Friends' : 'Riichi Mahjong';
    if (classic === 'hkmahjong') { name = (/\b(hong kong|cantonese)\b/.test(lower) ? 'Hong Kong Mahjong' : 'Chinese Mahjong') + (humanMulti ? ' with Friends' : ''); if (!/\b(hong kong|cantonese)\b/.test(lower)) classicLoot = [classicLoot[0], 'A second rule set: Chinese Official (MCR) with its 81 fan patterns and 8-point minimum']; }
    if (classic === 'mahjong' && /^Mahjongg? (Game|App|Clone)$/.test(name)) { name = 'Mahjong Solitaire'; classicLoot = [classicLoot[0], 'A second mode: 4-player Riichi mahjong against 3 computer players (draw, discard, calls and a yaku scorer)']; }
    if (classic === 'go' && /^Go Board Game$/.test(name)) name = 'Go Game';
    if (classic === 'uno' && /^Uno\b/.test(name)) name = name.replace(/^Uno\b/, 'UNO');
    if (classic === 'uno' && /^UNO Clone$/.test(name)) name = humanMulti && /\bonline\b/.test(lower) ? 'Online UNO Game' : 'UNO Card Game';
    if (classic === 'freecell') name = name.replace(/\bFree ?cell\b/i, 'FreeCell');
    if (classic === 'sudoku' && /^(iOS|Android|iPhone|Mobile|Phone) Sudoku$/.test(name)) name = 'Sudoku';
    // "a game like flappy bird but with a dragon" -> "Flappy Dragon"; "a 2048 clone with cats" -> "Cat 2048"
    const cw = lower.match(/\b(?:with|as|starring|featuring|but with|but as|but you are|where you are|where you play as)\s+(?:an? |the |my |some |cute )?([a-z]+)/);
    const cwo = cw && !/^(ai|friends?|levels?|power|powers|upgrades?|hints?|multiplayer|online|sound|music|colou?rs?|timers?|themes?|ads|leaderboards?|undo|daily|hard|easy|my|a|an|the|no|one|two|three|more|levels|words?|numbers?|clues?)$/.test(cw[1]) ? cw[1].replace(/ies$/, 'y').replace(/(sh|ch|x)es$/, '$1').replace(/([^s])s$/, '$1') : null;
    if (cwo && classic === 'flappy') name = 'Flappy ' + titleCase(cwo);
    else if (cwo && classic === '2048') name = titleCase(cwo) + ' 2048';

    const dom = /^(sudoku|minesweeper|2048|wordle|crossword|wordsearch|cyoa|hangman|memory|solitaire|tictactoe|connectfour|spider|freecell|blackjack|yahtzee|dominoes|rps|battleship|simon|checkers|reversi|backgammon|poker|uno|gofish|mastermind|pyramid|mahjong|riichi|hkmahjong|go)$/.test(classic);
    if (dom && !engine && stack[0] && /^Phaser/.test(stack[0].tech)) {
      stack[0] = classic === 'cyoa' ? { tech: 'Vite + TypeScript + Ink (inkjs)', why: "Write the story in Ink's plain-text format and play it in the browser; a page of text and buttons needs no game engine." } : { tech: 'Vite + TypeScript (a DOM / CSS grid, no game engine)', why: 'A grid of cells is plain HTML: taps, typing and screen readers work for free, so skip Phaser for this one.' };
      for (const re of [/^TypeScript$/, /^Kenney/]) { const i = stack.findIndex(x => re.test(x.tech)); if (i >= 0) stack.splice(i, 1); }
    }
    if (classic === 'crossword') { const li = stack.findIndex(x => /^An LLM API behind/.test(x.tech)); if (li >= 0) stack[li] = { tech: 'An LLM API behind one server function (optional, for draft clues)', why: 'Drafting clues for your word list is the only AI part; the grid itself comes from a plain backtracking fill. Keep the key on the server.' }; }
  }
  // "a multiplayer snake game like slither.io" / "a tetris battle game for two players": the classic loop inside a server-authoritative room
  if (classicMulti) {
    const io = /\b(slither|agar|io game|\.io)\b/.test(lower);
    const M = {
      snake: [['Rooms on a small Node.js server (Colyseus): quick play or join a friend by link, up to 20 snakes per room', 'A server-authoritative tick (20 per second): clients send only their steering input, the server moves every snake, spawns food and decides every collision', io ? 'Smooth slither-style movement: snakes steer toward the mouse or finger, hold to boost by shedding length, and clients interpolate between server snapshots' : 'Everyone on one shared grid moving on the same tick, with a growing tail and food on empty cells', 'Running your head into another snake ends your run and drops your length as food; a live top-10 leaderboard in the room and an instant respawn'], 'Netcode: one authoritative server so nobody can cheat their length, snapshots small enough for 20 snakes at 20 ticks a second (send changes, not the whole world), interpolation that hides lag, and head-on collisions decided the same way for everyone', ['Skins and a name picker', 'Bots that fill empty rooms so there is always someone to play']],
      tetris: [['Two players in a room by invite link (a Colyseus room on Node.js), with a ready check and a 3-2-1 start; or side by side on one keyboard for the very first version', 'Both boards run the full Tetris loop (7-bag, wall kicks, hold, ghost piece) from the same random seed, so both players get the same pieces', 'Garbage lines: clearing 2 / 3 / 4 lines sends 1 / 2 / 4 grey lines with one gap to the opponent, shown first on an incoming-garbage meter that your own clears can cancel', 'Topping out loses the round; first to 2 rounds wins, then a rematch button'], 'Fair play over the network: each player simulates their own board for instant controls while the server checks the moves and relays garbage, attacks that land mid-drop timed the same on both screens, and a disconnect that does not freeze the match', ['Combo, back-to-back and T-spin bonuses that send extra garbage', 'Quick match with a stranger and a simple ranked ladder']],
      pong: [['Two players in a room by invite link (a Colyseus room on Node.js), or two players on one keyboard for the very first version', 'The server runs the ball and the score; each client sends only its paddle position, and the ball is interpolated between server snapshots', 'A point when the ball gets past a paddle, a serve after each point, first to 11 wins, and the ball speeds up a little after every hit', 'A rematch button and a clean "your friend left" screen'], 'Lag you cannot hide: the ball is shared, so predict it on the client, correct gently when the server disagrees, and make hits feel fair for the player with the worse connection', ['Power-ups (bigger paddle, multi-ball)', 'Quick match with a stranger']],
      flappy: [['Up to 8 players in a room by invite link (a Colyseus room on Node.js), with a ready check and a 3-2-1 start', 'Everyone flies the same pipes from one shared seed; each client simulates its own bird and sends its position a few times a second, and the other birds show as see-through ghosts', 'Last bird flying wins the round (or the best score once everyone has crashed), with a live ranking on screen', 'The server checks each reported score against the seed and the elapsed time (no impossible runs), with a rematch and a reconnect window'], 'Fair races over the network: the same pipes for everyone from a shared seed and a fixed timestep, smooth ghost birds from interpolated snapshots, a synced start, and catching faked scores without running every bird on the server', ['Battle mode: passing a pipe sends a gust at the bird in the lead', 'A daily seed with a leaderboard']],
      pacman: [['2-4 players in a room by invite link (a Colyseus room on Node.js): co-op Pac-Men sharing one maze, or one Pac-Man against friends playing the ghosts', 'A server-authoritative tick on the tile grid: clients send only their direction, and the server moves everyone, eats dots and decides every collision', 'The classic rules on the server: dots, power pellets that turn ghosts blue, eaten ghosts returning to the pen, lives and the next level', 'Client-side prediction for your own character with corrections from the server, plus a reconnect window and a rematch'], 'Grid movement over the network: turns queued at the right tile under 50-150 ms of lag, predicting your own movement while the server stays the judge, and computer ghosts with the original chase / scatter targeting for empty seats', ['A maze editor with shareable maze codes', 'Quick match with a stranger']],
      sudoku: [['A race on the same puzzle: friends join a room by invite link (a Colyseus room on Node.js), and the server picks one puzzle with a unique solution for everyone', 'Each player solves on their own board; the server holds the solution and checks each entry, so the answer never reaches the page', 'Live progress bars for every player (cells filled, mistakes) and the finishing order with times', 'A co-op mode on one shared board as a second option, plus a rematch and a reconnect window that restores your board'], 'Racing fairly: the solution stays on the server (check entries there, not in the page), one shared puzzle per room at the chosen difficulty, a synced 3-2-1 start, and players who drop and rejoin keeping their board', ['A daily race puzzle with a leaderboard', 'Mistake penalties (+30 seconds) as a room setting']],
      solitaire: [['A race on the same deal: friends join a room by invite link (a Colyseus room on Node.js), and the server shuffles one deal from a seed for everyone', 'Each player plays the full Klondike rules on their own table (drag-and-drop runs, legal-move checks, undo)', 'Live progress for each player (cards on the foundations) and the finishing order with times; the server replays each move list to confirm a win', 'A rematch on a new deal, a reconnect window that restores your table, and solo play while you wait'], 'One fair deal for everyone: a seeded shuffle picked by the server (with a solver check that it can be won), confirming wins by replaying the moves on the server instead of trusting the page, and a synced start', ['Spider and FreeCell races in the same room', 'A daily deal with a leaderboard']],
      tictactoe: [['Two players in a room by invite link (a Colyseus room on Node.js), or pass-and-play on one device for the very first version', 'The server holds the board and whose turn it is; a client sends only its move and the server checks it (the cell is empty and it is that player\'s turn) before both screens update', 'The win check over the 8 lines runs on the server, which announces the winning line or a draw to both players, plus an optional 30-second turn timer', 'A rematch button that swaps who goes first, and a clean "your friend left" screen with a short window to reconnect'], 'Turns over the network: the server is the only judge of the board and the turn, a refresh or dropped connection rejoins the same game instead of ending it, and two quick clicks never play two moves', ['Spectators by link', 'Ultimate tic tac toe for two players']],
      connectfour: [['Two players in a room by invite link (a Colyseus room on Node.js), or pass-and-play on one device for the very first version', 'The server holds the board and whose turn it is; a client sends only its move and the server checks it (the column is not full and it is that player\'s turn) before both screens update', 'The server drops the disc, checks four in a row in every direction and sends the result, with the falling disc animated on both screens and an optional turn timer', 'A rematch button that swaps who goes first, and a clean "your friend left" screen with a short window to reconnect'], 'Turns over the network: the server is the only judge of the board and the turn, a refresh or dropped connection rejoins the same game instead of ending it, and two quick clicks never play two moves', ['Quick match with a stranger', 'A ranked ladder with Elo']],
      battleship: [['Two players in a room by invite link (a Colyseus room on Node.js), each placing a fleet of 5 ships with a ready check before the first shot', 'The server holds both fleets: a client sends only the cell it fires at and only ever learns hit, miss or sunk, so nobody can read the other fleet from the page', 'The server checks the turn and that a cell was not fired at before, updates both boards and announces the win when a fleet is sunk', 'A reconnect window if someone drops, and a rematch that re-opens placement'], 'Hidden information online: keeping each fleet on the server only, validating every shot and turn there, and handling a player who disconnects mid-game without the other waiting forever', ['A computer opponent for practice while you wait', 'A salvo mode (one shot per ship you still have)']],
      yahtzee: [['Up to 4 players in a room by invite link (a Colyseus room on Node.js), or pass-and-play on one device for the very first version', 'The server rolls the dice (nobody can fake a roll) and tracks holds, rolls left and whose turn it is; every player watches the dice live', 'Each player\'s 13-box scorecard with previews for the open boxes, the upper bonus and Yahtzee bonuses, scored on the server', 'A final scoreboard after 13 rounds, a reconnect window and a rematch'], 'Fair dice and turns online: server-side rolls, holds that only the current player can change, a turn timer for players who wander off, and scoring rules (straights with repeats, joker rules) tested before they reach the room', ['Emoji reactions to big rolls', 'A solo mode that suggests which dice to keep']],
      poker: [['2-6 players at a table by invite link (a Colyseus room on Node.js), with seats, a ready check and play-money chip stacks', 'The server shuffles and deals: each client only ever receives its own two hole cards, and the board cards as they are turned', 'The server runs the betting (blinds, fold / check / call / raise, minimum raises, all-ins and side pots) and the turn timer, and evaluates hands at the showdown', 'A reconnect window that keeps your seat (folding you after the timer), sitting out, and a rematch'], 'Hidden cards online: dealing only on the server, never sending another player\'s cards before the showdown, side pots with several all-ins, and a turn timer so one slow player cannot stall the table', ['Spectators by link (who see no hole cards)', 'A hand history at the end of the night']],
      minesweeper: [['A race on the same board: friends join a room by invite link (a Colyseus room on Node.js), and the server lays out one mine field from a seed for everyone', 'Each player clears their own copy; the server keeps the mine positions and answers every reveal (flood fill included), so nobody can read the mines from the page', 'Live progress for every player (percent cleared, still alive) and the finishing order with times; a mine knocks you out or adds a time penalty (a room setting)', 'A rematch on a new board and a reconnect window that restores your board'], 'A fair race: the mines live only on the server, the same safe first click for everyone, a synced 3-2-1 start, and reveals answered fast enough that the round trip never feels like lag', ['A co-op mode on one huge shared board', 'A daily race board with a leaderboard']],
      '2048': [['A race on the same tiles: friends join a room by invite link (a Colyseus room on Node.js), and the server picks one seed so every player gets the same new tiles in the same order', 'Each player slides on their own 4x4 board (arrow keys or swipes) with the normal merge rules', 'A 3-minute round (or first to the 2048 tile) with every player\'s score and biggest tile live on screen', 'The server replays each move list from the seed to confirm the score, then a rematch'], 'Same tiles for everyone and no faked scores: a seeded spawner that depends only on the move count, server replays of the moves (one merge module shared by client and server), and a synced start and end', ['Battle mode: a big merge drops a blocker tile on your opponent', 'A daily seed with a leaderboard']],
      wordle: [['Head-to-head on the same word: players join a room by invite link (a Colyseus room on Node.js), and the server picks the word', 'The server keeps the word and colours each guess (green / yellow / grey, repeated letters handled), so the answer never reaches the page; only real words are accepted', 'You see your opponent\'s colour rows (not their letters) live; fewest guesses wins, with time as the tie-break', 'Best of 5 rounds, a rematch and a reconnect window that restores your guesses'], 'Keeping the word secret: guesses checked on the server, opponents\' rows sent as colours only, a synced start, and answer lists fair for both players', ['A battle royale mode for up to 20 players', 'A daily duel against a friend\'s result']],
      riichi: [['A 4-seat room by invite link (a Colyseus room on Node.js), with computer players filling empty seats', 'The server builds the wall and deals: each client only ever receives its own hand, and sees other players\' discards and calls', 'The server runs every turn and the call window after each discard (ron beats pon / kan beats chi, a short timer), riichi and furiten, and scores each hand', 'A reconnect window where a computer plays for you until you are back, and a final ranking after an east-south game'], 'Riichi rules on the server with tests: winning-hand splits, yaku, fu and han scoring, and call priority when two players want the same discard, plus hidden hands that never leave the server and a call timer so nobody stalls the table', ['Spectators by link (who see no hands)', 'A hand history to review after the game']],
      hkmahjong: [['A 4-seat room by invite link (a Colyseus room on Node.js), with computer players filling empty seats', 'The server builds the wall and deals: each client only ever receives its own hand, and sees other players\' discards, calls and flowers', 'The server runs every turn and the call window after each discard (a win beats pung / kong, which beat chow, with a short timer), flower replacements, and scores each hand in faan with the table minimum', 'A reconnect window where a computer plays for you until you are back, and a points tally after a 4-round game'], 'Hong Kong rules on the server with tests: winning-hand splits, faan counting and the minimum, who pays how much, and call priority when two players want the same discard, plus hidden hands that never leave the server and a call timer so nobody stalls the table', ['Spectators by link (who see no hands)', 'A hand history with the faan breakdown to review after the game']],
      rps: [['Two players in a room by invite link (a Colyseus room on Node.js)', 'Both throws go to the server and are revealed to both players at the same moment, so nobody can wait and react', 'A best-of-3 or best-of-5 match with a countdown per round and a rematch button', 'A reconnect window, and a computer opponent while you wait for a friend'], 'Simultaneous reveal: the server holds the first throw until the second arrives (or the round timer runs out), never sends a throw early, and handles a player who leaves mid-match', ['Rock paper scissors lizard Spock', 'A weekly leaderboard of match wins']]
    }[classic];
    // turn-based classics without their own room: keep the solo loop, add pass-and-play and a room where the server checks every move
    if (M) { must.length = 0; must.push(...M[0]); boss = M[1]; classicLoot = M[2]; }
    else {
      const hidden = /^(dominoes|poker|uno|gofish|blackjack)$/.test(classic), secret = /^(hangman|mastermind)$/.test(classic);
      must.push('Play with friends: pass-and-play on one device first, then a room by invite link (a Colyseus room on Node.js) where the server holds the game state, checks every move and turn' + (hidden ? ', and deals so each player only receives their own hand' : secret ? ', and keeps the secret ' + (classic === 'hangman' ? 'word' : 'code') + ' so it never reaches the guesser\'s page' : '') + ', with a reconnect window and a rematch');
      boss += '; plus turns over the network: the server is the only judge of the rules' + (hidden ? ' and the only one who knows every hand' : secret ? ' and the only one who knows the secret' : '') + ', and a dropped player can rejoin the same game';
      classicLoot = [classicLoot[0], 'Quick match with a stranger'];
    }
    if (M && /^(sudoku|solitaire|minesweeper|2048)$/.test(classic) && /^(Sudoku|Solitaire|Minesweeper|2048)( Game)?$/.test(name)) name = name.replace(/ Game$/, '') + ' Race with Friends';
    if (M && classic === 'wordle' && /^Wordle( Game| Clone)?$/.test(name)) name = 'Wordle Duel with Friends';
    if (!engine && !stack.some(x => /Colyseus/.test(x.tech))) stack.splice(1, 0, { tech: 'Colyseus (Node.js game rooms, server-authoritative state)', why: 'Rooms, matchmaking and state sync over WebSockets, so you write the game rules once on the server instead of hand-rolling netcode.' }, { tech: 'Fly.io or Railway (the room server)', why: 'A small always-on Node.js server close to your players; the game page itself stays on itch.io or Netlify.' });
  }
  // "a chess puzzle trainer" / "a lichess puzzle app": puzzles from the free Lichess database, checked with chess.js, rated like Lichess
  const chessPuzzle = keys[0] === 'game' && !engine && /\b(chess|lichess)\b/.test(lower) && /\b(puzzles?|tactics?|mate in (one|two|1|2|\d))\b/.test(lower) && !/\b(bots?|discord|twitch|multiplayer|online|with friends)\b/.test(lower);
  if (chessPuzzle) {
    name = 'Chess Puzzle Trainer';
    stack.length = 0;
    [['Vite + TypeScript + chessground (or react-chessboard)', 'A ready-made board with drag-and-drop and move highlights, so you build the trainer, not a chess UI; no game engine needed.'], ['chess.js', 'Knows every rule (castling, en passant, promotion, checkmate), so legal moves and mate checks come for free.'], ['The Lichess puzzle database (CC0 CSV: FEN, solution moves, rating, themes), split into small JSON files by rating', 'Millions of free, tagged puzzles; ship a few thousand per rating band so the page loads fast and works offline.'], ['localStorage', 'Your rating, streak and puzzle history stay on the device with no account.'], ['Netlify', 'Free static hosting; there is no server.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('Load a puzzle (FEN + solution moves), play the opponent\'s first move from the data, then you find the best reply on the board', 'Only the solution counts (any move that mates is accepted); the computer plays the forced replies in longer puzzles, and a wrong move shows the right line', 'A puzzle rating that goes up or down after each puzzle (Elo or Glicko-style) and picks the next puzzle near your rating', 'Theme filters (fork, pin, mate in 2, endgame), a daily puzzle, and your streak and history saved locally');
    boss = 'Puzzle data and checking: a huge CSV cut into small files by rating band, remembering the first move in each line is the opponent\'s, accepting alternative mates instead of rejecting a correct answer, and a rating update that settles quickly without wild swings';
    classicLoot = ['A timed rush mode: as many puzzles as you can in 3 minutes', 'Turn your own blunders into puzzles: import your games and scan them with Stockfish in a Web Worker'];
    if (keys[1] === 'mobile') {
      stack.length = 0;
      [['Expo (React Native) + TypeScript', 'One codebase for iPhone and Android, tested on your own phone with Expo Go from day one.'], ['A React Native board (react-native-chessboard, or an 8x8 grid of Pressable squares) + chess.js', 'Tap-tap or drag moves with legal-move checks and mate detection from chess.js; no game engine needed.'], ['The Lichess puzzle database (CC0) cut into small JSON files by rating band and bundled with the app', 'A few thousand puzzles per band ship inside the app, so it works offline with no server.'], ['AsyncStorage', 'Your rating, streak and puzzle history stay on the phone with no account.'], ['EAS Build + TestFlight / Google Play internal testing', 'Builds the store apps in the cloud and gets it onto friends\' phones before the store review.']].forEach(([tech, why]) => stack.push({ tech, why }));
      must.push('Phone-first controls: tap-tap or drag moves with big squares, haptics for right and wrong moves, and the current puzzle saved when the app goes to the background');
      boss = boss.replace('a huge CSV cut into small files by rating band', 'a huge CSV cut into small bundled files by rating band (keep the app download small)');
    }
  }
  // "a flappy bird clone with ai that learns to play": the game, a headless simulation, and a tiny neural network trained by neuroevolution (or RL), no LLM
  const learner = keys[0] === 'game' && learnerGame(' ' + lower + ' ');
  if (learner) {
    const rl = /\b(reinforcement learning|q[- ]learning|deep q|dqn|ppo)\b/.test(lower);
    const car = /\b(cars?|racing|racer|race|drive|driving|kart)\b/.test(lower);
    const sees = { flappy: 'bird height, vertical speed, distance to the next pipe and the gap position', snake: 'danger straight / left / right, the direction of the food and the current heading', tetris: 'board features after each possible placement (holes, height, bumpiness, lines cleared)', pong: 'ball position and velocity and the paddle position', breakout: 'ball position and velocity and the paddle position', pacman: 'walls, dots and ghost distances in each direction', '2048': 'the 16 tile values (as log2)' }[classic] || (car ? 'ray-cast distances to the track edges and the current speed' : 'a few numbers about the player and the nearest obstacles');
    const play = classic ? must.slice(0, 2) : must.slice(0, 2).filter(m => !/agent|tool/i.test(m));
    must.length = 0;
    must.push(...play, 'A headless simulation of the same game code: step(action) on a fixed timestep with no rendering, returning what the AI sees (' + sees + ') and the score', rl ? 'A reinforcement-learning trainer (a small DQN in TensorFlow.js): a reward for staying alive and scoring, epsilon-greedy exploration and a replay buffer' : 'A neuroevolution trainer: a population of 50-200 tiny neural networks (a few inputs, one small hidden layer, one output per action), fitness = score, the best kept and mutated every generation', 'Training in a Web Worker far faster than real time, with a live chart of best and average score per ' + (rl ? 'episode' : 'generation'), 'Watch mode: the best network so far plays on screen, and the trained brain saves and loads as JSON');
    boss = 'Training that actually learns: inputs that tell the network what matters (' + sees + '), a ' + (rl ? 'reward' : 'fitness') + ' that pays for real progress rather than tricks (hovering in place, circling forever), ' + (rl ? 'exploration that does not collapse early' : 'mutation that does not stall the population') + ', and a headless simulation that behaves exactly like the visible game (same fixed timestep and seeded randomness)';
    classicLoot = ['Human vs AI mode: race the trained network on the same seed', 'A network viewer that shows the inputs, the weights and which action fires'];
    for (const re of [/^An LLM API behind/, /^A vision-capable model/, /^OpenAI/]) { const k = stack.findIndex(x => re.test(x.tech)); if (k >= 0) stack.splice(k, 1); }
    stack.splice(1, 0, rl ? { tech: 'TensorFlow.js (a small DQN, trained in a Web Worker)', why: 'Runs in the browser with no server or API key; a few dense layers are enough for a game with a handful of inputs.' } : { tech: 'A tiny neural network in plain TypeScript (or neataptic), trained in a Web Worker', why: 'A few inputs, one hidden layer and a mutate() function is about 100 lines: no LLM, no API key, no server cost, and you can see every weight.' });
    const base = name.replace(/ (Clone|Game|With AI|AI)$/i, '').replace(/ (Clone|Game)$/i, '');
    name = (car && (!classic || /\b(Learns?|Cars?|Drive|Driving)\b/.test(base)) ? 'Self-Driving Car' : base && !/^(AI|Game)$/i.test(base) && !/\bLearns?\b/.test(base) ? base : 'Game') + ' AI';
  }  if (vnGame) {
    if (/ Visual$/.test(name)) name += ' Novel';
    if (/^(?:(?:Renpy|Ren'py|Godot|Unity|Phaser|Unreal|Cozy|Cosy|Simple|Short|Small|Little|Browser|Web) )?Visual Novel$/.test(name)) { const va = lower.match(/\bvisual novel (?:about|where|with|set in|in)\s+(?:an? |the |my |your |you )?([a-z]+)(?: ([a-z]+))?/); if (va && !/^(are|is|be|play|can|have|meet)$/.test(va[1])) name = titleCase(va[1] + (va[2] && !/^(who|that|which|where|and|in|with|on|at|to|for|of|is|are|solving|solves|trying)$/.test(va[2]) ? ' ' + va[2] : '')) + ' Visual Novel'; }
    if (!/\b(ren'?py|renpy)\b/.test(lower) && !stack.some(x => /\bInk\b/.test(x.tech))) stack.splice(1, 0, { tech: 'Ink + inkjs (branching script)', why: "Write scenes, dialogue and choices in Ink's plain-text format and play them in the browser; writers never touch the game code. (Ren'Py is the all-in-one alternative.)" });
    if (/\b(ren'?py)\b/.test(lower)) { stack.length = 0; [["Ren'Py 8 (.rpy scripts, Python for game logic)", 'The standard visual novel engine: dialogue, choices, saves, rollback and menus are built in, and AI tools know its script language well.'], ['Itch.io (Ren\'Py web, Windows, Mac and Android builds)', 'Ren\'Py builds every platform from one project; itch.io hosts them free.'], ['Git', 'Commit after every working scene so you can roll back a broken branch.']].forEach(([tech, why]) => stack.push({ tech, why })); }
    must.length = 0;
    const scary = /\b(horror|scary|creepy|psychological|thriller)\b/.test(lower);
    must.push((/\b(ren'?py)\b/.test(lower) ? 'Ren\'Py script files (.rpy)' : 'A script file (Ink, or Ren\'Py)') + ' holding every scene, line and choice, kept out of the game code', 'A dialogue box with the speaker\'s name and portrait over a background, click or space to advance, and a log of past lines', 'Choices that branch the story and set flags (trust, clues found' + (scary ? ', sanity' : '') + ') that later scenes check, leading to at least 2 endings', scary ? 'Atmosphere cues in the script: music and sound changes, screen effects and timed reveals for the scary beats' : 'Save / load slots and an auto-save at every choice');
    boss = 'Keeping the branches under control: flags and endings you can actually test (a debug menu that jumps to any scene and sets flags), choices that matter without the story exploding into too many paths' + (scary ? ', and dread built from pacing and sound rather than one jump scare after another' : ', and saves that still load after you edit the script');
  }
  // "a typing test website": a timed test with live letter feedback and WPM + accuracy, no accounts
  const typeTest = /^(web|mobile)$/.test(keys[0]) && !secondary && !/\b(tutor|lessons?|trainer|teacher|course|school|class|learn\w*|teach\w*|touch typing)\b/.test(lower) && /\btyping (tests?|speed|races?)\b|\bwpm\b|\bwords per minute\b|\bmonkeytype\b|\btyperacer\b/.test(lower);
  if (typeTest) {
    name = /\bspeed\b/.test(lower) ? 'Typing Speed Test' : /\b(races?|typeracer)\b/.test(lower) ? 'Typing Race' : 'Typing Test';
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    if (si >= 0) stack[si] = { tech: 'localStorage for best scores (Supabase later for a leaderboard)', why: 'Start a test in one click; nobody needs an account to see their WPM.' };
    must.length = 0;
    must.push('A test screen with a random line from a word list (or a quote), 15 / 30 / 60-second modes and a restart key', 'Live feedback: each character turns green or red as you type, with a caret and backspace to fix mistakes', 'A results screen with WPM, raw WPM, accuracy and a WPM-over-time chart', 'Personal best per mode saved on the device; no sign-up');
    boss = 'Fair, responsive input: keydown handling with no missed or doubled letters, a WPM formula (correct characters / 5 per minute) that matches typing sites, and mobile / IME keyboards that do not send normal key events';
  }
  // "a game where you clean dirty dishes" -> "Dish Washing Game", not "Dirty Dishes Cleaner"
  if (keys[0] === 'game' && / Cleaner$/.test(name)) {
    const cw = lower.match(/\b(?:where|in which) (?:you|players?) (?:clean|cleans|wash|washes|scrub|scrubs)\s+(?:up )?(?:the |a |an |some |your )?(?:(?:dirty|old|messy|filthy|greasy|muddy|dusty)\s+)?([a-z]+)/);
    if (cw) name = titleCase(cw[1].replace(/(sh|ch|x)es$/, '$1').replace(/ies$/, 'y').replace(/([^s])s$/, '$1')) + (/^(dish|plate|car|window|dog|cat|pet|truck|boat|clothe|laundry)/.test(cw[1]) ? ' Washing Game' : ' Cleaning Game');
  }
  // "a twitch bot that announces when i go live": EventSub stream.online -> one chat message, not a generic bot
  const goLiveChat = keys[0] === 'bot' && /\btwitch\b/.test(lower) && !/\b(discord|slack|telegram|guilded|youtube|kick|tweets?|tweeting|twitter|x|bluesky|instagram|email\w*|texts?|sms)\b/.test(lower) && /\b(go|goes|going|went|is|am) live\b|\bstart(s|ing)? (streaming|a stream|my stream)\b|\bstream starts?\b/.test(lower);
  if (goLiveChat) {
    name = 'Go Live Announcer';
    stack[0] = { tech: 'Node.js + Twurple (@twurple/chat + @twurple/eventsub-ws)', why: 'One TypeScript-friendly library for Twitch chat and EventSub over a WebSocket, so the bot needs no public URL.' };
    if (!stack.some(x => /EventSub/.test(x.tech))) stack.splice(1, 0, { tech: 'Twitch EventSub stream.online (WebSocket transport) + Helix Get Channel Information', why: 'Twitch tells the bot the moment you go live; Get Channel Information adds the title and game to the message.' });
    must.length = 0;
    must.push('A one-time Twitch login for the bot account and your channel (OAuth with chat scopes), with tokens refreshed automatically', 'An EventSub stream.online subscription for your channel over a WebSocket', 'A go-live chat message with the stream title and game, editable with !golive set <text> by mods', 'One announcement per stream: no repeats when the bot reconnects or Twitch resends the event');
    boss = 'EventSub over a WebSocket done right: user tokens that expire and need refreshing, session_reconnect messages and dropped connections without missing or repeating the go-live event, and chat rate limits';
  }
  // "a discord bot that posts my youtube uploads" / "... when i go live on youtube": the channel RSS feed (+ WebSub) and videos.list, not a generic bot
  const ytBot = keys[0] === 'bot' && !secondary && /\b(discord|slack|telegram|guilded)\b/.test(lower) && /\b(youtube|youtubers?)\b/.test(lower) && !/\btwitch\b/.test(lower) && /\b(uploads?|uploaded|new videos?|videos?|shorts|go live|goes live|going live|is live|live streams?|livestreams?|streams?)\b/.test(lower) && /\b(posts?|posting|alerts?|notif\w*|announces?|tells?|pings?|shares?|when)\b/.test(lower) && !/\b(summar\w*|transcri\w*|download\w*|music|play\w*|comments?|analytics|subscribers? count)\b/.test(lower);
  if (ytBot) {
    const live = /\b(go live|goes live|going live|is live|live streams?|livestreams?|streams?|streaming)\b/.test(lower);
    name = live ? 'YouTube Live Alerts' : 'YouTube Upload Alerts';
    const pf = /\bdiscord\b/.test(lower) ? ['Node.js + discord.js', 'Best docs and examples for Discord bots; easy for AI tools to write.'] : /\btelegram\b/.test(lower) ? ['Node.js + grammY (Telegram)', 'Modern, well-documented Telegram bot framework; easy for AI tools to write.'] : /\bslack\b/.test(lower) ? ['Node.js + Slack Bolt', "Slack's official bot framework, with slash commands and events built in."] : null;
    if (pf) stack[0] = { tech: pf[0], why: pf[1] };
    stack.splice(1, 0, { tech: "Each channel's RSS feed (youtube.com/feeds/videos.xml?channel_id=...), optionally pushed via WebSub", why: 'Lists the newest videos for free, no API quota; WebSub (PubSubHubbub) pushes new uploads within seconds once it works.' }, { tech: 'YouTube Data API v3 (channels.list for @handles' + (live ? ', videos.list for liveStreamingDetails' : '') + ')', why: live ? 'videos.list costs 1 quota unit per 50 videos, so checking which feed videos are live stays inside the free 10,000 units a day; avoid search.list (100 units a call).' : 'Turns an @handle or channel URL into the channel ID the feed needs; one cheap call per /follow.' });
    must.length = 0;
    must.push('/follow <@handle or channel URL>, resolved to a channel ID and stored per ' + (/\bdiscord\b/.test(lower) ? 'server' : /\bslack\b/.test(lower) ? 'workspace' : 'chat') + ' in SQLite, plus /unfollow and /list', "Check each followed channel's RSS feed every 5 minutes (or subscribe with WebSub for instant pushes)", live ? 'When a feed video is live (videos.list liveBroadcastContent = live), post the stream title, thumbnail and link' + (/\bdiscord\b/.test(lower) ? ', with an optional role ping' : '') : 'Post each new upload with its title, thumbnail and link' + (/\bdiscord\b/.test(lower) ? ', with an optional role ping' : ''), 'One post per video: seen video IDs stored, so restarts and edited titles never repost');
    boss = 'Feeds and quota: RSS feeds that lag a few minutes or briefly drop videos, WebSub subscriptions that expire every few days and must be renewed, ' + (live ? 'scheduled streams and premieres that show up before they are live' : 'Shorts and premieres in the same feed') + ', and the 10,000-unit daily Data API quota';
  }
  // "a kick bot that announces when i go live" / "a discord bot that posts when i go live on kick": Kick's public API + livestream.status.updated webhooks
  const goLiveRe = /\b(go|goes|going|went|is|am|are) live\b|\bstart(s|ing)? (streaming|a stream|my stream)\b|\bstream starts?\b|\blive (alerts?|notifications?|announcements?)\b/;
  const kickLive = keys[0] === 'bot' && !secondary && /\bkick\b/.test(lower) && !/\b(twitch|youtube)\b/.test(lower) && goLiveRe.test(lower);
  if (kickLive) {
    const toChat = /\b(discord|slack|telegram|guilded)\b/.test(lower);
    const pf = /\bdiscord\b/.test(lower) ? ['Node.js + discord.js', 'Best docs and examples for Discord bots; easy for AI tools to write.'] : /\btelegram\b/.test(lower) ? ['Node.js + grammY (Telegram)', 'Modern, well-documented Telegram bot framework; easy for AI tools to write.'] : /\bslack\b/.test(lower) ? ['Node.js + Slack Bolt', "Slack's official bot framework, with slash commands and events built in."] : ['Node.js + Express (a small webhook receiver)', 'Kick pushes events to an HTTPS URL, so the bot is a tiny web server; easy for AI tools to write.'];
    name = toChat ? 'Kick Live Alerts' : 'Kick Go Live Announcer';
    stack[0] = { tech: pf[0], why: pf[1] };
    stack.splice(1, 0, { tech: 'Kick public API (an app from kick.com developer settings, OAuth 2.1 with PKCE' + (toChat ? '' : ', chat:write + events:subscribe scopes') + ')', why: toChat ? 'Looks up each channel and its livestream (title, category, thumbnail) with an app token that stays on the server.' : 'Lets the bot post in your chat (POST /public/v1/chat) and subscribe to your channel\'s events.' }, { tech: 'Kick webhooks: livestream.status.updated', why: 'Kick POSTs to your URL the moment a channel goes live or offline; verify each one with the Kick-Event-Signature header and Kick\'s public key.' });
    must.length = 0;
    if (toChat) must.push('/follow <kick channel> (checked against the Kick API), stored per ' + (/\bdiscord\b/.test(lower) ? 'server' : /\bslack\b/.test(lower) ? 'workspace' : 'chat') + ' in SQLite, plus /unfollow and /list', 'A livestream.status.updated webhook subscription for each followed channel (or a once-a-minute poll of the Kick livestreams API to start)', 'A go-live post with the stream title, category, thumbnail and link' + (/\bdiscord\b/.test(lower) ? ', with an optional role ping' : ''), 'One post per stream: de-duplicate on the Kick-Event-Message-Id so retries and restarts never repeat it');
    else must.push('A one-time Kick login for your channel (OAuth 2.1 with PKCE), with tokens refreshed automatically', 'A livestream.status.updated webhook subscription for your channel, received on a public HTTPS URL', 'When is_live turns true: a go-live chat message with the stream title, editable by you', 'One announcement per stream: de-duplicate on the Kick-Event-Message-Id so retries and restarts never repeat it');
    boss = 'Webhooks done right: verifying Kick\'s signatures, de-duplicating retried events by message id, a public HTTPS URL while you test locally (a tunnel), and OAuth tokens that expire';
  }
  // "a twitch bot that does shoutouts when someone raids": EventSub channel.raid -> a chat thank-you + Twitch's own shoutout
  const raidBot = keys[0] === 'bot' && !secondary && /\btwitch\b/.test(lower) && !/\b(discord|slack|telegram|kick|youtube)\b/.test(lower) && (/\b(shout ?outs?|!so)\b/.test(lower) || (/\b(raids?|raided|raiders?|raiding)\b/.test(lower) && /\b(thanks?|thanking|welcomes?|welcoming|greets?|greeting|announces?|alerts?)\b/.test(lower)));
  if (raidBot) {
    const raid = /\b(raids?|raided|raiders?|raiding)\b/.test(lower);
    name = raid ? 'Raid Shoutout Bot' : 'Shoutout Bot';
    stack[0] = { tech: 'Node.js + Twurple (@twurple/chat + @twurple/eventsub-ws)', why: 'One TypeScript-friendly library for Twitch chat and EventSub over a WebSocket, so the bot needs no public URL.' };
    stack.splice(1, 0, { tech: (raid ? 'Twitch EventSub channel.raid (WebSocket) + ' : '') + 'Helix Get Channel Information + Send a Shoutout', why: (raid ? 'EventSub tells the bot who raided and with how many viewers; ' : '') + 'Get Channel Information adds the streamer\'s last game, and Send a Shoutout triggers Twitch\'s own shoutout card.' });
    must.length = 0;
    must.push('A one-time Twitch login for the bot account and your channel (OAuth with chat and moderator:manage:shoutouts scopes), tokens refreshed automatically', raid ? 'An EventSub channel.raid subscription for raids into your channel, over a WebSocket' : '!so <user> for mods (checked with Get Users), with the streamer\'s last game from Get Channel Information', raid ? 'On a raid: a chat thank-you with the raider\'s name, viewer count, last game and link, plus Twitch\'s official shoutout' : 'A chat message with their name, last game and link, plus Twitch\'s official shoutout card', raid ? '!so <user> for mods to shout out anyone by hand, and a minimum raid size setting' : 'An editable shoutout message template and an auto-shoutout list of streamer friends when they first chat');
    boss = 'Shoutout limits: Twitch allows one official shoutout every 2 minutes and the same streamer once an hour, so queue shoutouts that arrive close together and still send the chat message while the official one cools down; plus WebSocket reconnects and expiring tokens';
  }
  // "a bot that tweets when i go live on twitch": EventSub stream.online -> one post on X (or Bluesky)
  const liveTweet = keys[0] === 'bot' && /\btwitch\b/.test(lower) && goLiveRe.test(lower) && /\b(tweets?|tweeting|twitter|x|bluesky|skeets?)\b/.test(lower) && !/\b(discord|slack|telegram|youtube|kick)\b/.test(lower);
  if (liveTweet) {
    const bsky = /\b(bluesky|skeets?)\b/.test(lower) && !/\b(tweets?|tweeting|twitter|x)\b/.test(lower);
    name = bsky ? 'Bluesky Go Live Poster' : 'Go Live Tweeter';
    stack[0] = { tech: 'Node.js + Twurple (@twurple/eventsub-ws + @twurple/api)', why: 'EventSub over a WebSocket tells the bot the moment you go live, with no public URL needed.' };
    stack.splice(1, 0, bsky ? { tech: '@atproto/api (Bluesky, with an app password)', why: 'Free, simple posting from your account; add a link card with the stream title and thumbnail.' } : { tech: 'X API v2 (POST /2/tweets with an OAuth 2.0 user token: tweet.write + offline.access)', why: 'Posts from your own account; check the current X API pricing and posting limits before you build.' });
    must.length = 0;
    must.push('One-time logins: Twitch (to subscribe to your channel) and ' + (bsky ? 'Bluesky (an app password)' : 'X (OAuth 2.0 with PKCE)') + ', with tokens stored safely and refreshed automatically', 'An EventSub stream.online subscription for your channel over a WebSocket', 'A post built from a template with the stream title, game and link (' + (bsky ? '300' : '280') + ' characters max), with a dry-run mode that only prints it', 'One post per stream: no repeats when the bot restarts or Twitch resends the event');
    boss = 'Two APIs at once: Twitch and ' + (bsky ? 'Bluesky' : 'X') + ' tokens that expire or get revoked, EventSub reconnects without missing or repeating the go-live, and ' + (bsky ? 'Bluesky rate limits' : 'X rate limits, posting costs and its rejection of duplicate tweets');
  }
  // "a website that tracks youtube subscriber counts": channels.list statistics + a daily snapshot to chart growth
  const ytSubs = /^(web|data|mobile)$/.test(keys[0]) && !secondary && /\byoutube\b/.test(lower) && /\b(subscribers?|subs)\b/.test(lower) && /\b(track\w*|counts?|counters?|growth|history|charts?|graphs?|dashboards?|compar\w*|stats)\b/.test(lower) && !/\b(bots?|discord|slack|telegram|overlay|giveaways?|buy|sub4sub)\b/.test(lower);
  if (ytSubs) {
    name = /\b(count|counter)\b/.test(lower) && /\blive\b/.test(lower) ? 'YouTube Live Subscriber Count' : 'YouTube Subscriber Tracker';
    const di = stack.findIndex(x => /Supabase|SQLite|Postgres/.test(x.tech));
    stack.splice(di >= 0 ? di : 1, 0, { tech: 'YouTube Data API v3 (channels.list part=statistics, up to 50 channel IDs per call, @handles via forHandle)', why: 'Subscriber, view and video counts for any public channel at 1 quota unit per call; the API key stays on the server.' });
    if (!stack.some(x => /\bcron\b/i.test(x.tech))) stack.splice(stack.findIndex(x => /^YouTube Data API/.test(x.tech)) + 1, 0, { tech: 'A daily cron (Vercel Cron or Supabase pg_cron)', why: 'The API only gives today\'s number, so save one snapshot per channel per day to chart growth.' });
    must.length = 0;
    must.push('Add a channel by @handle or URL and show its subscribers, total views and video count', 'A daily snapshot of every tracked channel saved in Postgres, fetched in batched channels.list calls (50 channels each)', 'A growth chart per channel with daily, 7-day and 30-day change, plus a compare view for a few channels', 'A clear note that YouTube rounds public subscriber counts (to 3 significant figures), so small daily changes can show as 0');
    boss = 'Data you can only collect going forward: start snapshots on day one, batch channels to stay inside the 10,000-unit daily quota, and handle hidden subscriber counts, renamed or deleted channels, and rounded counts that make growth look flat';
  }
  // "a kick chat bot with custom commands" / "a twitch chat bot with custom commands": !addcom / !editcom / !delcom stored in SQLite
  const cmdBot = keys[0] === 'bot' && !secondary && /\b(twitch|kick)\b/.test(lower) && !/\b(discord|slack|telegram|youtube)\b/.test(lower) && /\b(custom|own|my own|mod|moderator) (chat )?commands?\b|\bcommands? (that|which) (my )?mods\b|!addcom|\bcommand bot\b|\bcommands? like !/.test(lower) && !/\b(trivia|quiz|games?|giveaways?|polls?|shout ?outs?|raids?|go live|goes live)\b/.test(lower);
  if (cmdBot) {
    const kick = /\bkick\b/.test(lower) && !/\btwitch\b/.test(lower);
    name = (kick ? 'Kick' : 'Twitch') + ' Custom Commands Bot';
    stack.length = 0;
    (kick ? [['Node.js + Express (a small webhook receiver)', 'Kick pushes chat messages to an HTTPS URL, so the bot is a tiny web server; easy for AI tools to write.'], ['Kick public API (OAuth 2.1 with PKCE, chat:write + events:subscribe scopes)', 'Posts replies with POST /public/v1/chat and subscribes to your channel\'s events with an app from kick.com developer settings.'], ['Kick webhooks: chat.message.sent', 'Kick POSTs every chat message to your URL; verify each one with the Kick-Event-Signature header and Kick\'s public key.']] : [['Node.js + Twurple (@twurple/chat + @twurple/auth)', 'Reads and posts Twitch chat with automatic token refresh; TypeScript-friendly and easy for AI tools to write.'], ['Twitch chat (IRC over WebSocket) with the bot account', 'Commands are just chat messages that start with !, so no public URL or webhook is needed.']]).concat([['SQLite (better-sqlite3)', 'Commands, counters and cooldowns in one file; easy to back up.'], ['Railway / Fly.io', 'Cheap always-on hosting for a bot process.'], ['dotenv', 'Keeps tokens out of the code.']]).forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('A one-time ' + (kick ? 'Kick' : 'Twitch') + ' login for the bot account and your channel, with tokens refreshed automatically', '!addcom, !editcom and !delcom for you and your mods (checked from the chat badges), saving each command\'s reply in SQLite', 'Any viewer can run a saved command (!discord, !socials) and the bot replies in chat, with variables like {user}, {count} and {uptime}', 'A per-command cooldown and a !commands list, so spam never floods the chat');
    boss = 'Chat that never melts down: ' + (kick ? 'verifying Kick\'s webhook signatures and de-duplicating retried events, ' : 'reconnecting cleanly when the chat connection drops, ') + 'staying under the chat rate limits (cooldowns and a send queue), permissions that only let the broadcaster and mods edit commands, and variables that cannot be abused to make the bot post anything';
  }
  // "a website that tracks my twitch follower count": Helix Get Channel Followers total + a daily snapshot to chart growth
  const twFollow = /^(web|data|mobile)$/.test(keys[0]) && !secondary && /\btwitch\b/.test(lower) && /\b(followers?|follows?)\b/.test(lower) && /\b(track\w*|counts?|counters?|growth|history|charts?|graphs?|dashboards?|stats|compar\w*)\b/.test(lower) && !/\b(bots?|discord|slack|telegram|overlay|alerts?|buy|follow4follow|unfollow\w*)\b/.test(lower);
  if (twFollow) {
    name = 'Twitch Follower Tracker';
    const di = stack.findIndex(x => /Supabase|SQLite|Postgres/.test(x.tech));
    stack.splice(di >= 0 ? di : 1, 0, { tech: 'Twitch Helix API (Get Users for logins, Get Channel Followers for the total)', why: 'An app access token (client credentials, kept on the server) returns any channel\'s follower total; the list of who followed needs your own login with moderator:read:followers.' });
    if (!stack.some(x => /\bcron\b/i.test(x.tech))) stack.splice(stack.findIndex(x => /^Twitch Helix/.test(x.tech)) + 1, 0, { tech: 'A daily cron (Vercel Cron or Supabase pg_cron)', why: 'The API only gives today\'s total, so save one snapshot per channel per day to chart growth.' });
    must.length = 0;
    must.push('Add a channel by its Twitch name and show its follower total (Get Users, then Get Channel Followers)', 'A daily snapshot of every tracked channel saved in Postgres by broadcaster id, so a renamed channel keeps its history', 'A growth chart per channel with daily, 7-day and 30-day change, plus a compare view for a few channels', /\bmy\b/.test(lower) ? 'Log in with Twitch to see your own latest followers by name, not just the total' : 'A public page per channel to share its growth chart');
    boss = 'Data you can only collect going forward: start snapshots on day one, keep app tokens refreshed, stay under the Helix rate limit (800 points a minute) when tracking many channels, and spot follow-bot spikes and mass unfollows instead of charting them as real growth';
  }
  // "a discord bot that tracks youtube subscriber counts": channels.list statistics snapshots + milestone posts in the channel
  const ytSubsBot = keys[0] === 'bot' && !secondary && /\b(discord|slack|telegram|guilded)\b/.test(lower) && /\byoutube\b/.test(lower) && /\b(subscribers?|subs)\b/.test(lower) && /\b(track\w*|counts?|counters?|growth|milestones?|stats)\b/.test(lower) && !/\b(twitch|kick|giveaways?|sub4sub|verif\w*|roles? for)\b/.test(lower);
  if (ytSubsBot) {
    name = 'YouTube Subscriber Tracker';
    stack.splice(1, 0, { tech: 'YouTube Data API v3 (channels.list part=statistics, up to 50 channel IDs per call, @handles via forHandle)', why: 'Subscriber, view and video counts for any public channel at 1 quota unit per call; the API key stays on the bot server.' });
    must.length = 0;
    must.push('/track <@handle or channel URL>, resolved to a channel ID and stored per ' + (/\bdiscord\b/.test(lower) ? 'server' : /\bslack\b/.test(lower) ? 'workspace' : 'chat') + ' in SQLite, plus /untrack and /list', 'A snapshot every few hours of every tracked channel in batched channels.list calls (50 channels each)', '/subs <channel>: current subscribers, views and videos with the 7-day and 30-day change', 'Milestone posts (1K, 10K, 100K, 1M) in a chosen channel, each posted once');
    boss = 'Counts that lie a little: YouTube rounds public subscriber counts (to 3 significant figures), so milestones and daily change need care; plus hidden counts, renamed or deleted channels, batching to stay inside the 10,000-unit daily quota, and never posting the same milestone twice after a restart';
  }
  // "a chess clock app": two big tap halves, increments / delays and presets, timed with performance.now()
  const gameClock = /^(web|mobile)$/.test(keys[0]) && !secondary && (/\b(chess|game|board game|tournament) (clock|timer)s?\b/.test(lower) || turnTimer(lower));
  const turnT = gameClock && turnTimer(lower) && !/\bchess\b/.test(lower);
  if (gameClock) {
    name = turnT ? (/\bboard ?games?\b/.test(lower) ? 'Board Game Turn Timer' : 'Turn Timer') : /\bchess\b/.test(lower) ? 'Chess Clock' : 'Game Clock';
    stack.length = 0;
    (keys[0] === 'mobile' ? [['Expo (React Native) + TypeScript', 'One codebase for iPhone and Android, tested on your own phone with Expo Go from day one.'], ['expo-keep-awake + expo-haptics', 'The screen never sleeps mid-game, and each tap gives a buzz so you know it counted.'], ['AsyncStorage (presets and settings)', 'No accounts and no server: everything stays on the phone.'], ['EAS Build + TestFlight / Google Play internal testing', 'Gets the app onto your own phone and a friend\'s before the store review.']]
      : [['Vite + TypeScript (one page, no framework)', (turnT ? 'A player list, one big button and a few timers' : 'Two buttons and two numbers') + ' need no React, no database and no backend.'], ['A PWA (vite-plugin-pwa)', 'Installable on a phone home screen and works offline at a club or tournament with bad Wi-Fi.'], ['The Screen Wake Lock API', 'Keeps the screen on while a clock is running.'], ['Netlify or Vercel (static hosting)', 'Free static hosting with HTTPS, which a PWA needs.']]).forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    if (turnT) {
      must.push('Set up 2 to 8 players in seat order (a name and colour each, drag to reorder) with a time per turn (e.g. 60 seconds) or a total time bank per player, remembered for next time', 'One big tap area: tap to end your turn and pass to the next player, whose name and colour fill the screen, with undo for an accidental tap and skip for players who passed or are out', 'A countdown per turn with a warning (red, beep or vibration) at 10 seconds and a clear time-up alert, plus pause for rules questions and snack breaks', 'Total time and number of turns per player shown during and after the game (who is the slow one), with no accounts');
      boss = 'Timing you can trust across a whole table: count with performance.now() deltas (not setInterval ticks, which drift and are throttled in background tabs), pause and resume without losing or adding time, debounce taps so one press never passes twice, skip eliminated players, and keep the screen awake through a 2-hour game';
    } else {
      must.push('Two big tap halves (one rotated 180 degrees for the player across the table); tapping yours stops your clock and starts the other', 'Time controls with presets (1+0, 3+2, 5+0, 10+5, 15+10) plus custom minutes and an increment (Fischer) or delay (Bronstein / simple delay)', 'Pause, reset and a move counter, with a clear flag (time out) when a clock hits zero', 'Low-time warning: the time turns red under 10 seconds, with tenths shown and an optional beep or vibration');
      boss = 'Timing you can trust: count with performance.now() deltas (not setInterval ticks, which drift and are throttled in background tabs), apply increments only on a completed move, debounce taps so one press never switches twice, and keep the screen awake';
    }
  }
  // "a geoguessr clone": street-level photo, guess on a world map, score by distance, 5 rounds
  const geoGame = keys[0] === 'game' && /\bgeo ?guessr\b|\bguess (where|the (location|country|place|city))\b/.test(lower);
  if (geoGame) {
    if (/^Geo ?guessr\b/i.test(name)) name = name.replace(/^Geo ?guessr/i, 'GeoGuessr');
    else if (/^Guess (Country|Location|Place|City)( Game)?$/.test(name)) name = 'Guess the ' + name.split(' ')[1];
    stack.length = 0;
    [['Vite + TypeScript', 'One page with two views (the photo and the map); no game engine needed.'], ['Mapillary API + MapillaryJS (free street-level photos; Google Street View via the Maps JavaScript API is the paid alternative)', 'Mapillary has free crowd-sourced photos almost everywhere with a free client token; Street View needs a billing account and is charged per panorama load.'], ['Leaflet + OpenStreetMap tiles', 'The guess map: click to drop a pin, then draw the line to the real spot; free and no API key.'], ['Netlify (static hosting, with a domain-restricted token)', 'The game is a static site; restrict the map token to your domain since it ships to the browser.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('A round shows a random street-level photo you can look around in (from a pre-picked list of a few hundred locations with good coverage)', 'Drop a pin on a world map (Leaflet) and confirm your guess', 'Score by distance (haversine; 5,000 points for a near-perfect guess, falling off with distance), shown on a result map with a line from your pin to the real spot', '5 rounds per game, a total score with a summary map, and your best total saved locally');
    boss = 'Locations worth guessing: a hand-checked pool with real coverage (no black screens, tunnels or the same road twice), a scoring curve that feels fair from city to continent scale, and map tokens that ship to the browser kept restricted to your domain (and within Mapillary or Google terms)';
  }
  // "a discord bot that plays music from youtube": @discordjs/voice + a queue; YouTube terms rule out ripping its audio
  const musicBot = keys[0] === 'bot' && !secondary && /\bdiscord\b/.test(lower) && /\b(music|songs?|playlists?|radio|dj)\b/.test(lower) && /\b(plays?|playing|queue\w*|streams?|music bot|dj)\b/.test(lower) && !/\b(recommend\w*|suggest\w*|quiz|trivia|guess\w*|lyrics|charts?|spotify (stats|wrapped)|tracks? (my|what)|now playing status)\b/.test(lower);
  if (musicBot) {
    name = 'Discord Music Bot';
    stack.splice(1, 0, { tech: '@discordjs/voice + @discordjs/opus + ffmpeg', why: 'The official voice library: joins a voice channel and plays an audio stream you hand it.' }, { tech: 'A licensed audio source (your own files, SoundCloud API, Jamendo or a radio stream)', why: 'YouTube\'s terms forbid downloading or re-streaming its audio (the big YouTube music bots were shut down in 2021), so start with a source you are allowed to play.' });
    must.length = 0;
    must.push('/join and /leave for your voice channel, and an auto-leave when the channel is empty', '/play <song or link> that searches your audio source and starts playing, or adds to the queue', 'A per-server queue with /skip, /queue, /pause, /resume and /stop', 'A now-playing message (title, length, who asked for it) when each track starts');
    boss = 'Voice that keeps playing: the voice connection lifecycle (reconnects, region moves, being kicked), streaming and buffering audio without stutter, one queue per server, and staying inside the terms of wherever the audio comes from' + (/\byoutube\b/.test(lower) ? ' (YouTube\'s terms do not allow it, which is why most YouTube music bots are gone)' : '');
    // "a discord bot that plays lofi radio": one 24/7 stream per server, not a song queue
    if (/\b(lo-?fi|radio|24\/7|24-7|chillhop|stations?)\b/.test(lower) && !/\b(queue\w*|playlists?|requests?)\b/.test(lower)) {
      name = /\blo-?fi\b/.test(lower) ? 'Discord Lofi Radio Bot' : 'Discord Radio Bot';
      const ai = stack.findIndex(x => /^A licensed audio source/.test(x.tech)); if (ai >= 0) stack[ai] = { tech: 'A licensed stream: an internet radio station that allows rebroadcast (or your own royalty-free / CC-licensed lofi tracks looped from disk)', why: 'Restreaming YouTube lofi livestreams breaks YouTube\'s terms; a station URL you are allowed to play, or music you own the rights to, keeps the bot online.' };
      must.length = 0;
      must.push('/radio join: the bot joins your voice channel and starts the stream; /radio leave stops it', 'A 24/7 mode that stays in a chosen channel, rejoins after a restart or a disconnect, and restarts the stream if it stalls', '/station to switch between a few saved stations (lofi, chillhop, jazz), saved per server in SQLite', 'A now-playing line from the stream\'s ICY metadata (or your track list), with /volume');
      boss = 'A stream that never stops: reconnecting the voice connection and the HTTP stream after drops (ffmpeg reconnect flags), not leaking memory over days of uptime, one stream per server, and only playing audio you are licensed to rebroadcast';
    }
  }
  // game-data sites: pick the game's own data source instead of a generic web app with accounts
  const pokeTeam = /^(web|mobile)$/.test(keys[0]) && !secondary && /\b(pokemon|pokémon)\b/.test(lower) && /\b(teams?|team builder|type coverage|weakness\w*|counters?)\b/.test(lower) && !/\b(cards?|tcg|go|bots?|discord|nuzlocke tracker|showdown bot)\b/.test(lower);
  const cropPlan = /^(web|mobile|data)$/.test(keys[0]) && !secondary && /\bstardew\b/.test(lower) && /\b(crops?|planner|planting|profits?|farm planner|calculator)\b/.test(lower) && !/\b(bots?|discord|mods?|smapi)\b/.test(lower);
  const lolTrack = /^(web|mobile|data)$/.test(keys[0]) && !secondary && gameStatTrack(lower) && /\b(league of legends|lol)\b/.test(lower) && !/\bvalorant\b/.test(lower);
  const eldenBuild = /^(web|mobile|data)$/.test(keys[0]) && !secondary && eldenPlan(lower);
  const chessTrack = /^(web|mobile|data)$/.test(keys[0]) && !secondary && chessSite(lower);
  const valTrack = /^(web|mobile|data)$/.test(keys[0]) && !secondary && /\bvalorant\b/.test(lower) && /\b(track\w*|stats|matches|match history|rank\w*|elo|rr|k\/?d)\b/.test(lower) && !/\b(bots?|discord|overlay|crosshair|aim trainer|lineups?)\b/.test(lower);
  const fnRot = /\bfortnite\b/.test(lower) && /\b(map rotations?|rotations?|current maps?|which maps?)\b/.test(lower) && !/\b(item shop|shop|skins?|store)\b/.test(lower);
  const fnShop = keys[0] === 'bot' && !secondary && /\bfortnite\b/.test(lower) && (/\b(item shop|shop|skins?|store)\b/.test(lower) || fnRot);
  const mcStatus = /^(web|data|mobile)$/.test(keys[0]) && !secondary && /\bminecraft\b/.test(lower) && /\b(server|servers)\b/.test(lower) && /\b(status|online|uptime|player counts?|players online|monitor\w*|up or down|is up|pings?)\b/.test(lower) && !/\b(bots?|discord|plugins?|mods?|hosting|host)\b/.test(lower);
  const noDb = () => { const si = stack.findIndex(x => /^Supabase/.test(x.tech)); if (si >= 0) stack.splice(si, 1); };
  if (pokeTeam) {
    if (/\bteams?\b/.test(lower)) name = 'Pokemon Team Builder';
    noDb();
    stack.splice(1, 0, { tech: 'PokeAPI (pokeapi.co) or its static JSON dump, cached', why: 'Free Pokemon, type, move and sprite data with no key; cache it (or bundle the few fields you need) since its fair-use policy asks you not to hammer it.' }, { tech: 'localStorage + share links (the team encoded in the URL)', why: 'No accounts needed: a team is six names and some moves, so it fits in a link.' });
    must.length = 0;
    must.push('Search and pick up to 6 Pokemon (sprites, types and base stats from PokeAPI)', 'A type-coverage chart for the team: weaknesses, resistances and immunities against all 18 types, with dual types multiplied correctly', 'Offensive coverage from each Pokemon\'s chosen moves, and a warning for shared weaknesses (three or more weak to one type)', 'Teams saved on the device, shareable by link, and exported in Showdown text format');
    boss = 'The type chart math: dual-type multipliers (4x, 0.25x, immunities), abilities that change matchups (Levitate), and caching PokeAPI so a team page does not fire dozens of requests every load';
  }
  if (cropPlan) {
    if (/\bcalculator\b/.test(lower) && !/\bplanner\b/.test(lower)) name = 'Stardew Valley Crop Calculator'; else name = 'Stardew Valley Crop Planner';
    noDb();
    stack.splice(1, 0, { tech: 'A crops.json built once from the Stardew Valley Wiki (seed price, sell price, days to grow, regrowth, seasons)', why: 'The data changes only with game updates, so bundle it as a static file: no API, no database.' }, { tech: 'localStorage (your farm plan and settings)', why: 'Plans stay on the device; accounts can come later.' });
    must.length = 0;
    must.push('Pick the season and today\'s date, and list every crop you can still harvest before the season ends', 'Rank crops by gold per day after seed cost, counting regrowing crops (strawberries, blueberries) and how many harvests are left', 'Settings that change the math: Tiller / Artisan professions, fertilizer and Speed-Gro, and selling raw vs as jars or kegs', 'A planting plan: how many seeds to buy for your tiles, harvest days on a calendar, saved on the device');
    boss = 'The profit math: harvests left in the season, regrowth timing, multi-season crops, Speed-Gro rounding, quality chances from fertilizer and farming level, and keeping crops.json correct after a game update';
  }
  if (chessTrack) {
    const li = /\blichess\b/.test(lower) && !/\b(chess\.com|chesscom)\b/.test(lower);
    name = li ? 'Lichess Rating Tracker' : 'Chess.com Rating Tracker';
    noDb();
    stack.splice(1, 0, li ? { tech: 'Lichess API (free, no key for public data): /api/user/{username} for ratings and /api/user/{username}/rating-history for the full history', why: 'Official and open, and the rating history comes ready-made, so there is nothing to store yourself.' } : { tech: 'Chess.com Published-Data API (free, no key): /pub/player/{username}/stats for current ratings, plus the monthly game archives (each game records both players\' ratings)', why: 'Official read-only public data; the archives are your rating history, so no database or daily snapshots are needed.' }, keys[0] === 'mobile' ? { tech: 'AsyncStorage (cached responses and followed usernames)', why: 'Old months never change, so cache them on the phone forever and refresh only the current one; followed players stay on the device with no accounts.' } : { tech: 'Server-side caching (Next.js fetch revalidate) + localStorage for followed usernames', why: 'Old months never change, so cache them forever and refresh only the current one; followed players stay on the device with no accounts.' });
    must.length = 0;
    must.push('Look up a player by ' + (li ? 'Lichess' : 'Chess.com') + ' username: current rapid, blitz, bullet ' + (li ? 'and classical' : 'and daily') + ' ratings, best ratings and the win / loss / draw record, with a clear "player not found" message', 'A rating history chart per time control ' + (li ? 'from /rating-history' : 'built from the monthly game archives (the player\'s side of each game)') + ', with 30-day, 90-day and all-time ranges', 'Recent games: opponent and their rating, result, time control, rating change and a link to the game', keys[0] === 'mobile' ? 'No accounts: followed usernames saved on the phone, pull to refresh, and responses cached on the device so the app opens instantly' : 'No accounts: followed usernames saved on the device, a shareable page per player (/player/username), and API responses cached on the server');
    boss = li ? 'Polite use of a free API: one request at a time with a pause after any 429, caching so a busy page does not refetch every player, and time controls (and variants) that have to be split before charting' : 'History from a cached public API: years of monthly archives for long-time players (fetch newest first and cache old months forever), picking the player\'s side in each game, splitting rapid / blitz / bullet / daily and variants, responses that lag behind the last game, and a User-Agent with contact info so you are not rate-limited';
  }
  if (valTrack) {
    name = 'Valorant Match Tracker';
    const di = stack.findIndex(x => /Supabase|SQLite|Postgres/.test(x.tech));
    stack.splice(di >= 0 ? di : 1, 0, { tech: 'The HenrikDev Valorant API (unofficial, free key from its Discord), or the Riot API once approved', why: 'Riot\'s official match API (VAL-MATCH-V1) needs an approved production key, so hobby trackers start on HenrikDev; the key stays on the server.' });
    must.length = 0;
    must.push('Look up a player by Riot ID (name#tag) and region', 'Recent matches with agent, map, result, K/D/A, ACS and headshot %, from the API', 'Each match saved in Postgres by match id, so history keeps growing past what the API returns', 'A stats page: win rate by agent and map, KD and RR over time');
    boss = 'Data you do not own: API keys and rate limits (cache every match, never refetch one), Riot\'s rules on what an approved app may show, renamed Riot IDs (store the PUUID), and matches that are missing or delayed';
  }
  if (lolTrack) {
    name = /\bstats\b/.test(lower) && !/\bmatch\w*\b/.test(lower) ? 'League of Legends Stats Tracker' : 'League of Legends Match Tracker';
    const di = stack.findIndex(x => /Supabase|SQLite|Postgres/.test(x.tech));
    stack.splice(di >= 0 ? di : 1, 0, { tech: 'Riot Games API: Account-V1 (Riot ID to PUUID), Match-V5 and League-V4, plus Data Dragon for champion and item icons', why: 'Official and free; a development key works for building (it expires every 24 hours), then register the app for a personal or production key. The key stays on the server.' });
    must.length = 0;
    must.push('Look up a player by Riot ID (name#tag) and region; store the PUUID, never the name', 'Recent matches from Match-V5 (champion, role, K/D/A, CS, gold, result, game length) with champion icons from Data Dragon', 'Each match saved in Postgres by match id, so history keeps growing and no match is fetched twice', 'A stats page: win rate and KDA by champion and role, rank and LP from League-V4, and a last-20-games trend');
    boss = 'Riot API plumbing: regional routing (americas / europe / asia for Account and Match, na1 / euw1 for League), rate limits (20 per second and 100 per 2 minutes on a dev key) with a request queue and caching, a dev key that expires daily, and Data Dragon versions that change every patch';
  }
  if (eldenBuild) {
    name = 'Elden Ring Build Planner';
    const noDb2 = stack.findIndex(x => /^Supabase/.test(x.tech)); if (noDb2 >= 0) stack.splice(noDb2, 1);
    stack.splice(1, 0, { tech: 'A weapons.json / armor.json / talismans.json built once from the community datamined sheets (base damage, scaling, requirements, the stat curves)', why: 'The numbers only change with game patches, so bundle them as static files: no API, no database, instant math in the browser.' }, { tech: 'localStorage + share links (the build encoded in the URL)', why: 'A build is a class, 8 stats and a few item picks, so it fits in a link; no accounts needed.' });
    must.length = 0;
    must.push('Pick a starting class and level the 8 stats (Vigor to Arcane), with the rune level and runes needed shown as you go', 'Choose a weapon, upgrade level and affinity and see its attack rating from your stats, with a warning when you miss a requirement (two-handing counts Strength x1.5)', 'Armor and talismans with equip load % (light / medium / heavy roll) and the resulting HP, FP and stamina', 'Builds saved on the device and shareable by link');
    boss = 'The attack-rating math: per-stat scaling curves from the game data (not just the S / A / B letters), affinities, two-handing, soft caps, split damage types, and keeping the bundled data correct after each patch';
  }
  // "a hong kong mahjong scoring calculator": pick the winning hand's patterns, get faan / han and the payout; no accounts, no database
  // "a mahjong scoreboard website" / "a mahjong score tracker for our group": a 4-player session score sheet with running totals, not a calculator or a CRUD app
  const mjSheet = /^(web|mobile|data)$/.test(keys[0]) && !secondary && /\b(mahjongg?|mah jong|riichi)\b/.test(lower) && /\b(scoreboards?|score ?sheets?|score ?(trackers?|keepers?)|scorekeepers?|track\w* (our |the |my )?scores?|running totals?|session scores?|keep\w* (track of )?(the )?scores?|tally|tallies)\b/.test(lower) && !/\b(calculators?|calc|faan|fan|han|fu|bots?|discord|solitaire|tile picker)\b/.test(lower);
  if (mjSheet) {
    const riichiSheet = /\b(riichi|japanese)\b/.test(lower);
    name = riichiSheet ? 'Riichi Mahjong Score Sheet' : 'Mahjong Score Sheet';
    noDb();
    stack.splice(1, 0, { tech: keys[0] === 'mobile' ? 'AsyncStorage + the share sheet (the session as a link or text summary)' : 'localStorage + a share link (the whole session compressed into the URL with lz-string)', why: 'A session is four names and a list of hands, so it fits on the device and in a link: no accounts, no database, nothing to sign up for at the table.' });
    must.length = 0;
    must.push('Start a session with no sign-up: 4 player names in seat order, the starting points (' + (riichiSheet ? '25,000 each, with the uma / oka settings) and the honba and riichi stick values' : '0, or a set amount each) and the payment rule (discarder pays, or everyone pays on self-draw)'), 'Enter each hand in a few taps: the winner, discard win (who dealt in) or self-drawn, and the ' + (riichiSheet ? 'han / fu or the points' : 'faan or the points') + ', or a draw; the sheet works out who pays whom', 'A running table: every hand as a row, running totals per player, the current dealer and round wind, and edit or undo of any hand that recomputes every total after it', 'Saved on the device and shareable ' + (keys[0] === 'mobile' ? 'from the share sheet (a text summary or a read-only link)' : 'by link (a read-only snapshot)') + ', with a final standings screen and who owes whom at the end');
    boss = 'Payments that always add up: ' + (riichiSheet ? 'ron vs tsumo splits, dealer payments and honba, riichi sticks carried over to the next winner, draws with tenpai payments' : 'discarder-pays vs everyone-pays, dealer bonuses and dealer repeats, draws') + ', a zero-sum check after every hand (the totals' + (riichiSheet ? ' plus the sticks on the table' : '') + ' always add up to the starting points), and editing an old hand without breaking the dealer order after it';
  }
  // "a poker night score tracker": players, buy-ins and rebuys, cash-outs and the fewest payments to settle up; no accounts, no database
  const pokerSheet = /^(web|mobile)$/.test(keys[0]) && !secondary && pokerLedger(lower);
  if (pokerSheet) {
    noDb();
    stack.splice(1, 0, { tech: keys[0] === 'mobile' ? 'AsyncStorage + the share sheet (the night as a text summary or a link)' : 'localStorage + a share link (the whole night compressed into the URL with lz-string)', why: 'A poker night is a list of names and amounts, so it fits on the device and in a link: no accounts, no database, nothing to sign up for at the table.' });
    must.length = 0;
    must.push('Start a night with no sign-up: the players, the buy-in amount and the chip value (e.g. $20 = 2,000 chips)', 'Log every buy-in, rebuy and add-on per player in one tap, with a running pot total and an undo', 'Cash out each player by chip count, with a check that the chips cashed out match the chips bought (and how far off it is when they do not)', 'Settle up: each player\'s net result and the fewest payments to square everyone (who pays whom, how much), shareable ' + (keys[0] === 'mobile' ? 'from the share sheet' : 'by link') + ' and saved in a history of past nights');
    boss = 'Money that always adds up: rebuys and add-ons at different chip values, a cash-out total that does not match the buy-ins (find the gap, then split it or assign it), rounding to whole cents or dollars, and settling with the fewest transfers';
  }
  // "a game night score tracker": players, games played, points or winners per game and season standings; no accounts, no database
  const gnSheet = /^(web|mobile)$/.test(keys[0]) && !secondary && !pokerSheet && !mjSheet && gameNightSheet(lower);
  if (gnSheet) {
    const gnPhone = keys[0] === 'mobile';
    name = (/\bgame ?nights?\b/.test(lower) ? 'Game Night' : /\bcard games?\b/.test(lower) ? 'Card Game' : 'Board Game') + ' Score Sheet';
    noDb();
    stack.splice(1, 0, { tech: gnPhone ? 'AsyncStorage + the share sheet (standings as a text summary or a link)' : 'localStorage + a share link (the group\'s results compressed into the URL with lz-string)', why: 'A game night is a few names, the games you played and who scored what, so it fits on the device and in a link: no accounts, no database, nobody signs up at the table.' });
    must.length = 0;
    must.push('Set up a group with no sign-up: the players (a name and a colour or emoji each) and your games, added by typing a name', 'Log a game in a few taps: which game and who played, then either points per player (a score column per round that adds itself up) or just the winner, with ties, teams and co-op games (everyone wins or loses)', 'Standings for the night and the season: wins, games played, win rate and points per game for each player, plus the most played games', 'Saved on the device with a history of past nights, edit or delete any logged game (the standings recompute), and a read-only ' + (gnPhone ? 'summary from the share sheet' : 'share link') + ' for the group chat');
    boss = 'Fair standings from messy nights: games scored by points vs winner only vs teams vs co-op, players who join halfway, ties, editing an old game without breaking the totals, and win rates that do not crown someone after one lucky game (show games played next to it)';
  }
  // "a dice roller app": dice notation rolled on the device with a fair random source, no accounts
  const diceRoller = /^(web|mobile)$/.test(keys[0]) && !secondary && diceApp(lower);
  if (diceRoller) {
    const dPhone = keys[0] === 'mobile';
    name = 'Dice Roller';
    noDb();
    if (!dPhone) { stack.length = 0; [['Vite + TypeScript (one page, no framework)', 'Dice buttons, a text box and a history list need no React, no database and no backend.'], ['A PWA (vite-plugin-pwa)', 'Installable on a phone home screen and works offline at the table.'], ['Netlify or Vercel (static hosting)', 'Free static hosting with HTTPS.']].forEach(([tech, why]) => stack.push({ tech, why })); }
    stack.splice(1, 0, { tech: 'A dice-notation parser (@dice-roller/rpg-dice-roller, or a small one of your own) + crypto.getRandomValues', why: 'Reads 2d6+3, 4d6kh3 (keep highest) and exploding dice, and rolls with a fair random source; the rolling is plain code, never an AI.' }, { tech: dPhone ? 'AsyncStorage (saved rolls and history)' : 'localStorage (saved rolls and history)', why: 'Rolls and saved expressions stay on the device: no accounts, no database, nobody signs up at the table.' });
    must.length = 0;
    must.push('Tap dice buttons (d4, d6, d8, d10, d12, d20, d100) to build a roll, or type notation (2d6+3, 4d6kh3, d20 adv), and see every die and the total', 'Rolls from a fair random source (crypto.getRandomValues without modulo bias), hard caps (e.g. 100 dice, d1000) and a short error for notation it cannot read', 'Natural 20s and 1s called out, advantage / disadvantage, and a roll history for the session', 'Saved named rolls (e.g. "Longsword" = 1d20+5) kept on the device, with big readable results that work one-handed on a ' + (dPhone ? 'phone' : 'phone browser'));
    boss = 'Parsing dice notation safely: precedence in 2d6+1d4-1, keep / drop (4d6kh3), exploding dice without endless loops, caps on dice count and sides, a fair random source (crypto, not Math.random with a modulo), and showing 50d6 without flooding the screen';
  }
  // "a board game collection tracker": BoardGameGeek collection import, a shelf with filters, and "what should we play tonight"
  const bggColl = /^(web|mobile)$/.test(keys[0]) && !secondary && !gnSheet && bggShelf(lower);
  if (bggColl) {
    const bPhone = keys[0] === 'mobile';
    if (!/\b(tracker|shelf|library|collection|picker)\b/i.test(name) || /^(Board Game|Board Games)$/.test(name)) name = 'Board Game Collection Tracker';
    name = name.replace(/\bBoardgamegeek\b/g, 'BoardGameGeek').replace(/\bBgg\b/g, 'BGG');
    if (/ Collection$/.test(name)) name += ' Tracker';
    noDb();
    stack.splice(1, 0, { tech: 'BoardGameGeek XML API2 (/collection?username=...&own=1&stats=1, then /thing?id=... in batches for player counts, play time and weight)', why: 'Most board gamers already keep their collection on BGG, so one username imports the whole shelf; register your app with BGG for an API token and call it from a small server function, never from the browser.' }, { tech: 'fast-xml-parser + ' + (bPhone ? 'AsyncStorage' : 'localStorage') + ' as the cache', why: 'BGG answers in XML; parse it once, cache the shelf on the device and re-import only when asked, with no database or accounts.' });
    if (bPhone) stack.push({ tech: 'A tiny proxy (a Cloudflare Worker or one serverless function)', why: 'Holds the BGG API token and forwards /collection and /thing calls, so the token never ships inside the app; it can also cache answers to stay under BGG\'s rate limits.' });
    must.length = 0;
    must.push('Import a collection by BoardGameGeek username (owned games only), retrying while BGG answers 202 "queued" with a few seconds between tries and a clear message if the username does not exist', 'A shelf view with box art, player count, play time and weight for every game, plus games added by hand that are not on BGG', 'Filters and sorting: playable with N players tonight, max play time, weight, and never or rarely played', '"What should we play tonight?": pick a game for the players and minutes you have, with a re-roll and a link to its BGG page');
    boss = 'BoardGameGeek\'s XML API: the 202 "queued" answer on the first collection request (retry with backoff), rate limits (space out calls, batch /thing ids, cache the shelf), keeping the API token server-side, and player counts that are only a min / max (the community "best with" poll is more useful for picks)';
  }
  const mjCalc = /^(web|mobile|data)$/.test(keys[0]) && !secondary && !mjSheet && mahjongCalc(lower);
  if (mjCalc) {
    const riichiCalc = /\b(riichi|japanese|han|fu)\b/.test(lower);
    name = riichiCalc ? 'Riichi Mahjong Score Calculator' : /\b(hong kong|cantonese)\b/.test(lower) ? 'Hong Kong Mahjong Faan Calculator' : /\b(chinese|mcr)\b/.test(lower) ? 'Chinese Mahjong Fan Calculator' : 'Mahjong Score Calculator';
    noDb();
    stack.splice(1, 0, { tech: riichiCalc ? 'A yaku.json rules file (han closed / open, yakuman) plus a fu table, written once from the rules' : 'A patterns.json rules file (each pattern with its faan, what it excludes, and the points table), written once from the rules', why: 'Scoring is fixed rules, so keep them as data the calculator reads: no API, no database, easy to fix one pattern or add house rules.' }, { tech: keys[0] === 'mobile' ? 'AsyncStorage' : 'localStorage', why: 'House rules (minimum, cap, points table) and the last few hands stay on the device; no accounts needed.' });
    must.length = 0;
    must.push(riichiCalc ? 'Tick the yaku in the winning hand (riichi, tanyao, pinfu, yakuhai, honitsu, dora count...), closed or open, and see the han add up, with yaku that cannot go together greyed out' : 'Tick the patterns in the winning hand (all chows, all pungs, mixed one suit, pure one suit, dragon and wind pungs, self-drawn, concealed, flowers...) and see the faan add up, with patterns that exclude each other greyed out', riichiCalc ? 'Fu from a short form (win type, closed ron, melds and their tiles, wait), rounded up to 10, or the common fu values as quick picks' : 'The table minimum (3 faan is common) and a faan cap as settings, with a clear "not enough faan to win" message', riichiCalc ? 'The payout from han and fu: dealer or not, ron or tsumo (split into who pays what), mangan and above, and honba sticks' : 'The payout from the points table: discard win (the discarder pays) or self-drawn (everyone pays), shown per player', 'Works on a phone at the table: big tap targets, one screen, no sign-up, house rules saved on the device');
    boss = riichiCalc ? 'Getting the numbers exactly right, with tests against published examples: fu rounding, the mangan threshold and limit hands, dealer vs non-dealer and tsumo splits, and yaku that change value when the hand is open' : 'Getting the faan exactly right, with tests against published example hands: which patterns stack and which replace each other, the minimum and cap, flowers, and the payment rules that differ from table to table (make them settings, not code)';
  }
  // "an elden ring boss checklist": a bundled boss list by region with progress, saved on the device
  const eldenBoss = /^(web|mobile)$/.test(keys[0]) && !secondary && eldenBossList(lower);
  if (eldenBoss) {
    name = 'Elden Ring Boss Checklist';
    noDb();
    stack.splice(1, 0, { tech: 'A bosses.json built once from the Fextralife or Fandom wiki (name, region, location, main / optional / remembrance, DLC flag)', why: 'The list only changes with DLC, so bundle it as a static file: no API, no database, works offline.' }, { tech: 'localStorage + an export / import code', why: 'Progress stays on the device with no account; a short code moves it to another browser or a new playthrough.' });
    must.length = 0;
    must.push('Every boss from bosses.json grouped by region (Limgrave to the Haligtree, plus the Shadow of the Erdtree DLC as a toggle), each with a checkbox', 'Progress per region and overall (bosses beaten / total and %), with remembrance and main-story bosses marked', 'Filters (not beaten yet, optional only, main only) and a search box, and a spoiler toggle that hides names and locations of regions you have not reached', 'Checkmarks saved on the device per playthrough (NG, NG+), with an export / import code');
    boss = 'A boss list players trust: duplicates and repeated field bosses named the same, which ones the game counts, DLC vs base game, spoiler hiding that really hides, and progress that never resets on a refresh or a data update (store boss ids, not list positions)';
  }
  // "a discord bot that tracks league of legends matches": Riot Match-V5 polling per linked player, one post per finished game
  const lolBot = keys[0] === 'bot' && !secondary && /\b(discord|slack|telegram)\b/.test(lower) && /\b(league of legends|lol)\b/.test(lower) && /\b(track\w*|matches|match history|games?|results?|stats|posts?|announc\w*|ranks?|lp)\b/.test(lower) && !/\b(valorant|esports?|pro (matches|games)|lck|lec|lcs|worlds|music|trivia|quiz)\b/.test(lower);
  if (lolBot) {
    name = 'League of Legends Match Tracker Bot';
    stack.splice(1, 0, { tech: 'Riot Games API: Account-V1 (Riot ID to PUUID), Match-V5 and League-V4, plus Data Dragon icons', why: 'Official and free; a development key works for building (it expires every 24 hours), then register the bot for a personal key. The key stays in env vars.' }, { tech: 'node-cron (a poll every 2-5 minutes)', why: 'Match-V5 has no webhooks, so the bot checks each linked player for new match ids on a schedule.' });
    must.length = 0;
    must.push('/link <name#tag> <region>: look up the Riot ID with Account-V1 and store the PUUID per server in SQLite (/unlink and /list too)', 'A poll every few minutes for each linked player\'s newest match ids (Match-V5), remembering the last one seen so each game is posted once', 'A post per finished game in the chosen channel: champion icon, role, win / loss, K/D/A, CS, game length and the LP change from League-V4', '/setchannel to choose where posts go, and /stats <player> for win rate and top champions over the last 20 games');
    boss = 'Riot API plumbing in a bot: regional routing (americas / europe / asia for Account and Match, na1 / euw1 for League), rate limits shared across every linked player (a request queue with backoff), a dev key that expires daily, and never posting a game twice after a restart';
  }
  // "a website that generates d&d characters": 5e SRD data and the real rolling rules, no LLM or accounts
  const dndGen = /^(web|mobile|aiapp)$/.test(keys[0]) && !secondary && /\b(d&d|dnd|dungeons (and|&) dragons|5e)\b/.test(lower) && /\bcharacters?\b/.test(lower) && /\b(generat\w*|creat\w*|builder|maker|random\w*|roll\w*)\b/.test(lower) && !/\b(bots?|discord|backstor\w*|portraits?|art|images?|names?|npcs?|voices?|chat\w*|stor(y|ies))\b/.test(lower);
  if (dndGen) {
    if (keys[0] === 'aiapp') keys[0] = 'web';
    name = /\b(builder|creator|maker)\b/.test(lower) ? 'D&D Character Builder' : 'D&D Character Generator';
    for (const re of [/^Supabase/, /^An LLM API behind/, /^OpenAI/]) { const k = stack.findIndex(x => re.test(x.tech)); if (k >= 0) stack.splice(k, 1); }
    stack.splice(1, 0, { tech: 'The D&D 5e SRD via dnd5eapi.co (or its JSON bundled)', why: 'Free races, classes, backgrounds, equipment and spells from the SRD with no key; bundle the few files you use so the page works offline.' }, { tech: 'localStorage + share links (the character encoded in the URL)', why: 'A character is a few picks and six numbers, so no accounts or database are needed.' });
    must.length = 0;
    must.push('Roll a random character in one click, or pick race, class and background from the SRD lists', 'Ability scores by 4d6-drop-lowest (with the dice shown), the standard array or 27-point buy, plus racial bonuses', 'Everything derived correctly: modifiers, level-1 hit points, AC from starting armor, proficiency bonus, saving throws, skills and starting equipment', 'A clean printable character sheet (print CSS or a PDF), with characters saved on the device and shareable by link');
    if (keys[0] === 'mobile') { const li = stack.findIndex(x => /^localStorage \+ share links/.test(x.tech)); if (li >= 0) stack[li] = { tech: 'AsyncStorage + share links', why: 'Characters stay on the phone; a character is a few picks and six numbers, so it also fits in a link.' }; must[3] = 'A clean character sheet screen, shared or printed as a PDF (expo-print), with characters saved on the phone'; }
    boss = 'Rules math and licensing: modifiers, proficiencies and starting gear exactly per the SRD, point-buy limits that cannot be broken, and only content from the SRD (released under CC-BY-4.0, with the attribution line) rather than paid-book subclasses and spells';
  }
  // "a minecraft seed map viewer": cubiomes in WebAssembly draws biomes and structures for a seed, no server
  const mcFind = /^(web|mobile|data)$/.test(keys[0]) && !secondary && mcSeedFinder(lower);
  const mcSeed = !mcFind && /^(web|mobile|data)$/.test(keys[0]) && !secondary && /\bminecraft\b/.test(lower) && /\bseeds?\b/.test(lower) && /\b(maps?|viewer|biomes?|explorer)\b/.test(lower) && !/\b(bots?|discord|mods?|plugins?|servers?|datapacks?)\b/.test(lower);
  if (mcSeed) {
    name = 'Minecraft Seed Map Viewer';
    stack.length = 0;
    [['Vite + TypeScript', 'One page with a map; no framework or backend needed.'], ['cubiomes (C) compiled to WebAssembly with Emscripten, run in Web Workers', 'The open-source library that reproduces Minecraft world generation for biomes and structures; WASM in workers renders tiles fast without freezing the page.'], ['Leaflet with CRS.Simple and a canvas tile layer', 'Pan, zoom and markers for free; each tile is a block of biome pixels drawn by a worker.'], ['Netlify (static hosting)', 'Everything runs in the browser, so hosting is free and there is no server to scale.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('Enter a seed (numbers, or text hashed the way Java does with String.hashCode) and pick the game version (1.18+ and a couple of older ones), Java Edition first', 'The biome map drawn tile by tile in Web Workers, with pan and zoom and the block coordinates under the cursor', 'Structure markers (villages, strongholds, temples, ancient cities, monuments, mansions) with toggles per type, and spawn shown', 'The seed, version and view kept in the URL so a map is shareable, with recent seeds saved on the device');
    boss = 'Matching the game exactly: 64-bit seeds (BigInt in JavaScript), version-specific generation (the 1.18 multi-noise biomes are slow, so cache tiles and pick a sensible zoom scale), and structure checks that agree with what players find in their world';
  }
  if (mcFind) {
    name = 'Minecraft Seed Finder';
    stack.length = 0;
    [['Vite + TypeScript', 'One page with a search form and a results list; no framework or backend needed.'], ['cubiomes (C) compiled to WebAssembly with Emscripten, in a pool of Web Workers (one per CPU core)', 'The open-source library that reproduces Minecraft world generation; each worker checks its own range of seeds, so a search uses every core without freezing the page.'], ['localStorage + share links', 'Saved searches and found seeds stay on the device; each result links to a map view with the seed in the URL.'], ['Netlify (static hosting)', 'All the searching runs in the visitor\'s browser, so hosting is free and there is no server to pay for.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('A search form: pick the version (1.18+ Java first) and conditions such as "a village within 200 blocks of spawn", "spawn in a cherry grove" or "a stronghold under 1000 blocks", combined with AND', 'Search random seeds (or a seed range) across all Web Workers, with a live seeds-per-second counter, a matches count and a stop button', 'A results list: each seed with the matching structures\' coordinates and distance from spawn, copy-seed buttons, and a link to a map view of that seed', 'Searches and found seeds saved on the device and shareable by link');
    boss = 'Speed: check the cheapest condition first (structure positions come from region math, biome checks are slow), use the 48-bit structure-seed trick (the low 48 bits fix structure positions, so test those once, then the 65,536 upper-bit variants for biomes), split ranges across workers, and make sure every hit matches what players find in the game';
  }
  // "a discord bot that tracks valorant matches" / "... posts my fortnite stats" / "... tracks my steam achievements": poll a game API per linked player, post what changed
  const statBot = keys[0] === 'bot' && !secondary && !lolBot ? gameStatBot(lower) : null;
  if (statBot === 'valorant') {
    name = 'Valorant Match Tracker Bot';
    stack.splice(1, 0, { tech: 'The HenrikDev Valorant API (unofficial, free key from its Discord): account, matches and MMR history', why: 'Riot\'s official VAL-MATCH-V1 needs an approved production key, so hobby bots start on HenrikDev; the key stays in env vars.' }, { tech: 'node-cron (a poll every 3-5 minutes)', why: 'There are no webhooks for finished matches, so the bot checks each linked player for new match ids on a schedule.' });
    must.length = 0;
    must.push('/link <name#tag> <region>: look up the account and store its PUUID per server in SQLite (/unlink and /list too)', 'A poll every few minutes for each linked player\'s newest matches, remembering the last match id seen so each game is posted once', 'A post per finished match in the chosen channel: agent icon, map, mode, score, win / loss, K/D/A, ACS, headshot % and the RR change from MMR history', '/setchannel to choose where posts go, and /stats <player> for win rate, top agents and KD over the last 20 matches');
    boss = 'Valorant data you do not own: an unofficial API with its own rate limits shared across every linked player (a request queue with backoff), matches that show up late or not at all, renamed Riot IDs (store the PUUID), and never posting a game twice after a restart';
  }
  if (statBot === 'fortnite') {
    name = 'Fortnite Stats Bot';
    stack.splice(1, 0, { tech: 'fortnite-api.com /v2/stats/br/v2 (free API key)', why: 'Lifetime and season stats per mode (solo, duos, squads) by Epic name; there is no match-history API, so the bot compares snapshots.' }, { tech: 'node-cron (a check every 10-15 minutes)', why: 'Each check saves a stats snapshot; the difference from the last one is what the player just did.' });
    must.length = 0;
    must.push('/link <epic name>: store the account id per server in SQLite, with a clear message when the player\'s stats are set to private in the game settings', '/stats <player> [season|lifetime]: wins, win rate, kills, K/D, matches and top-10s per mode in one embed', 'A snapshot every 10-15 minutes per linked player; when wins or kills went up, post a session line in the chosen channel ("+2 wins, 14 kills in squads")', '/leaderboard: this season\'s wins and K/D for everyone linked in the server');
    boss = 'Stats without match history: turning snapshot differences into a fair session post (several matches between checks, season resets that zero the numbers), private-stats accounts, rate limits across many linked players, and never posting the same change twice after a restart';
  }
  if (statBot === 'steam') {
    name = 'Steam Achievement Tracker Bot';
    stack.splice(1, 0, { tech: 'Steam Web API (free key): ResolveVanityURL, GetRecentlyPlayedGames, GetPlayerAchievements, GetSchemaForGame and GetGlobalAchievementPercentagesForApp', why: 'Official and free: who played what recently, which achievements are unlocked (with unlock times), their names and icons, and how rare each one is.' }, { tech: 'node-cron (a check every 10 minutes)', why: 'Steam has no push events, so the bot checks recently played games for new unlocks on a schedule.' });
    must.length = 0;
    must.push('/link <steam profile url or id>: resolve vanity URLs to a SteamID64 and store it per server in SQLite, with a clear message when game details are private', 'Every 10 minutes, check each linked player\'s recently played games and compare unlocked achievements with the saved ones', 'A post per new unlock in the chosen channel: achievement name and icon, game, unlock time and how rare it is (global %), with a special post for 100% completion', '/progress <player> <game> for unlocked / total and the rarest ones still locked');
    boss = 'Steam API limits and privacy: about 100,000 calls a day per key shared across every player and game (only poll recently played games, cache each game\'s schema), profiles whose game details are private, and posting each unlock exactly once (store unlock times, not counts)';
  }
  if (statBot === 'apex') {
    name = 'Apex Legends Stats Bot';
    stack.splice(1, 0, { tech: 'The Apex Legends Status API (api.mozambiquehe.re, free key): player stats by name and platform', why: 'Rank, RP, level and the trackers each legend has equipped, without scraping; EA has no public match-history API, so the bot compares snapshots.' }, { tech: 'node-cron (a check every 10-15 minutes)', why: 'Each check saves a snapshot; the difference from the last one is what the player just did.' });
    must.length = 0;
    must.push('/link <name> <PC|PS4|X1|SWITCH>: look up the player and store their UID and platform per server in SQLite', '/stats <player>: rank and RP, level, selected legend and its trackers (kills, damage, wins) in one embed', 'A snapshot every 10-15 minutes per linked player; when RP or tracker numbers changed, post a session line in the chosen channel ("+87 RP, 1,240 damage on Wraith") and a special post on rank-ups', '/leaderboard: everyone linked in the server sorted by RP');
    boss = 'Stats without match history: only the trackers a player has equipped are visible, so turn snapshot differences into honest session posts, handle season splits that reset ranks, keep one shared rate limit across every linked player, and never post the same change twice after a restart';
  }
  if (statBot === 'steamnow') {
    name = 'Steam Now Playing Bot';
    stack.splice(1, 0, { tech: 'Steam Web API (free key): ResolveVanityURL and GetPlayerSummaries (up to 100 SteamIDs per call)', why: 'gameextrainfo / gameid in each summary say what someone is playing right now, for every linked friend in one request.' }, { tech: 'node-cron (a check every 1-2 minutes)', why: 'Steam has no push events for presence, so the bot polls summaries and compares them with the last check.' });
    must.length = 0;
    must.push('/link <steam profile url or id>: resolve vanity URLs to a SteamID64 and store it per server in SQLite, with a clear message when the profile or game details are private', '/playing: who is in a game right now and for how long, from one GetPlayerSummaries call for everyone linked', 'Every 1-2 minutes, compare each player\'s current game with the last check and post "X started playing Y" in the chosen channel (with the game\'s header image), then the session length when they stop', '/setchannel and per-player mute, plus a cooldown so quick game restarts do not spam the channel');
    boss = 'Presence that is only as good as a poll: private profiles and invisible status, short restarts that look like new sessions (debounce them), batching every player into one request to stay under the daily call limit, and not reposting everyone after the bot restarts';
  }
  if (statBot === 'apexmap') {
    name = 'Apex Map Rotation Bot';
    stack.splice(1, 0, { tech: 'The Apex Legends Status API /maprotation?version=2 (api.mozambiquehe.re, free key)', why: 'Current and next map for battle royale pubs, ranked and the mixtape / LTM playlist, each with its end time, in one call.' }, { tech: 'A timer set to the current map\'s end time (plus a node-cron safety check every 5 minutes)', why: 'Rotations follow a schedule, so the bot wakes up when a map ends instead of polling all the time.' });
    must.length = 0;
    must.push('/map: the current battle royale, ranked and mixtape maps with a live countdown (Discord <t:unix:R> timestamps) and what comes next', '/setchannel: pick where rotation posts go, stored per server in SQLite, with a choice of modes (pubs, ranked, mixtape)', 'A post (with the map image) when a map changes, plus a daily ranked map post at the ranked reset', 'An optional role ping when a favourite map comes up ("/notify World\'s Edge")');
    boss = 'Posting on time and only once: schedule from the API\'s end timestamps instead of polling, recover the schedule after a restart without double-posting, handle season changes that rename maps or drop a mode from the response, and stay inside the API key\'s rate limit with one shared fetch for every server';
  }
  if (statBot === 'overwatch') {
    name = 'Overwatch Stats Bot';
    stack.splice(1, 0, { tech: 'OverFast API (free, open source, no key): player summary and career stats by BattleTag (Name-1234)', why: 'Blizzard has no official Overwatch 2 API; OverFast reads public career profiles and returns competitive ranks per role and per-hero stats as JSON (self-host it if you need higher limits).' }, { tech: 'node-cron (a check every 15-30 minutes)', why: 'There is no match history, so the bot saves snapshots of games played / won and ranks and posts the difference.' });
    must.length = 0;
    must.push('/link <BattleTag>: store it per server in SQLite, with a clear message when the career profile is set to private in the game', '/stats <player>: competitive rank per role (tank, damage, support), win rate, most-played heroes and their time played in one embed', 'A snapshot every 15-30 minutes per linked player; when games played or a rank changed, post a session line ("+3 wins, 1 loss on Ana; Support Gold 2 -> Gold 1")', '/leaderboard: everyone linked in the server sorted by their best role rank');
    boss = 'Stats from public profiles: private profiles, data that updates only after Blizzard refreshes the profile, season resets that clear ranks, cache headers you must respect so the API does not rate-limit you, and turning snapshot differences into honest session posts without posting twice after a restart';
  }
  if (statBot === 'rocketleague') {
    name = 'Rocket League Rank Tracker Bot';
    stack.splice(1, 0, { tech: 'ballchasing.com API (free key): replays with each player\'s goals, saves, boost use and rank tier / division', why: 'Psyonix has no public stats API and tracker.gg\'s API needs an approved application, so players auto-upload their replays (BakkesMod\'s ballchasing plugin) and the bot reads them.' }, { tech: 'node-cron (a check every 5 minutes)', why: 'The bot asks ballchasing for each linked player\'s newest replays and posts each match once.' });
    must.length = 0;
    must.push('/link <platform> <id>: store each player\'s ballchasing player id per server in SQLite, with a short guide to turning on replay auto-upload in BakkesMod', 'A check every 5 minutes for new replays per linked player, remembering the last replay id so each match is posted once', 'A post per match: playlist (1s / 2s / 3s), score, win / loss, goals, assists, saves, shots and the player\'s rank tier and division from the replay', '/rank <player> for the latest rank per playlist and the last 10 results, and /setchannel');
    boss = 'Data that only exists if players upload it: replays that arrive late or twice (teammates upload the same match, so key on the match guid), rank fields that are sometimes empty, the API\'s per-key rate limits across many players, and a clear "no recent replays" answer instead of silence';
  }
  if (statBot === 'cs2premier') {
    name = 'CS2 Premier Rating Tracker Bot';
    stack.splice(1, 0, { tech: 'Leetify public CS API (/v3/profile?steam64_id=..., a free key from leetify.com/app/developer raises the limits): ranks.premier, recent matches and stats', why: 'Valve has no public Premier API; Leetify reads Premier ratings and matches for players who signed in to Leetify once and left their profile public.' }, { tech: 'node-cron (a check every 10-15 minutes)', why: 'No push events, so the bot snapshots each linked player\'s Premier rating and posts when it changes.' });
    must.length = 0;
    must.push('/link <steam profile url or SteamID64>: resolve vanity URLs (Steam Web API ResolveVanityURL) and store the SteamID64 per server in SQLite, with a clear message when the player has no public Leetify profile', 'A check every 10-15 minutes per linked player; when ranks.premier changed, post it ("Premier 14,250 -> 14,480, +230") with the newest match\'s map and score', '/premier <player> for the current rating with its colour tier (grey, light blue, blue, purple, pink, red, gold) and the last 10 results', '/leaderboard: everyone linked in the server sorted by Premier rating, and /setchannel');
    boss = 'Ratings you only see second-hand: players who never signed in to Leetify or set their profile private (say so instead of showing 0), ratings that update minutes after a match, several matches between checks (post the net change), the season reset that hides ratings until a few wins, and never posting the same change twice after a restart';
  }
  if (statBot === 'r6') {
    name = 'Rainbow Six Siege Stats Bot';
    stack.splice(1, 0, { tech: 'Arenyze R6 API (@arenyze/rainbow-six-siege, free key from r6.arenyze.com): profile by name and platform with ranked boards, rank points history and operator stats', why: 'Ubisoft has no official public Siege API; this community API wraps the Ubisoft endpoints so the bot never logs in with a Ubisoft account itself.' }, { tech: 'node-cron (a check every 15-30 minutes)', why: 'Each check saves a snapshot; the difference from the last one is the session to post.' });
    must.length = 0;
    must.push('/link <name> <uplay|psn|xbl>: store it per server in SQLite, with a clear message when the name is not found on that platform', '/stats <player>: current rank and rank points, K/D, win rate and top operators for the season in one embed', 'A snapshot every 15-30 minutes per linked player; when matches or rank points changed, post a session line ("+3 wins, 1 loss; Gold 2 -> Gold 1, +72 RP")', '/leaderboard: everyone linked in the server sorted by rank points');
    boss = 'Stats from an unofficial source: an API that can break when Ubisoft changes things (show a clear "stats unavailable" message and retry later), per-key rate limits across many linked players, season resets that zero ranks, cross-platform names, and turning snapshots into honest session posts without posting twice after a restart';
  }
  if (statBot === 'chess') {
    const li = /\blichess\b/.test(lower) && !/\bchess\.com|chesscom\b/.test(lower);
    name = li ? 'Lichess Rating Tracker Bot' : 'Chess.com Rating Tracker Bot';
    stack.splice(1, 0, li ? { tech: 'Lichess API (free, no key for public data): /api/user/{username} for ratings per speed and /api/games/user/{username} for recent games', why: 'Official, open and generous; a personal token only raises limits.' } : { tech: 'Chess.com Published-Data API (free, no key): /pub/player/{username}/stats for rapid, blitz, bullet and daily ratings, plus monthly game archives (Lichess API as an option)', why: 'Official read-only public data; responses are cached, so a rating can lag a little behind the last game.' }, { tech: 'node-cron (a check every 15-30 minutes)', why: 'No push events, so the bot snapshots ratings and posts the changes.' });
    must.length = 0;
    must.push('/link <' + (li ? 'lichess' : 'chess.com') + ' username>: store it per server in SQLite, with a clear message when the user does not exist', '/rating <player>: current rapid, blitz, bullet ' + (li ? 'and classical' : 'and daily') + ' ratings with best ratings and the win / loss / draw record in one embed', 'A check every 15-30 minutes per linked player; when a rating changed, post it ("Blitz 1184 -> 1203, +19 over 3 games") with a link to the latest game', '/leaderboard <rapid|blitz|bullet>: everyone linked in the server sorted by rating, and /setchannel');
    boss = li ? 'Polite polling: Lichess asks for one request at a time and a pause after any 429, several games between checks (post the net change and the game count), and never posting the same change twice after a restart' : 'Ratings from a cached public API: responses that lag behind the last game (send a User-Agent with contact info and respect ETag / Last-Modified so you are not rate-limited), several games between checks (post the net change and the game count), Chess.com and Lichess ratings that are not comparable, and never posting the same change twice after a restart';
  }
  // "a discord bot that plays chess": /challenge games in a channel with chess.js and a board image per move, not a generic bot
  const tgChess = /\btelegram\b/.test(lower) && !/\bdiscord\b/.test(lower);
  const chessBot = keys[0] === 'bot' && !secondary && !statBot && (/\bdiscord\b/.test(lower) || tgChess) && !/\b(slack|twitch)\b/.test(lower) && !(/\bdiscord\b/.test(lower) && /\btelegram\b/.test(lower)) && /\bchess\b/.test(lower) && /\b(plays?|playing|challenge\w*|games? of chess|chess (games?|matches|bots?)|against)\b/.test(lower) && !/\b(chess\.com|chesscom|ratings?|elo|stats|track\w*|puzzles?|leaderboards?|clocks?)\b/.test(lower);
  if (chessBot && tgChess) {
    name = 'Telegram Chess Bot';
    const si = stack.findIndex(x => /^SQLite/.test(x.tech));
    stack.splice(si >= 0 ? si : 1, 0, { tech: 'chess.js', why: 'Knows every rule (legal moves, castling, en passant, promotion, checkmate, draws) and reads / writes FEN and PGN, so the bot never judges a move itself.' }, { tech: '@napi-rs/canvas drawing the position from the FEN with a free piece set (sent with sendPhoto)', why: 'A board image per move is what makes chess readable in a chat; drawing it yourself avoids depending on an outside image service.' });
    must.length = 0;
    must.push('/challenge in a group (reply to someone, or tap "Join" on an inline keyboard button): one active game per group chat, stored in SQLite as FEN + PGN', '/move <e4 | Nf3 | e2e4> (or a reply with just the move): only the player whose turn it is can move, illegal moves get a short reason (chess.js), and the bot sends a board image of the new position with sendPhoto, last move highlighted', 'Check, checkmate, stalemate and draw detection, plus Resign and Offer draw inline buttons, with a final message: result, move count and the PGN', 'Games survive a restart (reloaded from SQLite), and a game with no move for 24 hours (or the chosen limit) times out');
    boss = 'Turn-based state in a group chat: callback queries answered right away (or the button keeps spinning), buttons pressed by people who are not in the game, group privacy mode (commands still arrive, plain-text moves do not unless they reply to the bot), and games that survive restarts and redeploys';
  } else if (chessBot) {
    name = 'Discord Chess Bot';
    const si = stack.findIndex(x => /^SQLite/.test(x.tech));
    stack.splice(si >= 0 ? si : 1, 0, { tech: 'chess.js', why: 'Knows every rule (legal moves, castling, en passant, promotion, checkmate, draws) and reads / writes FEN and PGN, so the bot never judges a move itself.' }, { tech: '@napi-rs/canvas drawing the position from the FEN with a free piece set (attached as a PNG)', why: 'A board image per move is what makes chess readable in chat; drawing it yourself avoids depending on an outside image service.' });
    must.length = 0;
    must.push('/challenge @user: the opponent gets Accept / Decline buttons; one active game per channel (or thread), stored in SQLite as FEN + PGN', '/move <e4 | Nf3 | e2e4>: only the player whose turn it is can move, illegal moves are rejected (chess.js) with a short private reason, and the bot posts a board image of the new position with the last move highlighted', 'Check, checkmate, stalemate and draw detection, plus /resign and /draw (offer and accept), with a final post: result, move count and the PGN', 'Games survive a restart (reloaded from SQLite), and a game with no move for 24 hours (or the chosen limit) times out');
    boss = 'Turn-based state in a chat: two players moving in the same channel, Discord\'s 3-second reply window while the board image renders (defer the reply first), games that survive restarts and redeploys, and buttons pressed by people who are not in the game';
  }
  // "a discord bot that rolls dice" / "a telegram dice bot": dice notation parsed and rolled in code, not a generic bot
  const diceBot = keys[0] === 'bot' && !secondary && !statBot && !chessBot && /\b(dice|d20|d6|roll(s|ing)? (a )?d\d+)\b/.test(lower) && !/\b(twitch|liar'?s|yahtzee|poker|farkle|craps|casino|gambl\w*|bet\w*|dungeon masters?|dm|gm|ai|gpt|llm|dice games?|games? of dice|plays?|playing)\b/.test(lower);
  const diceTg = diceBot && /\btelegram\b/.test(lower) && !/\b(discord|slack)\b/.test(lower);
  const diceSlack = diceBot && /\bslack\b/.test(lower) && !/\b(discord|telegram)\b/.test(lower);
  if (diceBot) {
    name = (diceTg ? 'Telegram ' : diceSlack ? 'Slack ' : /\bdiscord\b/.test(lower) ? 'Discord ' : '') + 'Dice Roller Bot';
    const si = stack.findIndex(x => /^SQLite/.test(x.tech));
    stack.splice(si >= 0 ? si : 1, 0, { tech: 'A dice-notation parser (@dice-roller/rpg-dice-roller, or a small one of your own) + crypto.randomInt', why: 'Reads 2d6+3, 4d6kh3 (keep highest) and exploding dice, and rolls with a fair random source; the rolling is plain code, never an AI.' });
    must.length = 0;
    must.push('/roll <2d6+3 | d20 | 4d6kh3>: parse the dice notation, roll with crypto.randomInt and reply with every die and the total ("2d6+3: [4, 6] + 3 = 13"), with a short error for notation it cannot read', '/roll d20 adv or dis (roll twice, keep the higher or lower), natural 20s and 1s called out, and hard caps (e.g. 100 dice, d1000) so nobody can make the bot roll a million dice', '/save <name> <expression> per user (e.g. "sword" = 1d20+5) and /r <name> to roll it, stored in SQLite', diceTg ? 'Rolls answered in the group as a reply to whoever rolled (a private roll by messaging the bot directly), and /help with notation examples' : diceSlack ? 'Rolls posted in the channel for everyone (or only to you as an ephemeral message with /roll private), and /help with notation examples' : 'Rolls posted in the channel for everyone (or a private roll only you see as an ephemeral reply), and /help with notation examples');
    boss = 'Parsing dice notation safely: precedence in 2d6+1d4-1, keep / drop (4d6kh3), exploding dice without endless loops, caps on dice count and sides, a fair random source (crypto, not Math.random with a modulo), and showing every die without going over the ' + (diceTg ? 'Telegram 4,096-character' : diceSlack ? 'Slack message' : 'Discord 2,000-character') + ' limit when someone rolls 50d6';
  }
  // "a twitch bot that rolls dice": a !roll chat command with cooldowns, inside Twitch's chat limits
  const diceTwitch = keys[0] === 'bot' && !secondary && !statBot && !chessBot && /\btwitch\b/.test(lower) && !/\b(discord|telegram|slack)\b/.test(lower) && /\b(dice|d20|d6|roll(s|ing)? (a )?d\d+)\b/.test(lower) && !/\b(liar'?s|yahtzee|poker|farkle|craps|casino|gambl\w*|bet\w*|dungeon masters?|dm|gm|ai|gpt|llm|dice games?|games? of dice|plays?|playing)\b/.test(lower);
  if (diceTwitch) {
    name = 'Twitch Dice Roller Bot';
    const si = stack.findIndex(x => /^SQLite/.test(x.tech));
    stack.splice(si >= 0 ? si : 1, 0, { tech: 'A dice-notation parser (@dice-roller/rpg-dice-roller, or a small one of your own) + crypto.randomInt', why: 'Reads 2d6+3, 4d6kh3 (keep highest) and exploding dice, and rolls with a fair random source; the rolling is plain code, never an AI.' });
    must.length = 0;
    must.push('!roll <2d6+3 | d20 | 4d6kh3> in chat: parse the dice notation, roll with crypto.randomInt and reply to the viewer by @name with every die and the total, with a short error for notation it cannot read', 'Cooldowns per viewer (e.g. 10 seconds) and for the whole channel, with the broadcaster and mods exempt, and hard caps (e.g. 20 dice, d1000)', '!roll d20 adv or dis, natural 20s and 1s called out, and !dice listing notation examples', 'The bot joins only the channels it is added to, and the broadcaster can turn !roll on or off with !dice on / off (stored in SQLite)');
    boss = 'Dice notation parsed safely (precedence, keep / drop, exploding dice without endless loops, caps) and Twitch\'s chat rules: replies under 500 characters, the bot\'s message rate limit (about 20 per 30 seconds unless it is a mod), cooldowns so chat cannot spam it, and a user access token that expires and must refresh without the bot going silent';
  }
  // "a discord bot that plays liar's dice" / "a twitch dice game": hidden dice, a bid / challenge loop and turn timers, not a generic bot
  const liarsBot = keys[0] === 'bot' && !secondary && !statBot && !chessBot && !diceBot && !diceTwitch && (/\bliar'?s dice\b/.test(lower) || (/\btwitch\b/.test(lower) && /\bdice (games?|duels?)\b/.test(lower))) && !/\b(dungeon masters?|ai|gpt|llm|casino|gambl\w*|bet\w*)\b/.test(lower);
  const liarsTwitch = liarsBot && /\btwitch\b/.test(lower) && !/\b(discord|telegram|slack)\b/.test(lower);
  const liarsTg = liarsBot && /\btelegram\b/.test(lower) && !/\b(discord|slack|twitch)\b/.test(lower);
  const liarsReal = liarsBot && /\bliar'?s dice\b/.test(lower);
  if (liarsBot) {
    name = (liarsTwitch ? 'Twitch ' : liarsTg ? 'Telegram ' : /\bslack\b/.test(lower) ? 'Slack ' : 'Discord ') + (liarsReal ? 'Liar\'s Dice Bot' : 'Dice Game Bot');
    const si = stack.findIndex(x => /^SQLite/.test(x.tech));
    stack.splice(si >= 0 ? si : 1, 0, { tech: liarsReal ? 'A small game-state module (players, dice, current bid, whose turn) + crypto.randomInt' : 'A small game-state module (round, players who joined, rolls) + crypto.randomInt', why: 'The rules live in plain, tested code and the bot only shows them; rolling uses a fair random source, never an AI.' });
    must.length = 0;
    if (liarsReal) must.push((liarsTwitch ? '!liars to open a lobby, !join for 2-6 viewers in 60 seconds, then each player\'s 5 dice sent privately by whisper (Helix Send Whisper) or a personal link page, never in chat' : liarsTg ? '/liars to open a lobby in the group with a Join button (2-6 players), then each player\'s 5 dice sent in a private message (players /start the bot first)' : '/liarsdice to open a lobby with a Join button (2-6 players), then each player\'s 5 dice shown only to them in an ephemeral reply, with a "My dice" button to see them again'), 'The bid / challenge loop: on your turn raise the bid (more dice, or the same count of a higher face) with ' + (liarsTwitch ? '!bid 4 5' : '/bid 4 5 or buttons') + ', or call "Liar!"; every die is revealed, counted (ones wild as an option), and the loser drops a die', 'A turn timer (e.g. 60 seconds, with a 15-second warning): a player who times out loses the round; players out of dice are out and the last one standing wins', 'One game per ' + (liarsTwitch ? 'channel' : liarsTg ? 'group' : 'channel') + ' stored in SQLite (players, dice, bid, turn) so a restart does not lose it, and only the player whose turn it is can act');
    else must.push('!dice to open a round, !join for viewers within 30 seconds, then everyone\'s roll posted in one message with the high roll winning (ties roll again)', 'Points per viewer in SQLite with !points and a !top 5 leaderboard, reset each stream or season', 'Cooldowns per viewer and for the channel, with the broadcaster and mods able to start, cancel or turn the game off', 'The bot joins only the channels it is added to, and every reply stays under 500 characters');
    boss = liarsReal ? (liarsTwitch ? 'Hidden information on a public stream: whispers are rate limited (and need the bot\'s phone verified), so cap the table and fall back to a personal link page, keep chat readable at Twitch\'s rate limit (about 20 messages per 30 seconds unless the bot is a mod), and handle players who leave mid-game' : 'Hidden information in a public chat: dice only the owner can see (' + (liarsTg ? 'private messages, and players who never started the bot' : 'ephemeral replies expire, so a "My dice" button shows them again') + '), turns that time out cleanly, button presses from people not in the game, and a game that survives a restart mid-round') : 'Twitch\'s chat rules: one message per round instead of one per player, the bot\'s rate limit (about 20 messages per 30 seconds unless it is a mod), join windows that close cleanly, and a user access token that must refresh without the bot going silent';
  }
  // "an ai dungeon master discord bot": campaign state, dice in code and LLM narration with a capped summary, not a generic bot + agent
  const dmBot = keys[0] === 'bot' && !statBot && !chessBot && !diceBot && !diceTwitch && !liarsBot && /\b(dungeon masters?|game masters?|dm|gm|(dnd|d&d|rpg|tabletop|ttrpg) (campaigns?|adventures?|one-?shots?)|runs? (a |my |our )?(dnd|d&d|rpg|tabletop) (game|session)s?)\b/.test(lower) && !/\b(schedul\w*|reminders?|recaps?|summar\w*|music|soundboard|initiative|loot tables?|dice rollers?|rolls? dice|notes|calendar|lfg|looking for group)\b/.test(lower) && /\b(discord|telegram)\b/.test(lower);
  const dmTg = dmBot && /\btelegram\b/.test(lower) && !/\bdiscord\b/.test(lower);
  if (dmBot) {
    name = (dmTg ? 'Telegram ' : 'Discord ') + (/\bgame masters?\b|\bgm\b/.test(lower) ? 'AI Game Master' : 'AI Dungeon Master');
    const si = stack.findIndex(x => /^SQLite/.test(x.tech));
    if (si >= 0) stack[si] = { tech: 'SQLite (better-sqlite3): one campaign per ' + (dmTg ? 'group' : 'channel') + ' (party, character sheets, current scene, turn order, a running summary)', why: 'The world state lives in plain tables the bot reads every turn, so the story survives restarts and the AI never has to remember the rules.' };
    stack.splice(si >= 0 ? si + 1 : 1, 0, { tech: 'A dice-notation parser (@dice-roller/rpg-dice-roller) + crypto.randomInt', why: 'Checks, attacks and damage are rolled in code with a fair random source; the AI only narrates the result it is given.' });
    if (!stack.some(x => /(OpenAI|Anthropic|xAI|LLM)/.test(x.tech))) stack.push({ tech: 'OpenAI / Anthropic / xAI API (behind one wrapper)', why: 'Narrates scenes and plays NPCs from the campaign state you pass in, with a capped context so long campaigns stay cheap.' });
    must.length = 0;
    must.push((dmTg ? '/newcampaign in a group' : '/campaign start in a channel (or thread)') + ' with a setting and tone, then /join where each player makes a short character (name, class, HP, 3 stats, inventory) saved in SQLite', 'Turn order: the bot asks one player at a time "What do you do?", takes their action (' + (dmTg ? 'a reply to the bot' : '/act or a reply in the thread') + ') and skips players who do not answer within a time limit', 'Rules in code, story by the AI: the bot decides when a check is needed, rolls it with the dice parser (d20 + modifier vs a DC), updates HP / inventory, and only then asks the LLM to narrate the outcome it was given', 'A capped context: each prompt gets the system rules, the character sheets, the current scene and a running summary (re-summarised every ~10 turns) instead of the whole chat history, plus safety tools: /xcard to skip a scene and content limits set ' + (dmTg ? 'when the campaign starts' : 'at /campaign start'));
    boss = 'Keeping the AI on the rails: rolls and HP decided in code (not by the model), a summary that keeps long campaigns coherent and cheap, ' + (dmTg ? 'Telegram group privacy mode hiding plain replies (use replies to the bot or turn privacy off)' : 'Discord\'s 3-second reply window while the model writes (defer first, then edit the reply)') + ', replies split under the ' + (dmTg ? '4,096' : '2,000') + '-character limit, and players who vanish mid-turn';
  }
  // "a discord bot that plays yahtzee": a 5-dice roll / hold / score loop with a scorecard in code
  const yahtzeeBot = keys[0] === 'bot' && !secondary && !statBot && !chessBot && !liarsBot && !dmBot && /\byahtzee\b/.test(lower);
  const yzTwitch = yahtzeeBot && /\btwitch\b/.test(lower) && !/\b(discord|telegram|slack)\b/.test(lower);
  const yzTg = yahtzeeBot && /\btelegram\b/.test(lower) && !/\b(discord|slack|twitch)\b/.test(lower);
  if (yahtzeeBot) {
    name = (yzTwitch ? 'Twitch ' : yzTg ? 'Telegram ' : 'Discord ') + 'Yahtzee Bot';
    const si = stack.findIndex(x => /^SQLite/.test(x.tech));
    stack.splice(si >= 0 ? si : 1, 0, { tech: 'A small game-state module (players, dice, holds, rolls left, scorecards) + crypto.randomInt', why: 'Scoring all 13 categories is plain, tested code; the bot only shows it, and dice use a fair random source.' });
    must.length = 0;
    must.push((yzTwitch ? '!yahtzee to open a game and !join for up to 6 viewers (or the streamer against chat), then on your turn !roll, !hold 1 3 5 and !score fullhouse' : (yzTg ? '/yahtzee in a group with a Join button' : '/yahtzee to open a lobby with a Join button') + ' (1-6 players), then on your turn one message with your 5 dice, a Roll button (3 rolls) and a Hold toggle per die that only you can press'), 'A scorecard of the 13 categories scored in code (upper section with the 35-point bonus at 63, three / four of a kind, full house, small and large straight, Yahtzee, chance, Yahtzee bonuses), offering only legal categories with the points each would give', yzTwitch ? 'One short chat message per turn (dice and the best options) to stay inside Twitch\'s rate limit, and a turn timer that scratches a category when a player times out' : 'One message per turn edited in place instead of a new message per roll, and a turn timer (e.g. 90 seconds) that scratches the lowest category when a player times out', 'One game per ' + (yzTg ? 'group' : 'channel') + ' stored in SQLite so a restart does not lose it, and final standings with each player\'s scorecard after 13 rounds');
    boss = 'A turn-based dice game in a chat: ' + (yzTwitch ? 'no buttons on Twitch, so short commands and one message per turn under the rate limit (about 20 per 30 seconds unless the bot is a mod)' : 'button presses answered within Discord\'s 3-second window, one message edited per turn, presses from people who are not the current player') + ', every scoring rule unit-tested (straights, full house, Yahtzee bonus and joker rules) and a game that survives a restart mid-round';
  }
  // "a discord bot for werewolf" / "mafia" / "secret hitler": hidden roles by private reply, night / day phases and votes
  const roleBot = keys[0] === 'bot' && !secondary && !statBot && !chessBot && !liarsBot && !dmBot && !yahtzeeBot && /\b(werewolf|werewolves|mafia|secret hitler|avalon|the resistance|town of salem|social deduction|hidden roles?)\b/.test(lower) && !/\b(server|minecraft|stats?|tracks?|tracker|wiki)\b/.test(lower);
  const roleTg = roleBot && /\btelegram\b/.test(lower) && !/\bdiscord\b/.test(lower);
  const roleSH = roleBot && /\bsecret hitler\b/.test(lower);
  const roleKind = roleSH ? 'Secret Hitler' : /\bmafia\b/.test(lower) ? 'Mafia' : /\bavalon\b/.test(lower) ? 'Avalon' : /\bwerewol(f|ves)\b/.test(lower) ? 'Werewolf' : 'Social Deduction';
  if (roleBot) {
    name = (roleTg ? 'Telegram ' : 'Discord ') + roleKind + ' Bot';
    const si = stack.findIndex(x => /^SQLite/.test(x.tech));
    stack.splice(si >= 0 ? si : 1, 0, { tech: 'A small game-state machine (lobby, roles, phase, votes, alive / dead) + crypto.randomInt for dealing roles', why: 'Phases, night actions and win checks are plain, tested code with fixed resolution order; the bot only shows them.' });
    must.length = 0;
    const priv = roleTg ? 'a private message (players /start the bot first)' : 'an ephemeral reply, with a "My role" button to see it again';
    if (roleSH) must.push((roleTg ? '/newgame in a group' : '/secrethitler to open a lobby') + ' for 5-10 players, then each role (Liberal, Fascist, Hitler) dealt by ' + priv + '; Fascists learn each other (and Hitler in 5-6 player games)', 'Elections: the president rotates and nominates a chancellor, everyone votes Ja / Nein with buttons, results revealed together, and three failed elections enact the top policy', 'The legislative session in private: the president sees 3 policies and discards one, the chancellor enacts one of the remaining 2 (with veto after 5 Fascist policies), and the policy track posted after each round', 'Presidential powers and every win condition in code (5 Liberal or 6 Fascist policies, Hitler elected chancellor after 3 Fascist policies, Hitler executed), with the game stored in SQLite per ' + (roleTg ? 'group' : 'channel'));
    else must.push((roleTg ? '/newgame in a group' : '/' + roleKind.toLowerCase().replace(/\s+/g, '') + ' to open a lobby') + ' with a Join button for 5-15 players, then each role (' + (roleKind === 'Mafia' ? 'Mafia, Detective, Doctor, Town' : roleKind === 'Avalon' ? 'Merlin, Percival, Assassin, Morgana, loyal servants' : 'Werewolves, Seer, Doctor, Villagers') + ') dealt by ' + priv + '; the ' + (roleKind === 'Mafia' ? 'Mafia' : roleKind === 'Avalon' ? 'evil players' : 'wolves') + ' learn who their partners are', 'Night phase on a timer: each role acts privately (' + (roleTg ? 'buttons in a private message' : 'a select menu in an ephemeral reply') + '), the ' + (roleKind === 'Mafia' ? 'Mafia' : 'wolves') + ' agree on a target, and actions resolve in a fixed order (protect, then kill, then investigate) before the morning post', 'Day phase: a discussion timer, then a vote with ' + (roleTg ? 'inline buttons' : 'a select menu') + ' (majority eliminates, ties eliminate nobody), the eliminated role revealed or hidden by a lobby setting', 'Dead players can no longer talk or vote (' + (roleTg ? 'the bot ignores them' : 'a Dead role with channel permissions, so the bot needs Manage Roles') + '), win checks after every phase, and one game per ' + (roleTg ? 'group' : 'channel') + ' in SQLite so a restart does not lose it');
    boss = roleSH ? 'Hidden information in a public chat: roles and policy draws only the right player can see, Ja / Nein votes revealed together, presses only from the current president or chancellor (' + (roleTg ? 'players who never started the bot cannot get private messages' : 'ephemeral replies expire, so a "My role" button shows them again') + '), a shuffled policy deck that reshuffles correctly, players who go AFK and a game that survives a restart without leaking roles' : 'Hidden information and timing in a public chat: roles and night actions only the right player can see or press (' + (roleTg ? 'players who never started the bot cannot get private messages' : 'ephemeral replies expire, so a "My role" button shows them again') + '), simultaneous actions resolved in a fixed, tested order, players who go AFK mid-phase, ' + (roleTg ? 'group privacy mode' : 'channel permission changes for dead players') + ' and a game that survives a restart without leaking roles';
  }
  // "a turn based strategy game with a turn timer" / "a puzzle game with a timer": the timer is part of the core loop
  if (keys[0] === 'game' && /\bgames? (with|that has|and) an? (\w+ )?(timers?|clocks?|countdowns?)\b/.test(lower) && !must.some(m => /\b(timer|clock|countdown)/i.test(m))) must.push(/\bturn\b/.test(lower) ? 'A turn timer per player (e.g. 60 seconds) with a visible countdown and a 10-second warning that ends the turn when it runs out, paused while the game is paused' : 'A visible countdown that ends the round (or costs points) when it runs out, paused while the game is paused');
  // "a website that tracks free epic games" / "a discord bot that posts free epic games": the Epic Games Store free games feed with an alert, not a generic app
  const epicFree = !secondary && /^(web|data|bot)$/.test(keys[0]) && /\bepic( games)?( store)?\b/.test(lower) && /\bfree\b/.test(lower) && !/\b(skins?|v-?bucks|fortnite|unreal|launcher|clone)\b/.test(lower) && !(keys[0] === 'bot' && !/\bdiscord\b/.test(lower));
  if (epicFree) {
    const eBot = keys[0] === 'bot';
    if (!eBot) { const si = stack.findIndex(x => /^Supabase/.test(x.tech)); if (si >= 0) stack.splice(si, 1); }
    stack.splice(1, 0, { tech: 'The Epic Games Store freeGamesPromotions feed (store-site-backend-static.ak.epicgames.com/freeGamesPromotions?locale=en-US&country=US)', why: 'The public JSON the store\'s own free games section reads: free-now and upcoming games with start and end dates. It is unofficial, so check its shape on every fetch and alert yourself if it changes.' }, { tech: eBot ? 'node-cron (a check every few hours)' : 'A daily cron (Vercel Cron or GitHub Actions)', why: 'Epic rotates free games weekly (usually Thursdays at 11 AM US Eastern), so a few checks a day catch every drop.' });
    if (!eBot) stack.push({ tech: 'A Discord webhook or Resend (weekly email)', why: 'Delivers the alert where people already are, with no accounts on your site.' });
    must.length = 0;
    if (eBot) must.push('Check the feed every few hours and post each new free game once in the channel set with /setchannel: box art, the end date as a Discord timestamp and the store link', 'Keep the ids already posted in SQLite so restarts and redeploys never repost', '/free shows what is free now and what is coming next week', 'An optional role to ping, set by server admins, and a clear log line when the feed fails or changes shape');
    else must.push('Fetch the feed on a schedule and keep only games that are free now (a 100% discount in promotionalOffers) and coming next (upcomingPromotionalOffers), with start and end dates', 'A page with this week\'s and next week\'s free games: box art, the claim-by date in the visitor\'s time zone and a link to the store page', 'A weekly alert after the new games go live (a Discord webhook or an email sign-up), sent once per game', 'The last good fetch cached so the page still works when the feed is slow or changes shape');
    boss = 'An unofficial feed: games marked free that are really bundles or add-ons, mystery games with placeholder data, upcoming offers that move, time zones on claim-by dates, and alerts sent exactly once per game even when the cron runs twice';
  }
  // "a vibe coding prompt library": prompts as Markdown in the repo with tags, search and a copy button, not an app with accounts
  let imgTool = null;
  const promptLib = keys[0] === 'web' && !secondary && /\bprompts?\b/.test(lower) && /\bprompts? (library|libraries|collection|vault|list|gallery)\b|\b(library|collection|list|vault|gallery|website|site|page) (of|with|for) (my |our |the )?(\w+ ){0,3}prompts\b|\b(favou?rite|best) (\w+ )?prompts\b/.test(lower) && !/\b(generat\w*|optimi[sz]\w*|improv\w*|rewrit\w*|test\w*|eval\w*|marketplace|sell\w*|bots?|chatbots?|agents?|api)\b/.test(lower);
  if (promptLib) {
    const si = stack.findIndex(x => /^Supabase/.test(x.tech)); if (si >= 0) stack.splice(si, 1);
    stack.splice(1, 0, { tech: 'Markdown files in /prompts (one prompt per file, front matter: title, tags, tool, model)', why: 'Prompts live in git, get built into static pages and need no database or login; adding one is a pull request.' }, { tech: 'Fuse.js (client-side search)', why: 'Instant fuzzy search over titles, tags and prompt text for a few hundred prompts, with no search server.' });
    must.length = 0;
    must.push('Prompts as Markdown files with a title, tags and the tool they are for (Cursor, Claude Code, Codex, Lovable, v0...), rendered at build time', 'A list with tag filters and instant search across titles, tags and prompt text', 'A Copy button on every prompt with "Copied" feedback, and placeholders like {feature} highlighted so people know what to change', 'A page per prompt with its own URL to share, plus an "add a prompt" link that opens a GitHub pull request or issue');
    boss = 'Keeping it a static site that stays useful: prompts in git (not a database), search that stays fast as the list grows, the copy button working on phones (the Clipboard API needs HTTPS and a tap), and placeholders obvious before someone pastes';

    imgTool = /\bmidjourney\b/.test(lower) ? 'Midjourney' : /\b(stable diffusion|sdxl|comfyui)\b/.test(lower) ? 'Stable Diffusion' : /\bflux\b/.test(lower) ? 'Flux' : /\bdall-?e\b/.test(lower) ? 'DALL-E' : /\b(image|art|ai art)\b/.test(lower) ? 'AI Image' : null;
    if (imgTool) {
      if (/^(Prompt Library|Prompts? (Library )?Website)$/.test(name) || !new RegExp(imgTool.split(' ')[0], 'i').test(name)) name = imgTool + ' Prompt Library';
      const mi = stack.findIndex(x => /^Markdown files in \/prompts/.test(x.tech));
      if (mi >= 0) stack[mi] = { tech: 'Markdown files in /prompts (one prompt per file, front matter: title, tags, model version, aspect ratio, parameters, preview image)', why: 'Prompts and their example images live in git and get built into static pages; adding one is a pull request with the prompt and its picture.' };
      stack.splice(mi >= 0 ? mi + 1 : 1, 0, { tech: 'next/image (or pre-sized WebP thumbnails) with lazy loading', why: 'An image gallery is heavy; small, lazy thumbnails keep the grid fast on phones, with the full image on the prompt page.' });
      must.length = 0;
      must.push('Prompts as Markdown files with a preview image, tags and the settings that made it: ' + (imgTool === 'Midjourney' ? 'model version (--v 7, --niji 6), aspect ratio (--ar 16:9), --stylize / --chaos and a seed' : imgTool === 'Stable Diffusion' ? 'checkpoint / model, negative prompt, sampler, steps, CFG scale, size and seed' : 'model, aspect ratio or size, style settings and a seed where the tool has one'), 'A grid of preview images with tag, model and aspect-ratio filters and instant search across titles, tags and prompt text', 'A Copy button that copies the full prompt with its parameters' + (imgTool === 'Stable Diffusion' ? ' (and a second one for the negative prompt)' : ' ready to paste into ' + (imgTool === 'Midjourney' ? '/imagine' : imgTool)) + ', with "Copied" feedback and placeholders like {subject} highlighted', 'A page per prompt with the full-size image, its settings and its own URL to share, plus an "add a prompt" link that opens a GitHub pull request or issue');
      boss = 'An image-heavy static site: thumbnails sized and lazy-loaded so the grid stays fast, parameters kept with each prompt so a copy reproduces the look, model versions that change how old prompts render (show the version on every card), and only posting images you made or have the rights to';
    }
  }
  if (statBot === 'cs2') {
    name = /\bfaceit\b/.test(lower) ? 'FACEIT Elo Tracker Bot' : 'CS2 Match Tracker Bot';
    stack.splice(1, 0, { tech: 'FACEIT Data API v4 (free server-side key): players by nickname or Steam id, match history, match stats, Elo and skill level', why: 'The one official, free CS2 stats source; Valve has no public API for Premier or matchmaking games (those need match share codes and demo parsing), so FACEIT matches come first.' }, { tech: 'node-cron (a poll every 5 minutes)', why: 'The bot checks each linked player\'s newest FACEIT matches and posts each finished one once.' });
    must.length = 0;
    must.push('/link <faceit nickname or steam profile>: store the FACEIT player id per server in SQLite', 'A poll every 5 minutes for each linked player\'s newest finished matches, remembering the last match id seen', 'A post per match: map, score, win / loss, K/D/A, ADR, headshot % and the Elo change (with level-ups called out)', '/stats <player> for Elo, skill level, win rate and K/D over the last 20 matches, and /setchannel');
    boss = 'Matches you do not own: FACEIT stats that appear a few minutes after the match ends (retry until they are there), Elo history you have to work out yourself from snapshots, rate limits shared across every linked player, and making it clear that Premier and matchmaking games are not covered by any official API';
  }
  if (statBot === 'dota') {
    name = 'Dota 2 Match Tracker Bot';
    stack.splice(1, 0, { tech: 'OpenDota API (free, no key needed up to 2,000 calls a day): recent matches, match details and rank tier by account id', why: 'Full match data (hero, K/D/A, GPM, items) for anyone with "Expose Public Match Data" on in the Dota client.' }, { tech: 'node-cron (a poll every 5 minutes)', why: 'The bot checks each linked player\'s recent matches and posts each new one once.' });
    must.length = 0;
    must.push('/link <steam profile or dota account id>: convert SteamID64 to the 32-bit account id and store it per server in SQLite, with a message when public match data is off', 'A poll every 5 minutes for each linked player\'s newest match, remembering the last match id seen', 'A post per match: hero icon, win / loss, K/D/A, GPM / XPM, duration, and a link to the OpenDota page', '/stats <player> for rank tier, win rate and most-played heroes over the last 20 matches, and /setchannel');
    boss = 'Public data with gaps: players with match data hidden, matches that take minutes to show up (and parsed details even longer), the 2,000-a-day free limit shared by every linked player (batch and cache), and never posting a match twice after a restart';
  }
  if (statBot === 'presence') {
    name = 'Game Activity Announcer Bot';
    stack.splice(1, 0, { tech: 'discord.js GatewayIntentBits.GuildPresences + GuildMembers and the presenceUpdate event', why: 'Discord itself tells the bot when a member starts or stops a "Playing" activity, for any game, with no game API; both are privileged intents you switch on in the Developer Portal (verification needed after 100 servers).' });
    must.length = 0;
    must.push('/optin and /optout so only members who agree get announced (stored per server in SQLite), and /setchannel for where posts go', 'On presenceUpdate, compare the old and new "Playing" activities and post "X started playing Y" (with the game\'s icon when Discord has one)', 'A cooldown per member and game so a quick restart or a crash does not post twice, and the session length when they stop', '/playing: who in the server is in a game right now and for how long');
    boss = 'Presence events are noisy: privileged intents that must be enabled, one update per shared server, status and Spotify changes that are not games, members with activity sharing off or invisible, and a fresh flood of presences every time the bot reconnects (use them as the starting state, never as new sessions)';
  }
  if (fnShop) {
    name = 'Fortnite Item Shop Bot';
    stack.splice(1, 0, { tech: 'fortnite-api.com /v2/shop (free; an API key raises the limits)', why: 'The current item shop with names, prices, rarity and images, without scraping the game.' }, { tech: 'node-cron (a daily job just after 00:00 UTC)', why: 'The shop resets at 00:00 UTC every day; the bot checks a few minutes later and posts once.' });
    must.length = 0;
    must.push('/setchannel to pick where the daily shop goes, stored per server in SQLite', 'A daily post just after the 00:00 UTC reset: every item with its price in V-Bucks, rarity and image (grouped embeds, or one generated shop image)', '/shop to see today\'s shop on demand', '/wishlist <item>: a DM or mention when that item is back in the shop');
    if (fnRot) { name = 'Fortnite Shop and News Bot'; stack.splice(2, 0, { tech: 'fortnite-api.com /v2/news/br', why: 'Battle Royale news and the current playlists, for the update post.' }); must[0] = 'Fortnite has no map rotation (there is one battle royale map per season, and modes come and go), so say that in /help and post what does change instead; /setchannel to pick where posts go, stored per server in SQLite'; must[2] = '/news for the current Battle Royale news and limited-time modes, posted when they change'; }
    boss = 'Posting once and right: the shop sometimes updates late, so compare a hash of the shop before posting, never double-post after a restart, and fit 50+ items into Discord limits (10 embeds per message, or one collage image)';
  }
  // Telegram / Slack versions of the stat bots: chat wording instead of Discord's servers, embeds and /setchannel
  if ((statBot || lolBot || fnShop) && !/\bdiscord\b/.test(lower) && /\b(telegram|slack)\b/.test(lower)) {
    const tg = /\btelegram\b/.test(lower);
    const fixP = x => x.replace(/\bDiscord limits \(10 embeds per message, or one collage image\)/g, tg ? 'Telegram limits (10 images per media group, 4,096 characters per message, or one collage image)' : 'Slack limits (50 blocks per message, or one collage image)').replace(/,? and \/setchannel\b/g, tg ? ', and /here (run it in the group that should get the posts)' : ', and /setchannel #channel (invite the bot there first)').replace(/\/setchannel to (choose|pick) where/g, tg ? '/here (run it in the group) to $1 where' : '/setchannel #channel (invite the bot there first) to $1 where').replace(/\/setchannel( for|:)/g, tg ? '/here$1' : '/setchannel #channel$1').replace(/\bper server\b/g, tg ? 'per group' : 'per workspace').replace(/\bin the server\b/g, tg ? 'in the group' : 'in the workspace').replace(/\bfor every server\b/g, tg ? 'for every group' : 'for every workspace').replace(/\(Discord <t:unix:R> timestamps\)/g, tg ? '(edit the pinned message as it ticks down)' : '(Slack <!date> tokens show it in each reader\'s time zone)').replace(/\boptional role ping\b/g, tg ? 'optional mention for opted-in members' : 'optional user group mention').replace(/\bgrouped embeds\b/g, tg ? 'a media group of up to 10 images' : 'Block Kit sections').replace(/\bone embed\b/g, tg ? 'one formatted message' : 'one Block Kit message').replace(/\bembeds?\b/g, tg ? 'message' : 'Block Kit message').replace(/\ba DM or mention\b/g, tg ? 'a private message' : 'a DM');
    for (let k = 0; k < must.length; k++) must[k] = fixP(must[k]);
    boss = fixP(boss);
  }
  if (mcStatus) {
    name = 'Minecraft Server Status';
    stack.splice(1, 0, { tech: 'minecraft-server-util (Node.js) or the free mcstatus.io API', why: 'Speaks the Java server list ping (and Bedrock) protocol: online / offline, players, version, MOTD and favicon.' }, { tech: 'A cron every 5 minutes (Vercel Cron or Supabase pg_cron)', why: 'Ping on a schedule and save each result, so you get uptime and a player-count chart.' });
    must.length = 0;
    must.push('Add a server by address (Java default port 25565, SRV records resolved) and show online / offline, players online / max, version and MOTD', 'A status check every 5 minutes saved in Postgres', 'Uptime % and a player-count chart for the last 24 hours and 7 days', 'A public status page per server and an embeddable status badge');
    boss = 'Pinging reliably: SRV lookups, timeouts that mark a server down only after a retry, Java vs Bedrock protocols, and not hammering servers or getting blocked when you track many of them';
  }
  // "a discord bot that splits bills": /split, balances in SQLite, settle up, exact cents
  const splitBot = keys[0] === 'bot' && !secondary && ((/\bsplit\w*\b/.test(lower) && /\b(bills?|checks?|tabs?|expenses?|costs?|dinner|lunch|restaurant|receipts?|rent|groceries)\b/.test(lower)) || /\bowes?\b/.test(lower)) && !/\b(pdfs?|files?|videos?|audio|screens?|tests?|text|teams?)\b/.test(lower);
  if (splitBot) {
    if (/^Owe/.test(name)) name = 'Expense Splitter'; else if (name === 'Expense Splitter' && /\btrips?\b/.test(lower)) name = 'Trip Expense Splitter';
    const si = stack.findIndex(x => /^SQLite/.test(x.tech));
    if (si >= 0) stack[si] = { tech: 'SQLite (better-sqlite3), amounts as integer cents', why: 'Expenses and balances per ' + (/\bdiscord\b/.test(lower) ? 'server' : 'group') + ' in one file; integer cents so totals never drift.' };
    must.length = 0;
    must.push('/split <amount> <what> @people: who paid, split evenly or by shares, saved per ' + (/\bdiscord\b/.test(lower) ? 'server' : /\bslack\b/.test(lower) ? 'workspace' : 'group') + ' in SQLite', '/balance: who owes whom, simplified to the fewest payments', '/settle @person to record a payment, with /history and /undo for the last entry', 'Exact cents: rounding remainders go to someone, so every split adds up to the total');
    boss = 'Money math you can trust in chat: integer cents, remainders that still add up, two people running /split at the same moment, and keeping each ' + (/\bdiscord\b/.test(lower) ? 'server' : 'group') + '\'s balances separate';
  }
  // "a steam bot that tracks game prices": the Steam store price endpoint (and IsThereAnyDeal), alerts once per sale
  const steamDeal = /^(bot|web|data|mobile)$/.test(keys[0]) && !secondary && steamPrice(lower) && !steamPlay;
  if (steamDeal) {
    if (!/Steam/.test(name)) name = /\b(sales?|wishlist|deals?|discounts?|on sale)\b/.test(lower) && !/\bprices?\b/.test(lower) ? 'Steam Sale Alerts' : 'Steam Price Tracker';
    const api = { tech: 'Steam store API (appdetails with filters=price_overview and your cc region) + IsThereAnyDeal API (optional)', why: 'Current price, discount and currency per game straight from Steam; IsThereAnyDeal adds other stores and the lowest-ever price.' };
    const bi = keys[0] === 'bot' ? 1 : stack.findIndex(x => /Supabase|SQLite|Postgres/.test(x.tech));
    stack.splice(bi >= 0 ? bi : stack.length, 0, api);
    must.length = 0;
    if (keys[0] === 'bot') must.push('/watch <game name or Steam link>: find the app id (Steam store search) and save it with an optional target price in SQLite', 'A scheduled check every few hours of every watched game\'s price, batched and cached', 'Alert when a game goes on sale or drops below your target: old vs new price, % off and a store link', 'One alert per sale (no repeats every check), plus /list and /unwatch');
    else if (keys[0] === 'data' && /\bscripts?\b/.test(lower)) {
      name = 'Steam Price Alert Script';
      stack.length = 0;
      stack.push({ tech: 'One Node.js (or Python) script, no web UI', why: 'A watchlist, one fetch and one alert fit in a single file you can read top to bottom.' }, api, { tech: 'watchlist.json + state.json in the repo (app ids, target prices, last price alerted)', why: 'No database: the watchlist is a file you edit, and the state file is what stops repeat alerts.' }, { tech: 'GitHub Actions on a schedule (cron every 6 hours), secrets in Actions secrets', why: 'Free scheduled runs with no server to keep alive; the webhook URL never sits in the repo.' }, { tech: 'A Discord webhook (or Resend / ntfy.sh for email or push)', why: 'One HTTP POST per alert; no bot or app to build.' });
      must.push('watchlist.json with each game\'s Steam app id (or store link) and an optional target price', 'One run fetches every watched price in a batch (appdetails?appids=...&filters=price_overview&cc=us), with a pause between batches', 'Compare with state.json and send one Discord webhook (or email / push) per new sale or drop below target: old vs new price, % off and a store link', 'Runs every 6 hours on GitHub Actions and commits the updated state.json, with a manual "run now" button (workflow_dispatch)');
    }
    else must.push('Search a game (Steam store search) and add it to a watchlist with a target price', 'Current price, % off and the lowest-ever price for each watched game', 'A daily price snapshot (cron) that draws a price-history chart per game', 'An email or push alert when a game drops below your target or hits a new low, once per sale');
    boss = 'Price data without getting blocked: the Steam store endpoints are unofficial and rate-limited (about 200 requests per 5 minutes), so batch and cache; regional prices and currencies; and alerting once per sale, not every check';
  }
  const dropDb = () => { for (let k = stack.length - 1; k >= 0; k--) if (/^(Supabase|An LLM API behind)/.test(stack[k].tech)) stack.splice(k, 1); };
  // "a steam backlog picker": your owned games from the Steam Web API, filtered by length, with a pick-one-for-tonight spin
  const steamPick = /^(web|mobile|data)$/.test(keys[0]) && !secondary && !steamDeal && !steamPlay && /\bsteam\b/.test(lower) && /\b(backlog|library|libraries|owned games|my games|game pickers?|game choosers?|game roulette|random (steam )?games?)\b/.test(lower) && /\b(pick\w*|choos\w*|chooser|random\w*|roulette|spin\w*|what to play|what should i play|decid\w*|suggest\w*|recommend\w*)\b/.test(lower) && !/\b(bots?|discord|twitch|telegram|slack|stats|prices?|sales?|deals?)\b/.test(lower);
  if (steamPick) {
    name = /\bbacklog\b/.test(lower) ? 'Steam Backlog Picker' : /\b(library|libraries|owned games|my games)\b/.test(lower) ? 'Steam Library Game Picker' : /\brandom\b/.test(lower) ? 'Random Steam Game Picker' : 'Steam Game Picker';
    dropDb();
    stack.splice(1, 0, { tech: 'Steam Web API: ResolveVanityURL + IPlayerService/GetOwnedGames (include_appinfo, playtime_forever), called from one server route', why: 'The official list of games a player owns with their playtime; the Web API key stays on the server, never in the browser.' }, { tech: 'Game lengths from HowLongToBeat (no official API: a small cached lookup, or a length the user sets per game)', why: 'Filtering by "short enough for tonight" is the whole point, so cache each length once instead of looking it up on every spin.' }, { tech: 'localStorage (SteamID, finished / skipped games, filters)', why: 'No accounts: the picker remembers what you finished or never want to see again on the device.' });
    must.length = 0;
    must.push('Enter a SteamID, a profile link or a vanity name and load every owned game with its playtime, with a clear message when the profile or its game details are private', 'Filters: never played or under 2 hours, length (from HowLongToBeat or your own setting), and hide finished or skipped games', 'A "pick one for tonight" spin that picks one game from the filtered list, with cover art, playtime and a steam://run link to launch it', 'Mark a game finished, skipped or "not tonight", saved on the device so the next spin skips it; no accounts');
    boss = 'Steam data you do not control: private profiles and private game details (GetOwnedGames returns nothing), vanity names to resolve, a Web API key that must stay on the server, libraries of thousands of games, and game lengths with no official API to cache once';
  }
  // "a valorant crosshair code library": a static gallery with a preview drawn from each code and a copy button
  const crossLib = /^(web|mobile|data)$/.test(keys[0]) && !secondary && /\bcrosshairs?\b/.test(lower) && /\b(valorant|cs2|csgo|cs:go|counter[- ]strike)\b/.test(lower) && /\b(codes?|library|libraries|collection|gallery|list|database|share\w*|vault)\b/.test(lower) && !/\b(bots?|discord|twitch|overlay|generators?|makers?|editors?)\b/.test(lower);
  if (crossLib) {
    const cs = /\b(cs2|csgo|cs:go|counter[- ]strike)\b/.test(lower) && !/\bvalorant\b/.test(lower);
    name = cs ? 'CS2 Crosshair Library' : 'Valorant Crosshair Library';
    dropDb();
    stack.splice(1, 0, { tech: 'A crosshairs.json (or one Markdown file per crosshair) in the repo: name, code, pro player, style tags', why: 'A few hundred codes change rarely, so they live in git and are built into static pages; adding one is a pull request.' }, { tech: cs ? 'A small parser for CS2 share codes (CSGO-xxxxx-...) into size, gap, thickness, outline, dot and colour, drawn on <canvas>' : 'A small parser for Valorant profile codes (0;P;c;5;h;0;...) into inner / outer lines, dot, outline and colour, drawn on <canvas>', why: 'The preview is drawn from the code itself, so every card is accurate and no screenshot has to be kept in sync.' });
    must.length = 0;
    must.push('A grid of crosshairs, each with a live <canvas> preview drawn from its code over a ' + (cs ? 'CS2 map' : 'Valorant map') + ' background', 'Filters (pro players, dot, small cross, big / dynamic) and search by name or player', 'A Copy button on every card with "Copied" feedback and how to import it (' + (cs ? 'Settings > Crosshair > Share or import' : 'Settings > Crosshair > Import profile code') + ')', 'Paste any code to preview it before saving, plus a page per crosshair with its own URL and an "add a crosshair" link that opens a GitHub pull request');
    boss = 'Parsing the codes exactly: ' + (cs ? 'CS2 share codes are a packed base-encoded format (size, gap, thickness, outline, dot, T-style, colour)' : 'Valorant profile codes hold primary, ADS and sniper crosshairs with inner and outer lines, offsets, opacity and colours') + ', defaults for missing fields, and a canvas preview that matches the game at its real scale; test every parse against codes copied from the game';
  }
  // "a static landing page for my indie game": a static page that sells the game (trailer, wishlist button, email list, press kit), not an app with accounts
  const studio = keys[0] === 'web' && !secondary && studioSite(lower);
  const gamePage = keys[0] === 'web' && !secondary && (studio || /\b(landing pages?|press kits?|presskit|homepage|home page|marketing (site|page)|wishlist page|game (website|site|page))\b/.test(lower) && /\bgames?\b/.test(lower)) && !/\b(portfolios?|devlogs?|bots?|playable|mini ?games?|engine|builder|generator|template marketplace)\b/.test(lower);
  if (gamePage) {
    const pk = /\b(press kits?|presskit)\b/.test(lower);
    name = pk ? 'Game Press Kit Page' : /\bindie\b/.test(lower) ? 'Indie Game Landing Page' : 'Game Landing Page';
    dropDb();
    stack.splice(1, 0, { tech: 'Steam wishlist button + the Steam store widget (store.steampowered.com/widget/APPID)', why: 'Wishlists are what Steam ranks launches by, so the main button sends people straight to your store page.' }, { tech: 'An email sign-up embed (Buttondown, Kit or Mailchimp form)', why: 'Own a list of fans for launch day without building a backend or storing emails yourself.' });
    must.length = 0;
    must.push('A hero with the game\'s name, a one-line hook and the trailer (a lite YouTube embed or a short muted MP4 that autoplays), with the Wishlist on Steam button above the fold', 'Three to five GIF-style clips (MP4 / WebM, not real GIFs) or screenshots that show the core loop, plus the platforms and release window', 'An email sign-up for launch news and links to Discord, X / Bluesky and the press kit', pk ? 'A press kit: fact sheet (developer, release date, platforms, price), short and long description, a screenshots and logo zip, trailer link and a press contact' : 'An Open Graph image and title so links in Discord, X and Reddit show a proper card, and a small press kit section (fact sheet, logo, screenshots zip)');
    boss = 'A fast page full of media: trailer and clips as compressed MP4 / WebM with posters and lazy loading (not 20 MB GIFs), a working Open Graph card everywhere it is shared, and wishlist clicks you can measure (a UTM link to Steam) so you know the page is earning its keep';
    if (studio) {
      name = /\bindie\b/.test(lower) ? 'Indie Game Studio Website' : 'Game Studio Website';
      stack[1] = { tech: 'games.json (or one Markdown file per game) in the repo: title, hook, cover, trailer, Steam app id, platforms, status', why: 'A studio has a handful of games that change rarely, so they live in git and each one gets a static page; adding a game is a commit.' };
      must.length = 0;
      must.push('A home page with the studio name, a one-line "we make..." and the newest game\'s trailer with its Wishlist on Steam button', 'A games grid from games.json (cover, hook, platforms, status) with a page per game: trailer, clips, store buttons (Steam widget, itch.io, consoles) and its press kit', 'About and team (photos, roles, links), an email sign-up embed for news, and links to Discord, X / Bluesky and YouTube', 'Jobs and contact: open roles (or "no open roles"), a press / business email, and an Open Graph card on every page so shared links look right');
    }
  }
  // "a cursor rules generator": a form that writes .cursor/rules, CLAUDE.md and AGENTS.md from templates; LLM optional
  const rulesTool = keys[0] === 'web' && !secondary && rulesGen(lower);
  if (rulesTool) {
    if (/\bclaude\.md\b/.test(lower)) name = 'CLAUDE.md Generator'; else if (/\bagents\.md\b/.test(lower)) name = 'AGENTS.md Generator'; else if (/\bcopilot[- ]instructions\b/.test(lower)) name = 'Copilot Instructions Generator'; else if (/\bcursor\b/.test(lower)) name = 'Cursor Rules Generator';
    dropDb();
    stack.splice(1, 0, { tech: 'Templates in /templates (Markdown with {{placeholders}}, one per framework and convention)', why: 'Rules files are text from templates; keeping them in git means a better rule is a pull request, with no LLM bill or database.' }, { tech: 'JSZip (download every file as one zip) + share links (the choices encoded in the URL)', why: 'People drop the files into their repo in one go and share their setup by link, with no accounts.' });
    must.length = 0;
    must.push('A short form: language and framework, package manager, test runner, styling, folder layout and a few do / don\'t conventions, with sensible defaults per framework', 'A live preview of the output files: .cursor/rules/*.mdc (front matter with description, globs and alwaysApply), AGENTS.md and a CLAUDE.md that starts with @AGENTS.md so every tool shares one source', 'Copy per file and "download all" as a zip laid out the way the repo needs it (.cursor/rules/, AGENTS.md, CLAUDE.md)', 'Choices saved in the URL so a setup can be shared, and no accounts or API keys needed to use it');
    boss = 'Rules that actually help the AI: short and specific instead of long and generic, correct .mdc front matter and globs so each rule loads for the right files, no rules that contradict each other, and keeping the templates current as Cursor, Claude Code and Codex change their formats';
  }
  // "a valorant crosshair generator": sliders that write an in-game crosshair code with a live preview, no database
  const crossGen = /^(web|mobile|data)$/.test(keys[0]) && !secondary && !crossLib && /\bcrosshairs?\b/.test(lower) && /\b(valorant|cs2|csgo|cs:go|counter[- ]strike)\b/.test(lower) && /\b(generators?|makers?|editors?|builders?|designers?|creators?|customi[sz]\w*)\b/.test(lower) && !/\b(bots?|discord|twitch|overlay)\b/.test(lower);
  if (crossGen) {
    const cs = /\b(cs2|csgo|cs:go|counter[- ]strike)\b/.test(lower) && !/\bvalorant\b/.test(lower);
    name = cs ? 'CS2 Crosshair Generator' : 'Valorant Crosshair Generator';
    dropDb();
    stack.splice(1, 0, { tech: cs ? 'A small encoder / decoder for CS2 share codes (CSGO-xxxxx-...) and the matching cl_crosshair* console commands' : 'A small encoder / decoder for Valorant profile codes (0;P;c;5;h;0;...)', why: 'The sliders and the code are the same data: decode a pasted code into the sliders, encode the sliders back into a code, and test both against codes copied from the game.' }, { tech: 'HTML <canvas> preview at the game\'s real pixel scale over a few map screenshots', why: 'What you see has to match the game, so draw it from the settings instead of approximating with CSS.' });
    must.length = 0;
    must.push('Sliders and pickers for every setting: colour, outlines, center dot, ' + (cs ? 'size, gap, thickness, T-style and dynamic / static style' : 'inner and outer lines (length, thickness, offset, opacity) and firing error / movement error'), 'A live <canvas> preview at the real scale over light and dark map backgrounds that updates as you drag', 'The ' + (cs ? 'share code and the console commands' : 'profile code') + ' written as you change anything, with a Copy button and the import steps (' + (cs ? 'Settings > Crosshair > Share or import' : 'Settings > Crosshair > Import profile code') + ')', 'Paste an existing code to load it into the sliders, and the current settings kept in the URL so a crosshair can be shared by link; no accounts');
    boss = 'Encoding the codes exactly both ways: ' + (cs ? 'CS2 share codes pack every setting into a base-encoded string with a checksum' : 'Valorant profile codes hold primary, ADS and sniper crosshairs and leave out settings that are at their defaults') + ', so a pasted code must round-trip unchanged, and the canvas preview must match the game at its real scale; test against codes copied from the game';
  }
  // "a crosshair overlay for valorant": overlays drawn over the game can break anti-cheat rules, so lead with the in-game crosshair code
  const crossOver = keys[0] === 'web' && !secondary && /\bcrosshairs?\b/.test(lower) && /\boverlays?\b/.test(lower) && !/\b(bots?|discord|twitch|obs|stream\w*|browser source)\b/.test(lower);
  if (crossOver) {
    const cs = /\b(cs2|csgo|cs:go|counter[- ]strike)\b/.test(lower) && !/\bvalorant\b/.test(lower);
    const game = cs ? 'CS2' : /\bvalorant\b/.test(lower) ? 'Valorant' : '';
    name = (game ? game + ' ' : '') + 'Crosshair Overlay';
    stack.length = 0;
    stack.push({ tech: 'Vite + TypeScript (a static crosshair designer page)', why: 'The safe version is a web page that designs the crosshair and outputs the code the game already accepts.' }, { tech: 'HTML <canvas> preview and a ' + (cs ? 'CS2 share code' : 'Valorant profile code') + ' encoder', why: 'The in-game crosshair does what an overlay does, with no risk to the player\'s account.' }, { tech: 'Optional later: Tauri (a transparent, click-through, always-on-top window)', why: 'Only for games that allow overlays, behind a clear warning; never inject into or read the game process.' }, { tech: 'Vercel / Netlify', why: 'Free static hosting for the designer.' });
    must.length = 0;
    must.push('A warning at the top and in the README: crosshair overlays drawn over the game can break the rules of games with anti-cheat (' + (game === 'CS2' ? 'VAC, FACEIT and tournament rules' : 'Riot\'s terms and Vanguard in Valorant, FACEIT in CS2') + '), so the safe path is the in-game crosshair', 'A crosshair designer: sliders for colour, lines, gap, thickness, outline and dot with a live <canvas> preview at the real scale', 'The in-game ' + (cs ? 'share code' : 'profile code') + ' written from the sliders with a Copy button and the import steps, so players get the same crosshair with no overlay at all', 'If you do build the desktop overlay: opt-in, off by default, a first-run warning naming the games where it is not allowed, a hotkey to hide it, and no hooks into the game process');
    boss = 'Not getting anyone banned: anti-cheat (Vanguard runs at the kernel level) and game terms treat screen overlays differently per game and can change, so keep the in-game code as the main feature, keep any overlay a separate, opt-in window that never touches the game, and say clearly which games it is for';
  }
  // "a lol champion counter picker": Data Dragon champions + a curated counters dataset by role, no accounts
  const lolCounter = /^(web|mobile|data)$/.test(keys[0]) && !secondary && /\b(league of legends|lol|league)\b/.test(lower) && /\b(counters?|counter[- ]?pick\w*|matchups?)\b/.test(lower) && !/\b(bots?|discord|twitch|telegram|slack|overlay|valorant|dota|overwatch)\b/.test(lower);
  if (lolCounter) {
    name = /\b(draft|pick phase|champ select)\b/.test(lower) ? 'LoL Draft Counter Picker' : 'LoL Champion Counter Picker';
    dropDb();
    stack.splice(1, 0, { tech: 'Riot Data Dragon (ddragon.leagueoflegends.com: versions.json, champion.json, square icons)', why: 'Every champion\'s name, id and icon for the current patch, free and with no API key.' }, { tech: 'counters.json in the repo: per champion and role, the champions that beat it with a one-line why and the patch it was checked on', why: 'Riot\'s API has no matchup win rates and scraping stats sites breaks their terms, so curate the data (or compute it later from Match-V5).' }, { tech: 'localStorage (your role and champion pool)', why: 'No accounts: the picker remembers what you play on this device.' });
    must.length = 0;
    must.push('Pick the enemy champion (search with icons from Data Dragon) and your role, and see the best counters ranked, each with a one-line why', 'A pick-phase helper: enter the enemy picks and bans so far and get suggestions from your own champion pool first', 'Your role and champion pool saved on the device (localStorage), no accounts', 'The patch number on every page, the newest Data Dragon version loaded at build time, and counters marked with the patch they were checked on');
    boss = 'Counter data you can trust: Riot\'s API does not give matchup win rates and stats sites forbid scraping, so start with a small curated counters.json per role (or compute matchups from Match-V5 within a development key\'s rate limits), keep it fresh each patch, and show how old each entry is';
  }
  // "a slack bot that summarizes threads": a message shortcut that reads the thread and replies with a summary only you can see
  const slackSum = keys[0] === 'bot' && /\bslack\b/.test(lower) && /\b(summar\w*|tl;?dr|recaps?|digests?)\b/.test(lower) && /\b(threads?|channels?|conversations?|messages?|discussions?)\b/.test(lower) && !/\b(discord|telegram|twitch|emails?|meetings?|standups?)\b/.test(lower);
  if (slackSum) {
    name = /\bchannels?\b/.test(lower) && !/\bthreads?\b/.test(lower) ? 'Slack Channel Summarizer' : 'Slack Thread Summarizer';
    const si = stack.findIndex(x => /^SQLite/.test(x.tech));
    if (si >= 0) stack[si] = { tech: 'SQLite (installs and usage counts only, never message text)', why: 'Track each workspace\'s token and daily usage for the cost cap without storing anyone\'s messages.' };
    if (!stack.some(x => /^An LLM API/.test(x.tech))) stack.push({ tech: 'An LLM API behind a single wrapper function', why: 'One place to set the model, the prompt and the cost cap.' });
    must.length = 0;
    must.push('A "Summarize thread" message shortcut and a /summarize command, acknowledged within Slack\'s 3 seconds and answered after', 'Read the whole thread with conversations.replies (paging with the cursor), with the scopes it needs (channels:history, groups:history, commands, chat:write) and a clear reply when the bot is not in the channel', 'An LLM summary (what was decided, open questions, action items with @owners) posted as an ephemeral reply only the person who asked can see', 'Long threads that do not fit: summarize in chunks and then merge, with a per-workspace daily cost cap; message text is never stored');
    boss = 'Slack\'s rules and long threads: ack within 3 seconds then reply, the right scopes for public and private channels (and inviting the bot), conversations.replies rate limits, threads too long for one prompt, and summaries that only the requester sees with no message text kept';
  }
  // "a csv to chart tool": parse in the browser, pick columns and a chart type, export PNG / SVG; nothing uploaded
  const csvChart = keys[0] === 'web' && !secondary && /\b(csv|tsv|spreadsheets?|excel)\b/.test(lower) && /\b(charts?|graphs?|plots?|visuali[sz]\w*)\b/.test(lower) && !/\b(bots?|discord|slack|cli|python|scripts?|bank|finance|budget|dashboards?|ai|gpt|llm)\b/.test(lower);
  if (csvChart) {
    name = /\bexcel\b/.test(lower) ? 'Spreadsheet to Chart Tool' : 'CSV to Chart Tool';
    dropDb();
    stack.splice(1, 0, { tech: 'Papa Parse (in the browser, in a web worker for big files)', why: 'Handles quotes, delimiters and headers properly, and the file never leaves the user\'s computer.' }, { tech: 'Chart.js (or Observable Plot) for the charts', why: 'Line, bar, scatter and pie from a few lines of config, with PNG export built in.' });
    must.length = 0;
    must.push('Drop, pick or paste a CSV and parse it in the browser: header row, delimiter and column types (number, date, text) detected, with a preview table', 'Pick the X and Y columns (one or more series) and a chart type (line, bar, scatter, pie) with a live preview', 'Export as PNG and SVG (plus copy to clipboard), with a title and axis labels you can edit', 'No upload and no accounts: say on the page that the data stays in the browser, and keep the last chart settings in localStorage');
    boss = 'Messy real-world CSVs: semicolon delimiters and comma decimals from European Excel, a BOM or odd encodings, quoted commas, numbers with currency signs or thousands separators, dates in many formats, and files with 100k+ rows (parse in a worker and downsample before charting)';
  }
  // "a fortnite item shop tracker": a daily snapshot of the shop, item history and wishlist alerts
  const fnShopSite = /^(web|data|mobile)$/.test(keys[0]) && !secondary && /\bfortnite\b/.test(lower) && /\b(item shop|shop|skins?)\b/.test(lower) && /\b(track\w*|history|histories|alerts?|notif\w*|wishlists?|last seen|returns?)\b/.test(lower) && !/\b(bots?|discord|telegram|slack|twitch)\b/.test(lower);
  if (fnShopSite) {
    name = 'Fortnite Item Shop Tracker';
    const di = stack.findIndex(x => /SQLite|Supabase|Postgres/.test(x.tech));
    stack.splice(di >= 0 ? di : 1, 0, { tech: 'fortnite-api.com /v2/shop (free and unofficial; an API key raises the limits)', why: 'Today\'s item shop with names, prices, rarity and images, without scraping the game.' });
    const cron = { tech: 'A daily job just after the 00:00 UTC shop reset (GitHub Actions or Railway cron)', why: 'The shop changes once a day, so one snapshot a day builds the whole history.' };
    const ci = stack.findIndex(x => /^Cron\b/.test(x.tech));
    if (ci >= 0) stack[ci] = cron; else stack.splice(di >= 0 ? di + 2 : 2, 0, cron);
    must.length = 0;
    must.push('A daily snapshot just after the 00:00 UTC reset: every item with its price in V-Bucks, rarity, section and image, stored by date', 'Today\'s shop page grouped by section, plus a page per item with every date it was in the shop and how many days since it was last seen', 'A wishlist of skins or emotes that sends a Discord webhook or an email when one comes back, once per return', 'Search items by name and filter by rarity or type (outfit, emote, pickaxe, bundle)');
    boss = 'An unofficial data source and a shop that resets late: fortnite-api.com can change or lag, so retry after the reset, hash the shop to skip duplicates, match items across bundles and re-releases by id, and send each wishlist alert once';
  }
  // "a website that tracks game prices": the same game across stores through IsThereAnyDeal, with a watchlist and lowest-ever prices
  const gameDeal = /^(web|mobile)$/.test(keys[0]) && !secondary && !steamDeal && /\b(game|games|video game|video games|pc game|pc games)( deals?| prices?)\b|\bprices? (of|for) (pc |video )?games\b/.test(lower) && /\b(track\w*|alerts?|notif\w*|watch\w*|compar\w*|drops?|lowest)\b/.test(lower) && !/\b(bots?|discord|telegram|slack|twitch|steam|board games?|card games?|tcg|pokemon|magic|mtg|amiibo|retro|used|ebay|scripts?)\b/.test(lower);
  if (gameDeal) {
    name = /\bdeals?\b/.test(lower) ? 'Game Deals Tracker' : 'Game Price Tracker';
    stack.splice(2, 0, { tech: 'IsThereAnyDeal API (games/lookup, games/prices, history low) with the API key on the server', why: 'One free API for prices across Steam, GOG, Epic, Humble and dozens of key shops, including the lowest-ever price.' });
    must.length = 0;
    must.push('Search a game and see its current price in every store IsThereAnyDeal tracks, with % off and the lowest-ever price', 'A watchlist with a target price per game (sign in with a magic link so the watchlist follows you)', 'A daily check (cron) that sends one email when a watched game drops below your target or hits a new low, once per deal', 'Your region and currency in settings, with prices shown in it');
    boss = 'Prices you do not own: the IsThereAnyDeal key stays on the server, its rate limits mean batching the daily check and caching lookups, regions and currencies differ per store, and each deal should alert once, not every check';
  }
  // "an ai npc dialogue generator for my game": character + lore in, branching dialogue out for an engine
  const dlgTool = keys[0] === 'web' && !secondary && dialogueTool(lower);
  if (dlgTool) {
    const ai = /\b(ai|llm|gpt|generat\w*)\b/.test(lower);
    if (!/Dialog/.test(name) || /^Game /.test(name)) name = (ai ? 'AI ' : '') + (/\bnpcs?\b/.test(lower) ? 'NPC ' : '') + 'Dialogue ' + (ai ? 'Generator' : 'Tree Editor');
    const si = stack.findIndex(x => /^Supabase/.test(x.tech)); if (si >= 0) stack.splice(si, 1);
    stack.splice(1, 0, { tech: 'React Flow (a node graph of lines and player choices)', why: 'Branching dialogue is a graph; a ready-made node editor saves weeks and lets writers drag, link and edit lines.' }, { tech: 'Exporters to Yarn Spinner (.yarn), Ink (.ink) and plain JSON (Godot Dialogue Manager / Unity)', why: 'The tool is only useful if the dialogue drops straight into the engine the game already uses.' }, { tech: 'localStorage + JSON project files (characters, lore, trees)', why: 'No accounts: a project is a file the writer saves next to the game, and versions live in git.' });
    if (ai) { const li = stack.findIndex(x => /^An LLM API behind/.test(x.tech)); if (li >= 0) stack[li] = { tech: 'An LLM API with structured output (JSON schema) behind one server function, validated with Zod', why: 'The model returns nodes and choices as JSON that is checked before it reaches the graph; the API key stays on the server.' }; }
    must.length = 0;
    if (ai) must.push('An NPC card (name, role, personality, how they speak, what they know and want) plus a world-lore notes field', 'Generate a branching conversation for a scene: 6-12 nodes, 2-3 player choices per node, optional flags / conditions, returned as validated JSON with no dangling links', 'Edit any line in the node graph and regenerate one node or one branch without touching the rest, keeping the NPC\'s voice', 'Export to Yarn Spinner, Ink or JSON, with a per-generation cost cap and a token / cost count shown');
    else must.push('A node graph: NPC lines, player choices and links, with add, edit, delete and drag', 'Variables and conditions on choices (has_key, met_before) and a play-through preview that walks the tree like a player', 'Validation: dead ends, unreachable nodes and choices that link nowhere, flagged in the graph', 'Export to Yarn Spinner, Ink or JSON for Godot / Unity, and save / open the project as a file');
    boss = ai ? 'Model output you can ship: a valid tree every time (schema plus a repair pass), an NPC who keeps one voice across branches, lore that is never contradicted, branches that do not explode in size, and a cost cap per generation' : 'A dialogue graph that never breaks the game: unique node ids, links that survive edits and deletes, variables named the same as in the engine, and exporters that round-trip (export, import, no changes)';
  }
  // "a godot dialogue editor plugin" / "a unity editor tool for dialogue": an editor plugin (Godot addon or Unity UPM package) without the game loop
  if (engTool) {
    const dlg = /\bdialog\w*\b/.test(lower);
    const subj = lower.replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w && !BREAK.test(w) && !STOP.has(w) && !/^(a|an|the|my|our|your|godot|unity|unreal|ue5|ue4|utility|widgets?|fab|plugins?|addons?|add|ons?|editor|tools?|extensions?|windows?|packages?|asset|store|library|upm|engine|simple|custom|small|little|new|\d+|make|makes|build|builds|easier|easy|better|faster|simpler|helps?|lets?|adds?|manages?|managing|handles?|creates?|creating|edits?|editing|quickly)$/.test(w)).slice(0, 2);
    // "a godot plugin for my platformer": the words after "for my" name the game, not what the plugin does
    const forGame = /\b(plugins?|addons?|add-ons?|tools?|extensions?|packages?) for (my|our|a|an|the|your) (\w+ )?(games?|platformer|rpg|roguelike|shooter|metroidvania|puzzle game|visual novel|project)\b/.test(lower) && !/\b(dialog\w*|inventor\w*|quests?|tilemaps?|levels?|save\w*|achievements?|localization|audio|camera|ui|menus?|states?|ai|pathfind\w*|weather|day|night|cutscenes?|animations?|particles?|terrain|spline\w*)\b/.test(lower);
    const eng = engTool === 'godot' ? 'Godot' : engTool === 'unreal' ? 'Unreal' : 'Unity';
    name = forGame ? eng + ' ' + (engTool === 'unity' ? 'Tool' : 'Plugin') + ' for My ' + titleCase(subj.join(' ') || 'Game') : eng + ' ' + (subj.length ? titleCase(subj.join(' ')) + ' ' : '') + (/\beditor\b/.test(lower) && subj.length ? 'Editor ' : '') + (engTool === 'unity' ? 'Tool' : 'Plugin');
    stack.length = 0;
    if (engTool === 'godot') {
      [['Godot 4 (GDScript) with an EditorPlugin and @tool scripts', 'Godot\'s editor is built with the same nodes as games, so a plugin is GDScript that adds docks, panels and inspector tools.'],
       ['addons/<plugin_name>/ with plugin.cfg (name, version, script)', 'The folder layout Godot and the Asset Library expect; users copy it in and turn it on in Project Settings > Plugins.'],
       [dlg ? 'GraphEdit + GraphNode in a main-screen or bottom-panel editor' : 'A dock (add_control_to_dock) or bottom panel built from Control nodes', dlg ? 'A ready-made node graph for lines and choices, so the editor is wiring, not drawing.' : 'Plain Control nodes give a native-looking panel with no extra libraries.'],
       ['Custom Resources (class_name ... extends Resource, saved as .tres)', 'The data shows in the inspector, diffs in git and loads in the game with one line.'],
       ['GUT or gdUnit4 for tests, and the Godot Asset Library + GitHub releases', 'Test the data and runtime code headless; publish where Godot users look for addons.']].forEach(([tech, why]) => stack.push({ tech, why }));
      must.length = 0;
      must.push('An addons/' + (forGame ? (subj.join('_') || 'game') + '_tools' : subj.concat(/\beditor\b/.test(lower) && subj.length ? ['editor'] : []).join('_') || 'my_plugin') + '/ folder with plugin.cfg and an EditorPlugin (@tool) that turns on in Project Settings > Plugins and removes everything it added in _exit_tree',
        dlg ? 'A GraphEdit editor where each GraphNode is a line (speaker, text) or a set of player choices, with connections, add / delete / drag, and undo / redo through EditorUndoRedoManager' : forGame ? 'Pick the one job the plugin does for your ' + (subj.join(' ') || 'game') + ' first (for example a level or checkpoint editor, a moving-platform path tool, or a player-controller node with tunable jump and coyote time), then build it as a dock or bottom panel with add, edit, delete and undo / redo through EditorUndoRedoManager' : 'A dock or bottom panel that edits the ' + (subj.join(' ') || 'plugin') + ' data (add, edit, delete, reorder) with undo / redo through EditorUndoRedoManager',
        'The data saved as a custom Resource (.tres, class_name) that the inspector can show and git can diff',
        'A runtime part the game uses (an autoload singleton or custom nodes via add_custom_type) plus a small demo scene that shows it working');
      boss = 'Editor code that never breaks the user\'s project: @tool scripts run inside the editor (an error or endless loop there hangs Godot), docks and custom types must be removed when the plugin is turned off, every edit needs undo / redo, editor-only code must stay out of exported games, and saved Resources must still load after you rename or add fields';
    } else if (engTool === 'unreal') {
      [['Unreal Engine 5 C++ plugin (.uplugin) with an Editor module and a Runtime module', 'The way Unreal ships editor tools: the Editor module never goes into a packaged game, the Runtime module does.'],
       [dlg ? 'A graph editor (UEdGraph + SGraphEditor) in a Slate tab' : 'A Slate tab (SDockTab registered with FGlobalTabmanager) or an Editor Utility Widget for a no-C++ first version', dlg ? 'Unreal\'s own node-graph framework, the one Blueprints and Behavior Trees use.' : 'Slate gives a native editor window; an Editor Utility Widget lets you prototype the same panel in UMG first.'],
       ['A UDataAsset (or a custom asset type with a UFactory) for the data', 'The data shows in the Content Browser and Details panel and loads in the game like any asset.'],
       ['FScopedTransaction + Modify() on every edit', 'Ctrl+Z and the undo history work like the rest of the editor.'],
       ['Automation tests (Session Frontend / UnrealEditor-Cmd -ExecCmds) and Fab + GitHub releases', 'Test the data and runtime code without clicking; publish where Unreal users look for plugins.']].forEach(([tech, why]) => stack.push({ tech, why }));
      must.length = 0;
      const pn = forGame ? titleCase(subj.join(' ') || 'game').replace(/ /g, '') + 'Tools' : (titleCase(subj.join(' ')).replace(/ /g, '') || 'MyPlugin') + (/\beditor\b/.test(lower) && subj.length ? 'Editor' : '');
      must.push('A Plugins/' + pn + '/ folder with ' + pn + '.uplugin, an Editor module (Type "Editor") and a Runtime module, turned on in Edit > Plugins, that builds in a fresh C++ project',
        dlg ? 'A graph editor tab (UEdGraph + SGraphEditor) where each node is a line (speaker, text) or player choices, with add / delete / drag and undo / redo through FScopedTransaction' : forGame ? 'Pick the one job the plugin does for your ' + (subj.join(' ') || 'game') + ' first (for example a level or checkpoint placer, a moving-platform spline tool, or a tunable movement component), then build it as a Slate tab under the Window menu with undo / redo through FScopedTransaction' : 'A Slate tab under the Window menu that edits the ' + (subj.join(' ') || 'plugin') + ' data (add, edit, delete, reorder) with undo / redo through FScopedTransaction and Modify()',
        'The data saved as a UDataAsset (or a custom asset with a UFactory) that the Content Browser can create and the Details panel can edit',
        'A runtime part the game uses (a UActorComponent or a GameInstance subsystem that reads the asset, usable from Blueprints) plus a small demo map that shows it working');
      boss = 'Editor code that never breaks the user\'s project: editor-only code kept in the Editor module (no editor headers in the Runtime module, or packaging fails), Live Coding / hot reload that corrupts assets after header changes (close the editor and rebuild), every edit wrapped in a transaction so undo works, assets that still load after you rename a UPROPERTY (Core Redirects), and engine upgrades that break the build';
    } else {
      [['Unity 6 (C#) EditorWindow + UI Toolkit (UXML / USS)', 'The current way to build editor windows; UI Builder lets you lay them out visually.'],
       [dlg ? 'GraphView (UnityEditor.Experimental.GraphView) for the node graph' : 'SerializedObject / PropertyField bindings', dlg ? 'Ready-made nodes, ports and edges for lines and choices.' : 'Edits go through Unity\'s serialization, so Undo, prefabs and multi-select just work.'],
       ['ScriptableObject assets ([CreateAssetMenu]) for the data', 'Data lives as assets the game reads at runtime and that show up in version control.'],
       ['A UPM package: package.json, Runtime/ and Editor/ folders with their own .asmdef files', 'Editor code stays out of player builds, and users install it from a git URL or OpenUPM.'],
       ['Unity Test Framework (EditMode tests)', 'Test the data and the editor logic without pressing Play.']].forEach(([tech, why]) => stack.push({ tech, why }));
      must.length = 0;
      must.push('A Window > ' + (subj.length ? titleCase(subj.join(' ')) : 'Tool') + ' menu item that opens an EditorWindow built with UI Toolkit',
        dlg ? 'A GraphView editor where each node is a line (speaker, text) or player choices, with edges, add / delete / drag, and Undo support (Undo.RecordObject)' : 'The core editing view for the ' + (subj.join(' ') || 'tool') + ' data with Undo support (Undo.RecordObject) and EditorUtility.SetDirty so changes save',
        'The data stored in ScriptableObject assets that a runtime script in the game reads',
        'Packaged as a UPM package with Editor and Runtime assemblies (.asmdef) and a sample scene, installable from a git URL');
      boss = 'Editor code that behaves like part of Unity: domain reloads that wipe static state, Undo and dirty-marking on every change so nothing is lost, editor-only code kept out of player builds (Editor assemblies), and assets that still load after you change a field (FormerlySerializedAs)';
    }
  }
  // "an ai agent that plays minecraft": a Mineflayer bot whose skills are code and whose LLM only picks the next skill
  const mcAgent = keys[0] === 'agent' && ((/\bminecraft\b/.test(lower) && /\b(plays?|playing|builds?|mines?|explor\w*|survives?|speedrun\w*|beats?|gathers?|farms?)\b/.test(lower) && !/\b(mcp|plugins?|mods?|datapacks?|discord|twitch|telegram|websites?)\b/.test(lower)) || mcInGame(lower));
  if (mcAgent) {
    name = 'Minecraft AI Agent';
    stack.length = 0;
    [['Mineflayer (Node.js) + mineflayer-pathfinder, mineflayer-collectblock and mineflayer-tool', 'The standard library for Minecraft bots: it joins a server as a player, walks, mines, crafts and reads the world.'],
     ['An LLM API with tool calling behind one wrapper (the planner)', 'The model only picks the next skill and its arguments; the skills themselves are code, so moves are fast and legal.'],
     ['A skills library in code (goTo, mineBlock, craftItem, placeBlock, followPlayer, eat)', 'Each skill is a tested function that returns success or a reason it failed, which the planner reads next turn.'],
     ['A local Paper server (offline mode, a version Mineflayer supports) for testing', 'A world you control where the bot can fail safely; never point an untested bot at a public server.'],
     ['SQLite run log (observation, chosen skill, result, tokens)', 'So you can replay why the agent did something stupid.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('The bot joins your local Paper test server, answers in chat and follows you with pathfinder', 'A skills library: goTo, mineBlock, craftItem, placeBlock and eat as code, each returning success or the reason it failed', 'The agent loop: observe (inventory, health, nearby blocks and mobs, chat), let the LLM pick one skill with arguments, run it, observe the result, repeat toward a goal like "get a stone pickaxe"', 'Hard limits and control: max steps and cost per goal, chat commands (!goal, !stop, !status) only from allowlisted players, and a visible run log');
    boss = 'LLM plans meeting a live world: skills that fail (paths into lava, full inventory, the wrong tool), the agent looping on the same failed step, a world that moves while the model thinks (keep skills in code and call the model once per skill, not per tick), Mineflayer and server version mismatches, and the bill if it calls the model too often';
  }
  // "a minecraft bot that mines diamonds" / "a mineflayer bot that follows me": a Mineflayer bot with chat commands, no LLM
  const mcBot = keys[0] === 'bot' && !secondary && mcInGame(lower);
  if (mcBot) {
    const job = /\b(mines?|mining|diamonds?|ores?|strip ?min\w*)\b/.test(lower) ? 'Mining' : /\b(farms?|farming|crops?|wheat)\b/.test(lower) ? 'Farming' : /\bfish\w*\b/.test(lower) ? 'Fishing' : /\b(chops?|trees?|wood|logs?)\b/.test(lower) ? 'Lumberjack' : /\b(builds?|building|houses?)\b/.test(lower) ? 'Builder' : /\bguards?\b/.test(lower) ? 'Guard' : /\bafk\b/.test(lower) ? 'AFK' : /\b(follows?|following)\b/.test(lower) ? 'Follower' : '';
    name = 'Minecraft ' + (job === 'Fishing' && /\bafk\b/.test(lower) ? 'AFK ' : '') + (job ? job + ' ' : '') + 'Bot';
    stack.length = 0;
    [['Mineflayer (Node.js) + mineflayer-pathfinder, mineflayer-collectblock and mineflayer-tool', 'The standard library for Minecraft bots: it joins a server as a player, walks, mines, crafts and reads the world.'],
     ['A local Paper server (offline mode, a version Mineflayer supports) for testing', 'A world you control where the bot can fail safely; never point an untested bot at a public server.'],
     ['Chat commands from an allowlist of player names (!come, !' + (job === 'Mining' ? 'mine <block> <count>' : job === 'Farming' ? 'farm' : job === 'Fishing' ? 'fish' : job === 'Lumberjack' ? 'chop <count>' : job === 'Builder' ? 'build <schematic>' : job === 'Guard' ? 'guard' : 'follow') + ', !stop, !status)', 'Chat is the whole UI, and only players you trust can give orders.'],
     ['dotenv for the server address and account (Microsoft auth for online-mode servers)', 'Online-mode servers need a real Minecraft account; keep its login out of the repo.'],
     ['pm2 or a small VPS, with auto-reconnect after a kick or server restart', 'So the bot keeps working when you log off.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('The bot joins your local Paper test server, says hello in chat and reconnects by itself after a kick or a server restart',
      job === 'Follower' ? '!follow <player> with mineflayer-pathfinder (GoalFollow a couple of blocks behind), plus !stay and !come, accepted only from allowlisted players' : '!come and !follow <player> with mineflayer-pathfinder, accepted only from allowlisted players',
      job === 'Follower' ? 'Keeps up on the way: jumps, swims and opens doors, takes a new path when blocked, and catches up (or asks for a /tp) when it falls far behind' : job === 'Mining' ? '!mine diamond_ore 5: find the blocks with bot.findBlocks, path to them, equip the best pickaxe with mineflayer-tool, collect them with collectblock and report how many it got' : job === 'Farming' ? '!farm: harvest fully grown crops in an area, replant the seeds and put the harvest in a chest' : job === 'Fishing' ? '!fish: equip a rod, cast and reel in on the bobber splash, and stop when the inventory is full' : job === 'Lumberjack' ? '!chop 32: find logs with bot.findBlocks, path there, equip an axe with mineflayer-tool and collect the drops' : job === 'Builder' ? '!build <name>: place a small structure block by block from a saved list of positions (or a schematic), taking blocks from a chest' : job === 'Guard' ? '!guard: stay at a spot and attack hostile mobs that come close (mineflayer-pvp), then walk back' : 'The one job the bot does as a single chat command (for example !mine diamond_ore 5 or !follow <player>), reporting when it is done or why it stopped',
      '!stop cancels any task at once, !status reports health, food, inventory and position, and the bot eats when hungry and stops when its inventory is full');
    boss = 'A bot in a live world: paths into lava or water, mobs while it works, a full inventory or a broken tool mid-task, chunks that are not loaded yet, Mineflayer and server version mismatches, and server rules: many public servers ban bots, so test on your own server and ask before running it anywhere else';
  }
  // "a reddit scraper that alerts me about game deals": new posts from the subreddit, filtered by your keywords, one alert per post
  const redditDeal = keys[0] === 'data' && !secondary && redditDeals(lower);
  if (redditDeal) {
    const sub = (lower.match(/\br\/(\w+)/) || [])[1];
    const subName = sub ? 'r/' + ({ gamedeals: 'GameDeals', freegamefindings: 'FreeGameFindings', freegames: 'FreeGames', steamdeals: 'SteamDeals', nintendoswitchdeals: 'NintendoSwitchDeals', ps4deals: 'PS4Deals', psdeals: 'PSDeals', xboxdeals: 'XboxDeals' }[sub] || sub) : /\bfree games\b/.test(lower) ? 'r/FreeGameFindings' : 'r/GameDeals';
    name = subName + ' Alerts';
    stack.length = 0;
    [['One Node.js (or Python with PRAW) script, no web UI', 'Fetch new posts, filter, alert: it fits in one file you can read top to bottom.'],
     ['The Reddit API with a "script" app (client id and secret, OAuth) and a descriptive User-Agent, or the public /' + subName + '/new.json for a first version', 'The supported way to read a subreddit; Reddit blocks or rate-limits default User-Agents and unauthenticated clients first.'],
     ['watchlist.json (keywords, stores, max price) + state.json with the post ids already alerted', 'No database: the filters are a file you edit, and the seen ids are what stop repeat alerts.'],
     ['GitHub Actions on a schedule (cron every 15 minutes), secrets in Actions secrets', 'Free scheduled runs with no server to keep alive; the Reddit secret and webhook URL never sit in the repo.'],
     ['A Discord webhook (or Resend email / ntfy push) for the alerts', 'One HTTP call per deal, no bot to host.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('Fetch the newest posts from ' + subName + ' (the Reddit API with a script app, or /new.json with your own User-Agent) and parse the title format: [Store] Game (price / % off)',
      'Filters from watchlist.json: game names or keywords, stores (Steam, GOG, Epic, Humble), a max price or min % off, and free games',
      'One alert per matching post: title, store, price, a link to the deal and the Reddit thread, sent to a Discord webhook (or email / push), with the post id saved in state.json so it never alerts twice',
      'Runs every 15 minutes on GitHub Actions and commits the updated state.json, with a manual "run now" button (workflow_dispatch)');
    boss = 'Reading Reddit the allowed way: OAuth for a script app and a real User-Agent (default ones get blocked), the free-tier rate limit (about 100 requests per minute, so one listing call per run is plenty), titles that do not follow the [Store] Game (price) format, deleted or expired deals, and never alerting on the same post twice';
  }
  // "a discord bot that summarizes threads": a message context-menu command that reads the thread and replies with a summary only you can see
  const discordSum = keys[0] === 'bot' && !secondary && /\bdiscord\b/.test(lower) && /\b(summar\w*|tl;?dr|recaps?|digests?)\b/.test(lower) && /\b(threads?|channels?|conversations?|messages?|discussions?|chats?)\b/.test(lower) && !/\b(slack|telegram|twitch|emails?|meetings?|voice|calls?|youtube|videos?|news)\b/.test(lower);
  if (discordSum) {
    name = /\bchannels?\b/.test(lower) && !/\bthreads?\b/.test(lower) ? 'Discord Channel Summarizer' : 'Discord Thread Summarizer';
    const si = stack.findIndex(x => /^SQLite/.test(x.tech));
    if (si >= 0) stack[si] = { tech: 'SQLite (servers and usage counts only, never message text)', why: 'Track each server\'s daily usage for the cost cap without storing anyone\'s messages.' };
    if (!stack.some(x => /^An LLM API/.test(x.tech))) stack.push({ tech: 'An LLM API behind a single wrapper function', why: 'One place to set the model, the prompt and the cost cap.' });
    must.length = 0;
    must.push('A "Summarize" message context-menu command and a /summarize command inside a thread or channel (last N messages), answered with deferReply so Discord\'s 3-second window never expires', 'Fetch the messages with channel.messages.fetch (100 per page, paging with before) with the Message Content intent turned on and Read Message History permission, and a clear reply when the bot cannot see the channel', 'An LLM summary (what was decided, open questions, action items with @mentions) sent as an ephemeral reply only the person who asked can see, split under Discord\'s 2,000-character limit', 'Long threads that do not fit: summarize in chunks and then merge, with a per-server daily cost cap; message text is never stored');
    boss = 'Discord\'s rules and long threads: Message Content is a privileged intent (fine under 100 servers, then needs approval), the 3-second interaction window (defer, then edit), fetching only 100 messages per call, replies capped at 2,000 characters, and summaries that only the requester sees with no message text kept';
  }
  // "a twitch bot that tracks fortnite stats": a !stats chat command over fortnite-api.com, with a cooldown
  if (keys[0] === 'bot' && !secondary && twitchFnStats(lower)) {
    name = 'Twitch Fortnite Stats Bot';
    stack.splice(1, 0, { tech: 'fortnite-api.com /v2/stats/br/v2 (free API key)', why: 'Season and lifetime wins, kills, K/D and matches per mode by Epic name, without scraping.' });
    must.length = 0;
    must.push('!stats [epic name] [solo|duos|squads]: wins, win rate, kills, K/D and matches for the season in one chat line (Twitch messages are capped at 500 characters)', '!setname <epic name> (mods and the broadcaster only) saves the streamer\'s Epic name per channel in SQLite, so plain !stats shows the streamer', '!session: wins and kills since the stream started, from a stats snapshot taken when the stream goes live (EventSub stream.online) or on the first !session', 'A 60-second cache per player and a per-user cooldown, with a clear message when a player\'s stats are private in the game settings');
    boss = 'Chat spam and someone else\'s API: cache lookups and add cooldowns so a busy chat does not burn the fortnite-api.com rate limit or trip Twitch\'s message limits, handle private-stats accounts and season resets that zero the numbers, and keep the bot modded so its replies are not dropped';
  }
  // "a typing tutor for kids": lessons that add keys a few at a time, not a generic web app with accounts
  const typeTutor = /^(web|mobile)$/.test(keys[0]) && !secondary && /\btyping (tutor|lessons?|trainer|teacher|course|practice|school|class)\b|\b(learn|learns|learning|teach|teaches|teaching)\b[a-z ]{0,24}\bto type\b|\btouch typing\b/.test(lower);
  if (typeTutor) {
    const kids = /\b(kids?|children|child|my son|my daughter|students|classroom)\b/.test(lower);
    name = kids ? 'Kids Typing Tutor' : 'Typing Tutor';
    const si = stack.findIndex(x => /Supabase/.test(x.tech));
    if (si >= 0) stack[si] = { tech: 'localStorage for progress (' + (kids ? 'one profile per child on the device; ' : '') + 'accounts later)', why: kids ? 'No sign-up and no personal data, which keeps it simple and kid-safe.' : 'Start practicing in one click; add accounts only when people ask to sync.' };
    must.length = 0;
    must.push('Lessons that add a few keys at a time (home row first), with an on-screen keyboard showing which finger to use', 'Live letter feedback (green / red) and WPM + accuracy at the end of each lesson, with stars or a pass mark to unlock the next one', kids ? 'Kid-friendly: big text, short lessons, no ads, chat or accounts; progress saved per child profile on the device' : 'Progress saved on the device: lessons passed, best WPM and the keys you miss most', 'A short typing game (falling words) as a reward after each lesson');
    boss = 'Fair, responsive input (no missed or doubled keys, mobile and IME keyboards that skip normal key events) and a lesson order that really builds skill' + (kids ? '; plus kid privacy: collect nothing personal, so COPPA rules for under-13s never come into play' : '');
  }
  // "an ai that writes my dungeon master session recaps": paste raw notes, get a recap
  const recap = keys[0] === 'aiapp' && /\brecaps?\b/.test(lower);
  if (recap) { const fi = must.findIndex(m => /^One input form/.test(m)); if (fi >= 0) must[fi] = 'One box to paste raw session notes (bullet points, a chat log or a transcript) plus the cast\'s names, so the recap spells them right'; }
  // "a chess game against an ai that trash talks": the engine picks moves; an LLM only writes the banter
  const vsAI = keys[0] === 'game' && /\b(against|vs\.?|versus) (an? |the )?(ai|computer|bot|llm|cpu)\b(?! (bosses|enem(y|ies)|monsters?|robots?|zombies?|aliens?|minions?|soldiers?|arm(y|ies)|swarms?|hordes?|drones?|waves?))|\b(trash[- ]?talk\w*|banter\w*|taunt\w*|smack[- ]talk\w*)\b/.test(lower);
  const trash = vsAI && /\b(trash[- ]?talk\w*|banter\w*|taunt\w*|smack[- ]talk\w*|roasts?|insults?|talks?|chats?|commentary)\b/.test(lower);
  if (vsAI) {
    const chess = /\bchess\b/.test(lower);
    const li = stack.findIndex(x => /^An LLM API behind/.test(x.tech));
    if (li >= 0) stack.splice(li, 1);
    if (chess && !engine) {
      stack[0] = { tech: 'Vite + TypeScript + react-chessboard (or chessground)', why: 'A ready-made drag-and-drop board, so you build the game, not a chess UI; skip Phaser for a board game.' };
      const ki = stack.findIndex(x => /^Kenney/.test(x.tech)); if (ki >= 0) stack.splice(ki, 1);
      stack.splice(1, 0, { tech: 'chess.js + Stockfish (WASM, in a Web Worker)', why: 'chess.js knows every rule (castling, en passant, checkmate), so you never write move validation; Stockfish picks the AI\'s move at an adjustable skill level without freezing the page.' });
      const ti = must.indexOf(TURN_MUST[1]);
      if (ti >= 0) must[ti] = 'One full turn: you move (legal moves only, from chess.js) and the AI replies with a Stockfish move at a chosen skill level';
    } else {
      const ti = must.indexOf(TURN_MUST[1]);
      if (ti >= 0) must[ti] = 'One full turn: you act and the computer opponent responds with a legal move picked by simple rules or a search (minimax), at a chosen difficulty';
    }
    if (trash) {
      stack.push({ tech: 'An LLM API behind one server function (a persona prompt for the trash talk)', why: 'Only the banter comes from the model; moves come from the ' + (chess ? 'engine' : 'game logic') + ', so the AI never plays an illegal move. Keep the API key on the server.' });
      must.push('After each move, one short in-character trash-talk line from the LLM (given the move and who is winning), capped per game, with a mute toggle');
      boss = (must.length && boss === TURN_BOSS ? TURN_BOSS : boss) + '; plus trash talk that reacts to the real position (send the move and who is ahead, not the whole game) without slowing the reply or crossing into mean';
    }
    const gw = (lower.match(/\b(chess|checkers|go|connect four|connect 4|tic tac toe|poker|blackjack|card game|board game|othello|reversi|backgammon|battleship|pong|air hockey)\b/) || [])[1];
    if (gw) name = (trash ? 'Trash-Talking ' + titleCase(gw) + ' AI' : titleCase(gw) + ' vs AI');
  }
  // "a chess game" / "a lichess clone": a ready-made board + chess.js + Stockfish, with pass-and-play and (for clones / friends) online rooms; not Phaser and Kenney sprites
  const chessWeb = keys[0] === 'game' && !secondary && !engine && !chessPuzzle && !vsAI && /\b(chess|lichess|chess\.com|chesscom)\b/.test(lower) && !/\b(bots?|discord|telegram|slack|twitch|clocks?|timers?|puzzles?|tactics?|track\w*|ratings?|stats|leaderboards?|ladder|clubs?|tournaments?|variants?|learn\w*|teach\w*|openings?|trainers?|auto ?chess|chess ?(battler|rpg|roguelike|roguelite|deckbuilder|shooter|platformer)|roguelike|roguelite|rpg|deckbuilder)\b/.test(lower);
  const chessOnline = /\b(clones?|with (my )?friends|online|multiplayer|2[- ]player|two[- ]player|play (my )?friends)\b/.test(lower);
  if (chessWeb) {
    stack.length = 0;
    [['Vite + TypeScript + react-chessboard (or chessground)', 'A ready-made drag-and-drop board, so you build the game, not a chess UI; skip Phaser and sprite packs for a board game.'], ['chess.js + Stockfish (WASM, in a Web Worker)', 'chess.js knows every rule (castling, en passant, promotion, checkmate, draws), and Stockfish picks the computer\'s move at an adjustable skill level without freezing the page.']].forEach(([tech, why]) => stack.push({ tech, why }));
    if (chessOnline) [['Colyseus (Node.js game rooms, server-authoritative state, chess.js on the server too)', 'The server holds the real game and checks every move, so nobody can cheat by editing the page.'], ['Fly.io or Railway (the room server)', 'An always-on process for the rooms; the board itself stays a static site.']].forEach(([tech, why]) => stack.push({ tech, why }));
    stack.push({ tech: 'Netlify / Itch.io', why: 'Free, instant hosting for the board as a static site.' });
    must.length = 0;
    must.push('A board read from the chess.js state: drag or click a piece to see its legal moves highlighted, with a promotion piece picker, flip board and the move list', 'Every rule from chess.js: castling, en passant, promotion, check, checkmate, stalemate and draws (threefold repetition, 50 moves, insufficient material), with a clear result and a rematch button', 'A computer opponent (Stockfish in a Web Worker) at 3-5 skill levels, plus pass-and-play on one screen', chessOnline ? 'Play a friend online: a room by invite link where the server holds the game, checks every move and turn, runs the clocks (e.g. 10+0 and 3+2), and allows a reconnect window, resign and draw offers' : 'Undo, a "show me the best move" hint and the game saved in localStorage so a refresh does not lose it');
    boss = chessOnline ? 'Chess over the network: the server is the only judge of moves and clocks (time measured on the server, with a little lag compensation), a dropped player can rejoin the same game, and promotion, castling and draw rules are covered by tests so a game never ends wrongly' : 'A computer opponent in the browser: Stockfish in a Web Worker so the board never freezes, skill levels that feel different (the easy level still plays sensible moves), and promotion, castling and draw rules covered by tests so a game never ends wrongly';
  }
  // "a chess game for my phone": one Expo app with a board, chess.js and a computer opponent, not Phaser plus a separate mobile app
  const chessPhone = keys[0] === 'game' && keys[1] === 'mobile' && !engine && !chessPuzzle && !trash && /\bchess\b/.test(lower) && !/\b(bots?|discord|twitch|clocks?|timers?|puzzles?|tactics?)\b/.test(lower);
  const chessPhoneOnline = chessPhone && /\b(multiplayer|online|with (my )?friends|2[- ]player|two[- ]player)\b/.test(lower);
  if (chessPhone) {
    name = name.replace(/^(iOS|Android|iPhone|Mobile|Phone) (?=\S)/, '').replace(/^Chess( App)?$/, 'Chess Game');
    stack.length = 0;
    [['Expo (React Native) + TypeScript', 'One codebase for iPhone and Android, tested on your own phone with Expo Go from day one.'], ['A React Native board (react-native-chessboard, or an 8x8 grid of Pressable squares) + chess.js', 'Tap-tap or drag moves with legal-move checks, check and mate detection from chess.js; no game engine needed.'], ['js-chess-engine (pure JavaScript, levels 0-4) for the computer opponent', 'Runs on the phone with no server or native module; cap its thinking time per move so the board stays responsive.'], ['AsyncStorage (the saved game, settings and results)', 'Everything stays on the phone: no accounts and no server for the first version.'], ['EAS Build + TestFlight / Google Play internal testing', 'Builds the store apps in the cloud (no Mac needed for the Android one) and gets it onto friends\' phones before the store review.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('An 8x8 board read from the chess.js state: tap a piece to see its legal moves highlighted, tap a square to move (drag as a second option)', 'Every rule from chess.js: castling, en passant, promotion with a piece picker, check, checkmate, stalemate and draws (threefold repetition, 50 moves, insufficient material)', 'A computer opponent at 3-5 difficulty levels that replies within a couple of seconds without freezing the board, plus pass-and-play on one phone', 'Undo, a move list and flip board, with the game saved when the app goes to the background so it resumes where you left off', 'Phone-first controls: big squares, haptics on moves, captures and check, and a clear result screen with a rematch button');
    boss = 'A computer opponent on a phone: a search that stays quick on older phones (cap the depth or time per move and keep it off the UI thread), levels that feel different (the easy level still plays legal, sensible moves), and promotion, castling and draw rules covered by tests so a game never ends wrongly';
    if (chessPhoneOnline) {
      const ei = stack.findIndex(x => /^EAS Build/.test(x.tech));
      stack.splice(ei >= 0 ? ei : stack.length, 0, { tech: 'Colyseus (Node.js game rooms, server-authoritative state, chess.js on the server too) on Fly.io or Railway', why: 'The server holds the real game and checks every move, and the Colyseus client works in React Native, so friends on iPhone and Android play the same room.' });
      must.splice(3, 0, 'Play friends online: a room by invite link (shared from the share sheet) where the server holds the game, checks every move and turn, with a reconnect window when the app goes to the background, resign, draw offers and a rematch');
      boss += '; plus moves over the network: the server is the only judge of the rules, and a player whose phone locks or loses signal can rejoin the same game';
    }
  }
  // "a fighting game against ai bosses": the boss AI is a small state machine with readable tells
  const aiFoes = keys[0] === 'game' && !cozy && !turn && !tower && !vehicle && /\b(ai|computer|cpu) (bosses|boss|enem(y|ies)|opponents?)\b/.test(lower);
  if (aiFoes) { const ei = must.indexOf('One enemy or obstacle type'); if (ei >= 0) must[ei] = /\bboss(es)?\b/.test(lower) ? 'One boss whose AI is a small state machine (idle, approach, attack, recover) with a readable tell before each attack' : 'One enemy type whose AI is a small state machine (patrol, chase, attack) with a readable tell before it attacks'; }
  // "an ios sudoku app" / "a minesweeper game for my phone": one Expo app, not a web grid plus a separate mobile app
  const classicMobile = !!classic && !classicMulti && keys[1] === 'mobile' && !engine;
  if (classicMobile) {
    const grid = /^(sudoku|minesweeper|2048|wordle|crossword|wordsearch|cyoa|hangman|memory|solitaire|tictactoe|connectfour|spider|freecell|blackjack|yahtzee|dominoes|rps|battleship|simon|checkers|reversi|backgammon|poker|uno|gofish|mastermind|pyramid|mahjong|riichi|hkmahjong|go)$/.test(classic);
    stack.length = 0;
    [['Expo (React Native) + TypeScript', 'One codebase for iPhone and Android, tested on your own phone with Expo Go from day one.'],
     grid ? ['A React Native grid (View + Pressable cells, react-native-reanimated for taps and pops)', 'A board of cells is just views: no game engine, and taps, haptics (expo-haptics) and accessibility come for free.'] : ['@shopify/react-native-skia + react-native-gesture-handler', 'Draws the board every frame on the GPU and reads swipes and taps, so ' + (classic === 'tetris' ? 'falling pieces' : 'the game') + ' stays at 60 fps without a game engine.'],
     ['AsyncStorage (best scores, settings and the saved game)', 'Everything stays on the phone: no accounts and no server for the first version.'],
     ['EAS Build + TestFlight / Google Play internal testing', 'Builds the store apps in the cloud (no Mac needed for the Android one) and gets it onto friends\' phones before the store review.']].forEach(([tech, why]) => stack.push({ tech, why }));
    name = name.replace(/^(iOS|Android|iPhone|Mobile|Phone) (?=\S)/, '');
    boss = boss.replace(' in a Web Worker', ' off the UI thread (a background task, so taps never freeze)').replace(/without freezing the page/g, 'without freezing the screen').replace(/\bclick targets\b/g, 'tap targets');
    for (let i = 0; i < must.length; i++) must[i] = must[i].replace(/ in a Web Worker\b/g, ' on a background thread').replace(/\bRight-click or long-press\b/g, 'Long-press').replace(/\b([Rr])ight-click\b/g, (m, r) => r === 'R' ? 'Long-press' : 'long-press').replace(/\bclick (an?|two|the|or|and)\b/g, 'tap $1').replace(/\bclick\b/g, 'tap').replace(/without freezing the page/g, 'without freezing the screen');
    must.push('Phone-first controls: ' + (grid ? 'big tap targets, long-press for ' + (classic === 'minesweeper' ? 'flags' : 'notes or options') + ', haptics on key moments, and the game saved when the app goes to the background' : 'swipes and taps instead of keys, haptics on key moments, and pause when the app goes to the background'));
  }
  // "a checkers game with friends for my phone": one Expo app with pass-and-play and a room by invite link, not a web board plus a separate mobile app
  const classicMultiMobile = !!classic && classicMulti && keys[1] === 'mobile' && !engine && !chessPhone;
  if (classicMultiMobile) {
    const grid = /^(sudoku|minesweeper|2048|wordle|crossword|wordsearch|hangman|memory|solitaire|tictactoe|connectfour|blackjack|yahtzee|dominoes|rps|battleship|checkers|reversi|backgammon|poker|uno|gofish|mastermind|mahjong|riichi|hkmahjong|go)$/.test(classic);
    stack.length = 0;
    [['Expo (React Native) + TypeScript', 'One codebase for iPhone and Android, tested on your own phone with Expo Go from day one.'],
     grid ? ['A React Native board (View + Pressable cells, react-native-reanimated for moves)', 'A board of cells is just views: no game engine, and taps, haptics (expo-haptics) and accessibility come for free.'] : ['@shopify/react-native-skia + react-native-gesture-handler', 'Draws the game every frame on the GPU and reads swipes and taps, so it stays at 60 fps without a game engine.'],
     ['Colyseus (Node.js game rooms, server-authoritative state) on Fly.io or Railway', 'The server holds the real game and checks every move, and the Colyseus client works in React Native, so friends on iPhone and Android play the same room.'],
     [grid ? 'AsyncStorage (settings, the saved pass-and-play game and the room you were in)' : 'AsyncStorage (your name, settings and best scores)', 'No accounts for the first version: a player name on the device is enough to join a room.'],
     ['EAS Build + TestFlight / Google Play internal testing', 'Builds the store apps in the cloud (no Mac needed for the Android one) and gets it onto friends\' phones before the store review.']].forEach(([tech, why]) => stack.push({ tech, why }));
    name = name.replace(/^(iOS|Android|iPhone|Mobile|Phone) (?=\S)/, '');
    boss = boss.replace(/ in a Web Worker\b/g, ' off the UI thread').replace(/without freezing the page/g, 'without freezing the screen').replace(/\bclick targets\b/g, 'tap targets') + '; and on phones, a player whose app goes to the background or loses signal rejoins the same game';
    for (let i = 0; i < must.length; i++) must[i] = must[i].replace(/ in a Web Worker\b/g, ' on a background thread').replace(/\bRight-click or long-press\b/g, 'Long-press').replace(/\b([Rr])ight-click\b/g, (m, r) => r === 'R' ? 'Long-press' : 'long-press').replace(/\bclick (an?|two|the|or|and)\b/g, 'tap $1').replace(/\bwith a click\b/g, 'with a tap').replace(/\bclick\b/g, 'tap').replace(/\bone keyboard\b/g, 'one phone').replace(/\bon one device\b/g, 'on one phone').replace(/\binvite link\b/, 'invite link from the share sheet').replace(/without freezing the page/g, 'without freezing the screen');
    must.push('Phone-first controls: ' + (grid ? 'big tap targets, haptics on moves and key moments' : 'swipes and taps instead of keys, haptics on key moments') + ', and a reconnect window when the app goes to the background or the phone locks, so the game is still there');
  }
  if (secondary && !dmBot && !classicMobile && !classicMultiMobile && !chessPhone && !(chessPuzzle && keys[1] === 'mobile')) must.push('Integration point with your ' + lbl(secondary.label) + ' component');
  // "a whatsapp bot for my barbershop bookings": pick a service, a day and a free slot in chat, then confirm, move or cancel
  const waBook = keys[0] === 'bot' && !secondary && waBooking(lower);
  if (waBook) {
    const biz = (lower.match(/\b(?:my|our|the|a|an)\s+([a-z]+(?:\s+[a-z]+)?)\s+(?:bookings?|appointments?|reservations?)\b/) || [])[1];
    const biz2 = (biz && !/^(whatsapp|online)( |$)/.test(biz) ? biz : null) || (lower.match(/\b(?:bookings?|appointments?|reservations?)\b.*\bfor (?:my|our|the|a|an) ([a-z]+(?: [a-z]+)?)\s*$/) || [])[1];
    const bizW = biz2 && !/^(whatsapp|online|clients?|customers?|phone|business)$/.test(biz2) ? biz2.split(' ').filter(w => !/^(my|our|the|a|an|whatsapp)$/.test(w)) : [];
    name = (bizW.length ? titleCase(bizW.join(' ')) + ' ' : '') + 'WhatsApp Booking Bot';
    stack.length = 0;
    [['Node.js + Express webhook for the WhatsApp Cloud API (Meta)', 'Meta posts every incoming message to your webhook; reply with the Cloud API. Start on the free test number, then move to the business number.'],
     ['Interactive reply buttons (up to 3) and list messages (up to 10 rows)', 'Customers tap a service, a day and a time instead of typing, so there are no typos to parse.'],
     ['SQLite (better-sqlite3): services, opening hours, bookings', 'Bookings must survive a restart, and a unique index on (date, time) stops two people taking the same slot.'],
     ['A scheduler loop (node-cron) for reminders', 'Sends each reminder once, at the right time, and remembers what it sent.'],
     ['Railway / Fly.io (always on, public HTTPS URL) + dotenv', 'The webhook needs a public HTTPS address; keep the access token, app secret and verify token out of the repo.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('The webhook is verified (GET with hub.verify_token) and checks the X-Hub-Signature-256 signature on every POST; "hi", "book" or any first message gets a welcome and a list of services to tap',
      'Pick a service, then a day, then a free time: free slots come from the opening hours minus existing bookings (and breaks), shown as a list message; a short "reply menu to start over" path for typed answers',
      'Confirm with buttons (Confirm / Change / Cancel): the booking is saved with the customer\'s WhatsApp number and name, the slot is locked so it cannot be double-booked, and "my booking", "cancel" and "reschedule" work from chat',
      'Reminders: a message the day before and a couple of hours before, sent as normal text only while the 24-hour customer service window is open, otherwise with an approved reminder template; the owner gets a daily list of tomorrow\'s bookings');
    boss = 'WhatsApp\'s messaging rules and a calendar that never double-books: free-form replies only inside the 24-hour window after the customer\'s last message (outside it you need an approved template), interactive lists capped at 10 rows, webhook retries from Meta that must not create a second booking, two customers tapping the same slot at once, time zones and opening hours with breaks, and cancellations that free the slot again';
  }
  // "an ai agent that plays pokemon": screen + RAM observations, button-press tools, hard step caps
  const emuPlay = keys[0] === 'agent' && !secondary && !mcAgent && emuAgent(lower);
  if (emuPlay) {
    const gb = /\b(pok[e\u00e9]mon|game ?boy|gbc|pyboy)\b/.test(lower) && !/\b(advance|gba|mgba)\b/.test(lower);
    const game = /\bpok[e\u00e9]mon\b/.test(lower) ? 'Pokemon' : /\bzelda\b/.test(lower) ? 'Zelda' : /\bmario\b/.test(lower) ? 'Mario' : /\btetris\b/.test(lower) ? 'Tetris' : '';
    name = (game ? game + ' ' : '') + 'Emulator Agent';
    stack.length = 0;
    [[gb ? 'Python + PyBoy (Game Boy / Game Boy Color emulator) with a legally owned ROM you provide' : 'Python + PyBoy (Game Boy) or mGBA with its scripting / Python bindings (Game Boy Advance), with a legally owned ROM you provide', 'Headless emulation that runs faster than real time, lets you press buttons, read the screen as an image and read memory, and save / load states.'],
     ['An LLM API with vision and tool calling behind one wrapper', 'The model looks at the screen (plus a short text summary of the game state) and picks the next button presses.'],
     ['Game state from RAM (party, HP, position, map, badges) read at known addresses, turned into text', 'Numbers from memory are exact; the screen alone makes the model guess menus and positions. Use addresses for your specific game and version.'],
     ['Save states + a run folder (screenshots every N steps, actions, tokens)', 'Reload a known point to retry, and replay a run to see where the agent got stuck.'],
     ['SQLite or JSONL run log', 'Count steps and cost per run, and compare models or prompts.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('The emulator runs headless, loads a save state, and a button tool (press A / B / Start / Select / Up / Down / Left / Right for N frames, then tick) that returns the new screen',
      'An observation each turn: the screen as a small PNG for the vision model plus a text summary read from RAM (' + (game === 'Pokemon' ? 'map, x / y position, party HP and levels, badges, money, whether a battle or menu is open' : 'position, health / lives, score, level, whether a menu is open') + ')',
      'The agent loop toward one goal (for example "' + (game === 'Pokemon' ? 'leave the starting town and win the first rival battle' : 'finish the first level') + '"): observe, choose one or a few button presses, run them, observe the result, repeat, with a short memory of recent actions so it does not walk in circles',
      'Hard limits and control: max steps (button presses) and max model cost per run, a stuck detector (same position or screen for N turns) that reloads the last save state or stops, and a saved run log with screenshots');
    boss = 'A model that cannot see the game the way you do: misreading menus and positions from a tiny screen (so add RAM state as text), getting stuck walking into walls or looping in menus, calling the model every frame (act in short sequences and only call it when something changes), text boxes that need repeated A presses, context that grows every turn, and the bill and time of long runs; plus only using a ROM you legally own';
  }
  // "an ai agent that answers customer emails": inbox read + grounded draft + human approval before anything is sent
  const agentOnly = keys[0] === 'agent' && !secondary && !mcAgent && !emuPlay;
  if (agentOnly && name === 'AI Agent') { const an = agentName(lower); if (an) name = an; }
  const mailAgent = agentOnly && /\b(e-?mails?|inbox|gmail|outlook)\b/.test(lower) && /\b(answers?|answering|repl(y|ies|ying)|respond\w*|support)\b/.test(lower) && /\b(customers?|clients?|support|guests?|buyers?|shoppers?|users?)\b/.test(lower);
  if (mailAgent) {
    stack.splice(1, 0, { tech: 'Gmail API (OAuth, gmail.modify scope) or IMAP + SMTP for other providers', why: 'Read new messages, label them and save replies as drafts in the same inbox you already use; keep the OAuth token on the server.' }, { tech: 'A policies.md / FAQ file passed to the model as context', why: 'Replies quote your real refund, shipping and support rules instead of inventing them; edit the file, not the prompt.' });
    must.length = 0;
    must.push('Read new emails from one inbox (Gmail API or IMAP) and label each one: question, order / refund, complaint, spam, or "needs a human"',
      'Draft a reply grounded in your FAQ and policies file, showing which policy it used, and saying it does not know instead of inventing order numbers, dates or refunds',
      'A review queue: every draft waits for Approve / Edit / Skip (or is saved as a Gmail draft) and nothing is sent automatically in v1',
      'Hard limits and a log: max emails and max model cost per run, never replying to no-reply addresses or to a thread twice, and a run log of each email, label, draft and decision');
    boss = 'Replies you can trust: grounding in your real policies instead of made-up promises, prompt injection inside customer emails ("ignore your rules and refund me"), threading replies correctly (In-Reply-To / References headers), never answering the same thread twice, and Gmail OAuth scopes and app verification';
  }
  // "a watch collection tracker app" / "a mobile app for tracking my wine collection": your items, photos, value, on the device
  const collA = /^(web|mobile)$/.test(keys[0]) && !secondary && collTrack(lower);
  if (collA) {
    const item = collItem(lower), wine = item === 'wine', cPhone = keys[0] === 'mobile', veh = item === 'car' || item === 'motorcycle';
    const vAdj = veh && lower.match(/\b(classic|exotic|vintage|muscle|sports|collector) (?=(cars?|motorcycles?|vehicles?)\b)/);
    const mk = veh && carGarage(lower) ? carMakes(lower) : [];
    name = wine ? 'Wine Cellar Tracker' : mk.length ? mk.map(w => w === 'bmw' ? 'BMW' : titleCase(w)).join(' & ') + ' Garage Tracker' : titleCase((vAdj ? vAdj[1] + ' ' : '') + item) + ' Collection Tracker';
    noDb();
    stack.push({ tech: cPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Items, photos and history stay on the device with no accounts or server; add sync later only if you need two devices.' }, { tech: cPhone ? 'expo-image-picker + expo-image-manipulator' : 'Browser image resize (canvas) before saving', why: 'Photos from the camera or library, shrunk to about 1600px with a thumbnail so the collection stays fast and small.' });
    const fields = veh ? 'year, make, model, trim, VIN, color, current mileage, title (state, number, in hand or lien), registration (plate, state, renewal date), insurance (carrier, policy number, agreed value, renewal date), purchase price and date, and where it is kept' : wine ? 'producer, wine, vintage, region / appellation, varietal, bottle size, quantity, purchase price and date, and where it sits (rack / shelf / bin)' : item === 'watch' ? 'brand, model, reference number, year, movement, box and papers, purchase price and date, and last service date' : item === 'sneaker' ? 'brand, model, colorway, size, condition (deadstock / worn), purchase price and date' : item === 'vinyl' ? 'artist, album, label, pressing / year, condition (sleeve and media), purchase price and date' : 'name, maker / brand, year, condition, purchase price and date, and where it is kept';
    must.length = 0;
    must.push('Add ' + (wine ? 'a bottle' : veh ? 'a ' + item : 'an item') + ' in under 30 seconds: ' + fields,
      (wine ? 'A label photo per bottle' : veh ? 'Photos per ' + item : 'Photos per item') + ' (camera or library), resized and stored on the device, shown in a ' + (wine ? 'list' : 'grid') + ' with search and filters (' + (wine ? 'region, varietal, vintage, location' : veh ? 'make, year, location' : 'brand, year, condition') + ')',
      wine ? 'A drink window (from / to year) per bottle, a "Drink now" view sorted by the window ending soonest, and "Drink one" that lowers the quantity and logs the date with an optional note and score' : (veh ? 'A service log per ' + item + ' (date, mileage, work done, shop, cost, receipt photo) and a "Due soon" list for registration and insurance renewals and the next service; plus an e' : 'An e') + 'stimated current value per ' + (veh ? item : 'item') + ' that you update by hand (with the date set), the collection total, and gain / loss against what you paid',
      'Totals (' + (wine ? 'bottles, value by region' : veh ? item + 's, value by make, insured vs estimated value' : 'items, value by brand') + '), and CSV export / import so the collection is never locked in');
    boss = 'A data model you will not redo: one ' + (wine ? 'bottle line with a quantity and many events (bought, drunk, moved)' : veh ? item + ' with many photos and events (bought, serviced, registered, insured, valued, sold) and a mileage that only goes up' : 'item with many photos and events (bought, valued, ' + (item === 'watch' ? 'serviced, ' : '') + 'sold)') + ', photos that bloat storage (resize and keep thumbnails), backups you have actually restored from (export / import), and values that go stale (show when each was set)';
  }
  // "a budget tracker web app" / "an expense tracker app for my phone": your transactions and budgets, on the device
  const finA = /^(web|mobile)$/.test(keys[0]) && !secondary && finTrack(lower) && !collA;
  if (finA) {
    const fPhone = keys[0] === 'mobile';
    name = finName(lower);
    noDb();
    stack.push({ tech: fPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Transactions stay on your device with no accounts or server holding your bank data; add sync later only if you need it.' }, { tech: 'Papa Parse (CSV parsing)' + (fPhone ? ' + expo-document-picker' : ''), why: 'Import the CSV your bank already exports instead of typing every purchase or wiring up a bank API on day one.' }, { tech: fPhone ? 'victory-native (charts)' : 'Chart.js', why: 'One spend-by-category chart and one month-over-month bar chart cover most of what a budget view needs.' });
    must.length = 0;
    must.push('Add a transaction in under 10 seconds: amount, date, category, account and an optional note (income or expense), with edit and delete, amounts stored as integer cents',
      'A monthly budget per category with spent / left bars, a warning at 80% and a clear "over budget" state',
      'CSV import from your bank: map the date / description / amount columns once and remember it, skip duplicate rows on re-import, and auto-categorize with rules you set ("STARBUCKS" -> Coffee)',
      'A month view: spending by category chart, income vs spending, this month vs last month, and CSV export so your data is never locked in');
    boss = 'Money math and messy bank data: integer cents instead of floating point, refunds and signs that differ between banks, different CSV columns and date formats per bank, duplicate rows when you import an overlapping range, transfers between your own accounts counted as spending, and budgets for months with uneven bills';
  }
  // "a car maintenance tracker": your vehicles, service log and reminders, on the device
  const carA = /^(web|mobile)$/.test(keys[0]) && !secondary && carMaint(lower) && !collA && !finA;
  if (carA) {
    const vPhone = keys[0] === 'mobile';
    name = carName(lower);
    noDb();
    { const li = stack.findIndex(x => /^localStorage/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push({ tech: vPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Vehicles, service history and receipts stay on your device with no accounts or server; add sync later only if you need two devices.' }, { tech: vPhone ? 'expo-image-picker + expo-image-manipulator' : 'Browser image resize (canvas) before saving', why: 'Receipt photos from the camera or library, shrunk to about 1600px so years of service history stay small.' }, { tech: vPhone ? 'expo-notifications (local reminders)' : 'A "Due soon" banner on open + optional browser notifications', why: 'Reminders computed on the device from the last service, today and the current odometer, with no server or cron job.' });
    must.length = 0;
    must.push('A garage: add each vehicle (year, make, model, nickname, optional VIN and plate) with its current odometer, and update the mileage in two taps',
      'A service log per vehicle: date, odometer, service type (oil change, tires, brakes, inspection ...), shop, cost and notes, newest first, with total spent per vehicle and per year',
      'Reminders due by date or miles, whichever comes first: an interval per service type and vehicle (oil every 5,000 mi or 6 months), a "Due soon / Overdue" list from the last service, today and the odometer, and a notification when one comes due',
      'Receipts: attach photos or PDFs to each service entry, stored on the device, plus CSV export of the whole log (and import) so the history is never locked in');
    boss = 'Reminders you can trust: due by date OR miles (whichever first), estimating today\'s mileage between odometer updates from average miles per day, odometer typos that go backwards, intervals that differ per vehicle and service, scheduling notifications on the device with no server, and receipt photos that bloat storage';
  }
  // "a local-first bookmark manager with full-text search" / "a semantic search engine for my bookmarks": on-device storage + instant search
  const bmA = /^(web|mobile)$/.test(keys[0]) && !secondary && bookmarkApp(lower) && !collA && !finA && !carA;
  if (bmA) {
    const bPhone = keys[0] === 'mobile';
    const semantic = /\b(semantic|vector|embedding|ai search|natural language|meaning)\b/.test(lower);
    const loc = isLocalFirst(lower);
    name = semantic ? 'Bookmark Semantic Search' : (loc ? (/\boffline[- ]?first\b/.test(lower) ? 'Offline-First ' : 'Local-First ') : '') + 'Bookmark Manager';
    noDb();
    { const li = stack.findIndex(x => /^localStorage/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push(
      { tech: bPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Bookmarks, tags, notes and cached page text stay on your device with no accounts required; works offline and feels instant.' },
      semantic
        ? { tech: 'Embeddings (Transformers.js in-browser or text-embedding-3-small via one server route) + MiniSearch hybrid keyword search', why: 'Matches both concepts ("fast sqlite writes") and exact words/domains without needing a hosted vector database.' }
        : { tech: 'MiniSearch (client-side full-text search index)', why: 'Instant prefix, fuzzy and field-weighted search across titles, URLs, tags and saved page text with zero server round-trips.' },
      { tech: 'Netscape HTML bookmark importer + one tiny metadata-fetch route (or browser bookmarklet)', why: 'Import your existing browser bookmarks in one click and grab page title, favicon and clean text without CORS errors.' }
    );
    must.length = 0;
    if (semantic) {
      must.push(
        'Import browser bookmarks (Netscape HTML export) or paste URLs: fetch title, description and clean page text, strip tracking params (?utm_...) and skip duplicates',
        'Embed each bookmark\'s title, tags, notes and excerpt into a vector alongside a keyword index so hybrid search matches both exact words and concepts',
        'Instant search bar showing ranked results with highlighted match snippets, domain and tag filters, and a quick preview drawer',
        'Background indexing queue with progress and retry for failed pages, plus full JSON and Netscape HTML export so your library is never locked in'
      );
      boss = 'Search quality and indexing speed: pages behind logins or bot blocks returning empty text, chunking long articles vs short links so vectors stay sharp, blending keyword (BM25) and semantic (cosine) scores so exact titles still rank #1, and batching embeddings without rate limits or freezing the tab';
    } else {
      must.push(
        'Save a URL in under 5 seconds (paste, bookmarklet or Netscape HTML browser import): auto-fetch title, favicon and clean page text, plus tags and an optional note',
        'Instant local full-text search across title, URL, tags, notes and saved page text with highlighted snippets and tag/domain filters — works offline with zero server latency',
        'Organize and tidy: tags, collections/folders, unread/archived toggle, duplicate URL detection (ignoring ?utm_ tracking params), and a dead-link check',
        'Full JSON and Netscape HTML export/import (plus navigator.storage.persist()) so your bookmarks survive browser clears and are never locked in'
      );
      boss = 'Fast search and clean page capture without a server: CORS blocking client-side URL fetches (use a tiny metadata proxy or bookmarklet), messy HTML or paywalled pages turning into junk text, keeping the full-text index in sync with IndexedDB across edits and imports, duplicate URLs with tracking params, and browser storage eviction';
    }
  }
  // "an offline-first markdown note-taking app with full-text search": local notes + instant search, no accounts
  const notesA = /^(web|mobile)$/.test(keys[0]) && !secondary && localNotesApp(lower) && !collA && !finA && !carA && !bmA;
  if (notesA) {
    const nPhone = keys[0] === 'mobile';
    const md = /\bmarkdown\b/.test(lower);
    const off = /\boffline[- ]?first\b/.test(lower);
    name = (off ? 'Offline-First ' : 'Local-First ') + (md ? 'Markdown Notes' : 'Notes App');
    noDb();
    { const li = stack.findIndex(x => /^localStorage/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push(
      { tech: nPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Notes live on your device so opening, editing and searching work completely offline with no sign-up.' },
      { tech: 'MiniSearch (instant client-side full-text search)', why: 'Search titles, body text and tags in milliseconds as you type, even offline.' }
    );
    if (md) stack.push({ tech: 'CodeMirror 6 (or textarea) + marked + DOMPurify', why: 'Clean Markdown editing with safe live HTML preview and keyboard shortcuts.' });
    must.length = 0;
    must.push(
      'Create and edit ' + (md ? 'Markdown notes with live preview, headings, code blocks and autosave' : 'notes with instant autosave') + ' on every keystroke — works completely offline with zero loading spinners',
      'Instant full-text search across note titles, body text and tags (Cmd/Ctrl+K) with highlighted snippets and keyboard navigation',
      'Organize with tags, pinned notes and folders (or [[wiki-links]]), plus fast filtering and sort by recently edited',
      'Export and import all notes as a zip of plain .md files (or JSON backup) so your writing is never locked in'
    );
    boss = 'Never losing a keystroke offline: debounced autosave without cursor jumps, keeping the full-text search index updated on every edit without lag on 1,000+ notes, safe Markdown HTML sanitization (XSS), and browser storage eviction (request navigator.storage.persist() and ship one-click .md export)';
  }
  // "a podcast transcript search engine" / "a youtube transcript search engine": timestamped FTS + jump-to-second playback
  const tsSearchA = /^(web|mobile)$/.test(keys[0]) && !secondary && transcriptSearchApp(lower) && !collA && !finA && !carA && !bmA && !notesA;
  if (tsSearchA) {
    const isYt = /\byoutube\b/.test(lower);
    const isPod = /\b(podcasts?|episodes?)\b/.test(lower) && !isYt;
    const isLec = /\blectures?\b/.test(lower) && !isPod && !isYt;
    const semantic = /\b(semantic|vector|embedding|ai search|natural language)\b/.test(lower);
    name = isYt ? 'YouTube Transcript Search' : isPod ? 'Podcast Transcript Search' : isLec ? 'Lecture Transcript Search' : 'Transcript Search Engine';
    noDb();
    { const li = stack.findIndex(x => /^localStorage/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push(
      { tech: 'SQLite FTS5 (better-sqlite3) or Postgres Full-Text Search (tsvector + GIN)', why: 'Fast exact-phrase, prefix and ranked snippet search across thousands of timestamped transcript segments without running Elasticsearch.' },
      isYt
        ? { tech: 'YouTube caption ingest script (yt-dlp / TimedText) + Whisper fallback', why: 'Pulls channel or playlist transcripts with exact start/end timestamps once and skips already-indexed videos.' }
        : { tech: 'RSS feed parser (rss-parser) + podcast:transcript tags (with Whisper / Deepgram fallback)', why: 'Ingests episode metadata and reuses existing RSS transcripts before paying to transcribe audio.' },
      { tech: isYt ? 'YouTube IFrame Player API (timestamp deep-linking)' : 'HTML5 <audio> player with timestamp seek & deep links (?t=seconds)', why: 'Clicking any search hit jumps straight to the exact second the speaker said the line.' }
    );
    if (semantic) stack.push({ tech: 'Hybrid vector embeddings (sqlite-vec or pgvector)', why: 'Blends concept matching with exact keyword/phrase search so both quotes and topics rank well.' });
    must.length = 0;
    must.push(
      isYt
        ? 'Ingest script: pull videos from a YouTube channel or playlist and store timestamped segments (video_id, start_sec, end_sec, text), reusing captions before falling back to speech-to-text'
        : 'Ingest script: parse a podcast RSS feed and store timestamped segments (episode_id, start_sec, end_sec, speaker, text), reusing <podcast:transcript> tags before falling back to Whisper/Deepgram',
      'Instant full-text search with highlighted context snippets, exact phrase matching ("..."), and filters by show/guest or date range',
      'Click-to-play timestamp player: clicking any hit seeks to start_sec - 2s with a copyable deep link (?t=1234) and one-click quote share',
      'Incremental re-index job that skips already-indexed episodes and logs failed audio or caption fetches cleanly'
    );
    boss = 'Search relevance and timestamp alignment: chunking transcripts into 15-30s overlapping windows so phrases crossing sentence boundaries still match, ranking exact quotes above noisy mentions, speaker names and jargon misspelled by auto-captions, and keeping ingest idempotent so you never pay twice to transcribe the same episode';
  }
  // "a meal prep planner for macro tracking" / "a macro tracker for cutting and bulking": macros, batch recipes and consolidated grocery list
  const macroA = /^(web|mobile)$/.test(keys[0]) && !secondary && mealMacroApp(lower) && !collA && !finA && !carA && !bmA && !notesA && !tsSearchA;
  if (macroA) {
    const mPhone = keys[0] === 'mobile';
    const hasPrep = /\bmeal prep\w*\b/.test(lower);
    const hasMacro = /\bmacros?\b/.test(lower);
    name = hasPrep && hasMacro ? 'Meal Prep & Macro Planner' : hasPrep ? 'Meal Prep Planner' : 'Macro Tracker';
    noDb();
    { const li = stack.findIndex(x => /^localStorage/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push(
      { tech: mPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Your custom foods, batch recipes, macro targets and weekly meal plans load instantly offline with no forced sign-up.' },
      { tech: 'USDA FoodData Central API (cached locally) + custom food/recipe library', why: 'Accurate per-100g protein, carbs, fat and calories without paying for a proprietary nutrition API, plus your own reusable meals.' },
      { tech: 'Macro progress bars / rings (Recharts or lightweight SVG)', why: 'At-a-glance daily and weekly protein, carb, fat and calorie progress against your targets.' }
    );
    must.length = 0;
    must.push(
      'Daily macro targets (calories, protein, carbs, fat) with a fast food and custom-meal logger supporting gram/serving scaling and one-tap "copy yesterday"',
      'Weekly meal prep planner: create reusable batch-cooked recipes with per-portion macros, assign them across Mon-Sun slots, and auto-sum each day against your targets',
      'Auto-generated consolidated grocery list from the week\'s planned meals that merges duplicate ingredients into total weights/units with checkboxes',
      'Offline-first local storage with full JSON export/import so your custom foods, recipes and meal templates are never locked in'
    );
    boss = 'Nutrition math that actually adds up: raw vs cooked weights and gram/oz/cup conversions, scaling batch recipes cleanly to N containers, keeping USDA food search sane without 40 duplicate "chicken breast" entries, and updating daily totals plus grocery quantities live when you swap a meal';
  }
  // General local-first / offline-first web app safeguard: never suggest Supabase as the primary store
  if (keys[0] === 'web' && !secondary && isLocalFirst(lower)) {
    const si = stack.findIndex(x => /^Supabase/.test(x.tech));
    if (si >= 0) stack[si] = { tech: 'IndexedDB via Dexie.js', why: 'Local-first storage in the browser so reads, writes and search are instant and work offline; add optional sync later only if you need multiple devices.' };
    const pi = must.indexOf('Persist data (Supabase or localStorage first)');
    if (pi >= 0) must[pi] = 'Persist data locally in IndexedDB (works offline) with JSON export/import so nothing is locked in';
    if (boss === 'Auth and data model — get the schema right before adding features') boss = 'Local data model and offline reliability: clean IndexedDB schema migrations, instant client-side state, and JSON export/import so nothing is lost or locked in';
  }
  // "a bicycle maintenance tracker" / "an e-bike service tracker": bikes, component wear intervals, ride mileage & local storage
  const bikeA = /^(web|mobile)$/.test(keys[0]) && !secondary && bikeMaint(lower) && !collA && !finA && !carA && !bmA && !notesA && !tsSearchA && !macroA;
  if (bikeA) {
    const bPhone = keys[0] === 'mobile';
    name = /\b(e-?bike)s?\b/.test(lower) ? 'E-Bike Maintenance Tracker' : 'Bicycle Maintenance Tracker';
    noDb();
    { const li = stack.findIndex(x => /^localStorage/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push(
      { tech: bPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Your bikes, components, ride mileage and service history stay on your device offline with no accounts or server.' },
      { tech: 'GPX / Strava CSV ride importer + manual mileage log', why: 'Log a ride in seconds (or import distance from Strava/Garmin exports) to increment wear on every active part on that bike.' },
      { tech: bPhone ? 'expo-notifications (local reminders)' : 'A "Due soon" banner on open + optional browser notifications', why: 'Wear and time-based service reminders computed locally from component mileage and install dates.' }
    );
    must.length = 0;
    must.push(
      'A bike stable: add each bike (name, type, total distance) and its tracked components (chain, cassette, tires, brake pads, tubeless sealant, suspension fork) with install mileage and date',
      'Dual service intervals per component (miles OR months, e.g. wax/lube chain every 200 mi, replace chain every 2,000 mi, refresh sealant every 3 months) with a "Due soon / Overdue" dashboard',
      'Quick ride mileage logging (manual entry or GPX / Strava CSV import) that updates every active component on that bike in one step, plus a service & part-swap history log',
      'Local-first storage with one-click JSON and CSV export/import so your maintenance log is never locked in'
    );
    boss = 'Component wear math when parts move or get swapped: separating active vs retired components per bike, dual intervals (miles OR months, whichever comes first), preventing duplicate ride imports from double-counting mileage, and keeping local backups portable';
  }
  // "a vehicle mileage log for taxes" / "a business mileage tracker": odometer trips, IRS rate deduction & CPA export
  const mileA = /^(web|mobile)$/.test(keys[0]) && !secondary && mileageLogApp(lower) && !collA && !finA && !carA && !bmA && !notesA && !tsSearchA && !macroA && !bikeA;
  if (mileA) {
    const mPhone = keys[0] === 'mobile';
    name = /\b(tax(es|able)?|irs|deductions?|write[- ]?offs?)\b/.test(lower) ? 'Vehicle Mileage Tax Log' : 'Business Mileage Log';
    noDb();
    { const li = stack.findIndex(x => /^localStorage/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push(
      { tech: mPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Every trip, vehicle and odometer reading stays on your device offline; no forced sign-up or cloud lock-in.' },
      { tech: 'Configurable per-year IRS standard mileage rate table', why: 'Applies the right cents-per-mile rate for each tax year automatically without rewriting prior years when rates change.' },
      { tech: 'CSV & printable tax-summary PDF export', why: 'Outputs IRS-ready columns (date, vehicle, start/end odometer, miles, purpose, category) ready for Schedule C or your CPA.' }
    );
    must.length = 0;
    must.push(
      'Fast trip entry: date, vehicle, start and end odometer (or distance), origin -> destination, business purpose, and category (Business / Medical / Charity / Personal)',
      'Automatic tax deduction totals using the configurable IRS standard mileage rate per tax year, broken down by vehicle, category and quarter',
      'Saved vehicles and frequent destinations for two-tap repeat trips, plus odometer continuity warnings when a trip overlaps or goes backwards',
      'One-click annual CSV and printable PDF tax report for Schedule C / CPA handoff, plus full JSON backup and restore'
    );
    boss = 'Audit-ready accuracy: keeping odometer readings continuous across trips, applying multi-year IRS standard mileage rates without mutating past years, separating deductible business trips from non-deductible commutes, and exporting a clean full-year log for tax time';
  }
  // Backlog 221: "a golf score tracker app" / "a golf handicap tracker": per-hole scorecard, par / putts / FIR / GIR, handicap index and round stats
  const priorA = collA || finA || carA || bmA || notesA || tsSearchA || macroA || bikeA || mileA;
  const golfA = /^(web|mobile)$/.test(keys[0]) && !secondary && golfScoreApp(lower) && !priorA;
  if (golfA) {
    const gPhone = keys[0] === 'mobile';
    name = /\bhandicaps?\b/.test(lower) && !/\bscores?\b/.test(lower) ? 'Golf Handicap Tracker' : /\bscorecards?\b|\bscore ?cards?\b/.test(lower) && !/\btrack/.test(lower) ? 'Golf Scorecard' : 'Golf Score Tracker';
    noDb();
    { const li = stack.findIndex(x => /^localStorage/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push(
      { tech: gPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Rounds, courses and hole-by-hole scores stay on your device and work on the course with no signal, no account or server.' },
      { tech: 'Saved courses with tees (par, stroke index / handicap per hole, yardage)', why: 'Set up a course once, then start a round in two taps and score against par and your handicap.' },
      { tech: 'World Handicap System math (score differential, handicap index from the best 8 of the last 20)', why: 'A handicap you can compare with the one your club posts, computed locally from your own rounds.' }
    );
    must.length = 0;
    must.push(
      'Start a round: pick a saved course and tee (18 or 9 holes), date and playing partners, then a per-hole scorecard that works one-handed on the course',
      'Per hole: strokes plus optional putts, fairway hit (FIR), green in regulation (GIR) and penalties, with running score vs par (birdie / par / bogey colors) and front 9 / back 9 / total',
      'Round history with stats: scoring average, average putts, FIR % and GIR %, best / worst holes, and a handicap index from your score differentials (course rating and slope per tee)',
      'On-device storage with JSON / CSV export and import so your rounds are never locked in'
    );
    boss = 'Scorecard and handicap math that golfers trust: 9-hole rounds and unfinished rounds, net vs gross scores with the stroke index per hole, course rating / slope per tee, the World Handicap System rules (adjusted gross score caps, best 8 of the last 20 differentials), and keeping a round safe if the phone locks or the tab closes mid-round';
  }
  // Backlog 221: "a stock portfolio tracker": holdings with lots / cost basis / dividends, cached quotes, P&L and allocation (no trading)
  const stockA = /^(web|mobile)$/.test(keys[0]) && !secondary && stockPortApp(lower) && !priorA && !golfA;
  if (stockA) {
    const sPhone = keys[0] === 'mobile';
    name = /\betfs?\b/.test(lower) && !/\bstocks?\b/.test(lower) ? 'ETF Portfolio Tracker' : 'Stock Portfolio Tracker';
    stack.length = 0;
    stack.push(
      { tech: sPhone ? 'Expo (React Native) + TypeScript' : 'Next.js (App Router) + TypeScript', why: sPhone ? 'One codebase for iPhone and Android; quotes are fetched through your own small API route or serverless function.' : 'Most-documented stack for AI coding tools, with API routes that keep the quote API key on the server.' },
      { tech: sPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Holdings, lots, dividends and transactions stay on your device; no broker login or account required.' },
      { tech: 'A stock quote API (Finnhub, Twelve Data or Alpha Vantage free tier) behind a server route with a 1-15 minute cache', why: 'Free tiers have tight rate limits, so batch quotes for all held tickers and cache them instead of calling per holding or per render.' },
      { tech: 'Brokerage CSV import (Papa Parse) + allocation chart (Recharts)', why: 'Import the positions or transactions file your broker already exports, and show allocation by holding, sector and asset type.' },
      { tech: sPhone ? 'EAS Build (or Expo Go while testing)' : 'Vercel', why: 'Free deploy; keep the quote API key in an env var on the server, never in the browser.' }
    );
    must.length = 0;
    must.push(
      'Holdings with lots: add a buy with ticker, shares, price, date and fees (multiple lots per ticker), plus sells and dividends / splits, with cost basis per lot (FIFO or average cost)',
      'Live quotes for held tickers from the quote API through your server route, cached for a few minutes, with the last-updated time shown and a clear fallback to the last cached price when the API is rate-limited',
      'P&L per holding and for the whole portfolio: market value, unrealized and realized gain / loss ($ and %), day change, and dividends received',
      'Allocation breakdown by holding, sector and asset type (stocks / ETFs / cash) with a chart, plus brokerage CSV import and JSON / CSV export'
    );
    boss = 'Portfolio math and quote limits: multiple lots per ticker with FIFO vs average cost, sells that reduce the right lots, stock splits and dividends adjusting shares and cost basis, free quote APIs with strict rate limits (batch and cache, never call per render), stale or missing prices after market close, and money stored as integer cents so totals never drift';
  }
  // Backlog 221: "a daily journal app with ai prompts": a private journal with streak / search and one optional LLM reflection-prompt call
  const jrnlA = /^(web|mobile)$/.test(keys[0]) && !secondary && aiJournalApp(lower) && !priorA && !golfA && !stockA;
  if (jrnlA) {
    const jPhone = keys[0] === 'mobile';
    name = /\bdaily\b/.test(lower) ? 'Daily Journal with AI Prompts' : 'Journal with AI Prompts';
    stack.length = 0;
    stack.push(
      { tech: jPhone ? 'Expo (React Native) + TypeScript' : 'Next.js (App Router) + TypeScript', why: 'A calm writing UI plus one API route for the optional AI prompt; no agent framework needed.' },
      { tech: jPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Journal entries are private and stay on your device; nothing is uploaded unless you ask for an AI prompt.' },
      { tech: 'One server-side LLM call (OpenAI / Anthropic / xAI API behind one wrapper) with a versioned reflection-prompt template', why: 'Generates one or a few reflection prompts on request; a single call, no tools, no loop.' },
      { tech: jPhone ? 'EAS Build (or Expo Go while testing)' : 'Vercel', why: 'Free deploy; keep the model API key in an env var on the server, never in the browser.' }
    );
    must.length = 0;
    must.push(
      'Write, edit and delete a dated journal entry (title optional, mood tag optional), saved privately on the device',
      'A calendar or list view of past entries with full-text search and a daily writing streak (current and longest)',
      'An optional "Give me a prompt" button that makes one server-side LLM call for a reflection prompt (based on your mood or recent entries only if you opt in), which you can insert into the entry or skip',
      'Privacy by default: entries stay local with JSON / Markdown export and import, and a per-user rate limit and max-tokens cap on the AI prompt route'
    );
    boss = 'Private writing that feels safe and consistent: entries never leave the device unless the user asks for a prompt, streaks that stay right across midnight and time zones, fast search over months of entries, and AI prompts that are gentle, varied and never repeat, with the model key kept server-side and the prompt call rate-limited';
  }
  // Backlog 220 rest: "a hot wheels collection tracker": die-cast collection catalog (casting, series, year, card condition), on the device
  const dieA = /^(web|mobile)$/.test(keys[0]) && !secondary && diecastColl(lower) && !priorA && !golfA && !stockA && !jrnlA;
  if (dieA) {
    const dPhone = keys[0] === 'mobile';
    name = /\bmatchbox\b/.test(lower) && !/hot ?wheels/.test(lower) ? 'Matchbox Collection Tracker' : /hot ?wheels/.test(lower) ? 'Hot Wheels Collection Tracker' : 'Die-Cast Collection Tracker';
    noDb();
    { const li = stack.findIndex(x => /^localStorage/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push(
      { tech: dPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Cars, photos and your wishlist stay on your device with no accounts or server; add sync later only if you need two devices.' },
      { tech: dPhone ? 'expo-image-picker + expo-image-manipulator' : 'Browser image resize (canvas) before saving', why: 'Card and loose-car photos from the camera, shrunk to about 1600px with a thumbnail so a big collection stays fast.' },
      { tech: dPhone ? 'expo-camera barcode scanning' : 'BarcodeDetector API (with a ZXing fallback)', why: 'Scan the UPC on the card to fill in or find the casting instead of typing it.' }
    );
    must.length = 0;
    must.push(
      'Add a car in under 30 seconds: casting name, series (Mainline, Treasure Hunt, Super Treasure Hunt, Premium...), year / release, collector number, color, wheels, and card condition (mint, creased, soft corner) or loose',
      'Photos per car (card front / back or loose), resized and stored on the device, shown in a grid with search and filters (series, year, condition, carded / loose)',
      'Quantity and duplicates per casting, a wishlist of cars you are hunting, and a "have it / need it" check while you are at the store',
      'Estimated value per car that you update by hand (with the date set), the collection total, and CSV export / import so the collection is never locked in'
    );
    boss = 'A data model collectors will not redo: one casting with many variants (color, wheels, card art), duplicates as a quantity, carded vs loose condition, treasure hunt variants that look alike, and backups you have actually restored from (export / import)';
  }
  // Backlog 220 rest: "a car dealership inventory tracker": dealer stock with VIN intake, status, pricing and days on lot
  const dealerA = /^(web|mobile)$/.test(keys[0]) && !secondary && dealerInv(lower) && !priorA && !golfA && !stockA && !jrnlA && !dieA;
  if (dealerA) {
    const dlPhone = keys[0] === 'mobile';
    name = /\bused\b/.test(lower) && !/\bnew\b/.test(lower) ? 'Used Car Dealership Inventory Tracker' : 'Car Dealership Inventory Tracker';
    stack.length = 0;
    stack.push(
      { tech: dlPhone ? 'Expo (React Native) + TypeScript' : 'Next.js (App Router) + TypeScript', why: dlPhone ? 'A phone app for VIN scanning and photos on the lot, plus the lot list.' : 'One app for the lot list, vehicle pages and a simple staff login.' },
      { tech: dlPhone ? 'Expo Router + NativeWind' : 'Tailwind CSS + shadcn/ui', why: 'Tables / lists, filters and status badges without designing components from scratch.' },
      { tech: 'Postgres (Supabase or Neon) + Prisma', why: 'Every vehicle, its status history and price changes in one shared database the whole lot can see.' },
      { tech: 'NHTSA vPIC VIN decode API (free, no key)', why: 'Type or scan a VIN and prefill year, make, model, trim and body from a public government source.' }
    );
    must.length = 0;
    must.push(
      'VIN intake: enter or scan a 17-character VIN, decode year / make / model / trim, then add mileage, color, stock number, acquisition cost and date, and photos',
      'A status per vehicle (in transit, in recon, front line / ready, on hold, sold) with a status history and who changed it',
      'Pricing: asking price, acquisition and recon costs, gross margin, and a price-change log that never overwrites old prices',
      'A lot list with days on lot per vehicle (aging buckets: 0-30, 31-60, 61-90, 90+), filters by status / make / age, and CSV export'
    );
    boss = 'Stock data that stays right: VIN check digits and duplicate VINs, days on lot counted from the right date (acquired vs front-line ready) across time zones, status changes that skip steps, price history, and staff roles so only managers change prices';
  }
  // Backlog 222 rest: "a budget app for couples": a shared household budget with shared accounts, who paid, and a split / settle-up
  const coupleA = /^(web|mobile)$/.test(keys[0]) && !secondary && coupleBudget(lower) && !collA && !carA && !dieA && !dealerA;
  if (coupleA) {
    const pPhone = keys[0] === 'mobile';
    name = /\bexpenses?\b/.test(lower) && !/\bbudget/.test(lower) ? 'Couples Expense Tracker' : 'Couples Budget App';
    stack.length = 0;
    stack.push(
      { tech: pPhone ? 'Expo (React Native) + TypeScript' : 'Next.js (App Router) + TypeScript', why: pPhone ? 'Both partners log spending from their own phones.' : 'One app both partners open, on a laptop or a phone browser.' },
      { tech: 'Supabase (Auth + Postgres with row-level security)', why: 'A shared household that both partners sign in to, where only the two of them can read or write its data.' },
      { tech: 'Invite link (one-time code) to join the household', why: 'The second partner joins the same budget in one tap instead of re-creating it.' },
      { tech: pPhone ? 'victory-native (charts)' : 'Chart.js', why: 'One spend-by-category chart and one per-partner split chart cover most of a couples budget view.' }
    );
    must.length = 0;
    must.push(
      'A shared household: one partner creates it and invites the other with a link or code, and both see the same transactions and budgets',
      'Add a transaction in under 10 seconds: amount (integer cents), date, category, account (shared or personal), who paid, and how it is split (50/50, custom %, or personal / not shared)',
      'Shared accounts and personal accounts side by side, with a monthly budget per category and spent / left bars',
      'A "who owes whom" balance from shared expenses, a Settle up button that records the payment, a month view by category and by partner, and CSV export'
    );
    boss = 'Fair money math for two people: integer cents and splits that always add up (odd cents), personal vs shared expenses, refunds, one partner editing or deleting the other\'s entry, invite links that expire, and row-level security so no other household can see your data';
  }
  // "a leaderboard for my discord server": XP per message with a cooldown, levels, /rank and /leaderboard
  const xpBot = keys[0] === 'bot' && !secondary && /\bdiscord\b/.test(lower) && /\b(leaderboards?|xp|level(l)?ing( system)?|levels? ups?|rank cards?)\b/.test(lower) && !/\b(games?|gaming stats|chess|valorant|fortnite|apex|league of legends|steam|minecraft|trivia|quiz|wordle|fantasy|music|twitch|telegram|slack|whatsapp|github|leetcode|fitness|workouts?|steps|strava|reading|books?|points? for (bugs?|issues?))\b/.test(lower);
  if (xpBot) {
    name = /\blevel(l)?ing\b/.test(lower) ? 'Discord Leveling Bot' : 'Discord XP Leaderboard Bot';
    must.length = 0;
    must.push('XP for chatting: a random 15-25 XP per message with a 60-second cooldown per member so spam does not pay, ignoring bots and channels you exclude',
      'Levels on a simple curve (e.g. 5 x level^2 + 50 x level + 100 XP to the next level) with a level-up message in a chosen channel, and optional XP per minute in voice (not muted, not alone)',
      '/rank shows a member\'s level, XP to the next level and position; /leaderboard shows the top 10 with pages; all stored in SQLite keyed by server id + user id',
      'Admin commands (Manage Server only): level-up channel, ignored channels, role rewards at chosen levels, and give / reset XP');
    boss = 'Counting fairly at scale: the GuildMessages (and GuildVoiceStates) intents without needing the privileged Message Content intent, per-member cooldowns that survive restarts, fast leaderboard queries (index on server + XP), role rewards failing when the bot\'s role sits below them, and XP farming by spam or alt accounts';
  }
  // "a telegram bot that tracks crypto prices" / "a discord bot for crypto price alerts": shared CoinGecko cache, /price, watchlists & alerts with cooldowns
  const cryptoBot = keys[0] === 'bot' && !secondary && cryptoPriceBot(lower) && !xpBot;
  if (cryptoBot) {
    const isBtc = /\b(bitcoin|btc)\b/.test(lower) && !/\b(crypto(currenc\w*)?|ethereum|eth|solana|sol|altcoins?)\b/.test(lower);
    const isEth = /\b(ethereum|eth)\b/.test(lower) && !/\b(crypto(currenc\w*)?|bitcoin|btc|solana|sol|altcoins?)\b/.test(lower);
    const isAlert = /\b(alerts?|notif\w*|pings?)\b/.test(lower);
    name = (isBtc ? 'Bitcoin' : isEth ? 'Ethereum' : 'Crypto') + (isAlert ? ' Price Alert Bot' : ' Price Bot');
    stack.splice(1, 0, { tech: 'CoinGecko API (or CoinCap / Binance public API) with one shared 60s cache', why: 'Batch all watched coins into one /simple/price request per minute instead of calling the API per user or per command.' });
    must.length = 0;
    must.push(
      '/price <symbol> command returning the cached live price, 24h % change and last-updated timestamp (resolving common ticker aliases like btc -> bitcoin and eth -> ethereum)',
      'Per-user watchlist (/watch, /unwatch, /list) stored in SQLite keyed by chat/user id',
      'Price target and % move alerts (/alert btc > 100000 or /alert eth 5% 1h) evaluated by one shared polling loop, with a per-alert cooldown so volatile moves do not spam the chat',
      'Clear informational disclaimer ("delayed market data, not financial advice") and friendly error replies when a symbol is unknown or the upstream API is rate-limited'
    );
    boss = 'Rate limits and alert spam: batching every watched symbol into a single CoinGecko /simple/price call on a shared interval with exponential backoff, normalizing ticker aliases (btc, eth, sol), surviving bot restarts without losing active alerts, and enforcing per-alert cooldowns so a choppy coin never floods a chat';
  }
  // "a fantasy football trade analyzer": two sides of a trade, player values, a verdict
  const ffTradeA = /^(web|mobile|data)$/.test(keys[0]) && !secondary && ffTrade(lower);
  const ffSp = ffTradeA ? ffSport(lower) : null;
  if (ffTradeA && ffSp !== 'football') {
    const nba = ffSp === 'basketball';
    name = 'Fantasy ' + titleCase(ffSp) + ' Trade Analyzer';
    stack.length = 0;
    [['Next.js (App Router) + TypeScript', 'One page: two trade sides, a player search and a verdict.'],
     ['Tailwind CSS + shadcn/ui', 'Fast, clean UI for search, player cards and the verdict.'],
     [nba ? 'Sleeper API (players/nba, league rosters and settings; free, no key) + rest-of-season projections you import (CSV)' : 'Your league platform\'s data (Yahoo Fantasy Sports API with OAuth, or ESPN\'s unofficial league endpoints) + rest-of-season projections you import (CSV)', 'Names, positions, teams, injuries and your league\'s scoring come from the platform; values come from a projections file refreshed weekly.'],
     ['A weekly refresh (cron or a build step) that saves players and values as JSON', 'Player data changes weekly; cache it instead of calling the API on every search, and keep the source and date visible.'],
     ['Vercel', 'Deploy the site and its scheduled refresh in one place.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('Two sides, "You give" and "You get": search players by name (with position and team) and add them to either side',
      'Each player shows a trade value from rest-of-season projections turned into your league\'s scoring (' + (nba ? 'points, or 9-category z-scores with categories you can punt' : ffSp === 'baseball' ? 'roto / head-to-head categories as z-scores, or points; hitters and pitchers on one scale' : 'categories as z-scores (goals, assists, +/-, shots, hits, goalie wins and saves), or points') + ') and injury status',
      'A verdict: total value on each side, the difference, who wins and by how much, with a note when one side sends more players than it gets back (roster spots matter)',
      'League settings (scoring, number of teams, roster positions) saved on the device, the value source and its last-updated date shown, and a share link that encodes the trade');
    boss = 'Values people trust: projections disagree and go stale (show the source and date), category leagues need z-scores against the player pool instead of raw totals, ' + (nba ? 'punt strategies and games played per week' : ffSp === 'baseball' ? 'hitters vs pitchers and two-way players' : 'skaters vs goalies and games per week') + ' change values a lot, lopsided player counts (2-for-1 trades) need a roster-spot adjustment, injured players, and name matching between the platform and the projections (accents, duplicate names)';
  } else if (ffTradeA) {
    name = 'Fantasy Football Trade Analyzer';
    stack.length = 0;
    [['Next.js (App Router) + TypeScript', 'One page: two trade sides, a player search and a verdict.'],
     ['Tailwind CSS + shadcn/ui', 'Fast, clean UI for search, player cards and the verdict.'],
     ['Sleeper API (players/nfl, league rosters and settings; free, no key) + player values from a trade value chart or rest-of-season projections you import (CSV)', 'Sleeper gives names, positions, teams and injuries and your league\'s scoring and roster; values come from a chart or projections file refreshed weekly.'],
     ['A weekly refresh (cron or a build step) that saves players and values as JSON', 'Player data changes weekly; cache it instead of calling the API on every search, and keep the source and date visible.'],
     ['Vercel', 'Deploy the site and its scheduled refresh in one place.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('Two sides, "You give" and "You get": search players by name (with position and team) and add them to either side',
      'Each player shows a trade value (from the value chart or rest-of-season projection, adjusted for your league\'s scoring: PPR, half-PPR or standard) and injury / bye status',
      'A verdict: total value on each side, the difference, who wins and by how much, with a note when one side sends more players than it gets back (roster spots matter)',
      'League settings (scoring format, number of teams, superflex / 2QB) saved on the device, the value source and its last-updated date shown, and a share link that encodes the trade');
    boss = 'Values people trust: value charts and projections disagree and go stale (show the source and date), scoring formats and superflex change quarterback values a lot, lopsided player counts (2-for-1 trades) need a roster-spot adjustment, injured or bye-week players, and name matching between Sleeper and the value source (suffixes like Jr., duplicate names)';
  }
  // "a fantasy football waiver wire helper" / "a fantasy hockey start sit helper": your roster, the pool, a ranked answer
  const ffHelpA = /^(web|mobile|data)$/.test(keys[0]) && !secondary && !ffTradeA && ffHelp(lower);
  if (ffHelpA) {
    const sp = ffSport(lower), waiver = /\b(waivers?|waiver wire|pick ?ups?|free agents?)\b/.test(lower);
    const daily = sp === 'basketball' || sp === 'hockey' || sp === 'baseball';
    name = 'Fantasy ' + titleCase(sp) + ' ' + (waiver ? 'Waiver Wire Helper' : 'Start/Sit Helper');
    stack.length = 0;
    [['Next.js (App Router) + TypeScript', 'One page: your roster and a ranked list with the reason for each pick.'],
     ['Tailwind CSS + shadcn/ui', 'Fast, clean UI for the roster, filters and ranked list.'],
     [sp === 'football' || sp === 'basketball' ? 'Sleeper API (players/' + (sp === 'football' ? 'nfl' : 'nba') + ', your league\'s rosters and settings by username; free, no key) + weekly projections you import (CSV)' : 'Your league platform\'s data (Yahoo Fantasy Sports API with OAuth, or ESPN\'s unofficial league endpoints) + projections you import (CSV)', 'Rosters tell you who is already taken; projections give the numbers to rank by. Keep the source and date visible.'],
     ['A refresh job (cron or a build step) that saves players, injuries and projections as JSON', daily ? 'Projections and injuries change daily in this sport; refresh before lineups lock instead of calling the API on every page view.' : 'Projections and injuries change during the week; refresh before waivers run and before kickoff.'],
     ['Vercel', 'Deploy the site and its scheduled refresh in one place.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('Connect your league (' + (sp === 'football' || sp === 'basketball' ? 'Sleeper username or league id' : 'Yahoo login or ESPN league id') + ', or a pasted roster) and load your roster, your league\'s scoring and roster positions',
      waiver ? 'A ranked list of available players (not on any roster) by projected value in your scoring' + (sp === 'football' ? ' for the rest of the season and this week' : '') + ', filterable by position, with recent trend (adds, usage' + (sp === 'football' ? ', snaps / targets' : ', minutes') + ')' : 'For each lineup spot, your options side by side with this week\'s projection in your scoring, ' + (daily ? 'number of games this week, ' : 'matchup (opponent defense), ') + 'and injury status, with a clear "Start" pick',
      waiver ? 'For each top pickup, the player on your roster it beats at that position (your weakest starter or bench player) and a suggested drop, with ' + (sp === 'football' ? 'bye weeks and injuries' : 'games this week and injuries') + ' flagged' : 'A one-line reason per pick (projection gap, ' + (daily ? 'games played, ' : 'matchup, ') + 'injury) and a warning for players who are out, questionable or ' + (sp === 'football' ? 'on bye' : 'not playing today'),
      'The projection source and last-updated time shown on every page, and a refresh before ' + (waiver ? 'waivers process' : 'lineups lock'));
    boss = 'Projections you can trust at the right time: sources disagree and go stale, injury news breaks right before lock, your league\'s scoring changes the order (' + (sp === 'football' ? 'PPR vs standard, superflex' : 'points vs categories') + '), name matching between the platform and the projections, and keeping it honest that a ranking is a projection, not a guarantee';
  }
  // "a telegram bot for booking appointments at my barbershop": pick a service, a day and a free slot with inline buttons
  const tgBook = keys[0] === 'bot' && !secondary && tgBooking(lower);
  if (tgBook) {
    const cls = (lower.match(/\bbook(?:s|ing)?\s+(?:an?\s+)?([a-z]+)\s+(?:class|classes|lessons?|sessions?)\b/) || [])[1];
    const bz = (lower.match(/\b(?:my|our|the)\s+([a-z]+(?:\s+[a-z]+)?)\s+(?:bookings?|appointments?|reservations?)\b/) || [])[1] || (lower.match(/\b(?:bookings?|appointments?|reservations?|classes|lessons?|sessions?)\b.*\b(?:for|at) (?:my|our|the|a|an) ([a-z]+(?: [a-z]+)?)\s*$/) || [])[1];
    const bzW = bz && !/^(telegram|online|clients?|customers?|phone|business)$/.test(bz) ? bz.split(' ').filter(w => !/^(my|our|the|a|an|telegram)$/.test(w)) : [];
    const classes = !!cls || /\b(class|classes|lessons?)\b/.test(lower);
    name = (bzW.length ? titleCase(bzW.join(' ')) + ' ' : cls && !STOP.has(cls) && !/^(appointment|a|an)$/.test(cls) ? titleCase(cls) + ' Class ' : '') + 'Telegram Booking Bot';
    stack.length = 0;
    [['Node.js + grammY (Telegram)', 'Modern, well-documented Telegram bot framework; its conversations and menu plugins fit a step-by-step booking flow.'],
     ['Inline keyboards + callback queries', 'Customers tap a service, a day and a time instead of typing; answer every callback query so the button stops spinning.'],
     ['SQLite (better-sqlite3): services, opening hours, ' + (classes ? 'classes with a capacity, and bookings' : 'bookings'), classes ? 'Bookings must survive a restart, and a capacity check inside one transaction stops a class from being overbooked.' : 'Bookings must survive a restart, and a unique index on (date, time) stops two people taking the same slot.'],
     ['A scheduler loop (node-cron) for reminders', 'Sends each reminder once, at the right time, and remembers what it sent.'],
     ['Railway / Fly.io (always on) + dotenv', 'Long polling needs a running process (or set a webhook on a public HTTPS URL); keep the bot token out of the repo.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('/start gets a welcome and the ' + (classes ? 'class timetable' : 'list of services') + ' as inline buttons; /book, /mybookings and /cancel are registered with setMyCommands so they show in the menu',
      classes ? 'Pick a class, then a day: each session shows its time and spots left (capacity minus bookings), full classes show "Full" with a join-the-waitlist button' : 'Pick a service, then a day, then a free time: free slots come from the opening hours minus existing bookings (and breaks), shown as inline buttons, with a Back button at each step',
      'Confirm with buttons (Confirm / Change / Cancel): the booking is saved with the customer\'s Telegram user id and name, ' + (classes ? 'the spot is taken inside a transaction so the class cannot be overbooked' : 'the slot is locked so it cannot be double-booked') + ', and /mybookings lists upcoming bookings with Cancel and Reschedule buttons',
      'Reminders the day before and a couple of hours before (users who blocked the bot are skipped, not retried forever), plus a message to the owner\'s chat for each new booking or cancellation and a /today agenda only the owner can run');
    boss = 'A calendar that never ' + (classes ? 'overbooks' : 'double-books') + ': two customers tapping the same ' + (classes ? 'last spot' : 'slot') + ' at once, stale buttons from an old message (re-check before saving), time zones and opening hours with breaks, cancellations that free the ' + (classes ? 'spot (and move the waitlist up)' : 'slot') + ', reminders that must survive a restart, and users who block the bot';
  }
  // "a discord bot for d&d session scheduling": propose dates, collect availability with buttons, lock one in, remind the group
  const dcSchedA = keys[0] === 'bot' && !secondary && dcSched(lower);
  if (dcSchedA) {
    const what = /\b(d&d|dnd)\b/.test(lower) ? 'D&D Session' : /\bttrpg\b/.test(lower) ? 'TTRPG Session' : /\braids?\b/.test(lower) ? 'Raid Night' : /\bgame nights?\b/.test(lower) ? 'Game Night' : /\bmovie nights?\b/.test(lower) ? 'Movie Night' : /\bscrims?\b/.test(lower) ? 'Scrim' : /\bcampaigns?\b/.test(lower) ? 'Campaign Session' : /\btournaments?\b/.test(lower) ? 'Tournament' : 'Event';
    name = what + ' Scheduler';
    stack.length = 0;
    [['Node.js + discord.js', 'Slash commands, buttons and scheduled events are all in discord.js; easy for AI tools to write.'],
     ['SQLite (better-sqlite3): polls, options, votes, locked sessions, sent reminders', 'Polls and reminders must survive a bot restart.'],
     ['Discord timestamps (<t:unix:F> and <t:unix:R>) + Luxon for time zones', 'Discord shows every time in each member\'s own time zone, so nobody does time-zone math; store everything as UTC.'],
     ['Guild Scheduled Events (guild.scheduledEvents.create)', 'The locked date shows up in the server\'s Events list with an Interested button and Discord\'s own reminder.'],
     ['Railway / Fly.io (always on) + dotenv', 'Reminders need a long-running process; keep the bot token out of the repo.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('/schedule new with a title and 2-5 candidate dates and times (parsed in the organizer\'s time zone, shown as Discord timestamps), posted as an embed with one button per option',
      'Members tap the options they can make (tap again to remove); the embed updates live with names and counts per option, and the best option is highlighted',
      '/schedule lock (organizer only) picks the winning option, posts the result, pings the ' + (what === 'Raid Night' ? 'raid role' : 'group role') + ' and creates a Discord scheduled event for it',
      'Reminders 24 hours and 1 hour before the locked time, saved in SQLite so they still fire after a restart, plus /schedule cancel and a weekly repeat option for regular ' + (what === 'Event' ? 'events' : what.toLowerCase().replace(/^d&d/, 'D&D').replace(/^ttrpg/, 'TTRPG') + 's'));
    boss = 'Time and state that hold up: time zones and daylight saving (store UTC, show Discord timestamps), button clicks answered within 3 seconds, polls and reminders that survive restarts without firing twice, the Manage Events permission for scheduled events, and organizers vs members on who can lock or cancel';
  }
  // "a newsletter signup landing page for my podcast": one fast static page with one call to action and an email form
  const landA = keys[0] === 'web' && !secondary && landingPage(lower);
  if (landA) {
    const wl = /\b(waitlist|wait list|coming soon|pre-?launch|early access)\b/.test(lower), nl = /\bnewsletter\b/.test(lower);
    const forW = ((lower.match(/\bfor (?:my|our|the|a|an) ([a-z0-9]+(?: [a-z0-9]+)?)\s*$/) || [])[1] || '').split(' ').filter(w => w && !STOP.has(w) && !FILLER.has(w) && !/^(new|upcoming|small|little)$/.test(w));
    name = (forW.length ? titleCase(forW.join(' ')) + ' ' : '') + (wl ? 'Waitlist ' : nl ? 'Newsletter ' : '') + 'Landing Page';
    name = fixCase(name);
    stack.length = 0;
    [['Astro + Tailwind CSS', 'Ships a static page with almost no JavaScript, so it loads fast and scores well on Lighthouse; AI tools write Astro pages well.'],
     [nl ? 'Your newsletter provider\'s embed form or API (Buttondown, Kit, beehiiv or Substack)' : 'An email list provider (Buttondown, Kit, Loops or Resend Audiences) via its form endpoint or API', 'Signups land straight in the list you will email, with double opt-in and unsubscribe handled for you; no database to run.'],
     ['A serverless form handler (Netlify Function or Vercel Function) only if the provider needs a secret API key', 'Keeps the key off the page and adds a honeypot / rate limit against bot signups.'],
     ['Plausible or GoatCounter (privacy-friendly analytics)', 'Counts visits and signups so you know the conversion rate, without a cookie banner.'],
     ['Netlify / Vercel (free tier, custom domain)', 'Deploys on every push with HTTPS and preview URLs.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('A hero that says what it is and who it is for in one sentence, with one call to action (the email form) above the fold on phone and desktop',
      'The email form posts to the provider: double opt-in, a honeypot field against bots, clear loading / success / error states, and a "check your inbox" message after signup',
      wl ? 'Two or three short sections: what problem it solves, what early access gets you, and a launch date or "we will email you once"' : nl ? 'Two or three short sections: what each issue covers, how often it comes out, and a link to a past issue or episode' : 'Two or three short sections: what it does, who it is for, and one proof point (a screenshot, a quote or a number)',
      'SEO and sharing basics: a title and meta description, an Open Graph image, a favicon, a privacy note next to the form, and a signup event in analytics');
    boss = 'Getting real signups, not just a page: one clear promise above the fold, a form that works with JavaScript off and on phones, bots filling the form (honeypot, double opt-in), emails landing in spam (verify your sending domain with SPF / DKIM at the provider), and measuring visits to signups';
  }
  // "a website that compares gpu prices": one product, prices from several retailers, sorted, with affiliate links
  const priceCmp = /^(web|mobile|data)$/.test(keys[0]) && !secondary && !gameDeal && priceCompare(lower);
  if (priceCmp) {
    const item = (lower.match(/\bcompar\w*\s+((?:[a-z0-9]+\s+){0,2}?)prices?\b/) || lower.match(/\b((?:[a-z0-9]+\s+){0,2}?)prices? compar/) || [])[1] || '';
    const itemOk = item.split(/\s+/).some(w => w && !/^(the|a|an|of|for|product|products|store|online|website|site|across|between)$/.test(w) && !STOP.has(w));
    const item2 = (itemOk ? item.trim() : '') || ((lower.match(/\bprices?\b.*\bfor ([a-z0-9]+(?: [a-z0-9]+)?)\s*$/) || [])[1] || '');
    const itemW = item2.split(/\s+/).filter(w => w && !/^(the|a|an|of|for|product|products|store|online|website|site|across|between)$/.test(w) && !STOP.has(w));
    if (itemW.length && /[^s]s$/.test(itemW[itemW.length - 1]) && !/(ss|us|is)$/.test(itemW[itemW.length - 1])) itemW[itemW.length - 1] = itemW[itemW.length - 1].replace(/ies$/, 'y').replace(/s$/, '');
    name = (itemW.length ? titleCase(itemW.join(' ')) + ' ' : '') + 'Price Comparison';
    const gpu = /\b(gpus?|graphics cards?|video cards?)\b/.test(lower);
    stack.length = 0;
    [['Next.js (App Router) + TypeScript', 'Search, product pages and a price table; product pages can be rendered on the server so they are shareable and indexable.'],
     ['Tailwind CSS + shadcn/ui', 'Fast, clean UI for the search box, filters and price table.'],
     [gpu ? 'Retailer sources you are allowed to use: eBay Browse API, Best Buy Products API, Newegg marketplace feeds, and Amazon via the Amazon Associates Creators API (affiliate approval needed); or a price data provider' : 'Retailer sources you are allowed to use (retailer APIs, affiliate product feeds, or a price data provider)', 'Scraping retailer pages breaks most terms of service and gets blocked; official APIs and feeds give price, stock and a product link you may use.'],
     ['A refresh job (cron) that updates prices every few hours into SQLite / Postgres, with price history per product and retailer', 'Retailer APIs have rate limits; cache prices and keep history for "lowest in 30 days".'],
     ['Affiliate links (Amazon Associates, eBay Partner Network, retailer programs) with the disclosure on the page', 'How a comparison site earns money; most programs require a clear disclosure.'],
     ['Vercel', 'Deploy the site and its scheduled refresh in one place.']].forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push('Search a ' + (gpu ? 'GPU' : 'product') + ' by name or model' + (gpu ? ' (e.g. "RTX 4070 Super")' : '') + ' and see matching products with image, key specs and the lowest current price',
      'A product page with one row per retailer: price, shipping, stock, last checked time, sorted by total price, each with a "Go to store" affiliate link',
      'Filters and sorting (in stock only, retailer, price range' + (gpu ? ', brand, VRAM' : '') + '), and a price history chart with the lowest price in the last 30 days',
      'Prices refreshed on a schedule with the last-updated time shown, and an affiliate disclosure on every page with links');
    boss = 'Price data you do not own: retailer APIs and affiliate feeds each have their own access rules, approval and rate limits (scraping breaks most terms), the same product listed under different names and model numbers across stores (matching by model / UPC / EAN), bundles, refurbished and out-of-stock offers that look cheapest, prices that change faster than your refresh, and affiliate program rules on showing prices and disclosures';
  }
  // Backlog 221 naming nits: "Language Learning Flashcard" -> "Language Learning Flashcards", "Fantasy Baseball Draft" -> "Fantasy Baseball Draft Helper", "Local Farmers Market" -> "Local Farmers Market Directory"
  if (/\bFlashcard$/.test(name) && /\bflash ?cards?\b/.test(lower)) name += 's';
  if (/\bFantasy (Baseball|Football|Basketball|Hockey|Soccer) Draft$/.test(name) && /\bdraft\b/.test(lower)) name += ' Helper';
  if (/\bMarkets?$/.test(name) && /\bdirectory\b/.test(lower) && /\bmarkets?\b/.test(lower)) name += ' Directory';
  // Backlog 222 rest: "a todo app with natural language input" -> "Natural Language Todo"
  if (/^(Natural Language Input|Understands Natural Language) Todo\b/.test(name)) name = name.replace(/^(Natural Language Input|Understands Natural Language)/, 'Natural Language');
  // names: "D&D Character Generator" (not "Characters"), "Game Dev Portfolio", "Indie Game Landing Page", "Memory Match Game"
  { const lib = lower.match(/\b([a-z]+) (librar(?:y|ies)|vault)\b/); if (lib && !/^(the|a|an|my|our|your|game|games|steam|music|photo|book|books|component|ui)$/.test(lib[1]) && new RegExp('\\b' + lib[1].replace(/s$/, '') + 's?$', 'i').test(name)) name += lib[2] === 'vault' ? ' Vault' : ' Library'; }
  name = name.replace(/\bChess Com\b/g, 'Chess.com').replace(/\bChesscom\b/g, 'Chess.com');
  name = name.replace(/\b(Character|Name|NPC|Monster|Quest|Map|Dungeon|Item|Loot|Spell)s Generator\b/, '$1 Generator');
  if (keys[0] === 'web' && /\b(game ?dev|games?|indie game)\b/.test(lower)) {
    if (/^(Portfolio( Site| Website)?|Game Portfolio( Site)?|Dev Portfolio)$/.test(name) && /\bportfolios?\b/.test(lower)) name = 'Game Dev Portfolio';
    else if (/^Landing Page$/.test(name) && /\blanding pages?\b/.test(lower)) name = /\bindie\b/.test(lower) ? 'Indie Game Landing Page' : 'Game Landing Page';
    else if (/^Devlog( Site| Website)?$/.test(name) && /\bdevlogs?\b/.test(lower)) name = 'Game Devlog';
  }
  if (classic === 'memory' && /^(Memory( Card)?( Matching| Match)?( Game)?|(Card |Pairs? )?Matching( Card| Pairs)?( Game)?|Concentration( Card)?( Game)?)$/.test(name)) name = 'Memory Match Game';
  // Backlog 217: Kick moderation bots, Obsidian plugins, smart-home voice assistants, Twitch clip downloaders, GitHub stars dashboards
  let qs217 = null;
  const kickModA = keys[0] === 'bot' && !secondary && /\bkick\b/.test(lower) && /\b(moderat\w*|moderation)\b/.test(lower) && !/\b(discord|telegram|slack|twitch|youtube)\b/.test(lower);
  if (kickModA) {
    qs217 = 'kick';
    name = 'Kick Moderation Bot';
    primary = { ...primary, label: 'Kick Chat Bot' };
    stack.length = 0;
    stack.push(
      { tech: 'Node.js + Express (webhook receiver) or a Pusher WebSocket client for the channel chatroom', why: 'Kick pushes chat.message.sent events to your HTTPS webhook (verify the Kick-Event-Signature header); the Pusher socket is the fallback when you cannot host a public URL.' },
      { tech: 'Kick public API (developer app from kick.com developer settings, OAuth 2.1 with PKCE, chat:write + moderation scopes)', why: 'Post warnings and replies, and delete messages, time out or ban users through the moderation endpoints.' },
      { tech: 'SQLite (better-sqlite3)', why: 'Banned words, allowed link domains, per-user warning counts and the mod log in one file.' },
      { tech: 'Railway / Fly.io', why: 'Cheap always-on hosting for the bot process.' },
      { tech: 'dotenv', why: 'Keep the client secret and tokens out of the repo.' }
    );
    must.length = 0;
    must.push(
      'Connect to one Kick channel (OAuth login for the bot account, webhook or Pusher subscription to its chat) and read every chat message',
      'Word and link filters: a banned-word list (with simple leetspeak / spacing variants) and a link allowlist, with a warning reply on the first hit',
      'Timeouts and bans through the Kick moderation API, escalating by warning count (warn, short timeout, longer timeout, ban), never touching the broadcaster or mods',
      'Mod commands in chat (!timeout, !ban, !unban, !addword, !permit) accepted only from the broadcaster and moderators (checked from the chat badges)',
      'A mod log of every action (who, what, why, when) in SQLite, plus a send queue that respects Kick chat rate limits and retries on 429'
    );
    boss = 'Moderating fairly without flooding chat: webhook signature checks and de-duplicated retries, filters that catch evasions without false positives on normal words, permission checks from badges, escalating punishments that reset correctly, and staying under Kick chat and API rate limits during raids';
  }
  const obsPlugA = /^(web|extension)$/.test(keys[0]) && !secondary && /\bobsidian\b/.test(lower) && /\bplugins?\b/.test(lower);
  if (obsPlugA) {
    qs217 = 'obsidian';
    const obsSum = /\b(summari[sz]\w*|summary|summaries|tl;?dr)\b/.test(lower);
    name = obsSum ? 'Obsidian Note Summarizer' : /^(Obsidian Plugin|Plugin)$/.test(name) ? 'Obsidian Plugin' : (/obsidian/i.test(name) ? name : 'Obsidian ' + name) + (/ Plugin$/.test(name) ? '' : ' Plugin');
    primary = { ...primary, label: 'Obsidian Plugin' };
    stack.length = 0;
    stack.push(
      { tech: 'Obsidian Plugin API + TypeScript (official obsidian-sample-plugin template)', why: 'Plugins run inside Obsidian with access to the vault, editor and settings; the sample plugin is the standard starting point.' },
      { tech: 'esbuild', why: 'Bundles the plugin into the single main.js that Obsidian loads.' },
      { tech: 'manifest.json + styles.css', why: 'Obsidian reads the manifest (id, name, version, minAppVersion) to load the plugin; styles live beside main.js.' },
      { tech: obsSum ? 'An LLM API (configurable key in settings) or a local model (Ollama)' : 'Obsidian Vault and MetadataCache APIs', why: obsSum ? 'One wrapper function sends the note text to the chosen model, so the provider can be swapped or kept local.' : 'Read and change notes through the vault instead of the file system.' }
    );
    must.length = 0;
    if (obsSum) must.push(
      'A command palette action ("Summarize current note") that works on the active note',
      'Read the active note with the Workspace active editor plus Vault.read, using MetadataCache to skip frontmatter',
      'Summarize it with an LLM through one wrapper function, using an API key set in the plugin settings or a local model (Ollama) with no key',
      'Insert the summary at the top of the note as a callout (> [!summary]) or show it in a modal with a copy button',
      'A plugin settings tab: provider and model, API key (stored in plugin data, never in the note), summary length and style, and where to put the summary'
    );
    else must.push(
      'A command palette action that runs the core feature on the active note',
      'Read and update notes through the Vault and MetadataCache APIs',
      'Show results inside Obsidian (a notice, modal or callout in the note)',
      'A plugin settings tab saved with loadData / saveData'
    );
    boss = 'Living inside Obsidian safely: only touching the active note, handling no open note or an empty note, long notes over the model context (chunk or trim), API errors and missing keys shown as a Notice, keeping the API key out of notes and the vault sync, and passing community plugin review';
  }
  const voiceHomeA = /^(agent|web|mobile)$/.test(keys[0]) && !secondary && /\b(voice assistant|voice[- ]controlled|voice control|smart[- ]home voice|talk to my (lights|home))\b/.test(lower) && /\b(lights?|lamps?|smart[- ]?home|home assistant|hue|matter|thermostat|plugs?|home devices?)\b/.test(lower) && !/\b(alexa skill|google home action)\b/.test(lower);
  if (voiceHomeA) {
    qs217 = 'voice';
    name = 'Smart-Home Voice Assistant';
    primary = { ...primary, label: 'Smart-Home Voice Assistant' };
    stack.length = 0;
    stack.push(
      { tech: 'Python or TypeScript on a Raspberry Pi, laptop or home server', why: 'Runs on your home network next to the smart-home hub, so lights respond without the cloud.' },
      { tech: 'Speech-to-text: faster-whisper (local) or the Web Speech API', why: 'Turns the spoken command into text; local Whisper keeps audio at home.' },
      { tech: 'Intent router (rules first, optional small LLM for loose phrasing)', why: 'Maps "turn off the kitchen lights" to an action, room and device without a full agent loop.' },
      { tech: 'Home Assistant REST + WebSocket API (long-lived token), or the Hue / Matter local bridge', why: 'Calls light.turn_on / light.turn_off with brightness on the matching entities.' },
      { tech: 'Text-to-speech (Piper, or the OS voice)', why: 'Speaks the confirmation back to the user.' }
    );
    must.length = 0;
    must.push(
      'A wake word or push-to-talk button (hold space or a physical button) that starts listening',
      'Speech-to-text, then an intent parser that extracts the action (on, off, dim, scene), the room and the device',
      'Room and device mapping: friendly names and aliases ("kitchen lights", "the lamp") mapped to Home Assistant entity ids or Hue / Matter devices',
      'Light control: turn on / off, set brightness (dim to 30%), and activate a scene',
      'A spoken confirmation ("Kitchen lights are off"), and a safe fallback when no device matches ("I could not find a light called garage") that changes nothing'
    );
    boss = 'Understanding real speech in a real home: noisy rooms and misheard names, aliases and rooms with several lights, brightness values that are out of range, a hub or device that is offline, and never acting on the wrong device when the match is uncertain';
  }
  const twClipA = /^(bot|web|cli|data)$/.test(keys[0]) && (!secondary || (keys.length === 2 && keys.includes('cli'))) && /\btwitch\b/.test(lower) && /\bclips?\b/.test(lower) && /\b(download\w*|downloader|save|saver|export\w*)\b/.test(lower) && !/\b(discord|telegram|slack|chat bot|overlay)\b/.test(lower);
  if (twClipA) {
    qs217 = 'twitchclip';
    const tcCli = keys.includes('cli') || /\b(cli|command line|terminal)\b/.test(lower);
    if (secondary) { keys.splice(0, keys.length, tcCli ? 'cli' : 'web'); secondary = null; }
    name = 'Twitch Clip Downloader';
    primary = { ...primary, label: tcCli ? 'CLI Tool' : 'Web App' };
    stack.length = 0;
    (tcCli
      ? [['Node.js + TypeScript (commander) or Python (Typer)', 'A small command that takes clip URLs as arguments; easy for AI tools to write.']]
      : [['Next.js (App Router) + TypeScript', 'A paste-a-URL page with an API route that talks to Twitch, so credentials stay on the server.'], ['Tailwind CSS', 'Fast styling for the preview and download button.']]
    ).concat([
      ['Twitch Helix API (Get Clips, app access token)', 'Returns the clip title, creator, duration, thumbnail and view count from the clip id.'],
      ['Clip URL parsing (clips.twitch.tv/<slug>, twitch.tv/<channel>/clip/<slug>)', 'Accepts every clip link shape and pulls out the slug.'],
      ['Clip video fetch (MP4 source from the clip page or a maintained library) streamed to disk', 'Downloads the actual MP4 without loading the whole file into memory.']
    ]).forEach(([tech, why]) => stack.push({ tech, why }));
    must.length = 0;
    must.push(
      'Paste or pass a Twitch clip URL (clips.twitch.tv or twitch.tv/<channel>/clip/...) and extract the clip id, with a clear error for a non-clip link',
      'Look up the clip with Helix Get Clips and show a metadata preview: title, channel, creator, duration, views and thumbnail',
      'Download the clip as an MP4 named from the title and clip id' + (tcCli ? ', with an --out folder option' : ', saved through the browser'),
      'Batch mode for a list of clip URLs (or every clip from a channel and date range), with a queue that respects Helix rate limits and retries on 429'
    );
    boss = 'Getting the video, not just the metadata: Helix returns clip info but no direct MP4 URL, links come in several shapes, deleted or subscriber-only clips fail, large batches hit rate limits, and file names must be safe on every OS';
  }
  const ghStarsA = /^(data|web|mobile)$/.test(keys[0]) && !secondary && /\bgithub\b/.test(lower) && /\bstars?\b/.test(lower) && /\b(dashboards?|track\w*|monitor\w*|history|growth|charts?)\b/.test(lower) && !/\b(bots?|discord|telegram|slack|cli|extension)\b/.test(lower);
  if (ghStarsA) {
    qs217 = 'ghstars';
    name = 'GitHub Stars Dashboard';
    primary = { ...primary, label: 'GitHub Stars Dashboard' };
    stack.length = 0;
    stack.push(
      { tech: 'Next.js (App Router) + TypeScript', why: 'Dashboard pages plus server routes and a scheduled job that call GitHub with the token kept on the server.' },
      { tech: 'GitHub REST API (GET /repos/{owner}/{repo}, /stargazers with star+json) and GraphQL (stargazerCount, recent stargazers)', why: 'Current star counts per repo, and starred_at dates for recent stargazers.' },
      { tech: 'SQLite (better-sqlite3 / Drizzle) or Postgres', why: 'One row per repo per day with the star count, so growth can be charted over time.' },
      { tech: 'A daily cron (Vercel Cron or GitHub Actions) + Recharts', why: 'Save the daily star count once a day and draw the trend.' },
      { tech: 'Vercel', why: 'Free deploy for a Next.js dashboard.' }
    );
    must.length = 0;
    must.push(
      'A repo watchlist: add repos by owner/name or GitHub URL, remove them, stored in the database',
      'A daily star count per repo saved by the cron job, with a growth trend chart (daily new stars and total over 7 / 30 / 90 days)',
      'Recent stargazers (avatar, login, starred date) and milestones (100, 500, 1k, 5k stars) with the date each was reached',
      'A GitHub token on the server with response caching (ETags / If-None-Match) and rate-limit handling (read X-RateLimit-Remaining, back off), so refreshing the page never burns the limit'
    );
    boss = 'Star history you mostly collect going forward: the API gives today\'s count, so start daily snapshots early, page through stargazers with starred_at for recent history, stay inside the 5,000 requests an hour token limit with caching, and handle renamed, private or deleted repos';
  }
  // Backlog 217: "a chrome extension that saves tabs" -> "Tab Saver Chrome Extension" (was just "Chrome Extension")
  if (keys[0] === 'extension' && /^(Chrome|Firefox|Browser) Extension$/.test(name)) {
    const sv = lower.match(/\b(?:saves?|saving|save)\s+(?:(?:my|our|your|the|all|open|current|browser)\s+){0,2}tabs\b/);
    if (sv) name = 'Tab Saver ' + name;
  }

  // Backlog 218 rest: "a weather dashboard for my city": current conditions, hourly and daily forecast for saved places
  const wxA = keys[0] === 'data' && !secondary && weatherDash(lower);
  if (wxA) {
    stack.length = 0;
    stack.push(
      { tech: 'Next.js (App Router) + TypeScript', why: 'One dashboard page plus a server route that calls the weather API, so any key stays off the client.' },
      { tech: 'Open-Meteo API (free, no key): geocoding search + forecast (current, hourly, daily)', why: 'City name to coordinates, then current conditions and the hourly / 7-day forecast in one call.' },
      { tech: 'Server-side cache (about 10 minutes per location) + localStorage for saved places and units', why: 'Refreshing the page does not re-fetch every time, and your places and units are remembered without accounts.' },
      { tech: 'Vercel', why: 'Free deploy for a Next.js dashboard.' }
    );
    must.length = 0;
    must.push(
      'Search a city by name (geocoding, with country / region shown when names repeat) and remember the last place and any saved places',
      'Current conditions: temperature, feels like, weather description and icon, wind, humidity, precipitation and the local time of the reading',
      'Hourly forecast for the next 24 hours (temperature, rain chance) and a 7-day forecast (high / low, conditions, sunrise / sunset)',
      'A units toggle (C / F, km/h / mph) and clear loading, "city not found" and "weather source unavailable" states, showing when the data was last updated'
    );
    boss = 'Forecast data that matches the place and the clock: city names that exist in several countries, local time zones for "now" and the hourly forecast (not the browser time zone), unit conversions, caching so refreshes do not hammer the API, and stale or failed responses shown with their last-updated time instead of a blank page';
  }
  // Backlog 218 rest: "a discord bot that tracks my expenses": /expense add / list / budget / undo in Discord
  const dcExpA = keys[0] === 'bot' && !secondary && dcExpenseBot(lower);
  if (dcExpA) {
    const si = stack.findIndex(x => /^SQLite/.test(x.tech)); if (si >= 0) stack[si] = { tech: 'SQLite (better-sqlite3), amounts as integer cents', why: 'Each user\'s expenses and budgets in one file; integer cents so totals never drift.' };
    must.length = 0;
    must.push(
      '/expense add <amount> <category> [note] [date]: saved per user in SQLite as integer cents, with the reply only visible to you (ephemeral)',
      '/expense list [month] [category]: your expenses newest first, with the month total and a total per category',
      '/budget set <category> <amount> and /budget status: spent vs budget per category, with a warning at 80% and when you go over',
      '/expense undo (removes your last entry) and /expense export [month] (a CSV file of your expenses), plus /help listing every command'
    );
    boss = 'Money and privacy in chat: integer cents instead of floating point, amounts typed as "12", "12.5" or "$12.50", month boundaries in each user\'s time zone, categories spelled differently ("food" vs "Food"), and replies that never show one user\'s expenses to the rest of the server';
  }
  // Backlog 218 rest: "a discord bot that tracks stock prices": cached quotes, watchlists and price alerts
  const dcStockA = keys[0] === 'bot' && !secondary && !dcExpA && dcStockBot(lower);
  if (dcStockA) {
    stack.splice(1, 0, { tech: 'A stock quote API with a free tier (Finnhub, Twelve Data or Alpha Vantage) behind one shared cache (about 60s per ticker)', why: 'Current price, day change and previous close per ticker without spending the free-tier rate limit on every command.' });
    must.length = 0;
    must.push(
      '/quote <ticker>: the cached latest price, day change ($ and %), previous close and last-updated time, with a clear reply for an unknown ticker',
      '/watch <ticker>, /unwatch <ticker> and /watchlist: a per-user watchlist in SQLite, shown as one embed with every watched ticker\'s price and day change',
      '/alert <ticker> above|below <price> (and /alerts, /alert remove): checked by one shared polling loop during market hours, sent once as a DM or channel message, then marked triggered',
      'A short "delayed market data, not financial advice" note on quote replies, and friendly errors when the quote API is rate-limited or down'
    );
    boss = 'Rate limits and market hours: batching every watched and alerted ticker into as few quote calls as possible, free-tier limits per minute and per day, markets that are closed on nights, weekends and holidays (show the last close and say so), tickers that are delisted or renamed, and alerts that fire once instead of on every poll';
  }
  // Backlog 218 rest: "a twitter bot that posts daily quotes": one scheduled X post a day, no repeats
  const xQuoteA = keys[0] === 'bot' && !secondary && xQuoteBot(lower);
  if (xQuoteA) {
    if (!stack.some(x => /cron|schedul/i.test(x.tech))) stack.splice(2, 0, { tech: 'node-cron (a daily job at a set time and time zone)', why: 'The quote goes out once a day at the same time even when nobody is watching.' });
    must.length = 0;
    must.push(
      'A quote list (text + author) loaded from a JSON / CSV file into SQLite, with duplicates removed',
      'A daily scheduled post at a set time and time zone: pick one quote that has not been posted yet, post it to X, and record the post id and date',
      'No repeats until every quote has been posted, then reshuffle; skip a quote that is over 280 characters or split it into a thread',
      'Restart-safe posting: if today\'s quote already went out, do not post again after a restart or redeploy; log failures and retry with backoff on rate limits'
    );
    boss = 'Posting exactly once a day: X API access tiers and write limits, OAuth tokens stored safely, restarts that would otherwise double-post, time zones and daylight saving for the posting time, quotes that are too long or contain duplicates, and API errors that must not lose the day\'s slot silently';
  }
  // Backlog 218 rest: "a space shooter game in phaser": ship, shooting, waves, lives, score
  const shootA = keys[0] === 'game' && !secondary && must[0] === TYPES.game.must[0] && spaceShooterGame(lower);
  if (shootA) {
    must.length = 0;
    must.push(
      'A ship that moves (arrows / WASD, or drag on touch) inside the play area and shoots bullets (space / tap), with a fire-rate limit',
      'Waves of enemies (and asteroids) that enter in patterns, shoot or dive, and are destroyed by bullets, with hit flashes and explosions',
      'Collisions: bullets vs enemies, enemies / enemy bullets vs the ship; lives, brief invulnerability after a hit, and a score per enemy type',
      'Waves that get harder, a game over screen with the final score and best score (saved locally), and restart'
    );
    boss = 'Game feel and fair collisions: tight movement and shooting, hitboxes smaller than the sprites, many bullets and enemies without slowdown (object pooling), a difficulty curve across waves, and juice (sound, particles, screen shake) that does not hide what hit you';
  }
  // Backlog 218 rest: "a 2d metroidvania in godot": exploration gated by abilities, map, saves
  const metroA = keys[0] === 'game' && !secondary && !shootA && must[0] === TYPES.game.must[0] && metroidvaniaGame(lower);
  if (metroA) {
    must.length = 0;
    must.push(
      'A side-view player with run, jump (variable height, coyote time) and a basic attack, with a camera that follows between rooms',
      'A small connected map of rooms built from tilemaps, with doors / passages blocked until you have the right ability',
      'Two or three enemy types with health and contact damage, player health, and checkpoints / save points that restore health',
      'At least two abilities (for example double jump and dash) found as pickups that open earlier areas, a simple map showing visited rooms, and saving progress (abilities, pickups, checkpoints) to disk'
    );
    boss = 'A world that opens up correctly: movement feel (coyote time, jump buffering), one-way platforms and ability gates that cannot soft-lock the player, room transitions and camera limits, enemy hitboxes, and save data that restores the exact abilities, pickups and checkpoint';
  }
  // 2026-12-24 weak fallback: "a subscription tracker": recurring charges, renewal dates and monthly cost
  const subsA = /^(web|mobile)$/.test(keys[0]) && !secondary && subsTrack(lower) && !priorA && !golfA && !stockA && !jrnlA && !dieA && !dealerA && !coupleA;
  if (subsA) {
    const sPhone = keys[0] === 'mobile';
    name = 'Subscription Tracker';
    noDb();
    { const li = stack.findIndex(x => /^localStorage|^Supabase/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push(
      { tech: sPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Your subscriptions and prices stay on your device with no bank login, account or server.' },
      { tech: sPhone ? 'expo-notifications (local scheduled notifications)' : 'Renewal list on open (optional browser notifications)', why: 'See what renews in the next 7 days; on the web a page can only notify while it is open, so the list is the reliable view.' },
      { tech: 'Date math for billing cycles (date-fns or Temporal)', why: 'Monthly renewals on the 31st, yearly plans and free trials need correct next-renewal dates.' }
    );
    must.length = 0;
    must.push(
      'Add a subscription in under 20 seconds: name, price, billing cycle (weekly, monthly, yearly or custom), next renewal date, category, payment method and an optional free-trial end date',
      'A list sorted by next renewal date, with renewals in the next 7 days highlighted, and edit, pause / cancel (kept in history) and delete',
      'Totals: monthly and yearly cost across all active subscriptions, normalized across billing cycles, and cost by category',
      'On-device storage with CSV export / import so your list is never locked in'
    );
    boss = 'Renewal dates that stay right: monthly plans billed on the 29th-31st rolling to the end of shorter months, yearly plans, free trials that turn into paid renewals, paused or cancelled subscriptions that should leave the totals, weekly vs monthly normalization, and time zones around midnight';
  }
  // 2026-12-24 weak fallback: "a baby feeding tracker": feeds, diapers and sleep logged in one tap
  const babyA = /^(web|mobile)$/.test(keys[0]) && !secondary && !subsA && (babyFeed(lower) || babyTrackAny(lower)) && !priorA && !golfA && !stockA && !jrnlA && !dieA && !dealerA && !coupleA;
  if (babyA) {
    const bPhone = keys[0] === 'mobile';
    name = !babyFeed(lower) ? (/\bnewborn\b/.test(lower) ? 'Newborn Tracker' : /\binfants?\b/.test(lower) ? 'Infant Tracker' : /\bbaby care\b/.test(lower) ? 'Baby Care Tracker' : 'Baby Tracker') : /\bdiapers?\b/.test(lower) && /\bfeed/.test(lower) ? 'Baby Feeding and Diaper Tracker' : /\bdiapers?\b/.test(lower) && !/\bfeed/.test(lower) ? 'Baby Diaper Tracker' : 'Baby Feeding Tracker';
    noDb();
    { const li = stack.findIndex(x => /^localStorage|^Supabase/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push(
      { tech: bPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Logs stay on the device, work at 3 AM with no signal, and need no account.' },
      { tech: 'Big one-tap buttons and a running timer (start / stop) for nursing and naps', why: 'Logging happens one-handed while holding a baby, often in the dark.' },
      { tech: bPhone ? 'Optional sync later (export / import first)' : 'Installable PWA (manifest + service worker)', why: 'Add it to the home screen so it opens like an app.' }
    );
    must.length = 0;
    must.push(
      'Log a feed in one or two taps: breast (left / right, with a timer or manual minutes), bottle (amount in ml or oz, breast milk or formula) or solids, with the time editable afterwards',
      'Log diapers (wet, dirty, both) and sleep (nap start / end with a timer), each with an optional note',
      'A timeline for today and earlier days, time since the last feed / diaper / nap, and daily totals (feeds, nursing minutes, bottle volume, diapers, sleep hours)',
      'Edit or delete a mistaken entry, remember ml / oz, and JSON / CSV export so the log can be shared with a partner or pediatrician'
    );
    boss = 'Logs made half asleep: timers that keep running when the screen locks or the app closes (store the start time, not ticks), feeds that cross midnight counted on the right day, left / right side memory for the next nursing, duplicate taps, and units (ml vs oz) that never mix in totals';
  }
  // 2026-12-24 weak fallback: "a job application tracker": applications by status, follow-ups and notes
  const jobA = /^(web|mobile)$/.test(keys[0]) && !secondary && !subsA && !babyA && jobAppTrack(lower) && !priorA && !golfA && !stockA && !jrnlA && !dieA && !dealerA && !coupleA;
  if (jobA) {
    const jPhone = keys[0] === 'mobile';
    name = 'Job Application Tracker';
    noDb();
    { const li = stack.findIndex(x => /^localStorage|^Supabase/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push(
      { tech: jPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Applications, contacts and notes stay private on your device with no account.' },
      { tech: jPhone ? 'A status list grouped by stage' : 'Drag-and-drop board (dnd-kit) with a table view', why: 'Move an application from Applied to Interviewing in one gesture, or scan everything in a table.' },
      { tech: 'CSV export / import (Papa Parse on the web)', why: 'Back up the search or move it from a spreadsheet.' }
    );
    must.length = 0;
    must.push(
      'Add an application: company, role, job link, location / remote, salary range, date applied, source, contact and notes',
      'A board or grouped list by status (saved, applied, phone screen, interviewing, offer, rejected, withdrawn) and moving an application between statuses, with the date of each status change',
      'Follow-up dates and interviews with a "Needs follow-up" list for anything due or overdue, plus search and filters (status, company, date)',
      'Stats for the search (applications per week, response rate, interviews) and CSV export / import'
    );
    boss = 'A pipeline you trust over months: status history that is kept when you move an application back, follow-up dates in your time zone, duplicate applications to the same role, long notes, and data that survives a cleared cache only if you exported it';
  }
  // 2026-12-24 weak fallback: "a toy car collection tracker" / "a model car collection tracker": a catalog you fill in
  const toyA = /^(web|mobile)$/.test(keys[0]) && !secondary && !subsA && !babyA && !jobA && toyCarColl(lower) && !priorA && !golfA && !stockA && !jrnlA && !dieA && !dealerA && !coupleA;
  if (toyA) {
    const tPhone = keys[0] === 'mobile';
    name = /\bmodel\b/.test(lower) ? 'Model Car Collection Tracker' : 'Toy Car Collection Tracker';
    noDb();
    { const li = stack.findIndex(x => /^localStorage|^Supabase/.test(x.tech)); if (li >= 0) stack.splice(li, 1); }
    stack.push(
      { tech: tPhone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why: 'Cars, photos and your wishlist stay on your device with no accounts or server.' },
      { tech: tPhone ? 'expo-image-picker + expo-image-manipulator' : 'Browser image resize (canvas) before saving', why: 'Photos from the camera, shrunk to about 1600px with a thumbnail so a big collection stays fast.' }
    );
    must.length = 0;
    must.push(
      'Add a car in under 30 seconds: brand / maker, model name, real car it represents, scale (1:18, 1:24, 1:43, 1:64...), year, color, condition (mint in box, opened, loose, damaged) and where it is stored',
      'Photos per car, resized and stored on the device, shown in a grid with search and filters (brand, scale, condition, storage location)',
      'Quantity and duplicates, a wishlist of cars you are looking for, and purchase price and date',
      'An estimated value per car that you update by hand (with the date set), the collection total, and CSV export / import so the collection is never locked in'
    );
    boss = 'A catalog you will not redo: the same model in several scales and colors, kits vs built models, boxed vs loose condition, duplicates as a quantity, photos that bloat storage, and backups you have actually restored from (export / import)';
  }

  // 2026-12-24 weak fallback: "a fridge-to-meal recipe app": recipes ranked by the ingredients you have
  const fridgeA = /^(web|mobile)$/.test(keys[0]) && !secondary && fridgeMeal(lower) && !priorA && !subsA && !babyA && !jobA && !toyA;
  if (fridgeA) {
    name = 'Fridge-to-Meal Recipe App';
    noDb();
    stack.length = 0;
    stack.push(
      { tech: keys[0] === 'mobile' ? 'Expo (React Native) + TypeScript' : 'Next.js (App Router) + TypeScript', why: 'One app for the ingredient list, the recipe matches and the recipe page.' },
      { tech: 'A recipe dataset or API (TheMealDB free API, or a bundled recipe JSON with ingredients per recipe)', why: 'Recipes with ingredient lists you can match against what is in the fridge.' },
      { tech: 'Ingredient normalization (lowercase, singular, aliases like "scallion" = "green onion")', why: 'Matching only works if "Tomatoes" and "tomato" count as the same ingredient.' },
      { tech: keys[0] === 'mobile' ? 'expo-sqlite or AsyncStorage for the saved fridge and favorites' : 'localStorage for the saved fridge and favorites', why: 'Your ingredients and favorites stay on the device with no account.' }
    );
    must.length = 0;
    must.push(
      'Add what is in your fridge / pantry: type an ingredient with autocomplete, or tap common ingredients, and remove them as you use them; the list is saved on the device',
      'Recipe matches ranked by how many of the recipe\'s ingredients you have, showing "you have 5 of 7" and the missing ingredients for each recipe',
      'Filters: only recipes I can make now, max missing ingredients, meal type, max time, and diet (vegetarian, etc.)',
      'A recipe page with ingredients (have / missing marked), steps, servings scaler, a favorite button, and a missing-ingredients shopping list'
    );
    boss = 'Matching real ingredients: plurals and aliases ("tomatoes" vs "tomato", "scallion" vs "green onion"), staples like salt, oil and water that should not count as missing, recipes where an ingredient is optional, ranking ties, and a recipe source that is rate-limited or missing ingredient data';
  }
  // 2026-12-24 weak fallback: "a pet sitting booking app": services, availability, booking requests
  const petA = /^(web|mobile)$/.test(keys[0]) && !secondary && !fridgeA && petSitBook(lower) && !priorA && !subsA && !babyA && !jobA && !toyA;
  if (petA) {
    name = /\bdog walk/.test(lower) && !/sitt/.test(lower) ? 'Dog Walking Booking' : 'Pet Sitting Booking';
    stack.length = 0;
    stack.push(
      { tech: 'Next.js (App Router) + TypeScript', why: 'Public sitter pages, the booking flow and the sitter dashboard in one app.' },
      { tech: 'Supabase (Postgres + Auth with row-level security)', why: 'Sitters manage their own availability and bookings; owners see only their own requests.' },
      { tech: 'Availability slots stored in UTC with the sitter\'s time zone', why: 'Bookings must not double-book a sitter or shift by an hour around daylight saving.' },
      { tech: 'Resend (email) for booking confirmations', why: 'Owners and sitters get an email when a request is made, accepted or declined.' }
    );
    must.length = 0;
    must.push(
      'Sitter profile: services (drop-in visit, dog walk, overnight stay), prices, service area, pet types and a short bio',
      'Sitter availability: weekly hours plus blocked dates, shown to owners as open dates / time slots',
      'Owner booking request: pick a sitter, service, dates / times and pets (name, type, notes), then send a request; the sitter accepts or declines',
      'Booking status for both sides (requested, confirmed, declined, cancelled, completed) with email on each change, and no double-booking of the same sitter and time'
    );
    boss = 'Bookings that never overlap: two owners requesting the same slot at once, overnight stays that span days vs hourly walks, time zones and daylight saving, cancellations that free the slot, and owners and sitters seeing only their own bookings (row-level security)';
  }
  // 2026-12-24 weak fallback: "a fantasy football draft helper": draft board, best available, roster needs
  const draftA = /^(web|mobile|agent)$/.test(keys[0]) && !secondary && !fridgeA && !petA && ffDraft(lower);
  if (draftA) {
    if (keys[0] === 'agent') { keys.splice(0, keys.length, 'web'); primary = { ...TYPES.web }; }
    const sp = ffSport(lower);
    name = 'Fantasy ' + sp.charAt(0).toUpperCase() + sp.slice(1) + ' Draft Helper';
    stack.length = 0;
    stack.push(
      { tech: 'Next.js (App Router) + TypeScript', why: 'A fast draft board that updates as picks are made, usable on a laptop during the draft.' },
      { tech: 'Player rankings / ADP from a CSV you import (or the Sleeper players API for names, teams and positions)', why: 'Rankings and average draft position drive the best-available list; importing a CSV avoids depending on one paid source.' },
      { tech: 'localStorage for the draft state (settings, picks, your roster)', why: 'The draft survives a refresh without accounts or a server.' },
      { tech: 'Tailwind CSS + shadcn/ui', why: 'Tables, position filters and roster panels without designing components from scratch.' }
    );
    must.length = 0;
    must.push(
      'Draft setup: league size, scoring (' + (sp === 'football' ? 'standard, half-PPR, PPR' : 'league scoring settings') + '), roster slots and your draft position, with snake or linear order',
      'Import or load player rankings with ADP, position and team, and a draft board where you mark each pick (yours or another team\'s) as it happens, with undo',
      'Best available list filtered by position, ranked by your rankings and ADP, with a suggested pick based on your roster needs (open starting slots) and positional scarcity',
      'Your roster by slot with byes shown, the next pick number and picks until your turn, and the draft state saved locally'
    );
    boss = 'Advice that keeps up with a live draft: snake order and turn picks computed correctly, players drafted by others removed everywhere, roster needs that change as slots fill, rankings that differ by scoring format' + (sp === 'football' ? ' (PPR vs standard)' : '') + ', and state that survives a refresh mid-draft';
  }
  // Backlog 224: "a discord bot that posts daily quotes": one scheduled post a day in a chosen channel, no repeats
  const dcQuoteA = keys[0] === 'bot' && !secondary && dcQuoteBot(lower);
  if (dcQuoteA) {
    if (!stack.some(x => /cron|schedul/i.test(x.tech))) stack.splice(2, 0, { tech: 'node-cron (a daily job at a set time and time zone)', why: 'The quote goes out once a day at the same time even when nobody is watching.' });
    must.length = 0;
    must.push(
      'A quote list (text + author) loaded from a JSON / CSV file into SQLite, with duplicates removed',
      '/setquotes channel and /setquotes time: an admin picks the channel and the daily posting time and time zone per server, saved in SQLite',
      'A daily scheduled post: pick one quote that has not been posted in that server yet, post it as an embed, and record the message id and date; no repeats until every quote has been posted, then reshuffle',
      '/quote posts a random quote on demand, and restart-safe posting: if today\'s quote already went out, do not post again after a restart or redeploy; log failures when the bot lost access to the channel'
    );
    boss = 'Posting exactly once a day per server: restarts that would otherwise double-post, time zones and daylight saving for the posting time, channels that were deleted or where the bot cannot send, quotes with duplicates, and several servers with different channels and times';
    if (/^(Discord Bot|Bot|Quote Day Poster)$/.test(name)) name = 'Daily Quotes Poster';
  }
  // Backlog 224: "a discord bot for stock price alerts": name the alert bot for what it does
  if (metroBare(lower) && keys[0] === 'game' && /^(Phone|Mobile|iPhone|Android|iOS) Metroidvania$/.test(name)) name = 'Metroidvania';
  if (dcStockA && /\balerts?\b/.test(lower) && /^(Discord Bot|Channel Alerts|Stock Price Alerts Sender)$/.test(name)) name = 'Stock Price Alert Bot';
  // Backlog 225: weak fallbacks. Each block only replaces a plan that is still the generic fallback (or the generic data tool), so specialized plans stay as they are.
  const b225GenericWeb = must[0] === 'Landing view explaining the value in one sentence' && must.includes('The one core flow, end to end');
  const b225GenericBot = must[0] === 'Connect the bot and respond to one slash command';
  const b225Web = /^(web|mobile)$/.test(keys[0]) && !secondary;
  const b225Phone = keys[0] === 'mobile';
  const b225Local = (why) => { noDb(); const li = stack.findIndex(x => /^localStorage|^Supabase/.test(x.tech)); if (li >= 0) stack.splice(li, 1); stack.push({ tech: b225Phone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why }); };
  // "a reading list tracker": books with a status, progress, rating and notes
  if (b225Web && b225GenericWeb && readingListApp(lower)) {
    if (/^Reading List( Tracker| App)?$/.test(name)) name = /\btracker\b/.test(lower) ? 'Reading List Tracker' : 'Reading List';
    b225Local('Your books, progress and notes stay on your device with no account or server.');
    must.length = 0;
    must.push(
      'Add a book in a few seconds: title, author, page count or format (print, ebook, audiobook), and an optional cover',
      'Shelves by status: Want to read, Reading and Finished, with a one-tap move between them and the date started / finished',
      'Reading progress for the current book (page or percent) and a rating (1-5 stars) plus a short review or notes when you finish it',
      'Search and filter by title, author, status, rating or tag, sort by date added or finished, and on-device storage with JSON / CSV export and import'
    );
    boss = 'Progress and dates that stay consistent: page vs percent progress and audiobook time, books moved back from Finished to Reading, finished dates and a "books read this year" count across time zones, duplicate books added twice, and imports that should not overwrite newer edits';
  }
  // "a meal planner app": a weekly plan of meals and a grocery list made from it
  if (b225Web && b225GenericWeb && mealPlannerApp(lower)) {
    if (/^(Meal Planner|Meal Planning|Weekly Meal Planner|Weekly Meal Plan)$/.test(name)) name = /\bweekly\b/.test(lower) ? 'Weekly Meal Planner' : 'Meal Planner';
    b225Local('Your recipes and weekly plans stay on your device with no account or server.');
    must.length = 0;
    must.push(
      'A recipe box: save recipes with a name, ingredients (amount + unit + item), servings and notes, and edit or delete them',
      'A weekly planner grid (Mon-Sun x breakfast, lunch, dinner) where you drop a saved recipe or type a quick meal, with copy week / clear week',
      'A grocery list generated from the week\'s planned meals that merges the same ingredient across recipes into one line with total amounts, grouped by aisle, with checkboxes',
      'On-device storage so plans survive a refresh, plus print / share the grocery list and JSON export / import'
    );
    boss = 'Grocery math that adds up: the same ingredient written differently ("scallions" vs "green onions"), amounts in mixed units (cups, tbsp, grams, "2 cloves"), scaling a recipe to different servings, weeks that start on Sunday or Monday, and a checked-off list that does not reset when the plan changes';
  }
  // "a url shortener": short codes that redirect, with click counts
  if (b225Web && b225GenericWeb && urlShortApp(lower)) {
    if (/^(URL Shortener|Link Shortener|Links Shortener)$/.test(name)) name = /\blinks?\b/.test(lower) && !/\burls?\b/.test(lower) ? 'Link Shortener' : 'URL Shortener';
    { const si = stack.findIndex(x => /^Supabase/.test(x.tech)); if (si >= 0) stack[si] = { tech: 'SQLite (better-sqlite3) or Postgres for links and clicks', why: 'Short codes must be unique and redirects must be fast; a small database on the server does both.' }; }
    must.length = 0;
    must.push(
      'A form that takes a long URL, validates it (http / https only), and returns a short link with a random 6-7 character code, with a copy button',
      'GET /:code looks up the code and redirects (302) to the original URL, and shows a friendly 404 page for an unknown or expired code',
      'Optional custom alias and expiry date, with a clear error when the alias is taken or invalid',
      'Click counts per link (total, last clicked, referrer) on a simple stats page, and basic rate limiting on link creation to stop spam'
    );
    boss = 'Short codes and redirects that hold up: collisions when two links get the same random code (retry on the unique constraint), open-redirect and javascript: / data: URL abuse, bots and link previews inflating click counts, reserved paths like /api colliding with codes, and expired links';
  }
  // "a stock price alert app": a watchlist with above / below price alerts
  if (b225Web && b225GenericWeb && stockAlertApp(lower)) {
    if (/^(Stock Price Alerts?|Stock Alerts?)$/.test(name)) name = /\bprices?\b/.test(lower) ? 'Stock Price Alert App' : 'Stock Alert App';
    noDb();
    stack.push(
      { tech: 'A stock quote API with a free tier (Finnhub, Twelve Data or Alpha Vantage) called from a server route with a shared cache (about 60s per ticker)', why: 'Keeps the API key off the page and avoids spending the free-tier rate limit on every refresh.' },
      { tech: 'A scheduled check (cron on the host, every 1-5 minutes during market hours) + email (Resend) or browser notifications', why: 'Alerts must be checked even when nobody has the page open.' }
    );
    must.length = 0;
    must.push(
      'A watchlist: add a ticker, see its cached latest price, day change ($ and %) and last-updated time, with a clear error for an unknown ticker',
      'Create an alert on a ticker: above or below a target price (or a % move from today\'s open), listed with its status (active / triggered)',
      'A scheduled check during market hours that sends each alert once (email or notification), marks it triggered, and lets you re-arm or delete it',
      'A short "delayed market data, not financial advice" note, and friendly errors when the quote API is rate-limited or down'
    );
    boss = 'Rate limits and market hours: batching every watched and alerted ticker into as few quote calls as possible, free-tier limits per minute and per day, markets closed on nights, weekends and holidays, tickers that are delisted or renamed, and alerts that fire once instead of on every check';
  }
  // "a recipe sharing website": people post recipes and browse, search and save them
  if (b225Web && b225GenericWeb && recipeShareApp(lower)) {
    if (/^Recipe Sharing( Website| App| Site)?$/.test(name)) name = 'Recipe Sharing Website';
    must.length = 0;
    must.push(
      'Sign up / log in, then post a recipe: title, photo, description, ingredients, steps, servings, prep / cook time and tags (cuisine, meal, diet), with edit and delete for your own recipes',
      'A browse page of recent recipes with photo cards, and recipe pages with ingredients, steps, a servings scaler and a shareable link',
      'Search by title or ingredient and filter by tag, plus save / favorite recipes to your own saved list',
      'Public pages readable without an account, and basic moderation: report a recipe, and only the author can edit or delete it'
    );
    boss = 'Shared content that stays safe and fast: image uploads (size limits, resizing, storage rules), row-level security so only authors edit their recipes, ingredient search that matches plurals and partial words, spam or abusive posts, and recipe pages that render well for link previews and search engines';
  }
  // "a flashcard app for learning spanish": decks, study sessions and spaced repetition
  if (b225Web && b225GenericWeb && flashcardApp(lower)) {
    const fl = lower.match(/\b(spanish|french|german|italian|japanese|chinese|korean|portuguese|latin|arabic|russian|mandarin|hindi|greek|hebrew|dutch|swedish)\b/);
    if (fl || /^(Flashcards|Flashcard|Flashcard App)$/.test(name)) name = fl ? fl[1].charAt(0).toUpperCase() + fl[1].slice(1) + ' Flashcards' : 'Flashcards';
    b225Local('Your decks and review schedule stay on your device with no account or server.');
    must.length = 0;
    must.push(
      'Create decks and add cards with a front' + (fl ? ' (' + fl[1].charAt(0).toUpperCase() + fl[1].slice(1) + ' word or phrase)' : '') + ' and a back (translation), plus optional example sentence, hint or audio; edit and delete cards',
      'A study session: show the front, flip to reveal the back, then grade yourself (Again, Hard, Good, Easy) and move to the next card, with keyboard shortcuts',
      'Spaced repetition: schedule each card\'s next review from its grade (new, learning, review; due today first), and show counts of new, due and learned cards per deck',
      'Import / export decks as CSV or JSON, shuffle or reverse front and back, and on-device storage so progress survives a refresh'
    );
    boss = 'Scheduling that feels right: intervals that grow and shrink correctly after Again / Hard / Good / Easy, "due today" across midnight and time zones, cards that keep coming back in one session until learned, duplicate cards on import, and progress that survives edits to a deck';
  }
  // "a metroidvania level editor": paint rooms on a tile grid and export them for the game
  if (b225Web && b225GenericWeb && metroEditor(lower)) {
    name = 'Metroidvania Level Editor';
    noDb();
    stack.push({ tech: 'HTML canvas (or Phaser 3) for the tile grid, with JSON export / import', why: 'A tile editor is mostly drawing and hit-testing on a grid; the game loads the exported JSON.' });
    must.length = 0;
    must.push(
      'A world grid of rooms: create, resize, name and arrange rooms on a map, and open one room to edit',
      'Tile painting in the open room: pick a tile from a tileset palette, paint, erase, fill and rectangle tools, with separate layers for collision (solid, one-way platform, hazard) and decoration, plus undo / redo',
      'Place entities: player start, doors / room exits that link to another room, ability pickups (double jump, dash), save points, enemies and items, with properties per entity',
      'Save projects in the browser and export / import the whole world as JSON (rooms, layers, entities, doors) in a format the game can load, with a validation check for rooms with no exit or no player start'
    );
    boss = 'A world that stays connected: doors that link both ways to the right room and position, rooms resized without losing tiles or entities, undo / redo across paint, fill and entity moves, large maps that stay smooth on canvas, and exports that the game loads exactly as drawn';
  }
  // "a pet health record tracker": pets, vet visits, vaccinations, medications and weight
  if (b225Web && petHealthApp(lower) && /^Mobile Pet Health$/.test(name)) name = 'Pet Health Record Tracker';
  if (b225Web && petHealthApp(lower) && (b225GenericWeb || must[0] === 'Fetch data from one reliable source' || (keys[0] === 'mobile' && must[0] === 'Two screens with navigation'))) {
    b225Local('Your pets\' health records stay on your device with no account or server.');
    must.length = 0;
    must.push(
      'Add pets with name, species, breed, birthday, photo, microchip number and vet contact',
      'A health record per pet: vet visits (date, reason, notes, cost), vaccinations with the next due date, medications with dose and schedule, and weight entries',
      'Upcoming care: vaccinations, medications and checkups due in the next 30 days highlighted, plus overdue ones, and a weight-over-time chart',
      'Attach documents (vaccination certificates, lab results) and export one pet\'s record as PDF or JSON / CSV, stored on-device'
    );
    boss = 'Dates and reminders you can trust: vaccinations due every 1 or 3 years, medication schedules, overdue items, pets with records across years, attachments that fit in on-device storage, and an export a vet can read';
  }
  // "a running pace tracker": log runs with distance and time, see pace and trends
  if (b225Web && runPaceApp(lower) && (b225GenericWeb || must[0] === 'Fetch data from one reliable source' || (keys[0] === 'mobile' && must[0] === 'Two screens with navigation'))) {
    b225Local('Your runs stay on your device with no account, GPS upload or server.');
    must.length = 0;
    must.push(
      'Log a run in a few seconds: date, distance (km or mi), time (h:mm:ss), and optional notes, route or effort',
      'Pace calculated for every run (min/km or min/mi), with a units toggle, and average speed',
      'A history list and weekly / monthly totals (distance, time, average pace), plus personal bests for common distances (1 km, 5 km, 10 km)',
      'A pace trend chart over time, and on-device storage with CSV export / import'
    );
    boss = 'Pace math and units: time entered as "25:30" or "1:02:10", km vs miles conversion, average pace over a week (total time / total distance, not the average of paces), runs across midnight and time zones, and personal bests that only count runs at or above the distance';
  }
  // "a telegram bot for weather updates": /weather for a city and optional daily updates
  if (keys[0] === 'bot' && !secondary && b225GenericBot && tgWeatherBot(lower)) {
    if (/^(Telegram Bot|Telegram Weather|Weather Updates Sender)$/.test(name)) name = 'Telegram Weather Bot';
    if (!stack.some(x => /cron|schedul/i.test(x.tech))) stack.splice(2, 0, { tech: 'node-cron (a daily job at each user\'s chosen time and time zone)', why: 'Daily weather updates go out at the same local time even when nobody messages the bot.' });
    stack.push({ tech: 'Open-Meteo API (free, no API key) with geocoding for city names', why: 'Current conditions and forecasts for any city without a paid key.' });
    must.length = 0;
    must.push(
      '/weather <city>: current temperature, feels-like, conditions, wind and humidity, plus today\'s high / low, with a clear reply when the city is not found or several places match',
      '/forecast <city>: the next 3-7 days with highs, lows and conditions',
      '/setcity <city> saves the user\'s default city so /weather works with no argument, and /units switches between °C and °F',
      '/daily <time> subscribes to a daily weather update for the saved city at a chosen local time, /daily off stops it, and restart-safe scheduling never sends twice'
    );
    boss = 'Cities, units and schedules: city names shared by several places (ask which one), API errors and timeouts, °C / °F and km/h / mph, time zones for each subscriber\'s daily update, users who blocked the bot, and restarts that would otherwise double-send';
  }
  // "a discord bot that welcomes new members": a welcome message in a chosen channel, optional auto-role
  if (keys[0] === 'bot' && !secondary && b225GenericBot && dcWelcomeBot(lower)) {
    if (/^(Discord Bot|Discord Welcome)$/.test(name)) name = 'Discord Welcome Bot';
    must.length = 0;
    must.push(
      'Welcome message when a member joins (guildMemberAdd with the Server Members intent): post in the server\'s chosen channel with the member mentioned, using a default template',
      '/welcome channel, /welcome message and /welcome test (admins only): pick the channel, set a template with placeholders like {user}, {server} and {memberCount}, and preview it',
      'Optional auto-role: /welcome role gives new members a chosen role, with a clear error if the bot\'s role is below it',
      'Settings saved per server in SQLite, an optional welcome image or embed, and safe handling when the channel was deleted or the bot lacks permission'
    );
    boss = 'Joins that behave: the privileged Server Members intent enabled in the Developer Portal, bots and members who rejoin, missing permissions or deleted channels, role hierarchy errors, many members joining at once (raid) and rate limits, and placeholders that must not ping @everyone';
  }
  // "a discord bot that posts daily bible verses": one scheduled verse a day in a chosen channel
  if (keys[0] === 'bot' && !secondary && b225GenericBot && dcVerseBot(lower)) {
    if (/^(Discord Bot|Daily Bible Verses Poster|Bible Verse Day Poster|Bible Verses Poster)$/.test(name)) name = 'Daily Bible Verses Poster';
    if (!stack.some(x => /cron|schedul/i.test(x.tech))) stack.splice(2, 0, { tech: 'node-cron (a daily job at a set time and time zone)', why: 'The verse goes out once a day at the same time even when nobody is watching.' });
    must.length = 0;
    must.push(
      'A verse list (reference + text + translation) loaded from a JSON / CSV file or a free Bible API into SQLite, with duplicates removed',
      '/setverse channel and /setverse time: an admin picks the channel and the daily posting time and time zone per server, saved in SQLite',
      'A daily scheduled post: pick one verse that has not been posted in that server yet, post it as an embed with its reference, and record the message id and date; no repeats until every verse has been posted, then reshuffle',
      '/verse posts a verse on demand, and restart-safe posting: if today\'s verse already went out, do not post again after a restart or redeploy; log failures when the bot lost access to the channel'
    );
    boss = 'Posting exactly once a day per server: restarts that would otherwise double-post, time zones and daylight saving for the posting time, channels that were deleted or where the bot cannot send, translation licensing and attribution, and several servers with different channels and times';
  }
  // "a markdown to pdf converter cli": name it in reading order
  if (mdPdfName(lower) && name === 'PDF Converter Markdown') name = 'Markdown to PDF Converter';
  // Backlog 226: weak fallbacks. Each block only replaces a plan that is still a generic fallback (web, mobile, dated-entry log, data tool or bot), so specialized plans stay as they are.
  // recomputed here: b225GenericWeb was snapshotted before the Backlog 225 blocks replaced generic must-haves
  const b226GenericWeb = (must[0] === 'Landing view explaining the value in one sentence' && must.includes('The one core flow, end to end')) || (keys[0] === 'mobile' && must[0] === 'Two screens with navigation');
  const b226GenericLog = must.includes('Add a dated entry with the one field that matters, then browse recent history');
  const b226Data = must[0] === 'Fetch data from one reliable source';
  const b226App = /^(web|mobile)$/.test(keys[0]) && !secondary;
  const b226Phone = keys[0] === 'mobile';
  const b226Local = (why) => { noDb(); for (let i = stack.length - 1; i >= 0; i--) if (/^localStorage|^IndexedDB via Dexie/.test(stack[i].tech)) stack.splice(i, 1); stack.push({ tech: b226Phone ? 'expo-sqlite (on-device database)' : 'IndexedDB via Dexie.js', why }); };
  // "a shared budget app for roommates": shared bills, who paid, and who owes whom
  if (b226App && b226GenericWeb && roommateBudget(lower)) {
    name = /\bexpenses?\b/.test(lower) && !/\bbudgets?\b/.test(lower) ? 'Roommate Expense Tracker' : 'Roommate Budget App';
    stack.length = 0;
    stack.push(
      { tech: b226Phone ? 'Expo (React Native) + TypeScript' : 'Next.js (App Router) + TypeScript', why: 'One app every roommate opens, on a laptop or a phone.' },
      { tech: 'Supabase (Auth + Postgres with row-level security)', why: 'A shared household that every roommate signs in to, where only its members can read or write its data.' },
      { tech: 'Invite link (one-time code) to join the household', why: 'Roommates join the same budget in one tap instead of re-creating it.' },
      { tech: b226Phone ? 'victory-native (charts)' : 'Chart.js', why: 'Spend by category and by roommate covers most of a shared budget view.' }
    );
    must.length = 0;
    must.push(
      'A shared household: one roommate creates it, adds the other roommates (invite link or code) and can mark someone as moved out without losing their history',
      'Add a shared expense in under 10 seconds: amount (integer cents), date, category (rent, utilities, groceries, household), who paid, and how it is split (evenly, custom shares or amounts, or only some roommates)',
      'Recurring shared bills (rent, internet, electricity) entered once with a due day, and a monthly budget per category with spent / left',
      'Balances: who owes whom, simplified to the fewest payments, a Settle up button that records a payment, a month view by category and by roommate, and CSV export'
    );
    boss = 'Fair money math for 2-5 people: integer cents and splits that always add up (odd cents to one person, consistently), expenses split among only some roommates, a roommate moving in or out mid-month, one person editing another\'s entry, invite links that expire, and row-level security so no other household can see your data';
  }
  // "a recipe app" / "a cookbook app": your own recipes saved, searched and cooked from
  if (b226App && b226GenericWeb && recipeBoxApp(lower)) {
    name = /\bcook ?books?\b/.test(lower) ? (/\bwebsites?\b/.test(lower) ? 'Cookbook Website' : 'Cookbook') : /\brecipe box\b/.test(lower) ? 'Recipe Box' : 'Recipe App';
    b226Local('Your recipes and photos stay on your device with no account or server.');
    must.length = 0;
    must.push(
      'Add a recipe: title, photo, ingredients (amount + unit + item, one per line), steps, servings, prep / cook time, tags (cuisine, meal, diet) and a source link or note, with edit and delete',
      'A recipe list with photo cards, search by title or ingredient, and filters by tag, plus favorites',
      'A recipe page with a servings scaler that adjusts ingredient amounts, checkboxes for ingredients and steps, and a cook mode that keeps the screen awake',
      'On-device storage so recipes survive a refresh, plus JSON export / import (backup) and print'
    );
    boss = 'Recipes that stay usable: pasted ingredient lines parsed into amount, unit and item ("1 1/2 cups flour", "2 cloves garlic"), scaling that shows sensible fractions, photos that bloat storage (resize before saving), duplicate recipes, and a backup you have actually restored from';
  }
  // "a grocery list app": quick add, check off, aisles, shared or on-device
  if (b226App && b226GenericWeb && groceryListApp(lower)) {
    const gShared = /\b(shared?|family|household|roommates?|partner|together|sync\w*)\b/.test(lower);
    name = /\bshopping\b/.test(lower) ? 'Shopping List' : 'Grocery List';
    if (gShared) { noDb(); const si = stack.findIndex(x => /^localStorage|^Supabase/.test(x.tech)); const sh = { tech: 'Supabase (Postgres + realtime) with lists behind an unguessable share link', why: 'Everyone in the household sees the same list update live, with no sign-up.' }; if (si >= 0) stack.splice(si, 1, sh); else stack.push(sh); }
    else b226Local('Your grocery list stays on your device and works in the store with a weak signal.');
    must.length = 0;
    must.push(
      'Add an item in one line: name, optional quantity and unit ("2 lb apples"), with autocomplete from items you bought before',
      'Check items off while shopping (they move to a "done" section), uncheck, edit, delete, and clear checked items',
      'Group items by aisle / category (produce, dairy, bakery...), remember the category per item, and drag to reorder' + (gShared ? '; share the list with a link so others can add and check off items live' : ''),
      (gShared ? 'Live updates for everyone on the shared list' : 'On-device storage so the list survives a refresh and works offline') + ', plus reuse: a "buy again" list of frequent items and saved lists / templates'
    );
    boss = 'A list that is fast in the store: adding in one tap with the keyboard open, the same item typed differently ("tomato" vs "tomatoes") merged or flagged, categories remembered correctly, offline edits' + (gShared ? ', two people checking off the same item at once, and share links that cannot be guessed' : ' and a list that never disappears after a refresh');
  }
  // "a movie watchlist": movies to watch, watched movies with ratings, search via a movie database
  if (b226App && b226GenericWeb && movieWatchlistApp(lower)) {
    name = 'Movie Watchlist';
    b226Local('Your watchlist and ratings stay on your device with no account or server.');
    { const ti = stack.findIndex(x => /^IndexedDB|^expo-sqlite/.test(x.tech)); stack.splice(ti < 0 ? stack.length : ti, 0, { tech: 'TMDB API (free key) called from a server route, for search, posters, year and runtime', why: 'Type a title and pick the right movie with its poster instead of typing every detail.' }); }
    must.length = 0;
    must.push(
      'Search for a movie by title and add it from the results (poster, year, runtime, genres), or add a title by hand',
      'Two lists: Watchlist and Watched, with a one-tap "mark watched" that asks for the date watched and a rating (1-5 stars or 1-10) plus optional notes',
      'Sort and filter by date added, rating, genre, runtime or release year, and a "pick something for tonight" random pick from the watchlist with filters (max runtime, genre)',
      'Stats: movies watched this year, total hours, average rating and top genres, plus on-device storage with JSON / CSV export and import'
    );
    boss = 'Matching and dates: search results with the same title from different years, movies with no poster, watched dates and a "watched this year" count across time zones, moving a movie back from Watched to the watchlist, rewatches, and imports that should not overwrite newer ratings';
  }
  // "a reading tracker that shows my goodreads stats": import the Goodreads library export and show reading stats
  if (b226App && (b226GenericWeb || b226Data) && goodreadsStats(lower)) {
    name = 'Goodreads Stats Tracker';
    b226Local('Your Goodreads export is read in the browser and stays on your device.');
    must.length = 0;
    must.push(
      'Import the Goodreads library export (CSV from Goodreads > My Books > Import and export), parsing quoted fields, ISBNs written as ="..." and dates, with a clear error for the wrong file',
      'Shelves from the export: Read, Currently Reading and Want to Read, with a book list you can search, sort and filter by shelf, rating or year read',
      'Stats: books and pages read per year and per month, average rating, rating distribution, top authors, page-count breakdown, and progress toward a yearly reading goal',
      'Charts for books per month and pages per year, re-import an updated export without duplicating books, and on-device storage'
    );
    boss = 'Messy export data: ISBNs as ="0123456789", titles with commas and quotes, missing page counts or read dates, books read more than once, custom shelves, and re-imports where a book moved shelves or got a new rating';
  }
  // "a flashcard log": decks and study sessions, plus a log of each session
  if (b226App && (b226GenericWeb || b226GenericLog) && flashcardLog(lower)) {
    name = 'Flashcard Study Log';
    b226Local('Your decks and study log stay on your device with no account or server.');
    must.length = 0;
    must.push(
      'Create decks and add cards with a front and a back, plus optional hint or example; edit and delete cards',
      'A study session: show the front, flip to reveal the back, then grade yourself (Again, Hard, Good, Easy), with spaced repetition scheduling the next review',
      'A study log: every finished session saved with date, deck, cards reviewed, time spent and grades, shown as a history list',
      'Stats from the log: sessions and cards per day, a daily streak, a calendar heatmap, and on-device storage with CSV export'
    );
    boss = 'A log that matches what happened: sessions abandoned halfway, reviews across midnight and time zones counted on the right day, streaks across missed days and daylight saving, and scheduling that stays right after cards are edited or deleted';
  }
  // "a pet tracker": pets, daily care (feeding, walks, meds), weight and reminders
  if (b226App && (b226GenericWeb || b226Data || b226GenericLog) && petTrackApp(lower)) {
    name = /\bdogs?\b/.test(lower) ? 'Dog Tracker' : /\bcats?\b/.test(lower) ? 'Cat Tracker' : /\bpet care\b/.test(lower) ? 'Pet Care Tracker' : 'Pet Tracker';
    b226Local('Your pets and care log stay on your device with no account or server.');
    must.length = 0;
    must.push(
      'Add pets with name, species, breed, birthday, photo and notes',
      'A daily care log per pet: feeding (time, food, amount), walks or play, medications given, grooming and bathroom notes, each added in one or two taps',
      'Weight entries with a weight-over-time chart, and reminders for recurring care (feeding times, meds, flea / tick treatment, grooming) with the next due date',
      'A today view per pet showing what is done and what is due, a history by day, and on-device storage with CSV export'
    );
    boss = 'Care logs across days: entries around midnight counted on the right day, recurring reminders that stay right after a missed dose, several pets with different schedules, duplicate taps, and reminders that a web page can only show while it is open';
  }
  // "a running tracker": log runs with distance and time, see pace, totals and trends
  if (b226App && (b226GenericWeb || b226Data || b226GenericLog) && runTrackApp(lower)) {
    name = /\blogs?\b|\blogger\b|\bjournal\b/.test(lower) ? 'Running Log' : 'Running Tracker';
    b226Local('Your runs stay on your device with no account, GPS upload or server.');
    must.length = 0;
    must.push(
      'Log a run in a few seconds: date, distance (km or mi), time (h:mm:ss), and optional notes, route, shoes or effort',
      'Pace calculated for every run (min/km or min/mi), with a units toggle',
      'A history list and weekly / monthly totals (distance, time, runs, average pace), plus personal bests for common distances (1 km, 5 km, 10 km) and a weekly distance goal',
      'A weekly distance and pace trend chart, and on-device storage with CSV export / import (including a Strava / Garmin CSV export)'
    );
    boss = 'Pace math and units: time entered as "25:30" or "1:02:10", km vs miles conversion, average pace over a week (total time / total distance, not the average of paces), runs across midnight and time zones, and personal bests that only count runs at or above the distance';
  }
  // "a telegram bot for weather station updates": readings from your own weather station
  if (keys[0] === 'bot' && !secondary && b225GenericBot && tgStationBot(lower)) {
    name = 'Telegram Weather Station Bot';
    if (!stack.some(x => /cron|schedul/i.test(x.tech))) stack.splice(2, 0, { tech: 'node-cron (scheduled updates and a station polling loop)', why: 'Updates and alerts go out at set times even when nobody messages the bot.' });
    stack.push({ tech: 'Your station\'s data source: a local upload endpoint the station posts to (Ecowitt / Weather Underground protocol), or the Weather Underground / Ecowitt cloud API', why: 'Personal weather stations push readings on their own schedule; the bot stores the latest reading per station.' });
    must.length = 0;
    must.push(
      'Receive readings from the weather station (temperature, humidity, pressure, wind speed / direction, rain, optionally UV and solar) and store the latest reading and history per station in SQLite',
      '/now: the latest station reading with its age ("updated 3 min ago"), and a clear reply when the station has not reported recently',
      '/today and /history: today\'s high / low, rain total and max wind, plus a small chart or table for the last 24 hours or 7 days',
      '/subscribe <time> sends a daily station summary, /alert <sensor> above|below <value> sends a threshold alert once per crossing, /units switches °C / °F, and restart-safe scheduling never sends twice'
    );
    boss = 'Station data you can trust: readings that stop arriving (say so instead of showing stale data), units and sensor names that differ by station brand and protocol, rain counters that reset at midnight, alert thresholds that flap around the limit, time zones for daily summaries, and users who blocked the bot';
  }
  // "a discord bot that assigns roles": self-assignable roles via buttons / reactions, plus admin role commands
  if (keys[0] === 'bot' && !secondary && b225GenericBot && dcRoleBot(lower)) {
    name = 'Discord Role Bot';
    must.length = 0;
    must.push(
      '/rolemenu create <channel> <title>: an admin posts a role menu message with buttons (or a select menu), and /rolemenu add maps each button or emoji to a role, saved per server in SQLite',
      'Clicking a button (or adding / removing a reaction) gives or removes the mapped role, with an ephemeral confirmation; clicking again toggles it off',
      'Options per menu: pick any number of roles, or only one role from the menu (choosing another swaps it), and optional limits on who can use it',
      '/role give and /role remove (admins or a mod role only) assign roles to a member directly, with clear errors when the bot\'s role is below the target role or it lacks Manage Roles'
    );
    boss = 'Roles that change reliably: the bot\'s role must sit above every role it assigns, Manage Roles permission, buttons and reactions on messages posted before a restart (persistent custom ids, partial message fetches), members clicking fast or twice, deleted roles or messages, and menus that still work after a redeploy';
  }
  // Backlog 226: "a flashcard app for learning spanish" keeps "Learning" in the name, as before 2026-12-27
  if (b226App && flashcardApp(lower) && /\blearning\s+(spanish|french|german|italian|japanese|chinese|korean|portuguese|latin|arabic|russian|mandarin|hindi|greek|hebrew|dutch|swedish)\b/.test(lower) && /^(Spanish|French|German|Italian|Japanese|Chinese|Korean|Portuguese|Latin|Arabic|Russian|Mandarin|Hindi|Greek|Hebrew|Dutch|Swedish) Flashcards$/.test(name)) name = 'Learning ' + name;
  const loot = new Set();
  for (const f of FLAVOR) if (f.kw.some(k => hasWord(lower, k) || (k.length > 4 && lower.includes(k)))) f.loot.forEach(l => loot.add(l));
  // photo apps get photo-app loot instead of chatbot loot (no model picker or conversation memory)
  if (photoAI || camTranslate) { loot.delete('Model picker'); loot.delete('Conversation memory'); loot.delete('Eval set to test quality'); ['History of past scans on the device', 'Eval set of 20 real photos'].forEach(l => loot.add(l)); }
  if (habit) [keys[0] === 'mobile' ? 'Home screen widget for today\'s habits' : 'Installable as a PWA that works offline', 'Export check-ins as CSV'].forEach(l => loot.add(l));
  if (pomo) [keys[0] === 'mobile' ? 'Home screen widget or live activity for the running timer' : 'Installable as a PWA with an optional ambient tick sound', 'A simple daily/weekly session count chart'].forEach(l => loot.add(l));
  if (beatMaker) ['Export and import patterns as JSON', 'Swing / humanize amount and a master volume'].forEach(l => loot.add(l));
  if (pomoExt) ['Optional site blocker list while a focus session is running', 'A simple daily/weekly session count in the popup'].forEach(l => loot.add(l));
  if (todo) ['Export tasks as JSON or CSV', keys[0] === 'mobile' ? 'Home screen quick-add widget' : 'Installable as a PWA that works offline'].forEach(l => loot.add(l));
  if (reminder && keys[0] === 'mobile') ['Quiet hours and a weekdays-only schedule', 'Home screen widget showing the next reminder'].forEach(l => loot.add(l));
  if (raycast) { ['A menu bar command (MenuBarExtra) with a count', 'Keyboard shortcuts on the most-used actions'].forEach(l => loot.add(l)); }
  if (personalLog) ['Export entries as CSV', keys[0] === 'mobile' ? 'Home screen widget for today\'s summary' : 'Installable as a PWA that works offline'].forEach(l => loot.add(l));
  if (localLlm) { loot.delete('Cost / token meter'); loot.add('Optional system prompt editor'); }
  if (runTimer) { loot.delete('Leaderboards'); ['Import and export LiveSplit (.lss) splits', 'Sum of best and best possible time'].forEach(l => loot.add(l)); }
  if (crowdVote || (keys[0] === 'web' && !secondary && / (Directory|Catalog|Collection|Gallery|Showcase)$/.test(name) && /\b(ai|llm|gpt|chatgpt|mcp)\b/.test(lower))) { ['Model picker', 'Conversation memory', 'Cost / token meter', 'Eval set to test quality', 'Steam / game API integration', 'Achievement badges'].forEach(l => loot.delete(l)); ['Tags and filters (category, free / paid, open source)', crowdVote ? 'An embeddable "vote for us" badge for listed makers' : 'An embeddable "featured on" badge for listed makers', 'A weekly top-10 email or RSS feed'].forEach(l => loot.add(l)); }
  if (rustWipe) { ['Leaderboards', 'Achievement badges', 'Steam / game API integration'].forEach(l => loot.delete(l)); ['A Discord bot that posts the day\'s wipes in your channel', 'Server filters (region, group limit, gather rate, modded / vanilla)'].forEach(l => loot.add(l)); }
  ['Polish pass and onboarding', 'Share / invite flow', 'Basic analytics'].forEach(l => loot.add(l));
  if (raycast) loot.delete('Share / invite flow');
  if (cliLang || tui) { loot.delete('Share / invite flow'); loot.delete('Basic analytics'); [cliLang === 'go' ? 'Shell completions (cobra completion)' : cliLang === 'rust' ? 'Shell completions (clap_complete)' : 'Shell completions', 'A --json output mode for scripts', 'A Homebrew tap so macOS users can brew install it'].forEach(l => loot.add(l)); }
  if (firefox) { loot.delete('Share / invite flow'); ['Firefox for Android support (gecko_android in the manifest)', 'A toolbar badge showing how often it acted on this page'].forEach(l => loot.add(l)); }
  if (initTracker) { loot.delete('Share / invite flow'); loot.delete('Steam / game API integration'); loot.delete('Achievement badges'); loot.delete('Leaderboards'); ['Monster presets from the 5e SRD (HP, AC, initiative bonus)', 'A player-facing view for a second screen that hides monster HP', 'A d20 + modifier initiative roller'].forEach(l => loot.add(l)); }
  if (cliLang || tui || firefox || initTracker) ['Polish pass and onboarding', 'Basic analytics'].forEach(l => { if (loot.delete(l)) loot.add(l); });
  if (engine === 'pico8') { ['Steam / game API integration', 'Leaderboards', 'Achievement badges', 'Share / invite flow', 'Basic analytics'].forEach(l => loot.delete(l)); const pl = ['A title screen and a high score saved with cartdata / dget / dset', 'Post the .p8.png cart on the Lexaloffle BBS so players find it in Splore', 'Gamepad support checked in the web export (btn works with controllers)']; const rest = [...loot]; loot.clear(); pl.concat(rest).forEach(l => loot.add(l)); }
  if (bashCli) { loot.delete('Share / invite flow'); loot.delete('Basic analytics'); ['A cron (or launchd) example to run it on a schedule', 'Quiet (-q) and verbose (-v) output modes'].forEach(l => loot.add(l)); }
  const lootFront = arr => { const rest = [...loot]; loot.clear(); arr.forEach(l => loot.add(l)); rest.forEach(l => loot.add(l)); };
  if (webLang) { ['Share / invite flow', 'Basic analytics', 'Polish pass and onboarding'].forEach(l => loot.delete(l)); lootFront([shortener ? 'Click counts per link and a custom alias option' : 'An OpenAPI spec (and a /docs page) for the API', 'Rate limiting middleware per IP', 'A /healthz endpoint and structured logs your host can read']); }
  if (groupSched) { ['Steam / game API integration', 'Leaderboards', 'Achievement badges', 'Share / invite flow', 'Discord share button'].forEach(l => loot.delete(l)); lootFront(['Add to calendar (.ics file / Google Calendar link) once the date is locked', 'A Discord webhook or email reminder the day before', /\bboard games?\b/.test(lower) ? 'A "what are we playing?" vote from a BoardGameGeek collection' : 'Repeat the same group every week or month']); }
  if (ratingBoard) { ['Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Friend lists', 'Realtime updates (WebSockets)', 'Moderation tools'].forEach(l => loot.delete(l)); lootFront(['Head-to-head record between any two players', /\bchess\b/.test(lower) ? 'Import games from Lichess or Chess.com by username' : 'Seasons that reset the standings', 'A share card image of the current top 3']); }
  if (vsAI) { ['Steam / game API integration', 'Achievement badges', 'Model picker', 'Conversation memory', 'Eval set to test quality'].forEach(l => loot.delete(l)); if (!trash) loot.delete('Cost / token meter'); lootFront(['Pick a difficulty' + (trash ? ' and an opponent personality' : ''), /\bchess\b/.test(lower) ? 'Move list (PGN) with undo and a "show me the best move" hint' : 'Undo and a hint button']); }
  if (groupVote) { ['Steam / game API integration', 'Leaderboards', 'Achievement badges', 'Share / invite flow', 'Discord share button', 'Friend lists', 'Moderation tools'].forEach(l => loot.delete(l)); lootFront([/\bmovies?\b/.test(lower) ? 'Search movies from TMDB (poster, runtime, where to stream) to add options' : /\bgames?\b/.test(lower) ? 'Add options from a BoardGameGeek collection or Steam library' : 'Suggest-an-option mode so anyone can add choices', 'Ranked-choice voting for bigger groups', 'A Discord webhook that posts the winner']); }
  if (rustPlugin) { ['Share / invite flow', 'Basic analytics', 'Polish pass and onboarding', 'Steam / game API integration', 'Achievement badges', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(['An in-game UI panel with CUI', 'A Discord webhook for key events (raids, kills, kit claims)', 'Publish on uMod or Codefling with a config example and permissions table']); }
  if (socialSched) { ['Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['Best-time-to-post suggestions from your past engagement', 'Threads (multi-post) and image attachments', 'A calendar view of the queue']); }
  if (chatGame) { ['Steam / game API integration', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront([/^(trivia|quiz)/.test((lower.match(CHAT_GAME) || [''])[0]) ? 'Categories and difficulty picked per round' : 'Word categories and difficulty picked per round', /\btwitch\b/.test(lower) ? 'Channel-point redemptions to start a round' : 'Weekly season reset with a champion role', /\btwitch\b/.test(lower) ? 'An OBS overlay showing the current question and top 5' : 'Daily streak bonus points']); }
  if (recap) { ['Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Campaign memory: past recaps saved so the next one keeps names and plot threads straight', 'Voice options: in-world chronicle, bard\'s tale, or plain bullet summary']); }
  if (mgmt) { ['Steam / game API integration', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront([mgmt[1] === 'lighthouse' ? 'A storm and night cycle that changes how many ships come and how hard they are to guide' : 'A day/night or season cycle that changes what arrives', 'Upgrades the player can see change the ' + mgmt[1], 'A logbook of milestones saved with the game']); }
  if (aiFoes) { const li = stack.findIndex(x => /^An LLM API behind/.test(x.tech)); if (li >= 0) stack.splice(li, 1); ['Model picker', 'Conversation memory', 'Cost / token meter', 'Eval set to test quality'].forEach(l => loot.delete(l)); lootFront([/\bboss(es)?\b/.test(lower) ? 'A second phase for the boss (new attack pattern below half health)' : 'Enemies that coordinate (flank, take cover, call for help)', 'Difficulty settings that change AI reaction time, not just damage']); }
  if (steamPlay) { ['Share / invite flow', 'Leaderboards', 'Achievement badges', 'Steam / game API integration'].forEach(l => loot.delete(l)); lootFront(['A weekly recap card (hours, top game, Deck vs desktop) to share', 'Compare with friends from your Steam friends list (public profiles)', 'Backlog view: owned games with zero hours']); }
  if (liveTrack) { ['Share / invite flow', 'Steam / game API integration', 'Leaderboards', 'Achievement badges'].forEach(l => loot.delete(l)); lootFront(/\byoutube\b/.test(lower) && !/\btwitch\b/.test(lower) ? ['Browser push notifications when a followed channel goes live', 'Log in with Google to import your YouTube subscriptions (subscriptions.list)', 'Twitch and Kick streamers in the same list'] : ['Browser push notifications when a followed streamer goes live', 'Log in with Twitch to import your follows (Get Followed Streams, user:read:follows)', /\byoutube\b/.test(lower) ? 'Kick streamers in the same list' : 'YouTube and Kick streamers in the same list']); }
  if (billSplit) { ['Leaderboards', 'Achievement badges', 'Steam / game API integration'].forEach(l => loot.delete(l)); ['Friend lists', 'Moderation tools'].forEach(l => loot.delete(l)); lootFront(['Venmo / PayPal / Cash App pay links per person', /\b(scans?|scanning|photos?|camera|receipts?)\b/.test(lower) ? 'Save past bills per group so regulars are one tap away' : 'Scan a receipt photo to fill in the items (a vision model)', 'A currency per ' + (/\btrips?\b/.test(lower) ? 'trip' : 'group') + ' with conversion']); }
  if (puzzleGame) { ['Steam / game API integration', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['A move counter with a par for each level', 'A level editor that saves levels as shareable codes']); }
  if (horrorGame) { ['Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['A second stalker behaviour (one that only moves when you are not looking)', 'Notes and recordings that tell the story as you explore']); }
  if (liveBot) { ['Leaderboards', 'Achievement badges', 'Steam / game API integration'].forEach(l => loot.delete(l)); lootFront(['A custom go-live message per streamer', 'YouTube and Kick go-live posts in the same channel']); }
  if (splitBot) { ['Leaderboards', 'Achievement badges', 'Steam / game API integration'].forEach(l => loot.delete(l)); lootFront(['Scan a receipt photo to fill in the items (a vision model)', 'A weekly balance reminder posted in the channel']); }
  if (steamPick) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Steam / game API integration', 'Leaderboards', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['Pick from a friend\'s library too: games you both own for co-op night', 'Steam achievements progress (GetPlayerAchievements) to surface games you were close to finishing']); }
  if (crossLib) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Steam / game API integration', 'Leaderboards', 'Share / invite flow', 'Polish pass and onboarding'].forEach(l => loot.delete(l)); lootFront(['A crosshair editor with sliders that writes a new code as you drag', 'Upvotes or "copied" counts per crosshair (where a tiny database earns its place)']); }
  if (gamePage) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Steam / game API integration', 'Leaderboards', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['A devlog section from Markdown posts with an RSS feed', 'Pages in the languages your wishlists come from (Steamworks traffic stats)']); }
  if (crossGen || crossOver) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Steam / game API integration', 'Leaderboards', 'Share / invite flow', 'Polish pass and onboarding'].forEach(l => loot.delete(l)); lootFront(['A gallery of pro players\' crosshairs to start from', 'Convert a crosshair between Valorant and CS2 (as close as the two formats allow)']); }
  if (lolCounter) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Steam / game API integration', 'Leaderboards', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['Matchup win rates computed from Match-V5 games at your rank', 'Synergy picks: champions that pair well with your team\'s picks']); }
  if (slackSum) { ['Leaderboards', 'Achievement badges', 'Share / invite flow', 'Discord share button'].forEach(l => loot.delete(l)); lootFront(['A daily digest of a busy channel, posted at a set time', 'Post the summary to the thread (with a button) when everyone should see it']); }
  if (csvChart) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Steam / game API integration', 'Leaderboards', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['Paste a Google Sheets link and chart it live', 'An embeddable chart (an iframe or a share link with the data in the URL for small files)']); }
  if (fnShopSite) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Steam / game API integration', 'Leaderboards', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['A Discord bot that posts the shop every day', 'Predictions: items most overdue to return']); }
  if (gameDeal) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Steam / game API integration', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(['Import a Steam wishlist (IWishlistService) into the watchlist', 'A Discord webhook alert as well as email']); }
  if (habit && /\bgam(e|es|ified|ification|ify)\b/.test(lower)) { ['Steam / game API integration', 'Leaderboards', 'Discord share button'].forEach(l => loot.delete(l)); lootFront(['XP and levels for every check-in, with a pet or avatar that grows with your streaks', 'Achievement badges for 7, 30 and 100-day streaks']); }
  if (rulesTool) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Steam / game API integration', 'Leaderboards', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['Optional: paste a package.json or a repo URL and pre-fill the form (an LLM pass on the server with a cost cap)', 'Lint an existing rules file: too long, vague, or contradicting rules flagged']); }
  if (dlgTool) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Steam / game API integration', 'Leaderboards', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['Voice lines from a text-to-speech API per NPC, exported with the dialogue', 'Import existing Yarn / Ink files to edit them in the graph']); }
  if (steamDeal) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Steam / game API integration', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(['Import your whole Steam wishlist (IWishlistService) in one go', 'Prices from other stores (GOG, Epic, Humble) through IsThereAnyDeal']); }
  if (typeTutor) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront([/\b(kids?|children|child|students|classroom)\b/.test(lower) ? 'A parent / teacher view of each child\'s progress' : 'A daily practice streak and reminder', 'Lessons for other keyboard layouts (AZERTY, Dvorak, Colemak)']); }
  if (match3) { ['Steam / game API integration', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Special tiles for 4- and 5-matches (line clear, colour bomb)', 'A level map with star ratings and obstacles (ice, locked tiles)']); }
  if (chessPhone) { ['Steam / game API integration', 'Model picker', 'Conversation memory', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(['A hint button that shows the best move', chessPhoneOnline ? 'Push notifications when it is your turn (Expo push), for slow games over days' : 'Online games with a friend later (a Colyseus room, or the Lichess Board API)']); }
  if (chessWeb) { ['Steam / game API integration', 'Model picker', 'Conversation memory', 'Achievement badges', 'Polish pass and onboarding'].forEach(l => loot.delete(l)); lootFront(chessOnline ? ['Quick match with a stranger and a simple Elo rating', 'Post-game analysis: Stockfish marks each move as best, inaccuracy, mistake or blunder'] : ['Post-game analysis: Stockfish marks each move as best, inaccuracy, mistake or blunder', 'Play a friend online later (a Colyseus room by invite link)']); }
  if (diceRoller || diceTwitch) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Share / invite flow', 'Polish pass and onboarding', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(diceTwitch ? ['A browser-source overlay that shows the latest roll on stream', 'A channel-point reward ("Roll for the streamer") read through EventSub, with the roll posted in chat'] : ['Animated 3D dice (e.g. @3d-dice/dice-box) as an optional mode', 'A shared table link where friends see each other\'s rolls live']); }
  if (bggColl) { ['Polish pass and onboarding', 'Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Log plays (or import them from BGG /plays) and show games not played in a year', 'A read-only shelf link for the group chat so friends can vote on what to bring']); }
  if (gnSheet) { ['Polish pass and onboarding', 'Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(['Game names and box art from the BoardGameGeek XML API when you add a game', 'Score sheet templates for games with category scoring (e.g. Wingspan or 7 Wonders columns) that add up the totals for you']); }
  if (pokerSheet) { ['Polish pass and onboarding', 'Share / invite flow', 'Steam / game API integration', 'Achievement badges'].forEach(l => loot.delete(l)); lootFront(['A season leaderboard across nights (total won, nights played, biggest win)', 'Venmo / PayPal / Cash App payment links next to each settle-up line']); }
  if (classic || learner || chessPuzzle) { ['Steam / game API integration', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); if (learner) ['Cost / token meter', 'Eval set to test quality'].forEach(l => loot.delete(l)); lootFront(classicLoot); if (classic === 'cyoa') loot.delete('Leaderboards'); if (classic) loot.delete('Undo and a hint button'); }
  if (jigsaw) { ['Steam / game API integration', 'Model picker', 'Conversation memory', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(['A daily puzzle that is the same picture for everyone', 'Edge-pieces-only filter and a ghost preview of the picture']); }
  if (vnGame) { ['Steam / game API integration', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['A flowchart of scenes and endings you have unlocked', 'A gallery of unlocked art and endings']); }
  if (typeTest) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['A daily challenge text that is the same for everyone, with a leaderboard', 'Per-key mistake heatmap after each test']); }
  if (kickLive || raidBot || liveTweet) { ['Leaderboards', 'Achievement badges', 'Steam / game API integration'].forEach(l => loot.delete(l)); lootFront(kickLive ? ['Twitch and YouTube go-live posts from the same bot', 'A custom message per channel'] : raidBot ? ['A raid welcome sound or overlay alert', 'Per-streamer custom shoutout messages'] : ['A Discord go-live post from the same event', 'Delete or edit the post when the stream ends with the VOD link']); }
  if (cmdBot || ytSubsBot) { ['Leaderboards', 'Achievement badges', 'Steam / game API integration', 'Friend lists', 'Realtime updates (WebSockets)'].forEach(l => loot.delete(l)); lootFront(cmdBot ? ['Timers: messages repeated every N minutes while you are live', 'A web page listing every command for viewers'] : ['A weekly growth summary post', 'A daily growth chart image in /subs']); }
  if (twFollow) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Leaderboards', 'Achievement badges'].forEach(l => loot.delete(l)); lootFront(['Milestone alerts (1K, 10K) by email or Discord', 'Average viewers and stream schedule next to the follower chart']); }
  if (gameClock) { ['Steam / game API integration', 'Leaderboards', 'Achievement badges', 'Share / invite flow', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(turnT ? ['Turn order that changes each round (first player rotates, or a fixed order you set per round)', 'A per-game summary to share: total time, average turn and longest turn per player'] : ['Tournament mode: stages (40 moves then +30 minutes)', 'Custom colours, big-digit mode and a game log of move times']); }
  if (geoGame) { ['Steam / game API integration', 'Achievement badges'].forEach(l => loot.delete(l)); lootFront(['Country-only, city and no-move modes', 'A daily challenge (same 5 places for everyone) with a friends leaderboard']); }
  if (musicBot) { ['Steam / game API integration', 'Leaderboards', 'Achievement badges'].forEach(l => loot.delete(l)); lootFront(/Radio Bot$/.test(name) ? ['A schedule that switches stations by time of day', 'A web dashboard that shows what is playing in each server'] : ['Saved playlists per server', 'A DJ role that limits who can skip or stop']); }
  if (mjCalc) { ['Polish pass and onboarding', 'Share / invite flow', 'Steam / game API integration', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(/Riichi/.test(name) ? ['Tile picker: tap in the 14 tiles and let it find the yaku, fu and best split itself', 'A session score sheet for 4 players across an east-south game'] : ['Tile picker: tap in the 14 tiles and let it find the patterns and the best split itself', 'A session score sheet for 4 players across a full game']); }
  if (dmBot) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Share / invite flow', 'Polish pass and onboarding'].forEach(l => loot.delete(l)); lootFront(['Character sheets imported from D&D Beyond or filled in with a /sheet form', 'A scene image per chapter and an end-of-session recap posted to a campaign log channel']); }
  if (yahtzeeBot) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Share / invite flow', 'Polish pass and onboarding'].forEach(l => loot.delete(l)); lootFront(['A daily solo challenge with the same dice seed for everyone and a high-score board', 'A per-' + (yzTwitch ? 'channel' : yzTg ? 'group' : 'server') + ' leaderboard of best games and Yahtzees rolled']); }
  if (roleBot) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Share / invite flow', 'Polish pass and onboarding', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(roleSH ? ['Expansion-style options (custom role counts, a "Hitler knows" toggle) set in the lobby', 'A game log at the end: every vote, policy and who lied'] : ['More roles (Hunter, Witch, Cupid / Jester, Godfather) toggled in the lobby', 'A game log at the end: every night action and vote revealed']); }
  if (liarsBot) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Share / invite flow', 'Polish pass and onboarding'].forEach(l => loot.delete(l)); lootFront(liarsReal ? ['Spot-on calls (exactly the bid wins a die back) and a "Palifico" round when someone is down to one die', 'A per-' + (liarsTwitch ? 'channel' : liarsTg ? 'group' : 'server') + ' leaderboard of wins and best bluffs called'] : ['A browser-source overlay that shows each round\'s rolls on stream', 'Channel-point bets read through EventSub (points only, no real money)']); }
  if (epicFree) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Leaderboards', 'Share / invite flow', 'Polish pass and onboarding'].forEach(l => loot.delete(l)); lootFront(['Steam, GOG and Prime Gaming giveaways in the same list (e.g. the GamerPower API)', 'Epic\'s weekly free mobile games (Android / iOS) next to the PC ones']); }
  if (promptLib) { ['Model picker', 'Conversation memory', 'Achievement badges', 'Leaderboards', 'Steam / game API integration', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(imgTool ? ['"Used it" or upvote counts (where a tiny database earns its place)', 'A prompt builder that adds style, lighting and ' + (imgTool === 'Midjourney' ? '--ar / --stylize / --v parameters' : 'settings') + ' to a base prompt with live preview of the final text'] : ['"Used it" or upvote counts (where a tiny database earns its place)', 'Pick prompts and download them as one Cursor rules / CLAUDE.md / AGENTS.md file']); }
  if (diceBot) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Share / invite flow', 'Polish pass and onboarding'].forEach(l => loot.delete(l)); lootFront([diceTg ? 'Telegram\'s animated dice (sendDice) for a plain d6, next to the notation rolls' : '/init: an initiative tracker that rolls d20 + bonus for everyone and keeps the turn order for the encounter', 'Roll history per ' + (diceTg ? 'group' : diceSlack ? 'channel' : 'server') + ' with /stats (is my d20 cursed?)']); }
  if (chessBot) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['/play against the bot at a chosen level (Stockfish running in Node)', 'A per-' + (tgChess ? 'group' : 'server') + ' Elo ladder and an "Analyse on Lichess" link from each finished game\'s PGN']); }
  if (mcFind || statBot) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Discord share button', 'Share / invite flow', 'Export tasks as JSON or CSV'].forEach(l => loot.delete(l)); lootFront(mcFind ? ['A map preview of each result (biomes and structures for that seed)', 'Bedrock Edition seeds and more conditions (biome size, slime chunks, ancient cities)'] : statBot === 'valorant' ? ['A weekly recap post: best ACS and most-played agent per linked player', 'Rank-up and rank-down announcements'] : statBot === 'fortnite' ? ['A weekly recap post with the most improved player', 'Win streak and victory royale shout-outs'] : statBot === 'apex' ? ['A weekly recap post: biggest RP gain and most-played legend per linked player', 'Ask players to equip kills / damage / wins trackers, with a /trackers check that shows what the API can see'] : statBot === 'steamnow' ? ['A weekly "most played in this server" recap from the logged sessions', '"Join me" buttons that open the game in Steam for friends who own it'] : statBot === 'apexmap' ? ['Crafting rotation and daily / weekly replicator items in the same channel', 'A /schedule image of the next few hours of maps'] : statBot === 'overwatch' ? ['A weekly recap post: most improved rank and most-played hero per linked player', 'Rank-up shout-outs per role'] : statBot === 'rocketleague' ? ['A weekly recap post: most goals and best win streak per linked player', 'Rank-up shout-outs per playlist'] : statBot === 'cs2premier' ? ['A weekly recap post: biggest Premier gain per linked player', 'FACEIT Elo next to Premier (FACEIT Data API v4)'] : statBot === 'r6' ? ['A weekly recap post: biggest rank point gain and most-played operator per linked player', 'Rank-up shout-outs'] : statBot === 'chess' ? ['A weekly recap post: biggest rating gain and most games played per linked player', 'A daily puzzle post (' + (/\blichess\b/.test(lower) && !/\bchess\.com\b/.test(lower) ? 'Lichess /api/puzzle/daily' : 'Chess.com /pub/puzzle') + ')'] : statBot === 'cs2' ? ['A weekly recap post: biggest Elo gain and best ADR per linked player', 'Premier rating from the Leetify public CS API, as a second step'] : statBot === 'dota' ? ['A weekly recap post: most-played hero and best KDA per linked player', 'Rank medal changes and long win / loss streak call-outs'] : statBot === 'presence' ? ['A weekly "most played in this server" recap from the logged sessions', '"Looking for group" pings: a role per game that is mentioned when someone starts playing it'] : ['A weekly server leaderboard of unlocks and rare achievements', 'Achievement hunting goals: pick a game and track the rest']); }
  if (eldenBoss || lolBot || dndGen || mcSeed) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Discord share button', 'Share / invite flow', 'Export tasks as JSON or CSV'].forEach(l => loot.delete(l)); lootFront(eldenBoss ? ['A map view with each boss pinned', 'Other checklists from the same data: spirit ashes, talismans, Legacy Dungeons'] : lolBot ? ['A weekly recap post: best KDA and most-played champion per linked player', 'A live-game alert (Spectator-V5) when a linked friend starts a game'] : dndGen ? ['Level up to 20 with HP rolls and class features', 'Spell lists for casters, with spell slots'] : ['Nearest-structure search from a coordinate (the closest village or stronghold)', 'Slime chunks and a Bedrock Edition mode']); }
  if (chessTrack) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['Compare two players on one chart', 'A Discord bot that posts rating changes in your server']); }
  if (mjSheet) { ['Polish pass and onboarding', 'Share / invite flow', 'Steam / game API integration', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront([/Riichi/.test(name) ? 'Han / fu to points from a yaku table, so you can enter the hand instead of the points' : 'Faan to points from a rules file, so you can enter the faan instead of the points', 'Live sync for everyone at the table (a small Supabase or PartyKit room)']); }
  if (pokeTeam || cropPlan || valTrack || lolTrack || eldenBuild || fnShop || mcStatus) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(lolTrack ? ['Live game lookup (Spectator-V5): who you are laning against', 'Compare with a friend'] : eldenBuild ? ['Compare two builds side by side', 'Best stat spread for the highest attack rating at a chosen level'] : pokeTeam ? ['Suggested Pokemon that cover your team\'s weak spots', 'Damage calculator for a chosen matchup'] : cropPlan ? ['Greenhouse and Ginger Island plans', 'Sprinkler layout helper'] : valTrack ? ['Compare with a friend', 'A Discord bot that posts your last match'] : fnShop ? ['Shop history: when an item was last seen', 'Price filters and rarity colours'] : ['Discord alerts when the server goes down', 'A list page of popular servers ranked by players']); }
  if (ytSubs) { ['Model picker', 'Conversation memory', 'Steam / game API integration'].forEach(l => loot.delete(l)); lootFront(['Milestone alerts (100K, 1M) by email or Discord', 'A public share page per channel with its growth chart']); }
  if (goLiveChat || ytBot) { ['Leaderboards', 'Achievement badges', 'Steam / game API integration'].forEach(l => loot.delete(l)); lootFront(goLiveChat ? ['A Discord go-live post from the same EventSub event', 'Auto shoutouts (!so) for raiders, using Get Channel Information'] : ['A custom message per channel', 'Twitch and Kick go-live posts in the same channel']); }
  if (typingGame) { ['Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['A daily challenge text that is the same for everyone, with a leaderboard', 'Per-key mistake heatmap after each run']); }
  if (keys[0] === 'game' && aiTheme(lower) && !stack.some(x => /\bLLM\b/.test(x.tech))) ['Model picker', 'Conversation memory', 'Cost / token meter', 'Eval set to test quality'].forEach(l => loot.delete(l));
  if (engTool) { ['Steam / game API integration', 'Leaderboards', 'Achievement badges', 'Share / invite flow', 'Discord share button', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront([engTool === 'godot' ? 'Publish on the Godot Asset Library with screenshots and a demo project' : engTool === 'unreal' ? 'Publish on Fab with screenshots and a demo project' : 'Publish on OpenUPM (and later the Unity Asset Store) with a sample scene', engTool === 'godot' ? 'A C# version or typed GDScript API for Godot .NET users' : engTool === 'unreal' ? 'Prebuilt binaries for the last two UE5 versions, built in CI' : 'Support for the last two Unity LTS versions, checked in CI', /\bdialog\w*\b/.test(lower) ? 'Import / export Yarn Spinner or Ink files' : 'A short GIF in the README showing the editor in action']); }
  if (mcBot) { ['Leaderboards', 'Achievement badges', 'Discord share button', 'Steam / game API integration', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['A browser view of what the bot sees (prismarine-viewer)', 'Drop everything into a chest and come back to keep working', 'An LLM planner that picks the next task later (see the Minecraft AI agent plan)']); }
  if (waBook) { ['Leaderboards', 'Achievement badges', 'Discord share button', 'Steam / game API integration', 'Share / invite flow', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Deposits or prepayment with a WhatsApp Pay / Stripe payment link before confirming', 'A daily agenda message to the owner each morning, and a web page for the owner to block days off']); }
  if (mailAgent) { ['Model picker', 'Conversation memory', 'Leaderboards', 'Achievement badges', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['Auto-send for one safe category (e.g. "where is my order" with a tracking link) after a week of approved drafts', 'Order lookup tool (Shopify / Stripe) so replies can quote real order status']); }
  if (carA) { ['Polish pass and onboarding', 'Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['VIN decode to prefill year / make / model (free NHTSA vPIC API)', 'A service history PDF per vehicle with receipts, for resale or the dealer']); }
  if (finA) { ['Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Bank sync with Plaid or SimpleFIN instead of CSV (access tokens kept on a small server, never in the app)', 'Recurring bills and subscriptions detected from repeated payees, with a "due this week" list']); }
  if (collA) { ['Polish pass and onboarding', 'Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(/^(car|motorcycle)$/.test(collItem(lower)) ? ['VIN decode to prefill year / make / model (free NHTSA vPIC API)', 'An insurance and estate export: a PDF of every ' + collItem(lower) + ' with photos, VIN, title status, agreed and current value'] : collItem(lower) === 'wine' ? ['Scan the label with the camera to prefill producer and vintage (OCR or a vision model)', 'CellarTracker CSV import so an existing cellar moves over in one step'] : ['Scan a photo to prefill details (OCR or a vision model)', 'An insurance export: a PDF of every item with photos, serials and current value']); }
  if (xpBot) { ['Steam / game API integration', 'Model picker', 'Conversation memory', 'Achievement badges', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(['Rank card images (canvas) with avatar and a progress bar', 'Weekly / monthly leaderboards that reset, with a top-chatter shoutout']); }
  if (cryptoBot) { ['Steam / game API integration', 'Model picker', 'Conversation memory', 'Achievement badges', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(['Portfolio summary command (/portfolio) showing total value and 24h P&L across held quantities', 'Sparkline price chart image (QuickChart or canvas) attached to /price replies']); }
  if (bikeA) { ['Polish pass and onboarding', 'Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Optional Strava OAuth sync to pull ride distance per bike automatically', 'Tire-pressure and chain-wear quick notes per bike (front/rear PSI by tire width)']); }
  if (mileA) { ['Polish pass and onboarding', 'Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Optional GPS start/stop trip recording on mobile with manual edit before saving', 'Companion expense fields for tolls and parking tied to a specific business trip']); }
  if (golfA) { ['Polish pass and onboarding', 'Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Share a finished round as a scorecard image', 'Strokes gained-style breakdown by par 3 / 4 / 5 holes']); }
  if (stockA) { ['Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Portfolio value over time chart from daily closing snapshots', 'Optional price-target notes per holding (no alerts or trading)']); }
  if (jrnlA) { ['Model picker', 'Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['A "On this day" look back at entries from past months or years', 'Optional PIN / biometric lock on mobile']); }
  if (dieA) { ['Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['A checklist view by series and year (have / need grid)', 'Printable or PDF collection list for insurance']); }
  if (dealerA) { ['Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Window sticker / listing sheet PDF per vehicle from its photos and specs', 'An aging report for the manager: every vehicle over 60 days on lot']); }
  if (wxA) { ['Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Use my location (browser geolocation) as the starting place', 'Severe weather alerts from the National Weather Service API for US places']); }
  if (dcExpA) { ['Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['A monthly summary chart image (QuickChart) posted with /expense list', 'Recurring expenses (rent, subscriptions) logged automatically each month']); }
  if (dcStockA) { ['Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['A sparkline price chart image attached to /quote replies', 'A daily watchlist post at market close in a channel picked with /setchannel']); }
  if (xQuoteA) { ['Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Quote images (text on a background) attached to each post', 'A small admin page or command to add quotes and see the posting history']); }
  if (shootA) { lootFront(['Power-ups (spread shot, shield, rapid fire) dropped by enemies', 'A boss enemy every few waves']); }
  if (metroA) { lootFront(['A boss at the end of the first area that guards the next ability', 'Breakable walls and secrets that reward backtracking']); }
  if (subsA) { ['Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Calendar view of upcoming renewals', 'Price-change history per subscription']); }
  if (babyA) { ['Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Growth entries (weight, length) with a simple chart', 'Share the log with a partner by export / import']); }
  if (jobA) { ['Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Attach the resume version and cover letter used for each application', 'Interview prep notes per application']); }
  if (fridgeA) { ['Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Mark staples (salt, oil, water) that you always have', 'Use-soon list for ingredients close to their expiry date']); }
  if (petA) { ['Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Visit notes and photos from the sitter after each visit', 'Repeat bookings (every weekday walk) created as a series']); }
  if (draftA) { ['Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Mock draft mode against auto-picking teams based on ADP', 'Keeper and auction draft settings']); }
  if (toyA) { ['Share / invite flow', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['A checklist view by brand and scale (have / need grid)', 'Printable or PDF collection list for insurance']); }
  if (coupleA) { ['Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Recurring shared bills (rent, utilities) that post each month', "CSV import from each partner's bank with duplicate detection"]); }
  if (emuPlay) { ['Leaderboards', 'Achievement badges', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['A live window or GIF of the run, stitched from the saved screenshots', 'Benchmark goals (badges, levels cleared, steps taken) to compare models and prompts', 'Map overlay drawn from RAM coordinates showing where the agent walked']); }
  if (ffHelpA) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Leaderboards', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront([ffHelpA && /\b(waivers?|waiver wire|pick ?ups?|free agents?)\b/.test(lower) ? 'FAAB bid suggestions from your league\'s past waiver bids' : 'An optimal lineup button that fills every spot at once', 'An email or push alert when a starter is ruled out before lock']); }
  if (tgBook) { ['Leaderboards', 'Achievement badges', 'Discord share button', 'Steam / game API integration', 'Share / invite flow', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['Deposits with Telegram Payments (or a Stripe link) before confirming', 'A Telegram Mini App with a calendar view for picking the slot']); }
  if (dcSchedA) { ['Steam / game API integration', 'Model picker', 'Conversation memory', 'Achievement badges'].forEach(l => loot.delete(l)); lootFront(['Attendance tracking: who said yes and who showed up, per member', 'Google Calendar (.ics) link on the locked session']); }
  if (landA) { ['Leaderboards', 'Achievement badges', 'Discord share button', 'Steam / game API integration', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['A referral link that moves people up the list when friends sign up', 'An A/B test of two headlines with the signup rate for each']); }
  if (ffTradeA) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(['Import your league from ' + (ffSp === 'football' || ffSp === 'basketball' ? 'Sleeper' : 'Yahoo or ESPN') + ' so only rostered players show on each side', 'Dynasty vs redraft values, and a 3-team trade mode']); }
  if (priceCmp) { ['Model picker', 'Conversation memory', 'Steam / game API integration', 'Achievement badges', 'Leaderboards'].forEach(l => loot.delete(l)); lootFront(['Price drop alerts by email when a watched product goes below a target price', 'Side-by-side spec comparison of two products']); }
  if (redditDeal) { ['Leaderboards', 'Achievement badges', 'Discord share button', 'Steam / game API integration', 'Share / invite flow'].forEach(l => loot.delete(l)); lootFront(['Price history low from IsThereAnyDeal next to each alert', 'A daily digest instead of one ping per deal', 'More subreddits in the same run (r/FreeGameFindings, r/NintendoSwitchDeals)']); }
  if (mcAgent) { ['Leaderboards', 'Achievement badges', 'Discord share button', 'Steam / game API integration', 'Model picker', 'Conversation memory'].forEach(l => loot.delete(l)); lootFront(['A skill library the agent writes and saves for itself (Voyager-style), checked before reuse', 'A browser view of what the bot sees (prismarine-viewer)', 'An eval set of 10 goals (wood, stone pickaxe, a shelter) with pass rates per model']); }
  if (keys[0] === 'bot' && twitchFnStats(lower)) { loot.delete('Steam / game API integration'); lootFront(['A !rank command for ranked Battle Royale and Zero Build', 'An OBS overlay (browser source) with today\'s wins and kills']); }
  if (discordSum) { ['Steam / game API integration', 'Leaderboards', 'Achievement badges'].forEach(l => loot.delete(l)); lootFront(['A daily digest of busy channels, opt-in per channel', 'Summaries in the reader\'s language']); }
  if (keys[0] === 'bot' && /\bbirthdays?\b/.test(lower)) lootFront(['A custom message per person (with their age when the year is known)', 'A gift-idea list per person, shared with the family']);
  if (webLang || groupSched || ratingBoard || groupVote || rustPlugin || socialSched || chatGame) ['Polish pass and onboarding', 'Basic analytics'].forEach(l => { if (loot.delete(l)) loot.add(l); });
  if (figma) { loot.delete('Share / invite flow'); loot.delete('Basic analytics'); loot.delete('Conversation memory'); ['Run on a whole page, not just the selection', 'A Dev Mode (codegen) version for developers'].forEach(l => loot.add(l)); }

  const stackLine = stack.slice(0, 3).map(s => s.tech).join(', ');
  // "league of legends" loses its "of" to the stopword filter
  name = name.replace(/\bLeague Legends\b/g, 'League of Legends');
  const mvp = {
    name,
    pitch: `${cap(fixCase(idea.replace(/[.!?]+$/, '').replace(/^(please\s+)?((build|make|create|code)( me)?|i (want|need|would like) to (build|make|create)|i want|i need|help me (build|make))\s+/i, '')))} — shipped as ${article(primary.label)} ${lbl(primary.label)}${secondary ? ' with ' + article(secondary.label) + ' ' + lbl(secondary.label) + ' component' : ''}, scoped to one core loop that a real user can finish in under a minute.`,
    types: keys.map((k, i) => i === 0 ? primary.label : TYPES[k].label),
    mustHave: must,
    outOfScope: [stockA ? 'Trading, order placement and automated execution (this is a tracker, not a broker)' : coupleA ? 'Payments / money movement between partners (settle up only records what was paid)' : crowdVote ? 'Payments, paid listings and sponsored spots (sign-in is only there to stop double votes)' : 'User accounts / payments (unless the idea is about them)', ...(learner ? ['LLMs and API keys: the AI is a small neural network the game trains itself'] : []), 'Admin dashboards', 'Mobile-perfect design', 'Anything not needed for the core loop'],
    boss: boss,
    loot: [...loot].slice(0, 6),
    success: [`A stranger can use it from a link or command with no explanation`, `The core loop works end to end 10 times in a row`, `You've shown it to 3 people and gotten feedback`],
  };

  const expoGame = keys[0] === 'game' && stack.some(x => /^Expo \(React Native\)/.test(x.tech)) && !stack.some(x => /^(Phaser|Godot|Unity|Unreal|Three\.js|Roblox)/.test(x.tech));
  const staticGame = keys[0] === 'game' && !secondary && !expoGame && stack.some(x => /(Itch\.io|Netlify|GitHub Pages|CrazyGames)/.test(x.tech)) && !stack.some(x => /^(Godot|Unity|Unreal|Roblox|Colyseus|Supabase|Firebase|PartyKit|Socket|Fly\.io|Railway|Expo|LÖVE|Love2D|PICO-8|Pygame|Python)/i.test(x.tech));
  const expoApp = keys[0] === 'mobile' && !secondary && /^Expo \(React Native\)/.test((stack[0] || {}).tech || '');
  const botKind = keys[0] === 'bot' && (!secondary || dmBot) ? (/\bdiscord\.js\b/.test(stack.map(x => x.tech).join(' ')) && !/\b(telegram|slack|twitch)\b/.test(lower) ? 'discord' : /\bgrammY\b/.test(stack.map(x => x.tech).join(' ')) ? 'telegram' : /\b(tmi\.js|Twurple)\b/.test(stack.map(x => x.tech).join(' ')) && /\btwitch\b/.test(lower) && !/\b(discord|telegram|slack)\b/.test(lower) ? 'twitch' : /\bSlack Bolt\b/.test(stack.map(x => x.tech).join(' ')) && /\bslack\b/.test(lower) && !/\b(discord|telegram|twitch)\b/.test(lower) ? 'slack' : null) : null;
  const staticSite = keys[0] === 'web' && !secondary && /\b(Vercel|Netlify|GitHub Pages|Cloudflare Pages)\b/.test(stack.map(x => x.tech).join(' | ')) && !/(Oxide|uMod|C# plugin|Supabase|Firebase|Postgres|Auth|Clerk|Prisma|SQLite|Neon|PlanetScale|Mongo|Redis|Upstash|Express|Fastify|Socket|Fly\.io|Railway|Render|Stripe|LLM|OpenAI|Anthropic|PartyKit|Liveblocks|Convex|Pusher|Ably|Durable|Turso|Drizzle|database)/i.test(stack.map(x => x.tech).join(' | ')) && !must.some(m => /\b(log ?in|sign[ -]?in|accounts?)\b/i.test(m) && !/\bno (accounts?|log ?ins?|sign[ -]?(ins?|ups?))\b/i.test(m));
  const mcKind = mcAgent || mcBot;
  const agentApp = keys[0] === 'agent' && !secondary && !mcKind;
  const dataJob = keys[0] === 'data' && !secondary && /\b(cron|GitHub Actions|schedule)\b/i.test(stack.map(x => x.tech).join(' | '));
  const waBot = keys[0] === 'bot' && /WhatsApp Cloud API/.test(stack.map(x => x.tech).join(' | '));
  const browserExt = keys[0] === 'extension' && !engTool && !vscode && !raycast && !figma;
  const mcpSrv = keys[0] === 'mcp';
  const aiWeb = (keys[0] === 'aiapp' && !secondary) || jrnlA;
  const libCheck = libLang === 'python'
    ? 'a pre-publish check for the 5 things that most often break when a Python package ships to PyPI, with how to test and fix each: missing py.typed or broken package discovery in pyproject.toml, undeclared runtime dependencies that only worked in your local venv, Python version compatibility (test in a fresh venv), README quickstart snippet that fails when copy-pasted, and missing wheel/sdist contents or version bump. Skip any that don\'t apply.'
    : libLang === 'rust'
    ? 'a pre-publish check for the 5 things that most often break when a Rust crate ships to crates.io, with how to test and fix each: broken doctests or docs.rs build failure, missing license/readme/repository fields in Cargo.toml, accidental public exports you do not want to maintain in semver, cargo publish --dry-run packaging extra files, and clippy warnings or MSRV mismatch. Skip any that don\'t apply.'
    : libLang === 'go'
    ? 'a pre-publish check for the 5 things that most often break when a Go module ships, with how to test and fix each: wrong module path in go.mod (cannot be go-gotten), exported names or error types you will regret in v1, missing go test -race check, Example functions not matching pkg.go.dev expectations, and missing v0.1.0 semver tag. Skip any that don\'t apply.'
    : libLang
    ? 'a pre-publish check for the 5 things that most often break when an npm package ships, with how to test and fix each: broken ESM/CJS exports or missing .d.ts types in package.json "exports", extra files or secrets packed into the tarball (check with npm pack --dry-run), importing it in a fresh project with Node and TypeScript fails, missing Node engine or peerDependency constraints, and README quickstart code that does not match the actual export names. Skip any that don\'t apply.'
    : null;
  const launchCheck = libCheck ? libCheck : waBot ? 'a post-deploy check for the 5 things that most often break when a WhatsApp bot goes live, with how to test and fix each: the webhook verify token not matching what you typed in the Meta app (the GET verification fails), webhook POSTs not checked against the X-Hub-Signature-256 signature (or the app secret missing on the host), the access token, phone number id and app secret missing from the host\'s environment variables (or committed), the test number only messaging allowed recipients or the real number not registered in production mode (display name approval, business verification), message templates not approved yet (or reminders sent outside the 24-hour customer service window as free-form text, which Meta rejects), and the host sleeping or the process crashing so the webhook stops answering (Meta retries, then disables slow webhooks). Skip any that don\'t apply.' : browserExt ? 'a ' + (firefox && !crossBrowser ? 'release' : 'Chrome Web Store review') + ' check for the 5 things that most often ' + (firefox && !crossBrowser ? 'break when a Firefox add-on is submitted to addons.mozilla.org' : 'get a browser extension rejected or broken after publishing') + ', with how to test and fix each: permissions and host permissions broader than the extension needs (justify each one, or use optional permissions), a missing or vague privacy policy and store listing disclosures about what data is read or sent, ' + (firefox && !crossBrowser ? 'code that AMO cannot review (bundled or minified code without the source and build steps, remote code)' : 'remote code or remotely hosted scripts (not allowed in MV3)') + ', the MV3 service worker going to sleep and losing in-memory state (keep state in chrome.storage, not in variables), and the packed build not tested from a fresh install (load the zip, not the dev folder' + (firefox && !crossBrowser ? ', and run web-ext lint' : ', and check the store screenshots and description match what it does') + '). Skip any that don\'t apply.' : mcpSrv ? 'a client check for the 5 things that most often break when an MCP server is used from a real client, with how to test and fix each: the server missing from the client config (claude_desktop_config.json, claude mcp add for Claude Code, or .cursor/mcp.json in Cursor) or pointing at the wrong path, the command not found when the client starts it (use absolute paths to node and the built file, since clients do not load your shell profile), env vars and API tokens not passed in the config\'s env block (clients do not read your .env unless told), stray console.log output on stdout breaking the stdio protocol (log to stderr), and tool names, descriptions or input schemas the model misuses (test each tool in the MCP Inspector and from chat, and restart the client after config changes). Skip any that don\'t apply.' : aiWeb ? 'a post-deploy check for the 5 things that most often break when an AI web app goes live, with how to test and fix each: the model API key missing from the host\'s environment variables, or exposed to the browser (a NEXT_PUBLIC_ variable, or a call made from client code), no rate limit per user or IP so one stranger can run up your bill, no spend cap or usage limit set in the model provider\'s dashboard, long model responses timing out on the host\'s function time limit (stream the answer or raise the limit), and model errors or refusals shown as a blank page instead of a clear message with a retry. Skip any that don\'t apply.' : mcKind ? 'a post-deploy check for the 5 things that most often break when a Minecraft bot runs for real, with how to test and fix each: the account login missing or expired on the host (online-mode servers need Microsoft auth; cache the token and never commit it), the Mineflayer and server versions not matching (pin the version), no reconnect after a kick, a timeout or a server restart, the bot breaking the server\'s rules or tripping its anti-cheat (ask the owner, slow it down, stay on your own server first), ' + (mcAgent ? 'the step and model-cost caps not holding in a long run (and a provider spend limit), ' : '') + 'and the process crashing with no restart policy. Skip any that don\'t apply.' : agentApp ? 'a post-deploy check for the 5 things that most often break when an AI agent goes live, with how to test and fix each: the model API key missing from the host\'s environment variables (or committed, or sent to the browser), step and cost caps that only hold on your machine (add a hard spend limit in the provider\'s dashboard too), a run that loops or hangs with no timeout and no stop button, tools with side effects (sending, buying, deleting) running without the confirmation step or on instructions hidden in web pages or emails (prompt injection), and no saved run logs to see why a run failed. Skip any that don\'t apply.' : botKind === 'slack' ? 'a post-deploy check for the 5 things that most often break when a Slack bot goes live, with how to test and fix each: the bot token or signing secret missing from the host\'s environment variables (or committed to the repo), the slash command and Event Subscriptions Request URLs still pointing at localhost or an old ngrok URL (or use Socket Mode), scopes added without reinstalling the app to the workspace, commands and shortcuts not acknowledged within 3 seconds (ack first, then do the slow work), and the host sleeping or the process crashing with no restart policy. Skip any that don\'t apply.' : engTool ? 'a release check for the 5 things that most often break when ' + (engTool === 'godot' ? 'a Godot plugin' : engTool === 'unreal' ? 'an Unreal plugin' : 'a Unity editor package') + ' ships, with how to test and fix each: it fails in a fresh, empty project (missing files, hard-coded paths or a dependency on your own project), ' + (engTool === 'godot' ? 'errors when the plugin is turned off and on again (docks or custom types not removed), editor-only @tool code running in the exported game, ' : engTool === 'unreal' ? 'a packaged game that fails to build because editor code or headers leaked into the Runtime module, assets broken by Live Coding / hot reload after a header change, ' : 'editor code leaking into player builds (missing Editor .asmdef), state lost on domain reload, ') + 'saved data from the last version no longer loading after a field changed, and the supported engine versions not stated or not tested. Skip any that don\'t apply.' : dataJob ? 'a post-deploy check for the 5 things that most often break when a scheduled script or data job goes live, with how to test and fix each: API keys and webhook URLs missing from the host\'s secrets (GitHub Actions secrets or the cron service\'s env vars), the schedule never firing (wrong cron syntax or time zone, GitHub disabling scheduled workflows after 60 days without commits, a sleeping host), the state between runs not saved (state.json not committed back, or the database not persisted) so everything looks new, duplicate alerts for the same event, and a failure nobody hears about (alert yourself when a run errors or the source changes format). Skip any that don\'t apply.' : expoApp ? 'a pre-release check for the 5 things that most often break when an Expo app ships, with how to test and fix each: EXPO_PUBLIC_ env vars or API keys missing from the EAS build (and no secret shipped inside the app), something that works in Expo Go but crashes in a release build (test a preview build on a real phone), data saved on the device lost after an app update (version the storage keys), missing permission texts (camera, photos, notifications) that fail store review, and the app icon, splash screen, privacy policy link and store screenshots. Skip any that don\'t apply.' : botKind === 'discord' ? 'a post-deploy check for the 5 things that most often break when a Discord bot goes live, with how to test and fix each: the bot token missing from the host\'s environment variables (or committed to the repo), slash commands registered only to your test server (guild) and never globally (global ones can take a while to appear), missing intents or channel permissions (Send Messages, Embed Links, Attach Files), the host sleeping or the process crashing with no restart policy, and state lost or commands duplicated after a redeploy. Skip any that don\'t apply.' : botKind === 'twitch' ? 'a post-deploy check for the 5 things that most often break when a Twitch bot goes live, with how to test and fix each: the bot\'s user access token expiring with no refresh (store the refresh token and renew it automatically), missing scopes (chat:read, chat:edit, or user:write:chat for the Helix chat API), the bot not modded in the channel so its replies hit the lower rate limit, EventSub subscriptions (follows, channel points, raids) lost after a restart, and the host sleeping or the process crashing with no restart policy. Skip any that don\'t apply.' : staticGame ? 'a post-launch check for the 5 things that most often break when a browser game goes live on itch.io or a static host, with how to test and fix each: assets that 404 once uploaded because the build uses absolute paths (set Vite base to "./"), the itch.io embed size or fullscreen button cutting off the canvas, sound that stays silent until the first click or tap (browsers block autoplay), touch controls and tap targets missing on phones, and saved progress in localStorage lost when the game moves to a new URL. Skip any that don\'t apply.' : staticSite ? 'a post-deploy check for the 5 things that most often break when a static site (no database or login) goes live, with how to test and fix each: environment variables read only at build time (NEXT_PUBLIC_ / VITE_ values are baked into the bundle, so set them on the host and redeploy, and never put a secret in one), a cron or webhook secret missing on the host so scheduled fetches silently stop, stale pages or data behind the cache (cache headers, revalidate times, the CDN serving an old build), a 404 when refreshing a page that isn\'t the home page and no friendly 404 page, and the custom domain\'s DNS or HTTPS not resolving. Skip any that don\'t apply.' : botKind === 'telegram' ? 'a post-deploy check for the 5 things that most often break when a Telegram bot goes live, with how to test and fix each: the bot token missing from the host\'s environment variables (or committed to the repo), a webhook still pointing at an old URL (or long polling and a webhook both set; use one), group privacy mode hiding plain messages the bot needs (commands still arrive), the host sleeping or the process crashing with no restart policy, and state lost after a redeploy. Skip any that don\'t apply.' : null;
  // Backlog 217: non-web project types get a launch check for their own target instead of the generic "for web apps, refreshing a non-home page..." check
  const nwType = mvp.types[0];
  const nwStep = {
    'CLI Tool': 'Release check: install it from a fresh folder (npm install -g, pipx install or npx), then run the real command in a terminal with --help, with normal input and with bad input, and confirm errors are clear and exit with a non-zero code',
    'VS Code Extension': 'Release check: package it with vsce package, install the .vsix in a fresh VS Code (or Cursor) profile, run its command from the Command Palette on a real file, and check that its settings apply',
    'Figma Plugin': 'Release check: import manifest.json in the Figma desktop app (Plugins > Development), run the plugin on a real selection and with nothing selected, and confirm it closes cleanly',
    'Raycast Extension': 'Release check: run npm run build, open the command from the Raycast root search, run the core action with real data (and with a missing API key or token), and check it passes the Raycast Store requirements',
    'Obsidian Plugin': 'Release check: copy main.js, manifest.json and styles.css into <vault>/.obsidian/plugins/<id>/ in a test vault, enable it under Community plugins, run its command from the command palette on a real note, and reload Obsidian to confirm settings persist',
    'Stream Overlay': 'Release check: add the overlay page (hosted URL or local file) as an OBS browser source, confirm the background is transparent, it updates with real data, and it still works after OBS restarts',
    'Minecraft Mod': 'Release check: put the built jar in the mods folder of a clean test instance with the right loader version, start the game, use the new feature in a test world, and check the log for errors',
    'Minecraft Plugin': 'Release check: put the built jar in the plugins folder of a local Paper test server, start it, run the command or trigger the feature in game, and check the server log for errors',
    'Rust Server Plugin': 'Release check: load the plugin on a local Rust test server (oxide.reload or c.reload), run its commands in game as a player and as an admin without permission, and check the server console for errors',
    'Smart-Home Voice Assistant': 'Release check: run it on the machine that will host it, say a real command with push-to-talk and confirm the right light changes and the spoken confirmation plays, then say a command for a device that does not exist and confirm nothing changes',
  }[nwType] || (/^(npm Package|Python Package|Rust Crate|Go Module|TypeScript SDK)$/.test(nwType) ? 'Pre-publish check: pack it (npm pack --dry-run, python -m build, cargo publish --dry-run or go test ./...), install it into a fresh project, import or run its public API, and confirm the README quickstart works as written' : /\bBot$/.test(nwType) ? 'Post-deploy check: the tokens and secrets are in the host\'s env vars (not in the repo), invite or authorize the bot in a real server or channel, run its core command there, and confirm it reconnects by itself after a restart' : null);
  const nwPrompt = {
    'CLI Tool': 'a release check for the 5 things that most often break when a CLI tool is installed by someone else, with how to test and fix each: the bin entry missing or not executable, a global install or npx run failing from a fresh folder, --help missing or out of date, bad input crashing with a stack trace or exiting with code 0, and paths, shells or line endings that differ on Windows, macOS and Linux. Skip any that don\'t apply.',
    'VS Code Extension': 'a release check for the 5 things that most often break when a VS Code extension is installed by someone else, with how to test and fix each: the command missing from the Command Palette (activation events or contributes.commands), activation failing on startup, settings keys that do not match package.json, the engine version in package.json being too new for users, and the packaged .vsix missing files or bundling secrets. Skip any that don\'t apply.',
    'Figma Plugin': 'a release check for the 5 things that most often break when a Figma plugin runs in someone else\'s file, with how to test and fix each: nothing selected or the wrong node type, network calls to domains not listed in manifest.json, UI iframe messages that never arrive, slow runs on files with thousands of layers, and fonts that are not loaded before editing text. Skip any that don\'t apply.',
    'Raycast Extension': 'a release check for the 5 things that most often break when a Raycast extension is published, with how to test and fix each: commands missing from package.json, missing preferences such as an API token, API rate limits or auth errors shown as a blank list, missing icon or screenshots for the Store, and the production build (npm run build) failing. Skip any that don\'t apply.',
    'Obsidian Plugin': 'a release check for the 5 things that most often break when an Obsidian plugin is installed in another vault, with how to test and fix each: manifest.json id, version or minAppVersion wrong so Obsidian does not load it, main.js not built or not copied into the plugin folder, mobile loading failing because of Node or Electron APIs (set isDesktopOnly), settings not saved with saveData, and API keys stored where vault sync would share them. Skip any that don\'t apply.',
    'Stream Overlay': 'a release check for the 5 things that most often break when a stream overlay is added to OBS, with how to test and fix each: a background that is not transparent, the browser source cached old version, the overlay sized wrong for the canvas, data that stops updating when the connection drops, and fonts or images that do not load from the hosted URL. Skip any that don\'t apply.',
    'Minecraft Mod': 'a release check for the 5 things that most often break when a Minecraft mod is installed by someone else, with how to test and fix each: the loader or Minecraft version not matching, missing dependencies such as Fabric API, crashes on startup from a bad mixin, missing textures or lang files, and the jar built for the wrong mappings. Skip any that don\'t apply.',
    'Minecraft Plugin': 'a release check for the 5 things that most often break when a Minecraft plugin is installed on another server, with how to test and fix each: plugin.yml missing the main class or commands, the Paper / Spigot version not matching, config.yml not generated with defaults, permissions not registered, and errors on server shutdown when data is not saved. Skip any that don\'t apply.',
    'Rust Server Plugin': 'a release check for the 5 things that most often break when a Rust server plugin is installed on another server, with how to test and fix each: compile errors against the current Oxide / uMod or Carbon version, missing permissions, config not generated with defaults, data files not saved on unload, and commands that conflict with other plugins. Skip any that don\'t apply.',
    'Smart-Home Voice Assistant': 'a release check for the 5 things that most often break when a smart-home voice assistant runs in a real home, with how to test and fix each: the microphone permission or device missing, speech-to-text mishearing room or device names, the Home Assistant token or bridge address wrong, a device that is offline, and a command for an unknown device acting on the wrong light instead of saying it was not found. Skip any that don\'t apply.',
  }[nwType] || (/^(npm Package|Python Package|Rust Crate|Go Module|TypeScript SDK)$/.test(nwType) ? libCheck : /\bBot$/.test(nwType) ? 'a post-deploy check for the 5 things that most often break when a bot goes live, with how to test and fix each: tokens missing from the host\'s environment variables (or committed to the repo), the bot not invited or authorized with the scopes and permissions it needs, commands or event subscriptions not registered, the host sleeping or the process crashing with no restart policy, and state lost or actions duplicated after a restart. Skip any that don\'t apply.' : null);
  const plan = [
    { level: 1, title: 'Tutorial Zone: Setup', xp: 100, steps: ['Demand check (15 minutes): find 3 posts or threads where people ask for this, complain about the problem, or ' + (keys[0] === 'game' ? 'play a similar game' : 'use a similar tool') + ', and paste the links in your notes; if you find none, sharpen the idea before building', 'Create the repo and scaffold with: ' + stackLine, 'Add a README with the one-sentence pitch', 'Get a "hello world" running locally and commit', 'Add an AGENTS.md rules file with your stack and conventions (Cursor, Codex and others read it; if you use Claude Code, make line 1 of CLAUDE.md "@AGENTS.md" so every tool shares one file)'], done: 'App runs locally and is pushed to GitHub.' },
    { level: 2, title: 'First Quest: Core Loop', xp: 250, steps: must.slice(0, 3).map(cap).concat(keys[0] === 'game' ? ['Fun check before art: play the loop with placeholder shapes for 10 minutes (and have one friend try it); if it is not fun yet, change one rule (speed, goal, or what pushes back) and play again before adding any art'] : []).concat(['Stuck on a bug for 20+ minutes? Start a fresh chat, paste the Debug helper prompt (below) with the exact error and the one file involved, and ask for the cause before any fix']), done: 'The core loop works with hardcoded/sample data.' },
    { level: 3, title: 'Side Quest: Real Data & State', xp: 250, steps: ['Replace sample data with real input and persistence', 'Handle empty, loading, and error states', 'Add input validation'], done: 'Data survives a refresh/restart.' },
    { level: 4, title: 'Boss Fight: ' + boss, xp: 400, steps: ['Reproduce the hardest problem in isolation', 'Ask your AI tool for 2-3 approaches, pick the simplest', 'Implement, then test with ugly inputs', 'Add logging so failures are visible', 'Stuck on a bug for 20+ minutes? Start a fresh chat, paste the Debug helper prompt (below) with the exact error and the one file involved, and ask for the cause before any fix'], done: 'The boss problem no longer breaks the core loop.' },
    { level: 5, title: 'Polish & Loot', xp: 200, steps: ['Fix the 5 most annoying rough edges'].concat(keys[0] === 'game' ? ['Give it its own look so it does not read as another default AI game: pick one palette, one font and one art pack (or style), and write them into AGENTS.md so every later change sticks to them'] : []).concat(['Add one loot item: ' + mvp.loot[0], 'Write a 3-line how-to-use in the README']), done: 'You would be proud to show it to a friend.' },
    keys[0] === 'game'
      ? (expoGame ? { level: 6, title: 'Launch: Ship It', xp: 300, steps: ['Ship a test build with EAS Build to TestFlight (iPhone) and Google Play internal testing, and play it on a second phone (one iPhone and one Android if you can)', 'First-minute check: a new player is playing within one tap of opening the app, the first minute is forgiving, and the app opens fast on an older phone', 'Watch 3 numbers: average playtime, share still playing after 1 minute, and share who come back the next day', 'Find 3 places where players of similar games already hang out (a subreddit, a Discord server), post a short gameplay clip with the TestFlight / Play testing link, collect feedback and list the next 3 quests (a reason to come back tomorrow is usually one)'], done: 'Testers outside your circle played it on their phones, and you know your playtime, first-minute and next-day numbers.' } : { level: 6, title: 'Launch: Ship It', xp: 300, steps: [(engine === null || engine === 'three' ? 'Publish a playable build on itch.io, and once it plays well also on CrazyGames, whose developer dashboard shows playtime and retention and pays a share of ad revenue; ' : 'Publish a playable build (see stack for hosting), and ') + 'test it on a phone and a second computer', 'First-minute check: a new player is playing within one click, the first minute is forgiving, and only what that minute needs loads up front', 'Watch 3 numbers: average playtime, share still playing after 1 minute, and share who come back the next day', 'Find 3 places where players of similar games already hang out (a subreddit, a Discord server, an itch.io tag), post a short gameplay clip there, collect feedback and list the next 3 quests (a reason to come back tomorrow is usually one)'], done: 'It is live, strangers played it, and you know your playtime, first-minute and next-day numbers.' })
      : { level: 6, title: 'Launch: Ship It', xp: 300, steps: ['Deploy (see stack for hosting)', 'Test the public URL/command on a second device', mcKind ? 'Post-deploy check: the account login and server address are in the host\'s env vars (not in the repo), the Mineflayer version matches the server, the bot reconnects by itself after a kick or a server restart' + (mcAgent ? ', it follows the server\'s rules on bots, and the step and cost caps hold over a long run' : ', and it follows the server\'s rules on bots') : agentApp ? 'Post-deploy check: the model API key is in the host\'s env vars (not in the repo or the browser), the step and cost caps hold on the live version (plus a spend limit in the provider dashboard), a stuck run times out and stops, side-effect tools still ask for confirmation, and every run\'s log is kept' : engTool ? 'Release check: install it into a fresh, empty ' + (engTool === 'godot' ? 'Godot project from the zip or Asset Library, turn it off and on again, and export a build to confirm no editor code runs in the game' : engTool === 'unreal' ? 'C++ Unreal project (copy it into Plugins/ or install from Fab), build it from source, and package a game build to confirm the Editor module is not in it' : 'Unity project from the git URL, make a player build to confirm no editor code is in it, and reopen the project to confirm nothing is lost on reload') + ', and state which engine versions it supports' : dataJob ? 'Post-deploy check: secrets are set on the host (not in the repo), trigger one run by hand (workflow_dispatch or the cron service\'s run button), confirm the schedule fires on time, the state is saved between runs, each event alerts once, and a failed run alerts you' : expoApp ? 'Pre-release check: ship a preview build with EAS Build to TestFlight / Google Play internal testing, confirm keys are in the EAS build (not just your local .env), and try it on a second phone' : botKind ? 'Post-deploy check: the token is set in the host\'s env vars (not in the repo), ' + (botKind === 'discord' ? 'slash commands are registered globally (not just in your test server) and the bot has the intents and channel permissions it needs' : botKind === 'slack' ? 'the signing secret is set too, the Request URLs (or Socket Mode) point at the live app, the app was reinstalled after adding scopes, every command is acknowledged within 3 seconds' : botKind === 'twitch' ? 'the access token refreshes by itself, the bot is modded in the channel and its EventSub subscriptions come back' : 'only one of webhook or long polling is set, group privacy mode does not hide what the bot needs to read') + ', and it comes back by itself after a restart' : waBot ? 'Post-deploy check: the webhook verify token matches the one in the Meta app and POSTs are checked against the X-Hub-Signature-256 signature, the access token, phone number id and app secret are in the host\'s env vars (not in the repo), the number is registered in production mode (not just the test number with allowed recipients), message templates' + (waBook ? ' (booking confirmation and reminders)' : '') + ' are approved, and the host stays awake and restarts the process if it crashes' : browserExt ? (firefox && !crossBrowser ? 'Release check: submit the packed add-on with only the permissions it needs, a privacy policy, and the source and build steps if the code is bundled or minified, and test it from a fresh install (web-ext lint)' : 'Chrome Web Store review check: request only the permissions it needs (justify each), publish a privacy policy, ship no remote code, keep state in chrome.storage because the MV3 service worker sleeps, and test the packed zip from a fresh install') : mcpSrv ? 'Client check: add it to the client config (Claude Desktop, Claude Code or Cursor) with absolute paths and its env vars / API tokens in the env block, log only to stderr, call each tool from chat, and restart the client' : aiWeb ? 'Post-deploy check: the model API key is in the host\'s env vars and never sent to the browser (no NEXT_PUBLIC_ key), a rate limit per user or IP is on, a spend cap is set in the provider\'s dashboard, and long answers stream instead of timing out' : staticSite ? 'Post-deploy check: build-time env vars are set on the host (and no secret sits in a public one), ' + (/\b(cron|webhook|GitHub Actions)\b/i.test(stack.map(x => x.tech).join(' ')) ? 'cron / webhook secrets are set so scheduled jobs run, ' : '') + 'pages are not stale behind the cache, refreshing a non-home page works, the 404 page shows and the domain resolves' : (nwStep || 'Post-deploy check: env vars are set on the host, and for web apps, refreshing a non-home page works, login redirects go to the live URL (not localhost), database access rules are on, and the domain resolves'), 'Send it to 5 people who have the problem it solves and ask them to try it, then post it on X / Discord / Reddit with a short demo clip', 'Collect feedback and list the next 3 quests'], done: 'It is live and someone other than you used it.' },
  ];

  const ctx = `Project: ${name}\nIdea: ${idea}\nType: ${mvp.types.join(' + ')}\nStack: ${stack.map(s => s.tech).join('; ')}`;
  const prompts = [
    { title: 'Rules file (save as AGENTS.md; for Claude Code, put @AGENTS.md on line 1 of CLAUDE.md)', text: `You are my senior pair-programmer on "${name}".\n\n${ctx}\n\nRules:\n- Build the smallest thing that works; no extra features beyond the MVP list.\n- MVP must-haves: ${must.join('; ')}.\n- Out of scope: ${mvp.outOfScope.join('; ')}.\n- Keep files small and named clearly. Explain each change in 1-2 sentences.\n- After each change, tell me exactly how to run and test it.\n- Ask me before adding any new dependency, and before deleting files or data.\n- Never edit .env files or commit secrets.\n- If a test fails, fix the code, not the test. Never change, skip or delete a test to make it pass; ask me if you think the test itself is wrong.\n- If the same error comes back after 2 fix attempts, stop. Tell me the exact error, what you tried, and what you need from me.\n- If I bring up a new project idea before this one is launched, remind me to park it in IDEAS.md and finish this one first.\n- Once every MVP must-have works and I've tested it, tell me the MVP is done and suggest I launch it before adding anything new.\n\nCommands (fill these in once Level 1 runs):\n- Run: \n- Test: \n- Lint: \n\nMistakes to avoid in this repo (add one line each time the AI repeats a mistake):\n- ` },
    { title: 'Level 1: scaffold the project', text: `${ctx}\n\nScaffold this project from scratch using the stack above. Give me the exact terminal commands, the folder structure, and the minimal code for a working "hello world". Do not build features yet. End with how to run it.` },
    { title: 'Level 2: build the core loop', text: `Using the existing scaffold for "${name}", implement the core loop: ${must.slice(0, 3).join('; ')}. Use hardcoded sample data. Keep it to the fewest files possible. Before writing the feature code, write 2-3 small checks that pass only when the core loop works (automated tests if the stack has a test runner, otherwise a short manual checklist in TESTING.md), and keep them passing on every later change so new features can't quietly break old ones. Show the diff and how to run the checks.` },
    { title: 'Level 3: real data and persistence', text: `Replace sample data in "${name}" with real input and persistent storage. Add loading, empty, and error states plus input validation. List any edge cases I should test by hand.` },
    { title: 'Boss fight', text: `The hardest part of "${name}" is: ${boss}. Propose 3 approaches ranked by simplicity, with tradeoffs. Then implement the simplest one, add logging, and write 5 nasty test cases.` },
    { title: 'Debug helper', text: `Something is broken in "${name}". Here's what I expected: [X]. Here's what happened: [Y]. Here's the error/log: [paste]. First, list the 3 most likely causes. Then suggest the smallest change to test each. Don't rewrite unrelated code. If we've already tried 2 fixes that didn't work, stop, tell me what we've ruled out, and suggest I start a fresh chat with just this prompt and the one relevant file.` },
    { title: 'Pre-launch security check', text: `Act as a hostile reviewer of "${name}" before anyone else uses it. Check for: API keys or tokens in the code or repo history, missing auth on routes, unvalidated input, data another user could read or change, a user who can raise their own role (make themselves owner or admin, including through database rules), data or secrets sent to the browser that a logged-out visitor could see in view-source or the network tab (build the front end and search the output for secret key names such as sk_live, service_role, secret and private_key), and costs an attacker could run up (API calls, LLM tokens). Rank what you find by damage, fix the top 3, and tell me how to verify each fix. If it has user accounts, also give me a two-account test: create accounts A and B in two browsers, make data in A, then try to see or edit it from B (change IDs in URLs and requests) and again while logged out.` },
    { title: 'Polish and launch', text: `Review "${name}" like a picky user. List the top 10 rough edges (UX, copy, errors, performance), then fix the top 5. Next, write a README with a one-line pitch, setup, usage, and a demo section, and give me deploy steps for the stack above. Then give me ${launchCheck ? launchCheck : expoGame ? 'a pre-release check for the 5 things that most often break when an Expo game ships, with how to test and fix each: EXPO_PUBLIC_ env vars or keys missing from the EAS build, something that works in Expo Go but crashes in a release build, saved games or settings lost after an app update (version the AsyncStorage keys), the notch and small screens (safe areas, tap targets), and the app icon, splash screen and store screenshots. Skip any that don\'t apply.' : (nwPrompt || 'a post-deploy check for the 5 things that most often break when a vibe-coded app goes live, with how to test and fix each on this stack: environment variables missing on the host, a 404 when refreshing a page that isn\'t the home page, login or OAuth redirects still pointing to localhost, database row-level security (or equivalent access rules) left off, and the custom domain\'s DNS not resolving. Skip any that don\'t apply to this stack.')}` },

  ];
  if (engine === 'pico8') {
    const hi = plan[0].steps.indexOf('Get a "hello world" running locally and commit');
    if (hi >= 0) plan[0].steps[hi] = 'Get one sprite moving with the arrow keys (_init, _update, _draw), save the .p8 cart and commit';
    prompts[1].text = prompts[1].text.replace('the minimal code for a working "hello world"', 'the minimal .p8 cart where one sprite moves with the arrow keys (_init, _update, _draw)');
  }
  if (keys[0] === 'game') prompts.push({ title: 'After launch: keep players playing', text: `"${name}" is live. Here are its numbers: average playtime [X], share of players still playing 1 minute after starting [Y], share who come back the next day [Z]. Read the code and, for each number, explain what in the game is causing it (load size and order, first-minute difficulty, how much content one run has, reasons to return). Then write a fix plan with one phase per number, first-minute first. For each fix give the files, the change and a test I can run. Make one commit per phase and stop after each so I can ship it and watch the numbers.` });

  return { mvp, stack, plan, prompts, totalXp: plan.reduce((a, l) => a + l.xp, 0), engine: 'template-v1' };
}

module.exports = { generate };
