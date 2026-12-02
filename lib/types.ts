import type { ContributionKind, IncidentCategory } from "./community";

export interface IncidentDetails {
  category?: IncidentCategory | null;
  occurred_when?: string | null;
  tool_version?: string | null;
  evidence_note?: string | null;
}

export interface NewThreadPost {
  thread_id: string;
  kind: ContributionKind;
  nickname: string;
  message: string;
  source_url: string | null;
}

export interface ThreadPost extends NewThreadPost {
  id: number;
  created_at: string;
}

export interface Comment extends IncidentDetails {
  id: string;
  nickname: string;
  message: string;
  /** 携带的表情包 id 列表（对应 lib/stickers.ts） */
  stickers: string[];
  created_at: string;
  /** 由公开墙补充的说明性占位内容，不是用户提交 */
  is_placeholder?: boolean;
}

export interface NewComment extends IncidentDetails {
  nickname: string;
  message: string;
  stickers?: string[];
  /** 选填，仅存库，永不对外展示 */
  email?: string | null;
  /** 请求来源风控字段，仅存库，永不对外展示 */
  ip_hash?: string;
  ip_country?: string | null;
  user_agent?: string | null;
}

export interface PetitionSignature {
  id: string;
  nickname: string;
  created_at: string;
}

export interface NewPetitionSignature {
  nickname: string;
  /** 选填，仅存库，永不通过公开接口返回 */
  email?: string | null;
  contact_opt_in: boolean;
  /** 请求来源风控字段，仅存库，永不通过公开接口返回 */
  ip_hash?: string;
  ip_country?: string | null;
  user_agent?: string | null;
}
