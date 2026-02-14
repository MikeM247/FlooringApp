export interface StoragePutInput {
  path: string;
  content: string;
}

export interface StorageService {
  put(input: StoragePutInput): Promise<{ publicUrl: string }>;
}
