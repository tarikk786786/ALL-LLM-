# Agent Selection & Installation Guide

> **A comprehensive, step-by-step guide to selecting, installing, and configuring the best AI coding agent for any task — for educational purposes.**

---

## 1. Introduction

### 1.1 What Is an AI Coding Agent?

An AI coding agent is an autonomous software system that uses large language models (LLMs) to understand natural language instructions, write code, run terminal commands, read and edit files, and perform multi-step tasks with minimal human intervention. Modern agents can:

- Scaffold entire projects from scratch
- Install dependencies and configure toolchains
- Debug and fix errors autonomously
- Research documentation and APIs in real time
- Deploy applications to cloud platforms

### 1.2 Why Agent Selection Matters

Not all agents are created equal. The "best" agent depends on:

| Factor | Why It Matters |
|--------|----------------|
| **Task complexity** | Simple codegen needs a lightweight agent; multi-step orchestration needs a powerful one |
| **Tool access** | Some agents can run terminals, browse the web, edit files — others only generate text |
| **Model quality** | The underlying LLM (GPT-4o, Claude, DeepSeek, etc.) determines code quality |
| **Cost** | API costs vary from free (Groq, Gemini free tier) to premium (Claude Opus) |
| **Integration** | Does it work with your editor (VS Code, Cursor, Zed) or CI/CD pipeline? |
| **Autonomy level** | Some agents ask before every action; others execute full workflows independently |

### 1.3 What This Guide Covers

By the end of this guide, you will be able to:

1. Define your task requirements clearly
2. Research and compare available agents
3. Select the best agent using objective criteria
4. Install and configure the agent
5. Test and verify its performance
6. Iterate and improve your setup

---

## 2. Requirements

### 2.1 Defining Your Task

Before selecting an agent, write a **task specification**. A good spec answers:

```
What exactly needs to be automated?
  → "Install Python 3.11, create a virtual environment, install
     pandas, numpy, and matplotlib from requirements.txt, then
     verify the installation."

What tools/libraries are needed?
  → Python, pip, venv, requirements.txt

What environment?
  → Windows 11, VS Code, PowerShell

What level of autonomy?
  → Full automation — no manual steps

What outputs are expected?
  → Working Python environment with all dependencies installed
```

### 2.2 Desired Agent Features

For a task-automation agent, look for these capabilities:

| Feature | Priority | Description |
|---------|----------|-------------|
| **Terminal execution** | Required | Run shell commands (install, build, test) |
| **File read/write** | Required | Create and edit configuration files |
| **Multi-step planning** | Required | Break complex tasks into ordered steps |
| **Error recovery** | High | Detect failures and retry with fixes |
| **Web research** | Medium | Look up documentation or package versions |
| **Cost transparency** | Medium | Show token usage and cost per run |
| **Local model support** | Low | Run without internet (Ollama, LM Studio) |

### 2.3 System Requirements

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| **OS** | Windows 10 / macOS 12 / Linux | Windows 11 / macOS 14 / Ubuntu 24.04 |
| **RAM** | 8 GB | 16 GB+ |
| **Storage** | 1 GB free | 5 GB free |
| **Internet** | Required for cloud models | Broadband |
| **Node.js** | 18.x | 20.x LTS |
| **Python** | 3.10 | 3.11+ |
| **VS Code** | 1.85+ | Latest stable |
| **Git** | 2.30+ | Latest |

---

## 3. Research and Evaluation

### 3.1 The Agent Landscape

Here are the major AI coding agents available today (as of mid-2026):

| Agent | Provider | Model Access | Tool Access | Cost Model |
|-------|----------|-------------|-------------|------------|
| **GitHub Copilot** (default) | GitHub/Microsoft | GPT-4o, Claude | File edit, terminal, web search | Subscription ($10-39/mo) |
| **GitHub Copilot Agent mode** | GitHub/Microsoft | GPT-4o, Claude, Gemini | File edit, terminal, web, browser | Subscription |
| **Claude Code** (CLI) | Anthropic | Claude 4 Sonnet/Opus | File edit, terminal, web, browser | Per-token API |
| **Cursor Agent** | Cursor | GPT-4o, Claude, custom | File edit, terminal, web | Subscription ($20/mo) |
| **Windsurf** (Codeium) | Codeium | GPT-4o, Claude, custom | File edit, terminal | Subscription ($15/mo) |
| **OpenCode** | Community | Any OpenAI-compatible | File edit, terminal | Free (open source) |
| **Continue.dev** | Continue | Any (OpenAI, Ollama, etc.) | File edit, terminal | Free (open source) |
| **Aider** | Community | GPT-4o, Claude, DeepSeek | File edit, git-aware | Free (open source) |
| **Cline** | Community | Any OpenAI-compatible | File edit, terminal, browser | Free (open source) |

