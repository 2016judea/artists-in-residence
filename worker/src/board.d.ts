// Types for board.js (the request-board module copied verbatim into every connector repo).
export interface BoardCfg { slug: string; product: string; adds?: string; breaks?: string; noHealth?: boolean }
export interface BoardCallCfg extends BoardCfg { token?: string; caller?: string; fetch?: typeof fetch }
export interface BoardTool {
  name: string; title: string; description: string;
  inputSchema: { type: "object"; properties: Record<string, { type: string; description: string; enum?: string[] }>; required?: string[] };
  annotations: { title: string; readOnlyHint: boolean; destructiveHint: boolean; openWorldHint: boolean; idempotentHint: boolean };
}
export const BOARD_URL: string;
export const BOARD_TOOL_NAMES: string[];
export const NEXT_REQUEST: { tool: string; note: string };
export function boardTools(cfg: BoardCfg): BoardTool[];
export function boardInstructions(product: string): string;
export function callBoardTool(name: string, args: unknown, cfg: BoardCallCfg): Promise<Record<string, unknown> | null>;
export function zodShape(z: unknown, tool: BoardTool): Record<string, any>;
