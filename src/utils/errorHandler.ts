// ==========================================
// Error Handler Utility
// ==========================================

export class AppError extends Error {
  code: string;
  isRetryable: boolean;
  statusCode: number;

  constructor(
    message: string,
    code: string,
    isRetryable: boolean = false,
    statusCode: number = 500,
  ) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.isRetryable = isRetryable;
    this.statusCode = statusCode;
  }
}

export function handleError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof Error) {
    // Supabase errors
    if ("code" in error) {
      const code = (error as { code: string }).code;
      switch (code) {
        case "PGRST301":
          return new AppError(
            "Authentication required",
            "AUTH_REQUIRED",
            false,
            401,
          );
        case "23505":
          return new AppError("Record already exists", "DUPLICATE", false, 409);
        case "42501":
          return new AppError("Permission denied", "FORBIDDEN", false, 403);
        default:
          return new AppError(error.message, code, true, 500);
      }
    }

    // Network errors
    if (error.message.includes("fetch") || error.message.includes("network")) {
      return new AppError(
        "Network unavailable. Data saved offline.",
        "NETWORK_ERROR",
        true,
        0,
      );
    }

    return new AppError(error.message, "UNKNOWN", true, 500);
  }

  return new AppError("An unexpected error occurred", "UNKNOWN", true, 500);
}

export function isNetworkError(error: unknown): boolean {
  if (error instanceof AppError) {
    return error.code === "NETWORK_ERROR";
  }
  if (error instanceof Error) {
    return (
      error.message.includes("fetch") ||
      error.message.includes("network") ||
      error.message.includes("Failed to fetch")
    );
  }
  return false;
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof AppError) return error.message;
  if (error instanceof Error) return error.message;
  return "An unexpected error occurred";
}