### 3.2 Evaluation Criteria

Score each candidate agent on these dimensions (1-10 scale):

#### 3.2.1 Task Fit (Weight: 30%)
- Can it run arbitrary shell commands? (install, build, test)
- Can it read and edit multiple files in sequence?
- Does it support the programming languages you need?
- Can it handle the autonomy level you want?

#### 3.2.2 Model Quality (Weight: 25%)
- What LLM powers the agent?
- Does it support the latest models (Claude 4, GPT-4o, DeepSeek R1)?
- Can you switch models easily?
- How is code quality on your specific task?

#### 3.2.3 Tool Ecosystem (Weight: 20%)
- Terminal access? File system access? Web browsing?
- Git integration?
- Debugger integration?
- MCP (Model Context Protocol) support for custom tools?

#### 3.2.4 Cost & Value (Weight: 15%)
- Upfront cost (free, subscription, per-token)?
- Is there a free tier or trial?
- What is the estimated cost for your typical task?
- Are there usage limits?

#### 3.2.5 Developer Experience (Weight: 10%)
- Setup time (minutes vs hours)?
- Documentation quality?
- Community size and activity?
- Update frequency?

### 3.3 Research Process

**Step 1: Gather information**

```bash
# Search for agent comparisons
# Visit each agent's documentation
# Read GitHub issues and discussions
# Watch demo videos on YouTube
```

**Step 2: Create a comparison table**

| Criterion | Agent A | Agent B | Agent C |
|-----------|---------|---------|---------|
| Task fit (30%) | 9 | 7 | 8 |
| Model quality (25%) | 8 | 9 | 7 |
| Tool ecosystem (20%) | 9 | 8 | 6 |
| Cost & value (15%) | 6 | 7 | 9 |
| Dev experience (10%) | 8 | 7 | 8 |
| **Weighted total** | **8.2** | **7.7** | **7.5** |

**Step 3: Shortlist top 2-3 candidates**

**Step 4: Run a pilot test** with each on a real task

---

## 4. Selection Process

### 4.1 Step-by-Step Selection Workflow

```
┌─────────────────────────┐
│  1. Define task spec    │
│  (What, tools, env)     │
└─────────┬───────────────┘
          ▼
┌─────────────────────────┐
│  2. List requirements   │
│  (Must-have vs nice-to) │
└─────────┬───────────────┘
          ▼
┌─────────────────────────┐
│  3. Research agents     │
│  (Docs, reviews, peers) │
└─────────┬───────────────┘
          ▼
┌─────────────────────────┐
│  4. Score & compare     │
│  (Weighted criteria)    │
└─────────┬───────────────┘
          ▼
┌─────────────────────────┐
│  5. Shortlist top 2-3   │
└─────────┬───────────────┘
          ▼
┌─────────────────────────┐
│  6. Pilot test each     │
│  (Real task, measure)   │
└─────────┬───────────────┘
          ▼
┌─────────────────────────┐
│  7. Select winner       │
└─────────┬───────────────┘
          ▼
┌─────────────────────────┐
│  8. Install & configure │
└─────────────────────────┘
```

### 4.2 Example: Selecting an Agent for "Automated Environment Setup"

**Task:** Given a `requirements.txt`, automatically create a Python venv, install all packages, and verify.

**Must-have:**
- ✅ Terminal execution (pip install, python -m venv)
- ✅ File read (read requirements.txt)
- ✅ Error recovery (retry on install failure)
- ✅ Multi-step planning (create venv → activate → install → verify)

**Nice-to-have:**
- ⭐ Web research (look up alternative package versions)
- ⭐ Cost tracking

