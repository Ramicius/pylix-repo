import pino from "pino";

// Initialize and export a Pino logger instance with environment-based configuration
export const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  transport: process.env.NODE_ENV === "development"
    ? { target: "pino-pretty", options: { colorize: true } }
    : undefined
});