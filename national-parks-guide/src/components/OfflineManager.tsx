import React, { useState, useEffect } from 'react';
import { HardDrive, Download, Trash2, CheckCircle2, RefreshCw, Layers, Database, ShieldCheck, AlertCircle } from 'lucide-react';
import { OfflinePack } from '../types';
import { getStorageQuotaInfo, StorageQuotaInfo, downloadOfflinePack, deleteOfflinePack } from '../services/tileCache';
import { db } from '../db/database';

interface OfflineManagerProps {
  packs: OfflinePack[];
  onRefreshPacks: () => void;
}

export const OfflineManager: React.FC<OfflineManagerProps> = ({ packs, onRefreshPacks }) => {
  const [storageInfo, setStorageInfo] = useState<StorageQuotaInfo>({ usedMB: 245, totalMB: 5120, percentUsed: 4.8 });
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);

  const fetchStorage = async () => {
    const info = await getStorageQuotaInfo();
    setStorageInfo(info);
  };

  useEffect(() => {
    fetchStorage();
  }, [packs]);

  const handleStartDownload = async (packId: string) => {
    setDownloadingId(packId);
    setDownloadProgress(5);
    await downloadOfflinePack(packId, (progress) => {
      setDownloadProgress(progress);
    });
    setDownloadingId(null);
    fetchStorage();
    onRefreshPacks();
  };

  const handleDeletePack = async (packId: string) => {
    await deleteOfflinePack(packId);
    fetchStorage();
    onRefreshPacks();
  };

  const handleClearAllPacks = async () => {
    for (const pack of packs) {
      await deleteOfflinePack(pack.id || pack.parkId);
    }
    fetchStorage();
    onRefreshPacks();
  };

  return (
    <div className="bg-slate-900/90 backdrop-blur-xl rounded-2xl p-6 border border-slate-800 shadow-2xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-amber-950 border border-amber-500/30 text-amber-400">
              <HardDrive className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Offline Map Pack Manager</h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">Download vector & raster tiles for remote backcountry areas with no cell coverage</p>
        </div>

        <button
          onClick={handleClearAllPacks}
          className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/60 text-xs font-bold text-rose-300 transition"
        >
          <Trash2 className="w-4 h-4 text-rose-400" />
          <span>Clear All Cache</span>
        </button>
      </div>

      {/* Storage Quota Usage Meter */}
      <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2 font-semibold text-slate-200">
            <Database className="w-4 h-4 text-cyan-400" />
            <span>IndexedDB Storage Quota Usage</span>
          </div>
          <span className="font-mono text-slate-400">
            <strong className="text-emerald-400">{storageInfo.usedMB} MB</strong> used of {storageInfo.totalMB} MB
          </span>
        </div>

        <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-800">
          <div
            className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 h-full transition-all duration-500"
            style={{ width: `${storageInfo.percentUsed}%` }}
          />
        </div>
      </div>

      {/* Map Tile Packs Grid */}
      <div className="space-y-3">
        <div className="text-xs font-bold uppercase text-slate-400 tracking-wider">
          Available Park Map Packs
        </div>

        {packs.map(pack => {
          const packId = pack.id || pack.parkId;
          const isDownloading = downloadingId === packId;
          const isDownloaded = pack.status === 'downloaded';

          return (
            <div
              key={packId}
              className={`p-4 rounded-xl border transition-all space-y-3 ${
                isDownloaded
                  ? 'bg-emerald-950/20 border-emerald-500/40'
                  : 'bg-slate-950/60 border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2.5 rounded-xl border ${isDownloaded ? 'bg-emerald-950 border-emerald-500/50 text-emerald-400' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      {pack.parkName || pack.parkId}
                      {isDownloaded && (
                        <span className="flex items-center space-x-1 text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span>READY OFFLINE</span>
                        </span>
                      )}
                    </h4>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {pack.sizeMB || 45} MB • ~{pack.tileCount || 350} map tiles {pack.lastUpdated ? `• Downloaded ${pack.lastUpdated}` : ''}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="shrink-0">
                  {isDownloaded ? (
                    <button
                      onClick={() => handleDeletePack(packId)}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-rose-950/50 text-slate-400 hover:text-rose-400 border border-slate-800 text-xs font-bold transition flex items-center space-x-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  ) : isDownloading ? (
                    <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Downloading {downloadProgress}%</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleStartDownload(packId)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-950/50 transition flex items-center space-x-1.5"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Pack ({pack.sizeMB || 45} MB)</span>
                    </button>
                  )}
                </div>
              </div>


              {/* Progress bar during download */}
              {isDownloading && (
                <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-800">
                  <div
                    className="bg-cyan-400 h-full transition-all duration-300"
                    style={{ width: `${downloadProgress}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
