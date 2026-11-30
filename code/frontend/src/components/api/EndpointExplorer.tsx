import React, { useEffect, useMemo, useState } from 'react';
import { Search, Play, Server, RefreshCw } from 'lucide-react';
import { api } from '../../lib/api';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface EndpointEntry {
  method: HttpMethod;
  path: string;
  controller: string;
}

interface EndpointRegistryResponse {
  total: number;
  filtered: number;
  byMethod: Record<HttpMethod, number>;
  endpoints: EndpointEntry[];
}

const METHOD_STYLES: Record<HttpMethod, string> = {
  GET: 'bg-[#00e572] text-[#09090b] border-[#09090b]',
  POST: 'bg-[#3b82f6] text-white border-[#09090b]',
  PUT: 'bg-[#faff00] text-[#09090b] border-[#09090b]',
  PATCH: 'bg-[#f59e0b] text-[#09090b] border-[#09090b]',
  DELETE: 'bg-[#ff3366] text-white border-[#09090b]',
};

export function EndpointExplorer() {
  const [registry, setRegistry] = useState<EndpointRegistryResponse | null>(null);
  const [methodFilter, setMethodFilter] = useState<'ALL' | HttpMethod>('ALL');
  const [query, setQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [testResult, setTestResult] = useState<{ path: string; status: string; payload: string } | null>(null);

  const loadRegistry = async (showSpinner = true) => {
    if (showSpinner) setLoading(true);
    setError('');
    try {
      const res: EndpointRegistryResponse = await api('/endpoints');
      setRegistry(res);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load endpoint registry');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    api('/endpoints')
      .then((res: EndpointRegistryResponse) => {
        if (active) setRegistry(res);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load endpoint registry');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const filteredEndpoints = useMemo(() => {
    if (!registry?.endpoints) return [];
    const needle = query.trim().toLowerCase();
    return registry.endpoints.filter((ep) => {
      if (methodFilter !== 'ALL' && ep.method !== methodFilter) return false;
      if (!needle) return true;
      return (
        ep.path.toLowerCase().includes(needle) ||
        ep.controller.toLowerCase().includes(needle) ||
        ep.method.toLowerCase().includes(needle)
      );
    });
  }, [registry, methodFilter, query]);

  const handleTestGet = async (path: string) => {
    const cleanPath = path.replace(/^\/api/, '').replace(/\{[^}]+\}/g, '1');
    try {
      const data = await api(cleanPath);
      setTestResult({
        path,
        status: '200 OK',
        payload: JSON.stringify(data, null, 2).slice(0, 600),
      });
    } catch (err: unknown) {
      setTestResult({
        path,
        status: 'ERROR / AUTH',
        payload: err instanceof Error ? err.message : 'Request failed',
      });
    }
  };

  return (
    <div className="p-6 border-2 border-[var(--border-color)] bg-[var(--surface-color)] shadow-[var(--brutal-shadow)] space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-[var(--border-color)]">
        <div>
          <div className="flex items-center gap-2">
            <Server size={18} className="text-[#00e572]" />
            <h3 className="text-lg font-extrabold tracking-tight">
              Live Spring Boot REST API Registry ({registry?.total ?? '500+'} Endpoints)
            </h3>
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Introspected directly from Spring <code className="font-mono">RequestMappingHandlerMapping</code> across GET, POST, PUT, PATCH, and DELETE.
          </p>
        </div>
        <button
          type="button"
          onClick={loadRegistry}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold border-2 border-[var(--border-color)] bg-[var(--bg-color)] shadow-[var(--brutal-shadow-sm)] hover:bg-[#faff00] hover:text-[#09090b] transition-colors"
        >
          <RefreshCw size={13} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Method Summary Counters */}
      {registry && (
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
          <button
            type="button"
            onClick={() => setMethodFilter('ALL')}
            className={`p-2.5 border-2 border-[var(--border-color)] text-left transition-all ${
              methodFilter === 'ALL' ? 'bg-[#faff00] text-[#09090b] shadow-[var(--brutal-shadow-sm)]' : 'bg-[var(--bg-color)]'
            }`}
          >
            <div className="text-[10px] font-mono font-bold uppercase">ALL</div>
            <div className="text-xl font-extrabold">{registry.total}</div>
          </button>
          {(['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] as HttpMethod[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMethodFilter(m)}
              className={`p-2.5 border-2 border-[var(--border-color)] text-left transition-all ${
                methodFilter === m ? 'ring-2 ring-[var(--border-color)] shadow-[var(--brutal-shadow-sm)] bg-[var(--bg-color)]' : 'bg-[var(--bg-color)] opacity-90 hover:opacity-100'
              }`}
            >
              <span className={`inline-block px-1.5 py-0.5 text-[10px] font-mono font-bold border ${METHOD_STYLES[m]}`}>
                {m}
              </span>
              <div className="text-xl font-extrabold mt-1">{registry.byMethod[m] ?? 0}</div>
            </button>
          ))}
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 536+ endpoints by path, method, or controller (e.g. /api/v1/academics, gate-passes, DELETE)..."
          className="w-full pl-9 pr-4 py-2 text-xs font-mono bg-[var(--bg-color)] border-2 border-[var(--border-color)]"
        />
      </div>

      {error && (
        <div className="p-3 border-2 border-[#ff3366] bg-[#ff3366]/10 text-xs font-semibold text-[#ff3366]">
          {error}
        </div>
      )}

      {testResult && (
        <div className="p-4 border-2 border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold">{testResult.path}</span>
            <span className="px-2 py-0.5 border border-[var(--border-color)] bg-[#00e572] text-[#09090b] font-bold">
              {testResult.status}
            </span>
          </div>
          <pre className="text-[11px] font-mono overflow-x-auto max-h-40 text-[var(--text-muted)]">{testResult.payload}</pre>
        </div>
      )}

      {/* Endpoint Table */}
      <div className="max-h-96 overflow-y-auto border-2 border-[var(--border-color)] bg-[var(--bg-color)]">
        {loading ? (
          <div className="p-6 text-xs font-mono text-[var(--text-muted)]">Loading Spring Boot endpoint mappings...</div>
        ) : (
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-[var(--surface-color)] border-b-2 border-[var(--border-color)]">
              <tr>
                <th className="px-3 py-2 font-bold">Method</th>
                <th className="px-3 py-2 font-bold">Endpoint Path</th>
                <th className="px-3 py-2 font-bold hidden sm:table-cell">Controller</th>
                <th className="px-3 py-2 font-bold text-right">Test</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]/30">
              {filteredEndpoints.slice(0, 150).map((ep, idx) => (
                <tr key={`${ep.method}-${ep.path}-${idx}`} className="hover:bg-[var(--surface-color)]">
                  <td className="px-3 py-2">
                    <span className={`inline-block px-2 py-0.5 text-[10px] font-mono font-bold border ${METHOD_STYLES[ep.method]}`}>
                      {ep.method}
                    </span>
                  </td>
                  <td className="px-3 py-2 font-mono text-[11px] font-semibold">{ep.path}</td>
                  <td className="px-3 py-2 text-[11px] text-[var(--text-muted)] hidden sm:table-cell">{ep.controller}</td>
                  <td className="px-3 py-2 text-right">
                    {ep.method === 'GET' && !ep.path.includes('{') && (
                      <button
                        type="button"
                        onClick={() => handleTestGet(ep.path)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold border border-[var(--border-color)] bg-[var(--surface-color)] hover:bg-[#faff00] hover:text-[#09090b]"
                      >
                        <Play size={10} />
                        <span>Run</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="text-[11px] font-mono text-[var(--text-muted)] flex justify-between">
        <span>Showing {Math.min(filteredEndpoints.length, 150)} of {filteredEndpoints.length} matching endpoints</span>
        <span>Total registered: {registry?.total ?? 0}</span>
      </div>
    </div>
  );
}
