import { ASSETS } from "./assets";

export type LayoutMode = "split-right" | "split-left" | "center";

export type InteractiveCueType =
  | {
      kind: "cursor-click";
      fromX: number;
      fromY: number;
      toX: number;
      toY: number;
      clickFrame: number;
      ringColor?: string;
    }
  | {
      kind: "dual-glow";
      targets: ReadonlyArray<{
        x: number;
        y: number;
        w: number;
        h: number;
        color: string;
        label?: string;
      }>;
    }
  | {
      kind: "glow-and-click";
      glow: {
        x: number;
        y: number;
        w: number;
        h: number;
        color: string;
      };
      fromX: number;
      fromY: number;
      toX: number;
      toY: number;
      clickFrame: number;
    }
  | {
      kind: "curve-pulse";
      points: ReadonlyArray<{ x: number; y: number }>;
    };

export type WalkthroughSceneConfig = {
  id: string;
  stepTag: string;
  title: string;
  highlights: readonly string[];
  label: string;
  image: string;
  isModal: boolean;
  layout: LayoutMode;
  panTarget: { x: number; y: number };
  startSec: number;
  endSec: number;
  from: number;
  durationInFrames: number;
  subtitle: string;
  cue?: InteractiveCueType;
};

export const FPS = 30;
export const TOTAL_DURATION_FRAMES = 2070; // 69 seconds @ 30 FPS
export const CROSSFADE_FRAMES = 12;

