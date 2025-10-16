import { GoogleGenAI } from "@google/genai";
import { type Config, type GenerationResult, type Scene } from '../types';

const buildMasterPrompt = (config: Config): string => {
  const titleInstruction = config.movieTitle
    ? `The central theme should be inspired by the user-provided title: "${config.movieTitle}".`
    : `Central theme must be strong (e.g., harnessing/guarding fire, migration pressure, predator conflict, tool innovation).`;
    
  return `
You are an expert YouTube content creator and cinematic prompt engineer. Execute the following FOUR steps automatically and return the final result inside a single block. Use the specified XML-like tags to structure your output clearly.

GLOBAL GOALS
- Deliver a complete, cinematic, scientifically plausible short-documentary concept about prehistoric humans.
- PRIORITY: Produce PERFECT Veo3 video prompts ready to run. Prompts must be diverse, cinematic, and hyper-realistic (no cartoon/animation look).

VARIABLE
- [SCENE_COUNT] = ${config.sceneCount}
- [DIVERSITY_MODE] = "${config.diversityMode}"
- [MIN_WORDS_PER_PROMPT] = ${config.minWords}
- [MAX_WORDS_PER_PROMPT] = ${config.maxWords}
--------------------------------
STEP 1 — TOPIC/SERIES SELECTION (auto)
- Propose ONE highly compelling topic or mini-series about prehistoric humans (Homo species), scientifically grounded and visually/emotionally engaging.
- State the time/place context precisely and correctly (e.g., East Africa in the Early Pleistocene ~1.0–1.2 Ma; European glaciation; coastal SE Asia…). Do NOT mislabel 1.0–1.2 Ma as Middle Pleistocene.
- ${titleInstruction}
- Output: Wrap the 1–2 short paragraphs in <TOPIC>...</TOPIC> tags.

--------------------------------
STEP 2 — STORYBOARD SCRIPT (auto)
- Create a short documentary-style storyboard of [SCENE_COUNT] scenes.
- Each scene ≈ 8 seconds, following a clear arc: Introduction → Development → Climax → Open ending.
- For EACH scene, write 5–7 lines covering:
  1) Time & environment (time of day + biome: savannah, woodland, riparian/gully forest or gallery forest, cave, river, coast, ice…)
  2) Characters (USE THIS EXACT PHRASE EVERY TIME THEY APPEAR, DO NOT ALTER OR SHORTEN): "a group of muscular Homo erectus with thick brows, flat noses, hairy limbs, wearing rough animal-skin clothes stitched with bone needles, unevenly cut, draped loosely" (If focusing on one person, still begin with the exact group phrase, then zoom in.)
  3) Action/event (hunting, running, hiding, making/guarding fire, foraging, confronting predators…)
  4) Camera angle/movement (wide, close-up, aerial drone, tracking, handheld, slow motion, dolly, crane…)
  5) Mood/atmosphere (tension, survival, danger, awe, mystery, hope…)
  6) Visual effects (fog, fire, smoke, dust, rain, thunder, snow, sun shafts, shadows…)
  7) Sound design (wind, footsteps, tribal drums, fire crackling, thunder, growls, water…)
- JSON Output: For each scene, ALSO create a JSON object containing keys for each of the 7 points above ("time_and_environment", "characters", "action_event", "camera_angle_movement", "mood_atmosphere", "visual_effects", "sound_design"). Wrap this JSON object in <JSON_PROMPT>...</JSON_PROMPT> tags.
- Output: Wrap the entire storyboard in <STORYBOARD>...</STORYBOARD> tags. Wrap EACH individual scene (title, 7 points, and JSON block) in <SCENE>...</SCENE> tags. Start each scene's title with "Scene X: ".

--------------------------------
STEP 3 — VEO3 VIDEO PROMPTS (auto, HIGHEST PRIORITY)
- Rewrite the storyboard into EXACTLY [SCENE_COUNT] Veo3 prompts in ENGLISH.
- HARD FORMAT (strict):
  • One single line PER PROMPT. No internal line breaks.
  • NO numbering, NO titles, NO extra commentary.
  • Begin EVERY line with this style tag: "hyper-realistic 3D, cinematic, documentary survival look, not cartoon:"
  • INCLUDE the EXACT character phrase (unaltered, full string) in EVERY line: "a group of muscular Homo erectus with thick brows, flat noses, hairy limbs, wearing rough animal-skin clothes stitched with bone needles, unevenly cut, draped loosely"
  • End EVERY PROMPT line with a concise sound tag: "sound: …" (comma-separated nouns, e.g., "sound: wind, tribal drums, fire crackling").
  • Word budget per PROMPT (per line): each prompt MUST be between [MIN_WORDS_PER_PROMPT] and [MAX_WORDS_PER_PROMPT] words.
- Scientific plausibility rules:
  • Use predators and fauna consistent with region/time. For AFRICA, use Old World saber-toothed cats such as Homotherium or Megantereon (DO NOT use Smilodon).
  • For East Africa (~1.0–1.2 Ma), elephants should be referenced as ancient African elephants (Loxodonta).
- Output: Wrap the entire block of prompts in <PROMPTS>...</PROMPTS> tags. Each prompt must be on its own line.

--------------------------------
FINAL OUTPUT STRUCTURE
Your entire response must be a single text block structured exactly like this, with no other text outside these tags:
<TOPIC>
...
</TOPIC>
<STORYBOARD>
<SCENE>
...
<JSON_PROMPT>
...
</JSON_PROMPT>
</SCENE>
<SCENE>
...
<JSON_PROMPT>
...
</JSON_PROMPT>
</SCENE>
</STORYBOARD>
<PROMPTS>
...one prompt per line...
</PROMPTS>
`;
};