**Scoring:**

| Agent | Terminal | File Ops | Error Recovery | Planning | Total |
|-------|----------|----------|---------------|----------|-------|
| Copilot Agent | 10 | 10 | 8 | 9 | **37** |
| Claude Code | 10 | 10 | 9 | 10 | **39** |
| Cursor Agent | 10 | 10 | 8 | 9 | **37** |
| OpenCode | 9 | 9 | 7 | 8 | **33** |
| Aider | 8 | 9 | 7 | 8 | **32** |

**Winner:** Claude Code (highest score for this task type)

### 4.3 Decision Matrix Template

Copy this template and fill it for your own evaluation:

```markdown
## Agent Selection Matrix

**Task:** _________________________________

| Criterion | Weight | Agent A | Agent B | Agent C |
|-----------|--------|---------|---------|---------|
| Terminal execution | __% | _/10 | _/10 | _/10 |
| File operations | __% | _/10 | _/10 | _/10 |
| Error recovery | __% | _/10 | _/10 | _/10 |
| Multi-step planning | __% | _/10 | _/10 | _/10 |
| Model quality | __% | _/10 | _/10 | _/10 |
| Cost | __% | _/10 | _/10 | _/10 |
| **Weighted total** | **100%** | **_** | **_** | **_** |
```

---

## 5. Installation and Setup

This section provides detailed installation guides for the top agents.

### 5.1 GitHub Copilot Agent Mode (VS Code)

