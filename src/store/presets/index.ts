import type { SourceFile } from "../bundler";
import PresetBasicLibrary from "./basic-library";

export interface SourcePreset {
  name: string;
  files: SourceFile[];
}

export const presets: SourcePreset[] = [
  PresetBasicLibrary,
];

export {
  PresetBasicLibrary,
};