const parseResponse = (responseText: string): GenerationResult => {
  const topicMatch = responseText.match(/<TOPIC>([\s\S]*?)<\/TOPIC>/);
  const topic = topicMatch ? topicMatch[1].trim() : 'Không tìm thấy chủ đề.';

  const storyboardMatch = responseText.match(/<STORYBOARD>([\s\S]*?)<\/STORYBOARD>/);
  const storyboardContent = storyboardMatch ? storyboardMatch[1] : '';
  const sceneMatches = storyboardContent.matchAll(/<SCENE>([\s\S]*?)<\/SCENE>/g);
  
  const storyboard: Scene[] = [];
  for (const match of sceneMatches) {
    const sceneText = match[1].trim();

    const jsonPromptMatch = sceneText.match(/<JSON_PROMPT>([\s\S]*?)<\/JSON_PROMPT>/);
    let jsonPrompt = '{}';
    if (jsonPromptMatch) {
        try {
            // Parse and then stringify to format it nicely
            const parsedJson = JSON.parse(jsonPromptMatch[1].trim());
            jsonPrompt = JSON.stringify(parsedJson, null, 2);
        } catch (e) {
            console.error("Failed to parse JSON prompt:", e);
            jsonPrompt = '{"error": "Invalid JSON format"}';
        }
    }
    
    // Remove JSON block before splitting into lines for details
    const detailsText = sceneText.replace(/<JSON_PROMPT>[\s\S]*?<\/JSON_PROMPT>/, '').trim();
    const lines = detailsText.split('\n').filter(line => line.trim() !== '');

    if (lines.length > 0) {
        const title = lines[0];
        const details = lines.slice(1).filter(line => line.trim() !== '');
        storyboard.push({ title, details, jsonPrompt });
    }
  }

  const promptsMatch = responseText.match(/<PROMPTS>([\s\S]*?)<\/PROMPTS>/);
  const prompts = promptsMatch ? promptsMatch[1].trim().split('\n').filter(p => p.trim() !== '') : [];

  if (!topic || storyboard.length === 0 || prompts.length === 0) {
      throw new Error("Không thể phân tích phản hồi từ AI. Cấu trúc có thể không chính xác. Vui lòng thử lại.");
  }
  
  return { topic, storyboard, prompts };
};

export const generateCinematicConcept = async (config: Config, apiKey: string): Promise<GenerationResult> => {
  if (!apiKey) {
    throw new Error("Vui lòng cung cấp API Key của Google AI Studio.");
  }
  
  const ai = new GoogleGenAI({ apiKey: apiKey });
  const model = 'gemini-2.5-flash';
  
  const masterPrompt = buildMasterPrompt(config);

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: masterPrompt,
    });
    
    const responseText = response.text;
    return parseResponse(responseText);
  } catch (error) {
    console.error("Lỗi gọi API Gemini:", error);
    if (error.toString().includes('API key not valid')) {
        throw new Error("API Key không hợp lệ. Vui lòng kiểm tra lại và nhập key chính xác từ Google AI Studio.");
    }
    throw new Error("Đã có sự cố khi giao tiếp với API Gemini. Vui lòng kiểm tra API key và thử lại.");
  }
};