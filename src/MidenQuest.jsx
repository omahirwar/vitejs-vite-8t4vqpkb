import { useState, useEffect, useRef, useCallback } from "react";

/* ================================================================
   MIDEN QUEST v2 — Light Premium UI
   Aesthetic: Warm ivory + electric teal + coral-orange
   Font: Clash Display + DM Sans + JetBrains Mono
   Vibe: Luxury editorial meets crypto intelligence
================================================================ */

// ─── GLOBAL STYLES ────────────────────────────────────────────
const G = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&family=DM+Serif+Display:ital@0;1&family=JetBrains+Mono:wght@400;500;700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{min-height:100%;font-family:'DM Sans',sans-serif;background:#F5F0E8;color:#1a1a2e;overflow-x:hidden}
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:#ede8e0}
::-webkit-scrollbar-thumb{background:linear-gradient(#00C9B1,#FF6B6B);border-radius:10px}

:root{
  --cream:#F5F0E8; --cream2:#EDE8DF; --cream3:#E4DDCF;
  --white:#FEFCF8;
  --teal:#00C9B1; --teal2:#00A896; --teal-light:rgba(0,201,177,0.12); --teal-glow:rgba(0,201,177,0.35);
  --coral:#FF6B6B; --coral2:#E85555; --coral-light:rgba(255,107,107,0.12);
  --gold:#F5A623; --gold-light:rgba(245,166,35,0.15);
  --ink:#1a1a2e; --ink2:#2d2d4a; --ink3:#4a4a6a;
  --muted:#8B8BA7; --muted2:#b5b5cc;
  --border:rgba(26,26,46,0.1); --border2:rgba(26,26,46,0.06);
  --shadow:0 4px 24px rgba(26,26,46,0.08),0 1px 4px rgba(26,26,46,0.04);
  --shadow-lg:0 12px 48px rgba(26,26,46,0.14),0 4px 16px rgba(26,26,46,0.06);
  --shadow-teal:0 8px 32px rgba(0,201,177,0.25);
  --shadow-coral:0 8px 32px rgba(255,107,107,0.25);
  --r:16px; --r-sm:10px; --r-xs:8px;
}

@keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideRight{from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:translateX(0)}}
@keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes spinR{to{transform:rotate(-360deg)}}
@keyframes pulseRing{0%,100%{transform:scale(1);opacity:0.6}50%{transform:scale(1.08);opacity:1}}
@keyframes shake{0%,100%{transform:translateX(0)}15%{transform:translateX(-7px)}30%{transform:translateX(7px)}45%{transform:translateX(-5px)}60%{transform:translateX(5px)}75%{transform:translateX(-3px)}90%{transform:translateX(3px)}}
@keyframes popIn{0%{transform:scale(0.5);opacity:0}60%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}}
@keyframes badgePop{0%{transform:scale(0) rotate(-20deg);opacity:0}50%{transform:scale(1.2) rotate(5deg)}100%{transform:scale(1) rotate(0);opacity:1}}
@keyframes scoreFloat{0%{transform:translateY(0);opacity:1}100%{transform:translateY(-60px);opacity:0}}
@keyframes progressFill{from{width:0}to{width:var(--w)}}
@keyframes blobMove{0%,100%{border-radius:60% 40% 70% 30%/50% 60% 40% 70%;transform:rotate(0deg)}33%{border-radius:70% 30% 50% 50%/30% 60% 70% 40%;transform:rotate(5deg)}66%{border-radius:40% 60% 30% 70%/60% 30% 70% 40%;transform:rotate(-3deg)}}
@keyframes streakBounce{0%,100%{transform:scale(1)}40%{transform:scale(1.3) rotate(-5deg)}70%{transform:scale(0.95)}}
@keyframes timerPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,107,107,0.4)}50%{box-shadow:0 0 0 12px rgba(255,107,107,0)}}
@keyframes confettiDrop{0%{transform:translateY(-20px) rotate(0deg);opacity:1}100%{transform:translateY(100px) rotate(720deg);opacity:0}}
@keyframes morphBg{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes glow{0%,100%{box-shadow:0 0 20px rgba(0,201,177,0.3)}50%{box-shadow:0 0 40px rgba(0,201,177,0.6)}}
@keyframes particleBurst{0%{transform:translate(0,0) scale(1);opacity:1}100%{transform:translate(var(--tx),var(--ty)) scale(0);opacity:0}}
`;

// ─── DATA: 24 ADVANCED QUESTIONS ─────────────────────────────
const QUESTIONS = [
  {id:1,q:"In a ZK-STARK proof system, what eliminates the need for a trusted setup ceremony?",opts:["Hash-based cryptography replaces elliptic curves","Validators vote on initial parameters","The prover and verifier share a secret key","Randomness is seeded from block timestamps"],a:0,exp:"STARKs use collision-resistant hash functions instead of elliptic curve pairings. Since hashes require no toxic waste from a setup, there's no trusted ceremony — making STARKs transparent and post-quantum secure.",topic:"ZK Proofs",difficulty:"Advanced"},
  {id:2,q:"Miden's architecture separates 'notes' from 'accounts'. What is the primary role of a 'note' in Miden?",opts:["A governance vote recorded on-chain","An asset transfer object containing a script and assets","A validator identity credential","A block header hash commitment"],a:1,exp:"In Miden, notes are like envelopes: they carry assets plus a script defining how those assets can be consumed. Notes enable asynchronous, private transfers — the sender creates a note; the receiver consumes it later.",topic:"Miden Architecture",difficulty:"Advanced"},
  {id:3,q:"When Miden processes a transaction locally, the resulting ZK proof guarantees which two properties simultaneously?",opts:["Speed and decentralization","Correctness and privacy","Finality and throughput","Scalability and governance"],a:1,exp:"The ZK proof proves correctness (the computation followed the rules) and privacy (no inputs or intermediate state are revealed). Both properties emerge from the same proof — that's the power of ZKPs.",topic:"ZK Proofs",difficulty:"Core"},
  {id:4,q:"What does it mean for Miden state to be 'committed' on-chain but 'stored' off-chain?",opts:["The state hash is on-chain; full state is held by the owner","The state is encrypted and stored in validator memory","Block producers store state in side databases","State is mirrored across multiple L1 chains"],a:0,exp:"Miden records a Merkle commitment (hash) of private state on-chain. The actual data stays with the user. Anyone can verify the hash without knowing the content — enabling private but auditable state.",topic:"Privacy",difficulty:"Core"},
  {id:5,q:"How does Miden achieve 'parallelism' that most blockchains cannot?",opts:["It uses multi-threaded virtual machines","Because transactions don't share state, they can be proven and submitted in parallel","Validators process shards simultaneously","Block producers use GPU-accelerated execution"],a:1,exp:"Because each Miden account has isolated local state and transactions execute independently on user devices, there are no shared mutable state conflicts. Thousands of transactions can be proven in parallel with zero coordination.",topic:"Edge Execution",difficulty:"Advanced"},
  {id:6,q:"What is the 'Miden VM' and what language does it operate on?",opts:["An EVM-compatible layer written in Solidity","A STARK-based virtual machine executing Miden Assembly (MASM)","A WASM runtime for Rust smart contracts","A Move-based execution environment"],a:1,exp:"The Miden VM is a STARK-based virtual machine purpose-built for ZK proof generation. It executes Miden Assembly (MASM) — a low-level language that compiles from higher-level code and produces efficient ZK execution traces.",topic:"Miden Architecture",difficulty:"Advanced"},
  {id:7,q:"A company wants to prove on-chain that its treasury holds ≥ $10M without revealing the actual amount. Which Miden primitive makes this possible?",opts:["Public state with encrypted values","A ZK range proof over committed balance","A multisig with threshold verification","A time-locked smart contract"],a:1,exp:"A ZK range proof lets you prove a value falls within a range (e.g. ≥ $10M) without revealing the exact figure. Combined with Miden's private state, the balance commitment plus range proof achieves exactly this.",topic:"Privacy",difficulty:"Advanced"},
  {id:8,q:"What distinguishes Miden's 'local transaction execution' from optimistic rollup execution?",opts:["Miden uses fraud proofs; optimistic rollups use validity proofs","Optimistic rollups assume correctness and allow challenges; Miden proves correctness before submission","Optimistic rollups are faster because they skip proofs entirely","Miden requires validator approval before local execution"],a:1,exp:"Optimistic rollups post transactions and assume they're valid — challengers have a window to dispute via fraud proofs. Miden generates a ZK validity proof before submitting, so correctness is guaranteed immediately with no challenge period.",topic:"Edge Execution",difficulty:"Advanced"},
  {id:9,q:"In ZK terminology, what is a 'witness'?",opts:["A network observer who monitors transactions","The private input known only to the prover that satisfies the circuit","A co-signer on a multi-party transaction","The validator who confirms block finality"],a:1,exp:"The witness is the secret input (e.g., a private key, a balance, a secret value) that the prover knows and uses to satisfy the ZK circuit constraints. The verifier never sees the witness — only the proof that it exists.",topic:"ZK Proofs",difficulty:"Core"},
  {id:10,q:"How does Miden handle 'note consumption' to prevent double-spending without revealing which note was spent?",opts:["Notes burn themselves after one use via a flag in public state","Nullifiers — unique deterministic hashes — are revealed when a note is consumed","Validators track all note IDs in a public registry","Notes expire after a set number of blocks"],a:1,exp:"When a note is consumed, a nullifier (a deterministic hash derived from the note's secret data) is published. The network checks nullifiers haven't appeared before — preventing double-spends without revealing any note details.",topic:"Privacy",difficulty:"Advanced"},
  {id:11,q:"What is a ZK 'circuit' in the context of proof systems?",opts:["The physical path data takes through validator nodes","A set of arithmetic constraints that define a valid computation","A routing table for P2P network communication","An encrypted channel between prover and verifier"],a:1,exp:"A ZK circuit is a mathematical representation of a computation as arithmetic constraints (like: a×b = c, or if-then gates). The prover must satisfy all constraints with their witness. If satisfied, a proof can be generated.",topic:"ZK Proofs",difficulty:"Core"},
  {id:12,q:"Miden's 'note scripts' can be programmed with complex conditions. Which example below is only possible with programmable notes?",opts:["Sending tokens to a fixed address","Transferring assets only if recipient proves membership in an allowlist — without revealing who's on the list","Minting new tokens on demand","Setting a transfer fee percentage"],a:1,exp:"A programmable note script can embed a ZK membership proof check. The recipient proves (via ZKP) they belong to an allowlist, without the network knowing their identity or the full list contents. This is impossible in transparent smart contracts.",topic:"Smart Contracts",difficulty:"Advanced"},
  {id:13,q:"Why is 'prover time' the main scalability bottleneck in ZK systems — and how does Miden address it?",opts:["Proving is slow because validators must re-execute all transactions","Proving is computationally heavy; Miden offloads it to user devices, parallelizing across millions of users","Prover nodes require specialized ASICs that are expensive","Proving requires network consensus rounds before completion"],a:1,exp:"Generating a ZK proof is computationally expensive. Most ZK systems centralize this on prover nodes. Miden distributes proving to users' own devices — turning every user into a prover. This massively parallelizes the workload across the entire user base.",topic:"Edge Execution",difficulty:"Advanced"},
  {id:14,q:"What economic attack does private state in Miden inherently prevent?",opts:["Gas price manipulation","MEV (Maximal Extractable Value) — front-running and sandwich attacks","Validator bribery attacks","Governance token dilution attacks"],a:1,exp:"MEV attacks require seeing pending transactions to front-run or sandwich them. Miden's private state means transaction details are never visible in the mempool. Without visibility, MEV extraction becomes impossible — a massive DeFi security improvement.",topic:"Privacy",difficulty:"Advanced"},
  {id:15,q:"What is the significance of Miden's 'account state model' vs Ethereum's?",opts:["Miden uses proof-of-stake; Ethereum uses proof-of-work","Miden accounts have local state owned exclusively by the account; Ethereum state is global and shared","Miden has unlimited account storage; Ethereum is capped","Miden accounts auto-delete after inactivity; Ethereum's persist forever"],a:1,exp:"Ethereum's global state means every account's data is public and shared — a validator can see everything. Miden accounts own their state locally. Only the owner holds the full state; the network just tracks commitments.",topic:"Miden Architecture",difficulty:"Core"},
  {id:16,q:"Bobbin Threadbare designed Miden's proof system. What prior ZK research was he primarily associated with?",opts:["Groth16 pairing-based proofs","Plonky2 and STARKs at Polygon","The original Zcash Sapling circuit","The SNARK implementation in Ethereum's zkEVM"],a:1,exp:"Bobbin Threadbare led ZK research at Polygon (formerly Matic), working extensively on STARK-based proving systems and contributing to Plonky2. His expertise directly shaped Miden VM's STARK-based architecture.",topic:"Miden",difficulty:"Core"},
  {id:17,q:"A ZK proof has 'zero-knowledge' if it satisfies which formal property?",opts:["The proof size is zero bytes","A simulator can produce indistinguishable proofs without the witness","The verifier learns zero new information about the circuit structure","The proving time is O(1) regardless of computation size"],a:1,exp:"The formal ZK property: there exists a simulator that, given only public inputs (no witness), can produce proofs statistically indistinguishable from real proofs. This means the proof reveals nothing about the witness — formally provable privacy.",topic:"ZK Proofs",difficulty:"Advanced"},
  {id:18,q:"Why might a DeFi protocol on Miden have a structural compliance advantage over one on Ethereum?",opts:["Miden supports KYC natively in the VM","ZK proofs can verify regulatory conditions (e.g. accredited investor) without transmitting personal data","Miden validators are regulated financial institutions","Miden has a built-in compliance oracle service"],a:1,exp:"A Miden DeFi protocol can require users to submit ZK proofs of compliance (e.g., 'I am an accredited investor in jurisdiction X') without the protocol or blockchain ever seeing personal data. This is privacy-preserving compliance — impossible on transparent chains.",topic:"Use Cases",difficulty:"Advanced"},
  {id:19,q:"What does 'succinctness' mean in the context of ZK proofs?",opts:["The proof is generated quickly","The proof is much smaller than the computation it represents, enabling fast verification","The circuit has a small number of constraints","The prover uses minimal RAM during proof generation"],a:1,exp:"Succinctness means the proof is dramatically smaller than the computation (often just a few kilobytes), and verification time is much faster than re-executing. This is what makes ZK proofs practical on-chain — verifying a proof is cheap even if proving was expensive.",topic:"ZK Proofs",difficulty:"Core"},
  {id:20,q:"Miden targets 'compliant privacy' — how does this differ from Monero-style privacy?",opts:["Miden is slower but more private than Monero","Miden allows selective disclosure via ZK proofs; Monero has no disclosure mechanism","Miden uses ring signatures like Monero","There is no difference — both achieve identical privacy guarantees"],a:1,exp:"Monero hides all data with no way to prove anything to a third party. Miden's ZK architecture enables selective disclosure — you can prove specific facts (e.g., tax compliance, KYC status) to chosen parties via ZK proofs without revealing other data. This is critical for regulated finance.",topic:"Privacy",difficulty:"Advanced"},
  {id:21,q:"What happens cryptographically when a Miden user 'consumes' a note to create new output notes?",opts:["The old note is flagged as spent in a public ledger","The user generates a ZK proof showing they know the note's secret, nullifies it, and creates new output note commitments — all in one proof","The note's private key is broadcast to destroy it","Validators sign the consumption transaction on behalf of the user"],a:1,exp:"Consuming a note requires proving (via ZKP) knowledge of the note's secret witness. This proof simultaneously: validates the consumption is authorized, publishes the nullifier to prevent reuse, and commits to new output notes — all without revealing any underlying data.",topic:"Miden Architecture",difficulty:"Advanced"},
  {id:22,q:"What is the key tradeoff of Miden's 'local execution' model for developers?",opts:["Developers must write in assembly language","Applications cannot have global shared state — state must be structured as isolated account or note data","Smart contracts cannot call other contracts","Transaction fees are higher due to proof generation"],a:1,exp:"The most significant constraint: Miden's execution model limits easy access to global shared state. Apps that rely on shared mutable state (like AMM pools in Ethereum-style) require architectural rethinking — using note-passing patterns instead. This is a meaningful developer experience tradeoff.",topic:"Smart Contracts",difficulty:"Advanced"},
  {id:23,q:"How does Miden's quantum resistance compare to Ethereum's current cryptography?",opts:["Both are equally quantum-resistant using BLS signatures","Ethereum uses ECDSA (vulnerable to quantum); Miden uses hash-based STARKs (quantum-resistant)","Miden uses lattice-based cryptography; Ethereum uses STARKs","Both are vulnerable — neither has post-quantum cryptography"],a:1,exp:"Ethereum currently relies on ECDSA for signatures — broken by Shor's algorithm on a sufficiently powerful quantum computer. Miden's STARK proofs are built on hash functions (collision-resistance), which resist known quantum attacks. This is a generational security advantage.",topic:"Privacy",difficulty:"Advanced"},
  {id:24,q:"When Miden says transactions can execute 'offline', what does this precisely mean?",opts:["Validators can process transactions without internet","Users can create, execute, and prove transactions locally without network connectivity — then submit the proof when online","Miden nodes operate on an intranet separate from the public internet","Offline means zero gas fee transactions"],a:1,exp:"Because execution and proving happen on-device, a user can compose, execute, and generate the full ZK proof of a transaction while completely offline. When connectivity returns, they submit only the compact proof. This is a profound UX breakthrough for global adoption.",topic:"Edge Execution",difficulty:"Advanced"},
];

const RIDDLES = [
  {id:1,riddle:"I prove you're right without saying why,\nNo secret slips as time goes by.\nMath is my tongue, truth is my art —\nWhat cryptographic trick plays this part?",answer:"Zero-Knowledge Proof",exp:"A ZKP proves a statement is true without revealing any underlying secret — the verifier learns the truth but nothing about the witness that produced it."},
  {id:2,riddle:"Your phone is my server, your mind is my node,\nI compute the transaction, then lighten the load.\nOnly my proof leaves — my secrets stay here.\nWhat execution paradigm suddenly appears?",answer:"Edge / Local Execution",exp:"Edge execution runs transactions on the user's device. The raw computation stays local; only the compact ZK proof is sent to the network."},
  {id:3,riddle:"I am born when a note dies,\nI prevent the note from rising twice.\nI reveal nothing of what the note contained —\nJust proof that its life has been claimed.",answer:"A Nullifier",exp:"A nullifier is a unique hash published when a private note is consumed. It prevents double-spending without revealing anything about the note's contents."},
  {id:4,riddle:"I am the secret the prover alone holds,\nThe key to the circuit, the story untold.\nWithout me, no proof; with me, truth is sealed —\nBut to the verifier, I'm never revealed.",answer:"The Witness",exp:"The witness is the private input the prover uses to satisfy a ZK circuit. It is never transmitted — only the proof of its existence passes to the verifier."},
  {id:5,riddle:"I am a proof nested inside a proof,\nCompressing a thousand truths into one roof.\nScale me infinitely — I never grow wide.\nWhat recursive miracle am I inside?",answer:"Recursive ZK Proof",exp:"Recursive proofs verify other ZK proofs within themselves. Thousands of transactions can be recursively compressed into one proof — enabling near-infinite scalability."},
  {id:6,riddle:"I guard your balance on the chain's public face,\nbut reveal no number, just a locked-in trace.\nOpen the lock with the key that you hold —\nHash of your secret, hash of your gold.",answer:"A Cryptographic Commitment",exp:"A commitment scheme hides a value behind a hash. The chain stores the hash (commitment); only the holder knows the actual value. Binds without revealing."},
  {id:7,riddle:"I am arithmetic, but not addition —\nI am the law, the circuit's condition.\nSatisfy me and the prover succeeds;\nBreak one of my rules and no proof proceeds.",answer:"A ZK Circuit (Constraint System)",exp:"A ZK circuit encodes computation as arithmetic constraints. The prover must satisfy every constraint using their witness. Any violation makes proof generation impossible."},
  {id:8,riddle:"I give you privacy, yet let you disclose\nexactly what you want and nothing more.\nRegulators see just what you show them —\nThe rest? Provably private to the bone.",answer:"Selective Disclosure (via ZK Proofs)",exp:"ZK proofs enable selective disclosure: prove specific facts (e.g., KYC compliance) to chosen parties without revealing other private data. This is how Miden enables compliant privacy."},
  {id:9,riddle:"I was born in a tech giant's lab to the West,\nthen left to build something better, a fresh conquest.\n$25M raised, ZK as my creed —\nOrange is my color, privacy my seed.",answer:"Miden (the blockchain project)",exp:"Miden was built by ex-Meta engineers, spun from Polygon in 2025, raising $25M led by a16z/1kx/Hack VC to build a privacy-first STARK-powered edge blockchain."},
  {id:10,riddle:"Ethereum fears me, quantum computers too —\nNo elliptic curve needed for what I do.\nHash functions alone keep my secrets safe;\nPost-quantum storms? I weather them with grace.",answer:"STARK Proof System",exp:"STARKs use hash-based cryptography — no elliptic curve pairings, no trusted setup, and inherently resistant to quantum attacks. Miden's entire proof system is STARK-based."},
  {id:11,riddle:"I am global on Ethereum, local here.\nPublic there, but private when near.\nMiden made me isolated, owned, controlled —\nYour state, your truth, your story untold.",answer:"Account State (in Miden vs Ethereum)",exp:"Ethereum state is global and public. Miden accounts hold their own local state — isolated from others. Only commitments live on-chain; the actual state belongs to the user alone."},
];

const ACHIEVEMENTS = [
  {id:"first_blood",icon:"🎯",name:"First Blood",desc:"Complete your first quiz",condition:s=>s.quizzesCompleted>=1},
  {id:"flawless",icon:"💎",name:"Diamond Mind",desc:"Score 100% on a full quiz",condition:s=>s.perfectQuizzes>=1},
  {id:"lightning",icon:"⚡",name:"Lightning Reflex",desc:"Answer 5 questions in under 4s each",condition:s=>s.fastAnswers>=5},
  {id:"riddle_sage",icon:"🔮",name:"Riddle Sage",desc:"Reveal all 11 riddles",condition:s=>s.riddlesSolved>=11},
  {id:"blitz_king",icon:"🏆",name:"Blitz King",desc:"Score 600+ in Rapid Fire",condition:s=>s.maxMiniScore>=600},
  {id:"inferno",icon:"🔥",name:"Inferno",desc:"Hit a 6x streak in Rapid Fire",condition:s=>s.maxStreak>=6},
  {id:"ninja",icon:"🥷",name:"Privacy Ninja",desc:"Reach 500+ XP",condition:s=>s.xp>=500},
  {id:"master",icon:"🧠",name:"ZK Master",desc:"Reach 1200+ XP",condition:s=>s.xp>=1200},
  {id:"scholar",icon:"📚",name:"ZK Scholar",desc:"Correctly answer 12 ZK Proof questions",condition:s=>s.zkCorrect>=12},
  {id:"veteran",icon:"⭐",name:"Quest Veteran",desc:"Complete 5 quizzes total",condition:s=>s.quizzesCompleted>=5},
];

const LEVELS = [
  {name:"Beginner",min:0,max:499,color:"#00C9B1",bg:"linear-gradient(135deg,#00C9B1,#00E5C8)",icon:"🌱"},
  {name:"Privacy Ninja",min:500,max:1199,color:"#FF6B6B",bg:"linear-gradient(135deg,#FF6B6B,#FF9A9A)",icon:"🥷"},
  {name:"ZK Master",min:1200,max:Infinity,color:"#F5A623",bg:"linear-gradient(135deg,#F5A623,#FFD700)",icon:"🧠"},
];
const getLevel = xp => LEVELS.find(l=>xp>=l.min&&xp<=l.max)||LEVELS[0];

// ─── SOUND ────────────────────────────────────────────────────
const sfx = {
  correct:()=>{try{const c=new(window.AudioContext||window.webkitAudioContext)();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.setValueAtTime(440,c.currentTime);o.frequency.setValueAtTime(554,c.currentTime+0.08);o.frequency.setValueAtTime(659,c.currentTime+0.16);g.gain.setValueAtTime(0.2,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+0.5);o.start();o.stop(c.currentTime+0.5);}catch(e){}},
  wrong:()=>{try{const c=new(window.AudioContext||window.webkitAudioContext)();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.type="triangle";o.frequency.setValueAtTime(300,c.currentTime);o.frequency.setValueAtTime(220,c.currentTime+0.12);g.gain.setValueAtTime(0.15,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+0.4);o.start();o.stop(c.currentTime+0.4);}catch(e){}},
  streak:()=>{try{const c=new(window.AudioContext||window.webkitAudioContext)();[392,494,587,784].forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=f;g.gain.setValueAtTime(0.18,c.currentTime+i*0.07);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+i*0.07+0.2);o.start(c.currentTime+i*0.07);o.stop(c.currentTime+i*0.07+0.2);});}catch(e){}},
};

// ─── STORAGE ──────────────────────────────────────────────────
const SK = "mq_v3";
const load = ()=>{try{return JSON.parse(localStorage.getItem(SK))||{};}catch{return{}}};
const save = s=>{try{localStorage.setItem(SK,JSON.stringify(s));}catch{}};
const def = ()=>({xp:0,quizzesCompleted:0,perfectQuizzes:0,fastAnswers:0,riddlesSolved:0,maxMiniScore:0,maxStreak:0,zkCorrect:0,badges:[],leaderboard:[]});

// ─── SHARED COMPONENTS ────────────────────────────────────────
const Bg = ()=>(
  <div style={{position:"fixed",inset:0,zIndex:0,overflow:"hidden",pointerEvents:"none"}}>
    <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,#F5F0E8 0%,#EDE8DF 40%,#F0EBE3 70%,#F5F0E8 100%)",backgroundSize:"400% 400%",animation:"morphBg 12s ease infinite"}}/>
    {/* Decorative blobs */}
    <div style={{position:"absolute",top:"-10%",right:"-5%",width:"500px",height:"500px",borderRadius:"60% 40% 70% 30%/50% 60% 40% 70%",background:"linear-gradient(135deg,rgba(0,201,177,0.12),rgba(0,201,177,0.04))",animation:"blobMove 18s ease-in-out infinite"}}/>
    <div style={{position:"absolute",bottom:"-15%",left:"-8%",width:"600px",height:"600px",borderRadius:"40% 60% 30% 70%/60% 40% 70% 30%",background:"linear-gradient(135deg,rgba(255,107,107,0.08),rgba(245,166,35,0.06))",animation:"blobMove 24s ease-in-out infinite reverse"}}/>
    <div style={{position:"absolute",top:"40%",left:"30%",width:"300px",height:"300px",borderRadius:"70% 30% 50% 50%/30% 70% 50% 50%",background:"linear-gradient(135deg,rgba(0,201,177,0.06),transparent)",animation:"blobMove 15s ease-in-out infinite 3s"}}/>
    {/* Subtle dot grid */}
    <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(circle,rgba(26,26,46,0.06) 1px,transparent 1px)",backgroundSize:"28px 28px"}}/>
  </div>
);

const Card = ({children,style={},hover=false,glow=false,className=""})=>{
  const [h,setH]=useState(false);
  return(
    <div onMouseEnter={()=>hover&&setH(true)} onMouseLeave={()=>hover&&setH(false)}
      style={{background:glow?"linear-gradient(135deg,rgba(0,201,177,0.08),rgba(0,201,177,0.03))":"rgba(255,252,248,0.85)",backdropFilter:"blur(20px)",borderRadius:"var(--r)",border:`1px solid ${glow?"rgba(0,201,177,0.3)":"var(--border)"}`,boxShadow:h&&hover?"0 20px 60px rgba(26,26,46,0.15),0 4px 16px rgba(26,26,46,0.08)":"var(--shadow)",transition:"all 0.3s cubic-bezier(0.4,0,0.2,1)",transform:h&&hover?"translateY(-2px)":"translateY(0)",...style}}>
      {children}
    </div>
  );
};

const Btn = ({children,onClick,variant="primary",size="md",style={},disabled=false})=>{
  const [h,setH]=useState(false);
  const V={
    primary:{bg:"linear-gradient(135deg,#00C9B1,#00A896)",col:"white",shadow:"0 4px 20px rgba(0,201,177,0.35)",hbg:"linear-gradient(135deg,#00B5A0,#009080)"},
    coral:{bg:"linear-gradient(135deg,#FF6B6B,#E85555)",col:"white",shadow:"0 4px 20px rgba(255,107,107,0.35)",hbg:"linear-gradient(135deg,#FF5555,#D44040)"},
    gold:{bg:"linear-gradient(135deg,#F5A623,#E8940F)",col:"white",shadow:"0 4px 20px rgba(245,166,35,0.35)",hbg:"linear-gradient(135deg,#E89520,#D48010)"},
    ghost:{bg:"rgba(255,252,248,0.8)",col:"var(--ink2)",shadow:"var(--shadow)",hbg:"rgba(255,252,248,1)",border:"1px solid var(--border)"},
    outline:{bg:"transparent",col:"var(--teal)",shadow:"none",hbg:"rgba(0,201,177,0.08)",border:"2px solid var(--teal)"},
  };
  const v=V[variant]||V.primary;
  const S={sm:"8px 18px",md:"13px 28px",lg:"16px 44px"};
  const F={sm:"13px",md:"14px",lg:"16px"};
  return(
    <button onClick={disabled?undefined:onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} disabled={disabled}
      style={{background:h?v.hbg:v.bg,color:v.col,border:v.border||"none",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:F[size],letterSpacing:"0.3px",padding:S[size],borderRadius:"50px",cursor:disabled?"not-allowed":"pointer",transition:"all 0.25s cubic-bezier(0.4,0,0.2,1)",boxShadow:h&&!disabled?v.shadow:"none",opacity:disabled?0.45:1,transform:h&&!disabled?"translateY(-1px)":"translateY(0)",whiteSpace:"nowrap",...style}}>
      {children}
    </button>
  );
};

const XPBar=({xp})=>{
  const lv=getLevel(xp);
  const nx=LEVELS[LEVELS.indexOf(lv)+1];
  const pct=nx?((xp-lv.min)/(nx.min-lv.min))*100:100;
  return(
    <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
      <span style={{fontSize:"18px"}}>{lv.icon}</span>
      <div style={{flex:1,minWidth:"80px"}}>
        <div style={{fontSize:"10px",fontWeight:700,letterSpacing:"1px",color:"var(--muted)",marginBottom:"4px",textTransform:"uppercase"}}>{lv.name}</div>
        <div style={{height:"6px",background:"rgba(26,26,46,0.08)",borderRadius:"10px",overflow:"hidden"}}>
          <div style={{height:"100%",width:`${pct}%`,background:lv.bg,borderRadius:"10px",transition:"width 1s cubic-bezier(0.4,0,0.2,1)",boxShadow:`0 0 10px ${lv.color}66`}}/>
        </div>
      </div>
      <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"11px",fontWeight:700,color:lv.color,background:`${lv.color}15`,padding:"3px 10px",borderRadius:"20px"}}>{xp}xp</span>
    </div>
  );
};

// Badge display
const Badge=({achievement,earned=false,animate=false})=>(
  <div title={achievement.desc} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",opacity:earned?1:0.3,filter:earned?"none":"grayscale(1)",animation:animate?"badgePop 0.6s cubic-bezier(0.34,1.56,0.64,1)":"none",cursor:"help"}}>
    <div style={{width:"52px",height:"52px",borderRadius:"14px",background:earned?"rgba(0,201,177,0.12)":"rgba(26,26,46,0.06)",border:earned?"2px solid rgba(0,201,177,0.3)":"2px solid rgba(26,26,46,0.08)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"26px",boxShadow:earned?"var(--shadow-teal)":"none",transition:"all 0.3s"}}>
      {achievement.icon}
    </div>
    <span style={{fontSize:"10px",fontWeight:600,color:earned?"var(--ink2)":"var(--muted)",textAlign:"center",letterSpacing:"0.3px",maxWidth:"64px",lineHeight:1.2}}>{achievement.name}</span>
  </div>
);

// Difficulty pill
const Pill=({text,color="teal"})=>{
  const c={teal:{bg:"rgba(0,201,177,0.1)",tx:"var(--teal2)"},coral:{bg:"rgba(255,107,107,0.1)",tx:"var(--coral2)"},gold:{bg:"rgba(245,166,35,0.12)",tx:"#C47D0E"}};
  const s=c[color]||c.teal;
  return <span style={{display:"inline-block",fontSize:"10px",fontWeight:700,letterSpacing:"1px",textTransform:"uppercase",padding:"3px 10px",borderRadius:"20px",background:s.bg,color:s.tx}}>{text}</span>;
};

// ─── LANDING PAGE ─────────────────────────────────────────────
function Landing({stats,onStart,onMiniGame,onRiddles,onLeaderboard}){
  const lv=getLevel(stats.xp||0);
  const earnedBadges=ACHIEVEMENTS.filter(a=>(stats.badges||[]).includes(a.id));
  return(
    <div style={{minHeight:"100vh",position:"relative",zIndex:1}}>
      <style>{G}</style>
      <Bg/>
      {/* Top nav */}
      <nav style={{position:"sticky",top:0,zIndex:100,background:"rgba(245,240,232,0.85)",backdropFilter:"blur(24px)",borderBottom:"1px solid var(--border2)",padding:"14px 32px",display:"flex",alignItems:"center",gap:"20px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
          <div style={{width:"32px",height:"32px",borderRadius:"10px",background:"linear-gradient(135deg,#00C9B1,#00A896)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"16px",boxShadow:"var(--shadow-teal)"}}>🔐</div>
          <span style={{fontFamily:"'DM Serif Display',serif",fontSize:"18px",fontWeight:400,letterSpacing:"0.5px",color:"var(--ink)"}}>Miden Quest</span>
        </div>
        <div style={{flex:1,maxWidth:"260px"}}><XPBar xp={stats.xp||0}/></div>
        <div style={{marginLeft:"auto",display:"flex",gap:"8px",alignItems:"center"}}>
          <span style={{fontSize:"12px",color:"var(--muted)",fontWeight:500}}>🏅 {(stats.badges||[]).length}/{ACHIEVEMENTS.length}</span>
          <Btn onClick={onLeaderboard} variant="ghost" size="sm">Leaderboard</Btn>
        </div>
      </nav>

      <div style={{maxWidth:"1100px",margin:"0 auto",padding:"60px 32px 80px"}}>
        {/* Hero */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 420px",gap:"60px",alignItems:"center",marginBottom:"80px"}}>
          <div style={{animation:"fadeUp 0.7s ease both"}}>
            <div style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"rgba(0,201,177,0.1)",border:"1px solid rgba(0,201,177,0.25)",borderRadius:"30px",padding:"6px 16px",marginBottom:"24px"}}>
              <span style={{width:"8px",height:"8px",borderRadius:"50%",background:"var(--teal)",boxShadow:"0 0 0 3px rgba(0,201,177,0.2)",display:"inline-block",animation:"pulseRing 2s ease infinite"}}/>
              <span style={{fontSize:"12px",fontWeight:600,color:"var(--teal2)",letterSpacing:"0.5px"}}>ZK Education Platform</span>
            </div>
            <h1 style={{fontFamily:"'DM Serif Display',serif",fontSize:"clamp(40px,5vw,64px)",lineHeight:1.05,color:"var(--ink)",marginBottom:"20px",fontWeight:400}}>
              Learn Privacy<br/>
              <span style={{background:"linear-gradient(135deg,#00C9B1,#00A896)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",fontStyle:"italic"}}>the Fun Way</span>
            </h1>
            <p style={{fontSize:"17px",lineHeight:1.75,color:"var(--ink3)",marginBottom:"36px",maxWidth:"480px"}}>
              Master <strong style={{color:"var(--ink)"}}>Zero-Knowledge Proofs</strong>, Edge Execution, and Miden's privacy architecture — through advanced quizzes, cryptographic riddles, and rapid-fire challenges.
            </p>
            <div style={{display:"flex",gap:"14px",flexWrap:"wrap"}}>
              <Btn onClick={onStart} variant="primary" size="lg">▶ Start Quiz</Btn>
              <Btn onClick={onMiniGame} variant="coral" size="lg">⚡ Rapid Fire</Btn>
              <Btn onClick={onRiddles} variant="ghost" size="lg">🔮 Riddles</Btn>
            </div>
          </div>

          {/* Stats card */}
          <div style={{animation:"fadeUp 0.7s 0.15s ease both",opacity:0,animationFillMode:"forwards"}}>
            <Card glow style={{padding:"32px"}}>
              <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"20px",color:"var(--ink)",marginBottom:"24px"}}>Your Progress</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px",marginBottom:"24px"}}>
                {[[stats.xp||0,"Total XP","var(--teal)"],[stats.quizzesCompleted||0,"Quizzes","var(--coral)"],[stats.maxMiniScore||0,"Best Score","var(--gold)"],[(stats.badges||[]).length,"Badges","var(--ink2)"]].map(([v,l,c])=>(
                  <div key={l} style={{background:"rgba(26,26,46,0.03)",borderRadius:"12px",padding:"16px",border:"1px solid var(--border2)"}}>
                    <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"28px",color:c,marginBottom:"4px"}}>{v}</div>
                    <div style={{fontSize:"11px",fontWeight:600,letterSpacing:"1px",color:"var(--muted)",textTransform:"uppercase"}}>{l}</div>
                  </div>
                ))}
              </div>
              <div style={{marginBottom:"20px"}}><XPBar xp={stats.xp||0}/></div>
              {earnedBadges.length>0&&(
                <div>
                  <div style={{fontSize:"11px",fontWeight:700,letterSpacing:"1px",color:"var(--muted)",textTransform:"uppercase",marginBottom:"12px"}}>Recent Badges</div>
                  <div style={{display:"flex",gap:"8px",flexWrap:"wrap"}}>
                    {earnedBadges.slice(-5).map(a=><Badge key={a.id} achievement={a} earned/>)}
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* Mode cards */}
        <div style={{animation:"fadeUp 0.7s 0.3s ease both",opacity:0,animationFillMode:"forwards"}}>
          <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"28px",color:"var(--ink)",marginBottom:"8px"}}>Choose Your Challenge</div>
          <p style={{color:"var(--muted)",fontSize:"15px",marginBottom:"32px"}}>Three ways to master ZK cryptography and Miden's architecture.</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"20px"}}>
            {[
              {icon:"🧩",title:"Advanced Quiz",sub:"24 expert questions",desc:"Deep-dive into ZK Proofs, Miden VM, STARK cryptography, and privacy architecture. Timer pressure. Explanations after each answer.",btn:"Start Quiz",act:onStart,v:"primary",pill:"Core + Advanced"},
              {icon:"🔮",title:"Riddle Vault",sub:"11 cryptographic riddles",desc:"Poetic blockchain riddles covering ZK witnesses, nullifiers, recursive proofs, and Miden's unique architecture. +30 XP each.",btn:"Enter Vault",act:onRiddles,v:"outline",pill:"Puzzle Mode"},
              {icon:"⚡",title:"Rapid Fire",sub:"60-second blitz",desc:"Maximum streak multipliers. Sound effects. Particle bursts. How many can you answer before time runs out?",btn:"Play Now",act:onMiniGame,v:"coral",pill:"Speed Mode"},
            ].map(m=>(
              <Card key={m.title} hover style={{padding:"28px",cursor:"pointer"}} onClick={m.act}>
                <div style={{fontSize:"36px",marginBottom:"16px"}}>{m.icon}</div>
                <div style={{marginBottom:"8px"}}><Pill text={m.pill} color={m.v==="coral"?"coral":m.v==="outline"?"gold":"teal"}/></div>
                <h3 style={{fontFamily:"'DM Serif Display',serif",fontSize:"22px",color:"var(--ink)",marginBottom:"4px",fontWeight:400}}>{m.title}</h3>
                <div style={{fontSize:"12px",fontWeight:600,color:"var(--teal2)",marginBottom:"12px"}}>{m.sub}</div>
                <p style={{fontSize:"14px",color:"var(--ink3)",lineHeight:1.7,marginBottom:"20px"}}>{m.desc}</p>
                <Btn onClick={m.act} variant={m.v} size="sm">{m.btn}</Btn>
              </Card>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <p style={{textAlign:"center",fontSize:"12px",color:"var(--muted2)",marginTop:"48px",borderTop:"1px solid var(--border2)",paddingTop:"24px"}}>
          ⚠️ This is an independent educational project — not affiliated with Miden, Polygon, or any related entities.
        </p>
      </div>
    </div>
  );
}

// ─── QUIZ ─────────────────────────────────────────────────────
function Quiz({onDone,stats,setStats}){
  const QT=22;
  const [qs]=useState(()=>[...QUESTIONS].sort(()=>Math.random()-0.5));
  const [idx,setIdx]=useState(0);
  const [sel,setSel]=useState(null);
  const [revealed,setRevealed]=useState(false);
  const [score,setScore]=useState(0);
  const [tl,setTl]=useState(QT);
  const [results,setResults]=useState([]);
  const [shake,setShake]=useState(false);
  const [floatMsg,setFloatMsg]=useState(null);
  const [confetti,setConfetti]=useState([]);
  const tmr=useRef(null);
  const t0=useRef(Date.now());
  const done=idx>=qs.length;
  const cur=qs[idx];

  useEffect(()=>{
    if(done||revealed)return;
    t0.current=Date.now(); setTl(QT);
    tmr.current=setInterval(()=>setTl(t=>{if(t<=1){clearInterval(tmr.current);pick(-1,true);return 0;}return t-1;}),1000);
    return()=>clearInterval(tmr.current);
  },[idx,done]);

  const pick=useCallback((opt,timeout=false)=>{
    if(revealed)return;
    clearInterval(tmr.current);
    setSel(opt); setRevealed(true);
    const elapsed=(Date.now()-t0.current)/1000;
    const ok=opt===cur.a;
    const fast=ok&&elapsed<4;
    let pts=0;
    if(ok){
      pts=fast?175:100;
      sfx.correct();
      setFloatMsg(`+${pts}`);
      setTimeout(()=>setFloatMsg(null),1200);
      if(fast){
        setConfetti(Array.from({length:12},(_,i)=>({id:i,x:Math.random()*100,color:["#00C9B1","#FF6B6B","#F5A623","#00A896"][i%4],delay:i*0.05})));
        setTimeout(()=>setConfetti([]),1400);
      }
    } else if(!timeout){
      setShake(true); setTimeout(()=>setShake(false),500); sfx.wrong();
    }
    setScore(s=>s+pts);
    setResults(r=>[...r,{ok,fast,topic:cur.topic}]);
  },[revealed,cur]);

  const next=()=>{setSel(null);setRevealed(false);setIdx(i=>i+1);};

  // Commit stats on done
  useEffect(()=>{
    if(!done||results.length===0)return;
    const okCount=results.filter(r=>r.ok).length;
    const fast=results.filter(r=>r.fast).length;
    const zkC=results.filter(r=>r.ok&&r.topic==="ZK Proofs").length;
    const perfect=okCount===qs.length;
    const xpG=score+(perfect?150:0);
    const ns={...stats,xp:(stats.xp||0)+xpG,quizzesCompleted:(stats.quizzesCompleted||0)+1,perfectQuizzes:(stats.perfectQuizzes||0)+(perfect?1:0),fastAnswers:(stats.fastAnswers||0)+fast,zkCorrect:(stats.zkCorrect||0)+zkC};
    const nb=[...(ns.badges||[])]; ACHIEVEMENTS.forEach(a=>{if(!nb.includes(a.id)&&a.condition(ns))nb.push(a.id);}); ns.badges=nb;
    const entry={name:"You",score,xp:xpG,date:new Date().toLocaleDateString()};
    ns.leaderboard=[...(stats.leaderboard||[]),entry].sort((a,b)=>b.score-a.score).slice(0,10);
    setStats(ns); save(ns);
  },[done]);

  if(done&&results.length>0){
    const okC=results.filter(r=>r.ok).length;
    const pct=Math.round((okC/qs.length)*100);
    const newB=ACHIEVEMENTS.filter(a=>!(stats.badges||[]).includes(a.id)&&a.condition({...stats,quizzesCompleted:(stats.quizzesCompleted||0)+1,fastAnswers:(stats.fastAnswers||0)+results.filter(r=>r.fast).length,zkCorrect:(stats.zkCorrect||0)+results.filter(r=>r.ok&&r.topic==="ZK Proofs").length}));
    return(
      <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"40px 24px",position:"relative",zIndex:1}}>
        <Bg/>
        <div style={{maxWidth:"620px",width:"100%",animation:"popIn 0.5s cubic-bezier(0.34,1.56,0.64,1)"}}>
          <div style={{textAlign:"center",marginBottom:"32px"}}>
            <div style={{fontSize:"72px",marginBottom:"12px"}}>{pct>=90?"🏆":pct>=70?"⭐":pct>=50?"💪":"🎯"}</div>
            <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:"36px",color:"var(--ink)",marginBottom:"6px",fontWeight:400}}>Quiz Complete!</h2>
            <p style={{color:"var(--muted)",fontSize:"15px"}}>You earned {score+(pct===100?150:0)} XP</p>
          </div>
          <Card style={{padding:"36px",marginBottom:"24px"}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"24px",marginBottom:"28px"}}>
              {[["Score",score,"var(--teal)"],["Correct",`${okC}/${qs.length}`,"var(--coral)"],["Accuracy",`${pct}%`,"var(--gold)"]].map(([l,v,c])=>(
                <div key={l} style={{textAlign:"center"}}>
                  <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"clamp(24px,4vw,32px)",color:c}}>{v}</div>
                  <div style={{fontSize:"11px",fontWeight:700,letterSpacing:"1px",color:"var(--muted)",textTransform:"uppercase",marginTop:"6px"}}>{l}</div>
                </div>
              ))}
            </div>
            {/* Progress bar */}
            <div style={{height:"8px",background:"rgba(26,26,46,0.08)",borderRadius:"8px",overflow:"hidden",marginBottom:"24px"}}>
              <div style={{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#00C9B1,#00A896)",borderRadius:"8px",transition:"width 1.2s cubic-bezier(0.4,0,0.2,1)"}}/>
            </div>
            {newB.length>0&&(
              <div style={{borderTop:"1px solid var(--border2)",paddingTop:"24px"}}>
                <div style={{fontSize:"11px",fontWeight:700,letterSpacing:"1px",color:"var(--gold)",textTransform:"uppercase",marginBottom:"16px"}}>🎉 New Achievements Unlocked!</div>
                <div style={{display:"flex",gap:"16px",flexWrap:"wrap"}}>{newB.map(a=><Badge key={a.id} achievement={a} earned animate/>)}</div>
              </div>
            )}
          </Card>
          <div style={{display:"flex",gap:"12px",justifyContent:"center",flexWrap:"wrap"}}>
            <Btn onClick={()=>window.open(`https://twitter.com/intent/tweet?text=I scored ${score} on Miden Quest! 🧠🔐 Master ZK Proofs at miden.xyz %23Miden %23ZeroKnowledge %23Web3`,'_blank')} variant="ghost" size="sm">🐦 Share on X</Btn>
            <Btn onClick={onDone} variant="primary">← Back to Home</Btn>
          </div>
        </div>
      </div>
    );
  }

  const prog=(idx/qs.length)*100;
  const tc=tl>12?"var(--teal)":tl>6?"var(--gold)":"var(--coral)";
  const diffColor={Core:"teal",Advanced:"coral"}[cur?.difficulty]||"teal";

  return(
    <div style={{minHeight:"100vh",position:"relative",zIndex:1}}>
      <Bg/>
      {/* Confetti */}
      <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:200}}>
        {confetti.map(c=>(
          <div key={c.id} style={{position:"absolute",top:"20%",left:`${c.x}%`,width:"10px",height:"10px",borderRadius:"2px",background:c.color,animation:`confettiDrop 1.2s ${c.delay}s ease forwards`}}/>
        ))}
        {floatMsg&&<div style={{position:"fixed",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontFamily:"'DM Serif Display',serif",fontSize:"52px",color:"var(--teal)",fontWeight:400,animation:"scoreFloat 1.2s ease forwards",pointerEvents:"none",textShadow:"0 4px 20px rgba(0,201,177,0.4)"}}>{floatMsg}</div>}
      </div>

      {/* Progress header */}
      <div style={{background:"rgba(245,240,232,0.9)",backdropFilter:"blur(20px)",borderBottom:"1px solid var(--border2)",padding:"16px 32px",position:"sticky",top:0,zIndex:50}}>
        <div style={{maxWidth:"760px",margin:"0 auto",display:"flex",alignItems:"center",gap:"20px"}}>
          <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"12px",fontWeight:700,color:"var(--muted)",whiteSpace:"nowrap"}}>{idx+1} / {qs.length}</span>
          <div style={{flex:1,height:"6px",background:"rgba(26,26,46,0.08)",borderRadius:"6px",overflow:"hidden"}}>
            <div style={{height:"100%",width:`${prog}%`,background:"linear-gradient(90deg,#00C9B1,#FF6B6B)",borderRadius:"6px",transition:"width 0.5s ease"}}/>
          </div>
          <span style={{fontFamily:"'DM Serif Display',serif",fontSize:"18px",color:"var(--teal)",whiteSpace:"nowrap"}}>{score} pts</span>
          <Btn onClick={onDone} variant="ghost" size="sm">✕ Exit</Btn>
        </div>
      </div>

      <div style={{maxWidth:"760px",margin:"0 auto",padding:"40px 24px 60px"}}>
        {/* Timer + meta */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"28px"}}>
          <div style={{display:"flex",gap:"8px",alignItems:"center"}}>
            <Pill text={cur.topic} color={cur.topic==="ZK Proofs"?"teal":cur.topic==="Edge Execution"?"gold":"coral"}/>
            <Pill text={cur.difficulty} color={diffColor}/>
          </div>
          {/* Circular timer */}
          <div style={{position:"relative",width:"60px",height:"60px",animation:tl<=5?"timerPulse 1s ease infinite":"none",borderRadius:"50%"}}>
            <svg width="60" height="60" viewBox="0 0 60 60" style={{transform:"rotate(-90deg)"}}>
              <circle cx="30" cy="30" r="24" fill="none" stroke="rgba(26,26,46,0.08)" strokeWidth="4"/>
              <circle cx="30" cy="30" r="24" fill="none" stroke={tc} strokeWidth="4" strokeLinecap="round"
                strokeDasharray="150.8" strokeDashoffset={150.8*(1-tl/QT)}
                style={{transition:"stroke-dashoffset 1s linear,stroke 0.3s",filter:`drop-shadow(0 0 4px ${tc})`}}/>
            </svg>
            <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'JetBrains Mono',monospace",fontSize:"16px",fontWeight:700,color:tc}}>{tl}</div>
          </div>
        </div>

        {/* Question */}
        <Card glow={revealed&&sel===cur.a} style={{padding:"32px 36px",marginBottom:"20px",animation:shake?"shake 0.4s ease":"none"}}>
          <p style={{fontFamily:"'DM Serif Display',serif",fontSize:"clamp(18px,2.5vw,24px)",lineHeight:1.55,color:"var(--ink)",fontWeight:400}}>{cur.q}</p>
        </Card>

        {/* Options */}
        <div style={{display:"flex",flexDirection:"column",gap:"10px",marginBottom:"24px"}}>
          {cur.opts.map((opt,i)=>{
            let bg="rgba(255,252,248,0.85)",bc="var(--border)",tc2="var(--ink2)",shadow="var(--shadow)";
            if(revealed){
              if(i===cur.a){bg="rgba(0,201,177,0.1)";bc="rgba(0,201,177,0.5)";tc2="var(--teal2)";shadow="var(--shadow-teal)";}
              else if(i===sel&&sel!==cur.a){bg="rgba(255,107,107,0.1)";bc="rgba(255,107,107,0.5)";tc2="var(--coral2)";shadow="var(--shadow-coral)";}
              else{tc2="var(--muted)";shadow="none";}
            }
            return(
              <div key={i} onClick={()=>!revealed&&pick(i)}
                style={{background:bg,border:`1.5px solid ${bc}`,borderRadius:"var(--r-sm)",padding:"16px 20px",cursor:revealed?"default":"pointer",color:tc2,boxShadow:shadow,transition:"all 0.25s cubic-bezier(0.4,0,0.2,1)",display:"flex",alignItems:"center",gap:"16px"}}
                onMouseEnter={e=>{if(!revealed){e.currentTarget.style.borderColor="rgba(0,201,177,0.4)";e.currentTarget.style.transform="translateX(4px)";e.currentTarget.style.background="rgba(0,201,177,0.05)";}}}
                onMouseLeave={e=>{if(!revealed){e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.transform="translateX(0)";e.currentTarget.style.background="rgba(255,252,248,0.85)";}}}
              >
                <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"11px",fontWeight:700,color:revealed?(i===cur.a?"var(--teal2)":i===sel&&sel!==cur.a?"var(--coral2)":"var(--muted2)"):"var(--muted2)",minWidth:"22px",background:revealed&&i===cur.a?"rgba(0,201,177,0.12)":revealed&&i===sel&&sel!==cur.a?"rgba(255,107,107,0.12)":"rgba(26,26,46,0.05)",padding:"2px 8px",borderRadius:"6px",textAlign:"center"}}>{String.fromCharCode(65+i)}</span>
                <span style={{flex:1,fontSize:"15px",fontWeight:500,lineHeight:1.5}}>{opt}</span>
                {revealed&&i===cur.a&&<span style={{fontSize:"18px",animation:"popIn 0.3s ease"}}>✓</span>}
                {revealed&&i===sel&&sel!==cur.a&&<span style={{fontSize:"18px"}}>✗</span>}
              </div>
            );
          })}
        </div>

        {/* Explanation */}
        {revealed&&(
          <Card style={{padding:"20px 24px",marginBottom:"24px",animation:"slideRight 0.35s ease",borderLeft:`4px solid ${sel===cur.a?"var(--teal)":"var(--coral)"}`}}>
            <div style={{fontSize:"11px",fontWeight:700,letterSpacing:"1px",color:"var(--muted)",textTransform:"uppercase",marginBottom:"8px"}}>💡 Explanation</div>
            <p style={{color:"var(--ink3)",fontSize:"14px",lineHeight:1.8}}>{cur.exp}</p>
          </Card>
        )}

        {revealed&&(
          <div style={{textAlign:"right"}}>
            <Btn onClick={next} variant="primary" size="md">{idx+1<qs.length?"Next Question →":"See My Results"}</Btn>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── RIDDLES ──────────────────────────────────────────────────
function Riddles({onDone,stats,setStats}){
  const [revealed,setRevealed]=useState({});
  const solved=Object.keys(revealed).length;

  const reveal=id=>{
    if(revealed[id])return;
    const nr={...revealed,[id]:true};
    setRevealed(nr);
    const ns={...stats,riddlesSolved:Object.keys(nr).length,xp:(stats.xp||0)+30};
    const nb=[...(ns.badges||[])]; ACHIEVEMENTS.forEach(a=>{if(!nb.includes(a.id)&&a.condition(ns))nb.push(a.id);}); ns.badges=nb;
    setStats(ns); save(ns); sfx.correct();
  };

  return(
    <div style={{minHeight:"100vh",position:"relative",zIndex:1}}>
      <Bg/>
      <div style={{background:"rgba(245,240,232,0.9)",backdropFilter:"blur(20px)",borderBottom:"1px solid var(--border2)",padding:"16px 32px",position:"sticky",top:0,zIndex:50}}>
        <div style={{maxWidth:"800px",margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:"24px",color:"var(--ink)",fontWeight:400}}>🔮 Riddle Vault</h2>
            <p style={{fontSize:"12px",color:"var(--muted)",marginTop:"2px"}}>Cryptographic riddles · +30 XP each</p>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:"16px"}}>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"14px",fontWeight:700,color:"var(--teal)"}}>
              {solved}/{RIDDLES.length} solved
            </div>
            <Btn onClick={onDone} variant="ghost" size="sm">✕ Exit</Btn>
          </div>
        </div>
      </div>

      <div style={{maxWidth:"800px",margin:"0 auto",padding:"40px 24px 60px"}}>
        {/* Progress */}
        <div style={{height:"6px",background:"rgba(26,26,46,0.08)",borderRadius:"6px",overflow:"hidden",marginBottom:"40px"}}>
          <div style={{height:"100%",width:`${(solved/RIDDLES.length)*100}%`,background:"linear-gradient(90deg,#00C9B1,#F5A623)",borderRadius:"6px",transition:"width 0.8s cubic-bezier(0.4,0,0.2,1)"}}/>
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:"16px"}}>
          {RIDDLES.map((r,i)=>(
            <Card key={r.id} style={{padding:"28px 32px",borderLeft:`4px solid ${revealed[r.id]?"var(--teal)":"rgba(26,26,46,0.1)"}`,animation:`fadeUp 0.5s ${i*0.04}s ease both`,opacity:0,animationFillMode:"forwards",transition:"border-left-color 0.4s"}}>
              <div style={{display:"flex",gap:"20px",alignItems:"flex-start"}}>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"11px",fontWeight:700,color:"var(--muted2)",paddingTop:"4px",minWidth:"24px"}}>{String(r.id).padStart(2,"0")}</div>
                <div style={{flex:1}}>
                  <pre style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"13px",color:"var(--ink2)",whiteSpace:"pre-wrap",lineHeight:2,marginBottom:"20px",letterSpacing:"0.3px"}}>{r.riddle}</pre>
                  {!revealed[r.id]?(
                    <Btn onClick={()=>reveal(r.id)} variant="outline" size="sm">🔓 Reveal Answer</Btn>
                  ):(
                    <div style={{animation:"slideRight 0.4s ease"}}>
                      <div style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"rgba(0,201,177,0.1)",border:"1.5px solid rgba(0,201,177,0.3)",borderRadius:"10px",padding:"10px 18px",marginBottom:"12px"}}>
                        <span style={{color:"var(--teal2)",fontSize:"16px"}}>✓</span>
                        <span style={{fontFamily:"'DM Serif Display',serif",fontSize:"18px",color:"var(--ink)",fontWeight:400}}>{r.answer}</span>
                      </div>
                      <p style={{fontSize:"13px",color:"var(--ink3)",lineHeight:1.8}}>{r.exp}</p>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div style={{textAlign:"center",marginTop:"40px"}}>
          <Btn onClick={onDone} variant="primary">← Back to Home</Btn>
          <p style={{fontSize:"11px",color:"var(--muted2)",marginTop:"20px"}}>⚠️ Independent educational project — not affiliated with Miden or Polygon.</p>
        </div>
      </div>
    </div>
  );
}

