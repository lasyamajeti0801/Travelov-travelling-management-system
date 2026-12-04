import * as http from 'http';
import * as url from 'url';
import { AuthenticatedUser, ResponseBuilder } from './response-builder';
import { HttpException } from './http.exceptions';

export interface ExtendedRequest extends http.IncomingMessage {
  path: string;
  ip: string;
  query: Record<string, string>;
  params: Record<string, string>;
  body: Record<string, unknown>;
  user?: AuthenticatedUser;
}

export type RouteHandler = (req: ExtendedRequest, res: http.ServerResponse) => Promise<unknown> | unknown;
export type Middleware = (req: ExtendedRequest, res: http.ServerResponse, next: () => Promise<void>) => Promise<void>;

interface RouteDefinition {
  method: string;
  pattern: RegExp;
  paramNames: string[];
  handler: RouteHandler;
  middlewares: Middleware[];
}

export class TravelovRouter {
  private routes: RouteDefinition[] = [];
  private globalMiddlewares: Middleware[] = [];

  use(middleware: Middleware): void {
    this.globalMiddlewares.push(middleware);
  }

  private addRoute(method: string, path: string, handler: RouteHandler, middlewares: Middleware[] = []): void {
    const paramNames: string[] = [];
    const regexPath = path.replace(/:([a-zA-Z0-9_]+)/g, (_, name) => {
      paramNames.push(name);
      return '([^/]+)';
    });

    const pattern = new RegExp(`^${regexPath}$`);
    this.routes.push({
      method,
      pattern,
      paramNames,
      handler,
      middlewares
    });
  }

  get(path: string, handler: RouteHandler, ...middlewares: Middleware[]): void {
    this.addRoute('GET', path, handler, middlewares);
  }

  post(path: string, handler: RouteHandler, ...middlewares: Middleware[]): void {
    this.addRoute('POST', path, handler, middlewares);
  }

  put(path: string, handler: RouteHandler, ...middlewares: Middleware[]): void {
    this.addRoute('PUT', path, handler, middlewares);
  }

  patch(path: string, handler: RouteHandler, ...middlewares: Middleware[]): void {
    this.addRoute('PATCH', path, handler, middlewares);
  }

  delete(path: string, handler: RouteHandler, ...middlewares: Middleware[]): void {
    this.addRoute('DELETE', path, handler, middlewares);
  }

  async handleRequest(rawReq: http.IncomingMessage, rawRes: http.ServerResponse): Promise<void> {
    const parsedUrl = url.parse(rawReq.url || '/', true);
    const pathname = parsedUrl.pathname || '/';

    const req = rawReq as ExtendedRequest;
    req.path = pathname;
    req.ip = (rawReq.headers['x-forwarded-for'] as string) || rawReq.socket.remoteAddress || '127.0.0.1';
    req.query = (parsedUrl.query as Record<string, string>) || {};
    req.params = {};
    req.body = {};

    // Standard CORS and Security headers
    rawRes.setHeader('Access-Control-Allow-Origin', '*');
    rawRes.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    rawRes.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
    rawRes.setHeader('Content-Type', 'application/json');

    if (req.method === 'OPTIONS') {
      rawRes.statusCode = 204;
      rawRes.end();
      return;
    }

    // Parse JSON body for mutation requests
    if (['POST', 'PUT', 'PATCH'].includes(req.method || '')) {
      req.body = await this.parseJsonBody(rawReq);
    }

    // Find matching route
    let matchedRoute: RouteDefinition | null = null;
    for (const route of this.routes) {
      if (route.method === req.method) {
        const match = pathname.match(route.pattern);
        if (match) {
          matchedRoute = route;
          route.paramNames.forEach((name, idx) => {
            req.params[name] = match[idx + 1] || '';
          });
          break;
        }
      }
    }

    if (!matchedRoute) {
      rawRes.statusCode = 404;
      rawRes.end(JSON.stringify(ResponseBuilder.error(`Route ${req.method} ${pathname} not found`, 'NOT_FOUND')));
      return;
    }

    try {
      const allMiddlewares = [...this.globalMiddlewares, ...matchedRoute.middlewares];
      let middlewareIdx = 0;

      const runNext = async (): Promise<void> => {
        if (middlewareIdx < allMiddlewares.length) {
          const mw = allMiddlewares[middlewareIdx++];
          if (mw) {
            await mw(req, rawRes, runNext);
          }
        } else {
          const result = await matchedRoute!.handler(req, rawRes);
          if (!rawRes.writableEnded) {
            rawRes.statusCode = 200;
            rawRes.end(JSON.stringify(ResponseBuilder.success(result)));
          }
        }
      };

      await runNext();
    } catch (err: unknown) {
      const httpErr = err instanceof HttpException
        ? err
        : new HttpException(500, (err as Error).message || 'Internal Server Error');

      rawRes.statusCode = httpErr.statusCode;
      rawRes.end(JSON.stringify(ResponseBuilder.error(httpErr.message, httpErr.errorCode, httpErr.details)));
    }
  }

  private parseJsonBody(req: http.IncomingMessage): Promise<Record<string, unknown>> {
    return new Promise(resolve => {
      let data = '';
      req.on('data', chunk => {
        data += chunk;
        if (data.length > 5 * 1024 * 1024) { // 5MB limit
          req.destroy();
        }
      });
      req.on('end', () => {
        if (!data.trim()) {
          resolve({});
          return;
        }
        try {
          resolve(JSON.parse(data));
        } catch {
          resolve({});
        }
      });
    });
  }
}
