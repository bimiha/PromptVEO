export interface Config {
  movieTitle: string;
  sceneCount: number;
  diversityMode: 'soft' | 'strict';
  minWords: number;
  maxWords: number;
}

export interface Scene {
  title: string;
  details: string[];
  jsonPrompt: string;
}

export interface GenerationResult {
  topic: string;
  storyboard: Scene[];
  prompts: string[];
}