// ─── MINI GAME ────────────────────────────────────────────────
function MiniGame({onDone,stats,setStats}){
  const [phase,setPhase]=useState("ready");
  const [qs]=useState(()=>[...QUESTIONS,...QUESTIONS,...QUESTIONS].sort(()=>Math.random()-0.5));
  const [idx,setIdx]=useState(0);
  const [score,setScore]=useState(0);
  const [streak,setStreak]=useState(0);
  const [maxStr,setMaxStr]=useState(0);
  const [tl,setTl]=useState(60);
  const [feedback,setFeedback]=useState(null);
  const [busy,setBusy]=useState(false);
  const [particles,setParticles]=useState([]);
  const [sfxFlash,setSfxFlash]=useState(false);
  const tmr=useRef(null);
  const fbr=useRef(null);
  const cur=qs[idx%qs.length];

  useEffect(()=>{
    if(phase!=="playing")return;
    tmr.current=setInterval(()=>setTl(t=>{if(t<=1){clearInterval(tmr.current);setPhase("done");return 0;}return t-1;}),1000);
    return()=>clearInterval(tmr.current);
  },[phase]);

  const pick=optIdx=>{
    if(busy)return;
    setBusy(true);
    const ok=optIdx===cur.a;
    const ns=ok?streak+1:0;
    const mult=Math.min(ns,6);
    const pts=ok?100*(mult||1):0;
    if(ok){
      if(ns>=3){sfx.streak();setSfxFlash(true);setTimeout(()=>setSfxFlash(false),500);}
      else sfx.correct();
      setStreak(ns); setMaxStr(m=>Math.max(m,ns));
      setFeedback({text:`+${pts}`,sub:mult>1?`${mult}× STREAK!`:null,ok:true});
    } else {
      sfx.wrong(); setStreak(0);
      setFeedback({text:"✗",sub:"Keep going!",ok:false});
    }
    setScore(s=>s+pts);
    // Particles
    const ps=Array.from({length:8},(_,i)=>({id:Date.now()+i,tx:`${(Math.random()-0.5)*120}px`,ty:`${-60-Math.random()*60}px`,color:ok?"#00C9B1":"#FF6B6B",delay:i*0.04}));
    setParticles(ps); setTimeout(()=>setParticles([]),1000);
    clearTimeout(fbr.current);
    fbr.current=setTimeout(()=>{setFeedback(null);setBusy(false);setIdx(i=>i+1);},600);
  };

  useEffect(()=>{
    if(phase!=="done")return;
    const ns={...stats,xp:(stats.xp||0)+Math.floor(score/5),maxMiniScore:Math.max(stats.maxMiniScore||0,score),maxStreak:Math.max(stats.maxStreak||0,maxStr)};
    const nb=[...(ns.badges||[])]; ACHIEVEMENTS.forEach(a=>{if(!nb.includes(a.id)&&a.condition(ns))nb.push(a.id);}); ns.badges=nb;
    setStats(ns); save(ns);
  },[phase]);

  if(phase==="ready") return(
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"40px 24px",position:"relative",zIndex:1}}>
      <Bg/>
      <div style={{maxWidth:"520px",width:"100%",textAlign:"center",animation:"popIn 0.5s cubic-bezier(0.34,1.56,0.64,1)"}}>
        <div style={{fontSize:"80px",marginBottom:"24px",animation:"floatY 3s ease-in-out infinite"}}>⚡</div>
        <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:"40px",color:"var(--ink)",marginBottom:"8px",fontWeight:400}}>Rapid Fire</h2>
        <p style={{color:"var(--muted)",fontSize:"16px",marginBottom:"36px"}}>60 seconds. Maximum points. Beat your streak.</p>
        <Card style={{padding:"32px",marginBottom:"32px"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px"}}>
            {[["100 pts","Per correct answer","var(--teal)"],["2×–6×","Streak multiplier","var(--coral)"],["60s","Total time","var(--gold)"],["∞","Questions","var(--ink2)"]].map(([v,l,c])=>(
              <div key={l} style={{background:"rgba(26,26,46,0.03)",borderRadius:"12px",padding:"18px",border:"1px solid var(--border2)"}}>
                <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"28px",color:c,marginBottom:"4px"}}>{v}</div>
                <div style={{fontSize:"11px",fontWeight:600,letterSpacing:"1px",color:"var(--muted)",textTransform:"uppercase"}}>{l}</div>
              </div>
            ))}
          </div>
        </Card>
        <Btn onClick={()=>setPhase("playing")} variant="coral" size="lg">Start ⚡</Btn>
        <div style={{marginTop:"16px"}}><Btn onClick={onDone} variant="ghost" size="sm">← Back</Btn></div>
      </div>
    </div>
  );

  if(phase==="done") return(
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"40px 24px",position:"relative",zIndex:1}}>
      <Bg/>
      <div style={{maxWidth:"520px",width:"100%",textAlign:"center",animation:"popIn 0.5s cubic-bezier(0.34,1.56,0.64,1)"}}>
        <div style={{fontSize:"72px",marginBottom:"16px"}}>🏁</div>
        <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:"40px",color:"var(--ink)",marginBottom:"8px",fontWeight:400}}>Time's Up!</h2>
        <p style={{color:"var(--muted)",marginBottom:"32px"}}>You earned {Math.floor(score/5)} XP</p>
        <Card style={{padding:"32px",marginBottom:"24px"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px"}}>
            {[["Final Score",score,"var(--teal)"],["Best Streak",`${maxStr}×`,"var(--coral)"]].map(([l,v,c])=>(
              <div key={l} style={{textAlign:"center"}}>
                <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"36px",color:c}}>{v}</div>
                <div style={{fontSize:"11px",fontWeight:700,letterSpacing:"1px",color:"var(--muted)",textTransform:"uppercase",marginTop:"6px"}}>{l}</div>
              </div>
            ))}
          </div>
        </Card>
        <div style={{display:"flex",gap:"12px",justifyContent:"center",flexWrap:"wrap"}}>
          <Btn onClick={()=>window.open(`https://twitter.com/intent/tweet?text=I scored ${score} pts in Miden Quest Rapid Fire! ⚡🧠 Learn ZK Proofs at miden.xyz %23Miden %23ZeroKnowledge`,'_blank')} variant="ghost" size="sm">🐦 Share on X</Btn>
          <Btn onClick={()=>{setPhase("ready");setScore(0);setStreak(0);setMaxStr(0);setTl(60);setIdx(0);}} variant="coral">Play Again</Btn>
          <Btn onClick={onDone} variant="primary">← Home</Btn>
        </div>
      </div>
    </div>
  );

  const mult=Math.min(streak+1,6);
  const tc2=tl>20?"#00C9B1":tl>10?"#F5A623":"#FF6B6B";

  return(
    <div style={{minHeight:"100vh",position:"relative",zIndex:1}}>
      <Bg/>
      {/* Particles */}
      <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:200}}>
        {particles.map(p=>(
          <div key={p.id} style={{position:"absolute",left:"50%",top:"50%",width:"10px",height:"10px",borderRadius:"50%",background:p.color,"--tx":p.tx,"--ty":p.ty,animation:`particleBurst 0.9s ${p.delay}s ease forwards`}}/>
        ))}
        {feedback&&(
          <div style={{position:"fixed",top:"20%",left:"50%",transform:"translateX(-50%)",textAlign:"center",pointerEvents:"none",animation:"fadeUp 0.3s ease",zIndex:300}}>
            <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"56px",color:feedback.ok?"var(--teal)":"var(--coral)",filter:`drop-shadow(0 4px 20px ${feedback.ok?"rgba(0,201,177,0.5)":"rgba(255,107,107,0.5)"})`}}>{feedback.text}</div>
            {feedback.sub&&<div style={{fontSize:"16px",fontWeight:700,color:"var(--gold)",letterSpacing:"2px",marginTop:"4px"}}>{feedback.sub}</div>}
          </div>
        )}
      </div>

      {/* HUD */}
      <div style={{position:"fixed",top:0,left:0,right:0,background:"rgba(245,240,232,0.95)",backdropFilter:"blur(20px)",borderBottom:"1px solid var(--border2)",padding:"14px 32px",display:"flex",alignItems:"center",justifyContent:"space-between",zIndex:100}}>
        <div style={{textAlign:"left"}}>
          <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"28px",color:"var(--teal)"}}>{score}</div>
          <div style={{fontSize:"10px",fontWeight:700,letterSpacing:"1.5px",color:"var(--muted)",textTransform:"uppercase"}}>Score</div>
        </div>
        <div style={{textAlign:"center"}}>
          <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"40px",lineHeight:1,color:tc2,transition:"color 0.3s",filter:`drop-shadow(0 0 12px ${tc2}99)`}}>{tl}</div>
          <div style={{height:"4px",width:"100px",background:"rgba(26,26,46,0.08)",borderRadius:"4px",overflow:"hidden",margin:"5px auto 0"}}>
            <div style={{height:"100%",width:`${(tl/60)*100}%`,background:tc2,transition:"width 1s linear,background 0.3s"}}/>
          </div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"28px",color:"var(--coral)",animation:sfxFlash?"streakBounce 0.4s ease":"none"}}>{streak>0?`🔥 ${mult}×`:"—"}</div>
          <div style={{fontSize:"10px",fontWeight:700,letterSpacing:"1.5px",color:"var(--muted)",textTransform:"uppercase"}}>Streak</div>
        </div>
      </div>

      <div style={{maxWidth:"700px",margin:"0 auto",padding:"100px 24px 40px"}}>
        <Card glow style={{padding:"28px 32px",marginBottom:"20px"}}>
          <div style={{display:"flex",gap:"8px",marginBottom:"12px"}}>
            <Pill text={cur.topic} color={cur.topic==="ZK Proofs"?"teal":"coral"}/>
            <Pill text={cur.difficulty} color={cur.difficulty==="Advanced"?"coral":"teal"}/>
          </div>
          <p style={{fontFamily:"'DM Serif Display',serif",fontSize:"clamp(18px,2.5vw,22px)",lineHeight:1.55,color:"var(--ink)",fontWeight:400}}>{cur.q}</p>
        </Card>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px"}}>
          {cur.opts.map((opt,i)=>(
            <div key={i} onClick={()=>pick(i)}
              style={{background:"rgba(255,252,248,0.9)",border:"1.5px solid var(--border)",borderRadius:"var(--r-sm)",padding:"16px 18px",cursor:"pointer",color:"var(--ink2)",fontSize:"14px",fontWeight:500,lineHeight:1.5,transition:"all 0.2s cubic-bezier(0.4,0,0.2,1)",display:"flex",alignItems:"flex-start",gap:"10px"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(255,107,107,0.5)";e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="var(--shadow-coral)";e.currentTarget.style.background="rgba(255,107,107,0.04)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";e.currentTarget.style.background="rgba(255,252,248,0.9)";}}
            >
              <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"10px",fontWeight:700,color:"var(--muted2)",background:"rgba(26,26,46,0.05)",padding:"2px 7px",borderRadius:"5px",marginTop:"2px",flexShrink:0}}>{String.fromCharCode(65+i)}</span>
              {opt}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── LEADERBOARD ──────────────────────────────────────────────
function Leaderboard({onDone,stats}){
  const entries=(stats.leaderboard||[]).sort((a,b)=>b.score-a.score).slice(0,10);
  return(
    <div style={{minHeight:"100vh",position:"relative",zIndex:1}}>
      <Bg/>
      <div style={{background:"rgba(245,240,232,0.9)",backdropFilter:"blur(20px)",borderBottom:"1px solid var(--border2)",padding:"16px 32px",position:"sticky",top:0,zIndex:50}}>
        <div style={{maxWidth:"700px",margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <h2 style={{fontFamily:"'DM Serif Display',serif",fontSize:"24px",color:"var(--ink)",fontWeight:400}}>🏆 Leaderboard</h2>
          <Btn onClick={onDone} variant="ghost" size="sm">✕ Exit</Btn>
        </div>
      </div>
      <div style={{maxWidth:"700px",margin:"0 auto",padding:"40px 24px 60px"}}>
        {/* Summary cards */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"16px",marginBottom:"32px"}}>
          {[["Total XP",stats.xp||0,"var(--teal)"],["Quizzes",stats.quizzesCompleted||0,"var(--coral)"],["Badges",(stats.badges||[]).length,"var(--gold)"]].map(([l,v,c])=>(
            <Card key={l} style={{padding:"20px",textAlign:"center"}}>
              <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"32px",color:c}}>{v}</div>
              <div style={{fontSize:"11px",fontWeight:700,letterSpacing:"1px",color:"var(--muted)",textTransform:"uppercase",marginTop:"6px"}}>{l}</div>
            </Card>
          ))}
        </div>

        {/* Scores */}
        <Card style={{overflow:"hidden",marginBottom:"32px"}}>
          {entries.length===0?(
            <div style={{textAlign:"center",padding:"56px 24px",color:"var(--muted)"}}>
              <div style={{fontSize:"56px",marginBottom:"16px"}}>🎯</div>
              <p style={{fontSize:"16px",fontFamily:"'DM Serif Display',serif",fontWeight:400}}>No scores yet</p>
              <p style={{fontSize:"14px",marginTop:"8px"}}>Complete a quiz to appear here</p>
            </div>
          ):entries.map((e,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:"20px",padding:"18px 28px",borderBottom:i<entries.length-1?"1px solid var(--border2)":"none",background:i===0?"rgba(0,201,177,0.04)":"transparent"}}>
              <div style={{fontSize:"22px",minWidth:"32px",textAlign:"center"}}>
                {i===0?"🥇":i===1?"🥈":i===2?"🥉":`#${i+1}`}
              </div>
              <div style={{flex:1}}>
                <div style={{fontWeight:600,color:"var(--ink)",fontSize:"15px"}}>{e.name||"Player"}</div>
                <div style={{fontSize:"12px",color:"var(--muted)",marginTop:"2px"}}>{e.date}</div>
              </div>
              <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"24px",color:"var(--teal)"}}>{e.score}</div>
            </div>
          ))}
        </Card>

        {/* All Achievements */}
        <Card style={{padding:"28px"}}>
          <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"20px",color:"var(--ink)",marginBottom:"20px",fontWeight:400}}>All Achievements</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(72px,1fr))",gap:"16px"}}>
            {ACHIEVEMENTS.map(a=><Badge key={a.id} achievement={a} earned={(stats.badges||[]).includes(a.id)}/>)}
          </div>
        </Card>

        <div style={{textAlign:"center",marginTop:"32px"}}>
          <Btn onClick={onDone} variant="primary">← Back to Home</Btn>
        </div>
        <p style={{textAlign:"center",fontSize:"12px",color:"var(--muted2)",marginTop:"20px"}}>
          ⚠️ Independent educational project — not affiliated with Miden or Polygon.
        </p>
      </div>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────
export default function MidenQuest(){
  const [screen,setScreen]=useState("landing");
  const [stats,setStats]=useState(()=>({...def(),...load()}));
  const go=s=>setScreen(s);
  return(
    <>
      <style>{G}</style>
      {screen==="landing"     &&<Landing     stats={stats} onStart={()=>go("quiz")} onMiniGame={()=>go("mini")} onRiddles={()=>go("riddles")} onLeaderboard={()=>go("board")}/>}
      {screen==="quiz"        &&<Quiz        stats={stats} setStats={setStats} onDone={()=>go("landing")}/>}
      {screen==="riddles"     &&<Riddles     stats={stats} setStats={setStats} onDone={()=>go("landing")}/>}
      {screen==="mini"        &&<MiniGame    stats={stats} setStats={setStats} onDone={()=>go("landing")}/>}
      {screen==="board"       &&<Leaderboard stats={stats} onDone={()=>go("landing")}/>}
    </>
  );
}