export const WALKTHROUGH_SCENES: readonly WalkthroughSceneConfig[] = [
  {
    id: "01-create-token",
    stepTag: "STEP 01 • QUICK LAUNCH",
    title: "Pick Your Token Blueprint",
    highlights: ["Meme, Gaming, DAO, DeFi", "Pre-Filled Architecture", "100% Editable"],
    label: "01 • Quick Launch",
    image: ASSETS.screen01CreateToken,
    isModal: true,
    layout: "split-right",
    panTarget: { x: 0, y: -6 },
    startSec: 0.0,
    endSec: 6.0,
    from: 0,
    durationInFrames: 180,
    subtitle:
      "Start with Quick Launch: pick a template — Meme, Gaming, DAO, or DeFi.",
    cue: {
      kind: "cursor-click",
      fromX: 66,
      fromY: 62,
      toX: 48,
      toY: 32,
      clickFrame: 78,
      ringColor: "#6366F1",
    },
  },
  {
    id: "02-token-details",
    stepTag: "STEP 02 • TOKENOMICS",
    title: "Define Supply & Launch Valuation",
    highlights: ["Midnight ($MDNGT)", "1B Max Supply", "$1M Launch FDV"],
    label: "02 • Token Details",
    image: ASSETS.screen02TokenDetails,
    isModal: true,
    layout: "split-right",
    panTarget: { x: 0, y: -10 },
    startSec: 6.0,
    endSec: 14.5,
    from: 180,
    durationInFrames: 255,
    subtitle:
      "Configure Midnight ($MDNGT) with 1B max supply and a $1M launch valuation.",
  },
  {
    id: "03-network",
    stepTag: "STEP 03 • TESTNET DEPLOY",
    title: "Zero-Risk on Base Sepolia",
    highlights: ["Base Sepolia Testnet", "50,000 Free K2USD", "+150 Quest Points"],
    label: "03 • Base Sepolia",
    image: ASSETS.screen03Network,
    isModal: false,
    layout: "split-left",
    panTarget: { x: -12, y: 6 },
    startSec: 14.5,
    endSec: 20.5,
    from: 435,
    durationInFrames: 180,
    subtitle:
      "Deploy on Base Sepolia using free K2USD test funds — and earn +150 quest points.",
    cue: {
      kind: "dual-glow",
      targets: [
        { x: 20.5, y: 57, w: 12, h: 6.5, color: "#3B82F6" },
        { x: 41, y: 9.5, w: 33, h: 15, color: "#F97316" },
      ],
    },
  },
  {
    id: "04-simulation",
    stepTag: "STEP 04 • STRESS TEST",
    title: "Simulate 1,650 Market Paths",
    highlights: ["Holder Sell Pressure", "Staking Dynamics", "Market Shocks"],
    label: "04 • New Simulation",
    image: ASSETS.screen04Simulation,
    isModal: false,
    layout: "center",
    panTarget: { x: 14, y: -6 },
    startSec: 20.5,
    endSec: 26.0,
    from: 615,
    durationInFrames: 165,
    subtitle:
      "Stress-test your tokenomics across 1,650 market paths before going live.",
  },
  {
    id: "05-simulation-part-2",
    stepTag: "STEP 05 • MONTE CARLO",
    title: "330 Scenarios in One Run",
    highlights: ["330 Parameter Combos", "5 Monte Carlo Runs", "3-Year Horizon"],
    label: "05 • Monte Carlo",
    image: ASSETS.screen05SimulationPart2,
    isModal: true,
    layout: "split-right",
    panTarget: { x: 6, y: 10 },
    startSec: 26.0,
    endSec: 31.0,
    from: 780,
    durationInFrames: 150,
    subtitle:
      "Run 330 Monte Carlo parameter combinations over 3 years for 10 simulation credits.",
    cue: {
      kind: "cursor-click",
      fromX: 46,
      fromY: 50,
      toX: 72,
      toY: 75,
      clickFrame: 72,
      ringColor: "#3B82F6",
    },
  },
  {
    id: "06-governance",
    stepTag: "STEP 06 • GOVERNANCE",
    title: "On-Chain Voting Rules",
    highlights: ["10-Day Vote Cycle", "5% Quorum", "51% Approval"],
    label: "06 • Governance",
    image: ASSETS.screen06Governance,
    isModal: false,
    layout: "split-left",
    panTarget: { x: -10, y: 4 },
    startSec: 31.0,
    endSec: 36.0,
    from: 930,
    durationInFrames: 150,
    subtitle:
      "Set on-chain governance & voting rules: quorum, thresholds, and proposal delays.",
  },
  {
    id: "07-setup-wallet",
    stepTag: "STEP 07 • ALLOCATIONS",
    title: "Verify Wallets & Creator Fee",
    highlights: ["10% Owner Split", "1% Trading Fee", "Manual Sign-Off"],
    label: "07 • Wallet Setup",
    image: ASSETS.screen07SetupWallet,
    isModal: false,
    layout: "split-right",
    panTarget: { x: -12, y: 6 },
    startSec: 36.0,
    endSec: 40.5,
    from: 1080,
    durationInFrames: 135,
    subtitle:
      "Verify wallet allocations and configure your 1% creator trading fee.",
  },
  {
    id: "08-accepted-wallet",
    stepTag: "STEP 08 • CONFIRMATION",
    title: "Allocations Locked & Accepted",
    highlights: ["1 of 1 Accepted", "Block Verified", "Ready to Launch"],
    label: "08 • Wallet Accepted",
    image: ASSETS.screen08AcceptedWallet,
    isModal: false,
    layout: "center",
    panTarget: { x: 12, y: 12 },
    startSec: 40.5,
    endSec: 44.5,
    from: 1215,
    durationInFrames: 120,
    subtitle:
      "All participating wallets accepted — allocation table locked and ready to proceed.",
    cue: {
      kind: "glow-and-click",
      glow: { x: 59.5, y: 77.5, w: 9, h: 5.5, color: "#10B981" },
      fromX: 66,
      fromY: 74,
      toX: 88.5,
      toY: 96,
      clickFrame: 66,
    },
  },
  {
    id: "09-launch-session",
    stepTag: "STEP 09 • PRE-LAUNCH",
    title: "Final Launch Checks",
    highlights: ["Design Passed", "Governance Confirmed", "Base Sepolia Ready"],
    label: "09 • Final Checks",
    image: ASSETS.screen09LaunchSession,
    isModal: false,
    layout: "split-left",
    panTarget: { x: 14, y: 10 },
    startSec: 44.5,
    endSec: 48.5,
    from: 1335,
    durationInFrames: 120,
    subtitle:
      "Review final deployment checks on Base Sepolia and click Review Launch.",
  },
  {
    id: "10-launch-review",
    stepTag: "STEP 10 • DEPLOYMENT",
    title: "Preflight Passed — Sign & Go Live",
    highlights: ["Dry-Run Verified", "1B MDNGT Supply", "One-Click Deploy"],
    label: "10 • Sign Deployment",
    image: ASSETS.screen10LaunchReview,
    isModal: false,
    layout: "split-right",
    panTarget: { x: 14, y: 14 },
    startSec: 48.5,
    endSec: 53.0,
    from: 1455,
    durationInFrames: 135,
    subtitle:
      "Preflight dry-run passed! Inspect the contract summary and sign deployment.",
    cue: {
      kind: "cursor-click",
      fromX: 52,
      fromY: 66,
      toX: 74.5,
      toY: 96.5,
      clickFrame: 70,
      ringColor: "#6366F1",
    },
  },
  {
    id: "11-token-details",
    stepTag: "STEP 11 • POST-LAUNCH",
    title: "Creator Fees & Vesting Tracker",
    highlights: ["Claimable K2USD", "Bonding Curve 0%", "Vesting Schedule"],
    label: "11 • Fees & Vesting",
    image: ASSETS.screen11TokenDetails,
    isModal: false,
    layout: "center",
    panTarget: { x: -10, y: -6 },
    startSec: 53.0,
    endSec: 57.5,
    from: 1590,
    durationInFrames: 135,
    subtitle:
      "Track claimable creator fees, bonding curve progress, and vesting schedules.",
  },
  {
    id: "12-token-trade",
    stepTag: "STEP 12 • LIVE MARKET",
    title: "Trade on the Bonding Curve",
    highlights: ["50,000 K2USD Ready", "Instant Liquidity", "Uniswap V4 Path"],
    label: "12 • Bonding Curve",
    image: ASSETS.screen12TokenTrade,
    isModal: false,
    layout: "split-left",
    panTarget: { x: -10, y: 4 },
    startSec: 57.5,
    endSec: 62.0,
    from: 1725,
    durationInFrames: 135,
    subtitle:
      "Trade $MDNGT live on the bonding curve with 50,000 K2USD test funds.",
    cue: {
      kind: "curve-pulse",
      points: [
        { x: 7.5, y: 78.5 },
        { x: 14, y: 67 },
        { x: 21, y: 54 },
        { x: 27, y: 44 },
        { x: 33, y: 40.5 },
        { x: 46, y: 40.5 },
        { x: 60.2, y: 40.5 },
      ],
    },
  },
  {
    id: "13-book-trades",
    stepTag: "STEP 13 • ORDER BOOK",
    title: "Real-Time Buy & Sell Feed",
    highlights: ["Live Wallet Trades", "Price Impact", "On-Chain History"],
    label: "13 • Live Trades",
    image: ASSETS.screen13BookTrades,
    isModal: true,
    layout: "split-right",
    panTarget: { x: 0, y: 0 },
    startSec: 62.0,
    endSec: 65.5,
    from: 1860,
    durationInFrames: 105,
    subtitle:
      "Monitor live Buy and Sell transactions in real time as wallets trade.",
  },
  {
    id: "14-portfolio",
    stepTag: "STEP 14 • PORTFOLIO",
    title: "Track Net Worth & Launches",
    highlights: ["Live Total PnL", "Open Positions", "Tokens Launched"],
    label: "14 • Portfolio",
    image: ASSETS.screen14Portfolio,
    isModal: false,
    layout: "center",
    panTarget: { x: 0, y: -8 },
    startSec: 65.5,
    endSec: 69.0,
    from: 1965,
    durationInFrames: 105,
    subtitle:
      "View your net worth, total PnL, and launched tokens in the final Portfolio dashboard.",
  },
] as const;