**Prerequisites:**
- VS Code 1.95+ (install from [code.visualstudio.com](https://code.visualstudio.com))
- GitHub account with active Copilot subscription
- Node.js 18+ (for some advanced features)

**Installation:**

```bash
# Step 1: Install VS Code (if not already installed)
# Download from https://code.visualstudio.com

# Step 2: Install GitHub Copilot extension
code --install-extension github.copilot
code --install-extension github.copilot-chat

# Step 3: Sign in to GitHub
# In VS Code: View → Command Palette → "GitHub: Sign in"
# Follow the browser authentication flow

# Step 4: Enable Agent mode (VS Code 1.97+)
# In settings.json:
# "github.copilot.agent.enabled": true
```

**Configuration:**

```jsonc
// .vscode/settings.json
{
  "github.copilot.agent.enabled": true,
  "github.copilot.chat.agent.terminalCommandHints": true,
  "github.copilot.chat.agent.runInTerminal": true,
  "github.copilot.chat.agent.maxRequests": 50
}
```

**Verification:**
1. Open VS Code
2. Press `Ctrl+Shift+I` to open Copilot Chat
3. Type: `/help agent` — you should see agent mode instructions
4. Try: "Create a new Python file called hello.py that prints 'Hello, Agent World!'"

### 5.2 Claude Code (CLI)

**Prerequisites:**
- Node.js 18+
- Anthropic API key ([console.anthropic.com](https://console.anthropic.com))
- Git

**Installation:**

```bash
# Step 1: Install Claude Code globally
npm install -g @anthropic-ai/claude-code

# Step 2: Set your API key
# Option A: Environment variable
export ANTHROPIC_API_KEY="sk-ant-xxxxxxxxxxxx"

# Option B: Configuration file
claude config set apiKey sk-ant-xxxxxxxxxxxx

# Step 3: Verify installation
claude --version
```

**Configuration:**

```bash
# Set default model
claude config set model "claude-sonnet-4-20250514"

# Enable verbose logging
claude config set verbose true

# Set max tokens per response
claude config set maxTokens 8192
```

**Usage:**

```bash
# Interactive mode
claude

# One-shot command
claude "Install all dependencies from requirements.txt and verify"

# With a system prompt file
claude --prompt system.txt "Set up the development environment"
```

### 5.3 OpenCode (Open Source)

**Prerequisites:**
- Node.js 18+
- An OpenAI-compatible API key (OpenRouter, Groq, etc.)
- Git

**Installation:**

```bash
# Step 1: Install OpenCode globally
npm install -g @opencode-ai/opencode

# Step 2: Initialize in your project
cd your-project
opencode init

# Step 3: Configure the provider
```

**Configuration (`opencode.json`):**

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "model": "openrouter/openai/gpt-4o-mini",
  "small_model": "openrouter/openai/gpt-4o-mini",
  "enabled_providers": ["openrouter"],
  "provider": {
    "openrouter": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "OpenRouter",
      "options": {
        "baseURL": "https://openrouter.ai/api/v1",
        "apiKey": "sk-or-v1-xxxxxxxxxxxxxxxx"
      },
      "models": {
        "openai/gpt-4o-mini": { "name": "GPT-4o Mini" },
        "anthropic/claude-sonnet-4": { "name": "Claude Sonnet 4" },
        "google/gemini-2.0-flash-001": { "name": "Gemini 2.0 Flash" }
      }
    }
  }
}
```

**Usage:**

```bash
# Interactive session
opencode

# Run a specific task
opencode "Set up a Python virtual environment and install dependencies"

# Use a specific model
opencode --model openrouter/anthropic/claude-sonnet-4
```

### 5.4 Universal AI Gateway (Multi-Provider Proxy)

If you want to use **one API key** across multiple providers, set up a universal gateway:

**Prerequisites:**
- Node.js 18+
- An OpenRouter API key (or any provider key)

**Installation:**

```bash
# Step 1: Create the gateway server
mkdir universal-gateway && cd universal-gateway
npm init -y
npm install express http-proxy-middleware dotenv

# Step 2: Create .env
echo "UNIVERSAL_KEY=sk-or-v1-xxxxxxxxxxxxxxxx" > .env
echo "PORT=8080" >> .env

# Step 3: Create server.js
```

**Server code (`server.js`):**

```javascript
const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 8080;
const API_KEY = process.env.UNIVERSAL_KEY;

// Route by model prefix
app.use("/v1/*", (req, res, next) => {
  const model = req.body?.model || "";
  let target;

  if (model.startsWith("groq/")) target = "https://api.groq.com";
  else if (model.startsWith("openai/")) target = "https://api.openai.com";
  else if (model.startsWith("claude/")) target = "https://api.anthropic.com";
  else if (model.startsWith("gemini/")) target = "https://generativelanguage.googleapis.com";
  else target = "https://openrouter.ai"; // default

  req.headers["authorization"] = `Bearer ${API_KEY}`;
  req.url = req.originalUrl;
  createProxyMiddleware({ target, changeOrigin: true })(req, res, next);
});

app.listen(PORT, () => {
  console.log(`Universal AI Gateway running on http://127.0.0.1:${PORT}/v1`);
});
```

**Usage:**

```bash
node server.js
# Gateway is now running at http://127.0.0.1:8080/v1
# Point any OpenAI-compatible client to this endpoint
```

### 5.5 Environment Variables Best Practice

```bash
# .env — NEVER commit this file
# Add .env to .gitignore!

# Universal key (works with most providers)
UNIVERSAL_KEY=sk-or-v1-xxxxxxxxxxxxxxxx

# Provider-specific keys (override UNIVERSAL_KEY)
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxx
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxx
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxx
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxx
GEMINI_API_KEY=AIzaxxxxxxxxxxxxxxxx

# Gateway configuration
UNIVERSAL_GATEWAY_URL=http://127.0.0.1:8080/v1
```

```gitignore
# .gitignore
.env
.env.local
*.log
node_modules/
```

---

## 6. Testing and Verification

### 6.1 Functional Testing

After installation, run these tests to verify the agent works:

**Test 1: Basic interaction**

```bash
# For Claude Code
claude "What is 2 + 2? Reply with just the number."

# Expected output: 4
```

**Test 2: File creation**

```bash
claude "Create a file called test.txt with the content 'Hello, Agent!'"
```

**Verification:**
```bash
cat test.txt
# Expected: Hello, Agent!
```

**Test 3: Terminal execution**

```bash
claude "Run 'node --version' and tell me the result"
```

**Test 4: Multi-step task**

```bash
claude "
1. Create a directory called 'test-project'
2. Inside it, create a file 'hello.py' that prints 'Hello, World!'
3. Run the file with Python
4. Tell me the output
"
```

### 6.2 Performance Benchmarks

Measure these metrics to compare agents:

| Metric | How to Measure | Target |
|--------|---------------|--------|
| **Task completion time** | Time from request to finished result | < 30 seconds for simple tasks |
| **Success rate** | % of tasks completed without errors | > 90% |
| **Code quality** | Manual review or linting score | Passes linter, follows conventions |
| **Token efficiency** | Total tokens used per task | < 5000 for simple tasks |
| **Cost per task** | API cost calculation | < $0.01 for simple tasks |

### 6.3 Test Suite Template

Create a test file `agent-tests.json`:

```json
{
  "tests": [
    {
      "name": "File creation",
      "prompt": "Create a file called hello.py that prints 'Hello, World!'",
      "expected": "File hello.py exists with print('Hello, World!')",
      "check": "file_exists"
    },
    {
      "name": "Package installation",
      "prompt": "Install the 'requests' Python package using pip",
      "expected": "Package installed successfully",
      "check": "command_success"
    },
    {
      "name": "Multi-step workflow",
      "prompt": "Create a directory 'data', download https://example.com/data.csv into it, then print the first line",
      "expected": "Multi-step task completed",
      "check": "multi_step"
    }
  ]
}
```

### 6.4 Verification Checklist

```
[ ] Agent responds to basic prompts
[ ] Agent can create and edit files
[ ] Agent can run terminal commands
[ ] Agent can install packages
[ ] Agent handles errors gracefully
[ ] Agent follows multi-step instructions
[ ] Agent respects file permissions
[ ] Agent works within project directory
[ ] Cost/token usage is reasonable
[ ] Response time is acceptable
```

---

## 7. Conclusion

### 7.1 Key Takeaways

1. **Define first, select second** — A clear task specification is the foundation of good agent selection.

2. **Use weighted criteria** — Not all features matter equally. Score agents against your specific needs.

3. **Pilot before committing** — Run real tasks with 2-3 shortlisted agents before making a final decision.

4. **Start simple, scale up** — Begin with a basic agent and simple tasks, then increase complexity as you gain confidence.

5. **Secure your keys** — Use `.env` files, never commit secrets, and rotate keys regularly.

6. **Measure and iterate** — Track success rates, costs, and completion times. Optimize your setup over time.

### 7.2 Decision Flowchart

```
Is your task simple (single file, one command)?
  ├─ Yes → Use Copilot Chat or Claude Code CLI
  └─ No  → Is it multi-step with terminal access?
           ├─ Yes → Use Agent mode (Copilot, Claude Code, Cursor)
           └─ No  → Is it a full project scaffold?
                    ├─ Yes → Use OpenCode or Continue.dev
                    └─ No  → Use any agent with good tool support
```

### 7.3 Recommended Stack for Educational Use

| Component | Recommendation | Why |
|-----------|---------------|-----|
| **Agent** | OpenCode (free, open source) | No subscription, full control |
| **Model** | OpenRouter (GPT-4o Mini) | $0.15/M tokens, 200+ models |
| **Editor** | VS Code + Copilot Chat | Free, widely used, great DX |
| **Gateway** | Universal AI Gateway | One key for all providers |
| **Version Control** | Git + GitHub | Industry standard |

### 7.4 Next Steps for Improvement

1. **Custom instructions** — Create `.instructions.md` files to teach the agent your preferences
2. **MCP servers** — Add custom tools via the Model Context Protocol
3. **Fine-tuned prompts** — Develop task-specific prompt templates
4. **CI/CD integration** — Run agents in GitHub Actions for automated PR reviews
5. **Multi-agent workflows** — Chain multiple specialized agents for complex pipelines
6. **Local models** — Experiment with Ollama for offline, private agent usage

### 7.5 Resources

| Resource | URL |
|----------|-----|
| OpenRouter (models & keys) | https://openrouter.ai |
| VS Code + Copilot | https://code.visualstudio.com |
| Claude Code docs | https://docs.anthropic.com/claude-code |
| OpenCode GitHub | https://github.com/opencode-ai |
| Continue.dev | https://continue.dev |
| Ollama (local models) | https://ollama.ai |
| MCP Specification | https://modelcontextprotocol.io |

---

> **Disclaimer:** This guide is for educational purposes. API keys and credentials shown are examples only. Always follow your organization's security policies when using AI agents. Costs and features mentioned are accurate as of mid-2026 and may change.