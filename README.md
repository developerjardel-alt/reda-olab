import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { SYSTEM_PROMPT_REDACAO } from "@/lib/ai/competencias";

export const chatWithAI = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      messages: z.array(
        z.object({
          role: z.enum(["user", "assistant", "system"]),
          content: z.string(),
        })
      ),
    })
  )
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    
    if (!apiKey) {
      console.error("CRITICAL: LOVABLE_API_KEY is NOT defined in process.env");
      throw new Error("Configuração de API ausente no servidor. Chave não encontrada.");
    }
    
    console.log("DEBUG: LOVABLE_API_KEY is present. Proceeding with API call.");

    try {
      console.log("DEBUG: Fetching Lovable API...");
      const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Lovable-API-Key": apiKey,
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            {
              role: "system",
              content: SYSTEM_PROMPT_REDACAO,
            },
            ...data.messages
          ],
        }),
      });

      console.log("DEBUG: Lovable API response status:", response.status);

      if (!response.ok) {
        const errorBody = await response.text();
        console.error("Lovable API Error:", response.status, errorBody);
        
        // Handle potential DNS/Network issues specifically
        if (response.status === 530 || response.status === 522) {
            throw new Error("O servidor da API Lovable está temporariamente inacessível. Por favor, tente novamente em alguns instantes.");
        }
        
        throw new Error(`Erro na API (${response.status}): ${errorBody}`);
      }

      const result = await response.json();
      return result.choices[0].message;
    } catch (error: any) {
      console.error("Chat Server Function Error:", error);
      
      // Detailed logging for fetch failures in dev
      if (error instanceof TypeError && (error.message === 'fetch failed' || error.message.includes('network'))) {
        throw new Error("Falha na conexão de rede do servidor. Não foi possível alcançar a API.");
      }
      
      throw error;
    }
  });
