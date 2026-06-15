/**
 * EngineRigueur: Protocol for absolute precision, validation, and resilience.
 */

export class RigorError extends Error {
  constructor(public message: string, public context: Record<string, any> = {}) {
    super(message);
    this.name = 'RigorError';
  }
}

/**
 * Validates that a value is not null, undefined, or empty.
 */
export function validateRequired<T>(value: T | null | undefined, fieldName: string): T {
  if (value === null || value === undefined || (typeof value === 'string' && value.trim() === '')) {
    throw new RigorError(`Validation Failed: Field '${fieldName}' is required.`);
  }
  return value;
}

/**
 * Validates that a string length is within bounds.
 */
export function validateLength(value: string, min: number, max: number, fieldName: string): string {
  if (value.length < min || value.length > max) {
    throw new RigorError(`Validation Failed: Field '${fieldName}' must be between ${min} and ${max} characters.`);
  }
  return value;
}

/**
 * Executes a critical operation with full error boundary and logging.
 */
export async function executeRigorousOperation<T>(operation: () => Promise<T>, operationName: string): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    console.error(`[EngineRigueur] Critical Failure in ${operationName}:`, error);
    throw new RigorError(`Operation '${operationName}' failed.`, { originalError: error });
  }
}
