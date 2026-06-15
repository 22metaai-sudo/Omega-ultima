
export interface Message {
  id: string;
  role: 'user' | 'asi';
  content: string;
  timestamp: Date;
  modelUsed?: string;
  files?: Array<{ name: string; type: string; size: number; data?: string }>;
  generatedImages?: Array<{ url: string; prompt: string; timestamp: Date }>;
  generatedAudio?: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: Date;
  canvasContent?: string;
}

const DB_NAME = 'OmegaArchonDB';
const DB_VERSION = 1;
const STORE_NAME = 'history';

export const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
  });
};

export const saveConversations = async (conversations: Conversation[]): Promise<void> => {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);

    // Clear existing and add all
    const clearRequest = store.clear();
    clearRequest.onsuccess = () => {
      conversations.forEach(conv => {
        store.add(conv);
      });
    };

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
};

export const loadConversations = async (): Promise<Conversation[]> => {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();

    request.onsuccess = () => {
      const data = request.result.map((c: any) => ({
        ...c,
        updatedAt: new Date(c.updatedAt),
        messages: c.messages.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }))
      }));
      // Sort by updatedAt descending
      data.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
      resolve(data);
    };
    request.onerror = () => reject(request.error);
  });
};
