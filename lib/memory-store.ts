import type {
  Comment,
  NewComment,
  NewThreadPost,
  ThreadPost,
  NewPetitionSignature,
  PetitionSignature,
} from "./types";

/**
 * 内存降级存储：没有配置 Supabase 时使用。
 * 重启进程数据会丢失，只用于本地开发预览。
 */
type PreviewStore = {
  comments: Comment[];
  threadPosts: ThreadPost[];
  petitionSignatures: (PetitionSignature & Pick<NewPetitionSignature, "email" | "ip_hash">)[];
};

// Next can load the same module in separate route bundles during local development.
const preview = globalThis as typeof globalThis & { voiceWallPreview?: PreviewStore };
const { comments, threadPosts, petitionSignatures } = preview.voiceWallPreview ??= {
  comments: [], threadPosts: [], petitionSignatures: [],
};

export function listComments(limit = 50, createdAfter?: string): Comment[] {
  const visibleComments = createdAfter
    ? comments.filter((comment) => comment.created_at >= createdAfter)
    : comments;
  return visibleComments.slice(-limit).reverse();
}

export function countComments(createdAfter?: string): number {
  return createdAfter ? comments.filter((comment) => comment.created_at >= createdAfter).length : comments.length;
}

export function addComment(input: NewComment): Comment {
  const comment: Comment = {
    id: crypto.randomUUID(),
    nickname: input.nickname,
    message: input.message,
    stickers: input.stickers ?? [],
    category: input.category ?? null,
    occurred_when: input.occurred_when ?? null,
    tool_version: input.tool_version ?? null,
    evidence_note: input.evidence_note ?? null,
    created_at: new Date().toISOString(),
  };
  comments.push(comment);
  return comment;
}

export function listPetitionSignatures(limit = 12): PetitionSignature[] {
  return petitionSignatures.slice(-limit).reverse().map(({ id, nickname, created_at }) => ({ id, nickname, created_at }));
}

export function countPetitionSignatures(): number {
  return petitionSignatures.length;
}

export function addPetitionSignature(
  input: NewPetitionSignature
): PetitionSignature | null {
  const duplicate = petitionSignatures.some((row) =>
    input.email ? row.email === input.email : row.ip_hash === input.ip_hash
  );
  if (duplicate) return null;
  const signature: PetitionSignature = {
    id: crypto.randomUUID(),
    nickname: input.nickname,
    created_at: new Date().toISOString(),
  };
  petitionSignatures.push({ ...signature, email: input.email, ip_hash: input.ip_hash });
  return signature;
}

export function listThreadPosts(threadId: string, before: number | null, limit: number) {
  return threadPosts.filter((post) => post.thread_id === threadId && (before === null || post.id < before))
    .slice(-limit).reverse();
}

export function addThreadPost(input: NewThreadPost): ThreadPost {
  const post = { ...input, id: threadPosts.length + 1, created_at: new Date().toISOString() };
  threadPosts.push(post);
  return post;
}
