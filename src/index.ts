import { LucidAgent } from "@lucid-agents/core";
import { X402Middleware } from "@lucid-agents/x402";
import express from "express";

const app = express();
const port = process.env.PORT || 3000;

// Initialize Lucid Agent with mocked config for now
const agent = new LucidAgent({
    name: "x402-trends-agent",
    description: "Aggregates trends from HN and CoinGecko",
    walletPrivateKey: process.env.WALLET_PRIVATE_KEY || "mock-key",
});

// x402 Middleware setup
const x402 = new X402Middleware({
    agent,
    pricePerCall: 1.0, // 1 USDC/DREAMS per call
    token: "USDC",
});

// Mock data fetching functions
async function fetchHNTrends() {
    return [
        { title: "Show HN: OpenClaw now supports x402", points: 156 },
        { title: "The rise of autonomous crustacean agents", points: 342 },
        { title: "Daydreams SDK v2 Released", points: 89 },
    ];
}

async function fetchCoinGeckoTrends() {
    return [
        { name: "Daydreams (DREAMS)", price: 1.25, change: "+15%" },
        { name: "Bitcoin (BTC)", price: 98000, change: "+2%" },
    ];
}

// Public Endpoint (Free)
app.get("/", (req, res) => {
    res.send({
        message: "Welcome to Trends Aggregator Agent",
        endpoints: {
            "/trends/hn": "HackerNews Trends (Paid)",
            "/trends/crypto": "Crypto Trends (Paid)",
        },
    });
});

// Paid Endpoint: HackerNews Trends
app.get("/trends/hn", x402.guard(), async (req, res) => {
    console.log("Processing paid request for HN trends...");
    const data = await fetchHNTrends();
    res.json({ source: "HackerNews", data });
});

// Paid Endpoint: Crypto Trends
app.get("/trends/crypto", x402.guard(), async (req, res) => {
    console.log("Processing paid request for Crypto trends...");
    const data = await fetchCoinGeckoTrends();
    res.json({ source: "CoinGecko", data });
});

app.listen(port, () => {
    console.log(`Trends Aggregator Agent running on port ${port}`);
    console.log(`x402 payments enabled.`);
});
