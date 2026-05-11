import axios from "axios";

export async function deepseek() {

    const response = await axios.post(
        DEEPSEEK_API_URL,
        {
            model: "deepseek-chat", // Verify correct model name
            messages: [
                systemPrompt,
                ...(!context ? [] : [
                    {
                        role: "user",
                        content: context.me
                    },
                    {
                        role: "assistant",
                        content: context.ai
                    }
                ]),
                { role: "user", content: userQuestion }
            ],
            temperature: 0, // For deterministic output
            max_tokens: 100
        },
        {
            headers: {
                'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
                'Content-Type': 'application/json'
            },
            timeout: 6e4 // 5 second timeout
        }
    );
}