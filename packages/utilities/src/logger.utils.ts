export type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  context: string;
  message: string;
  data?: Record<string, unknown>;
  error?: {
    name: string;
    message: string;
    stack?: string;
  };
}

export class TravelovLogger {
  constructor(private readonly context: string) {}

  private log(level: LogLevel, message: string, data?: Record<string, unknown>, err?: Error): void {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      context: this.context,
      message,
      ...(data && { data }),
      ...(err && {
        error: {
          name: err.name,
          message: err.message,
          stack: err.stack
        }
      })
    };

    const formatted = `[${entry.timestamp}] [${entry.level}] [${entry.context}] ${entry.message}`;
    if (level === 'ERROR') {
      console.error(formatted, data || '', err || '');
    } else if (level === 'WARN') {
      console.warn(formatted, data || '');
    } else {
      console.log(formatted, data || '');
    }
  }

  debug(message: string, data?: Record<string, unknown>): void {
    this.log('DEBUG', message, data);
  }

  info(message: string, data?: Record<string, unknown>): void {
    this.log('INFO', message, data);
  }

  warn(message: string, data?: Record<string, unknown>): void {
    this.log('WARN', message, data);
  }

  error(message: string, err?: Error, data?: Record<string, unknown>): void {
    this.log('ERROR', message, data, err);
  }
}
