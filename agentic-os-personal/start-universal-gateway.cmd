@echo off
cd /d "%~dp0"

echo.
echo ============================================
echo   UNIVERSAL AI GATEWAY
echo   One endpoint - ALL LLMs
echo ============================================
echo.

REM ---- Load .env if it exists ----
if exist ".env" (
    echo Loading .env...
    for /f "tokens=1,2 delims==" %%a in (.env) do (
        if not "%%a"=="" if not "%%a"=="#" if not "%%a"=="# " set "%%a=%%b"
    )
)

REM ---- Check for any API key ----
if not defined UNIVERSAL_KEY (
    if not defined GROQ_API_KEY (
        if not defined OPENAI_API_KEY (
            if not defined GEMINI_API_KEY (
                if not defined ANTHROPIC_API_KEY (
                    if not defined DEEPSEEK_API_KEY (
                        if not defined OPENROUTER_API_KEY (
                            if not defined TOGETHER_API_KEY (
                                if not defined HUGGINGFACE_API_KEY (
                                    if not defined COHERE_API_KEY (
                                        if not defined MISTRAL_API_KEY (
                                            if not defined PERPLEXITY_API_KEY (
                                                if not defined FIREWORKS_API_KEY (
                                                    if not defined GROK_API_KEY (
                                                        echo [WARNING] No API keys found!
                                                        echo Set UNIVERSAL_KEY or any provider key in .env
                                                        echo Get free keys at:
                                                        echo   Groq: https://console.groq.com/keys
                                                        echo   Gemini: https://aistudio.google.com/apikey
                                                        echo   OpenRouter: https://openrouter.ai/keys
                                                        echo   HuggingFace: https://huggingface.co/settings/tokens
                                                        echo.
                                                    )
                                                )
                                            )
                                        )
                                    )
                                )
                            )
                        )
                    )
                )
            )
        )
    )
)

echo Starting Universal AI Gateway on port %PORT%...
echo.
node claud-server.js
pause