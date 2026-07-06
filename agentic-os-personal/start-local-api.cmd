@echo off
cd /d "%~dp0"

REM ---- Load .env if it exists ----
if exist ".env" (
    for /f "tokens=1,2 delims==" %%a in (.env) do (
        if not "%%a"=="" if not "%%a"=="#" if not "%%a"=="# " set "%%a=%%b"
    )
)

REM ---- Set a default free key if nothing configured ----
if not defined UNIVERSAL_KEY if not defined GROQ_API_KEY if not defined OPENAI_API_KEY if not defined GEMINI_API_KEY if not defined ANTHROPIC_API_KEY if not defined DEEPSEEK_API_KEY if not defined OPENROUTER_API_KEY if not defined TOGETHER_API_KEY if not defined HUGGINGFACE_API_KEY if not defined COHERE_API_KEY if not defined MISTRAL_API_KEY if not defined PERPLEXITY_API_KEY if not defined FIREWORKS_API_KEY if not defined GROK_API_KEY (
    echo [WARNING] No API keys set. Get free keys at https://console.groq.com/keys
    echo Starting with no keys — only Ollama/local will work.
)

node claud-server.js
pause
