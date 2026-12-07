import React, { useState } from 'react';
import {
  Smartphone,
  X,
  Download,
  Copy,
  Check,
  Globe,
  Package,
  Layers,
  Terminal,
  ExternalLink,
  Info,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface AndroidSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  appUrl: string;
}

export const AndroidSetupModal: React.FC<AndroidSetupModalProps> = ({
  isOpen,
  onClose,
  appUrl,
}) => {
  const [activeTab, setActiveTab] = useState<'pwa' | 'pwabuilder' | 'capacitor' | 'files'>('pwa');
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentOrigin = typeof window !== 'undefined' ? window.location.origin : appUrl;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(key);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const capacitorConfig = `{
  "appId": "com.freshcart.app",
  "appName": "FreshCart",
  "webDir": "dist",
  "bundledWebRuntime": false,
  "server": {
    "androidScheme": "https"
  }
}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-3 sm:p-4 animate-fade-in overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] my-auto">
        {/* Modal Header */}
        <div className="bg-[#006e2f] text-white p-5 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-white text-[#006e2f] flex items-center justify-center font-bold">
              <Smartphone className="w-5 h-5" />
            </div>
            <span className="bg-amber-400 text-amber-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
              Android Guide
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold">
            How to Run FreshCart on Mobile Android
          </h2>
          <p className="text-xs text-emerald-100 mt-1 max-w-lg">
            Choose your preferred method below to install FreshCart on any Android phone or build a native APK.
          </p>

          {/* Navigation Tabs */}
          <div className="flex gap-1 mt-4 overflow-x-auto no-scrollbar pt-2 border-t border-emerald-700/60">
            <button
              onClick={() => setActiveTab('pwa')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'pwa'
                  ? 'bg-white text-[#006e2f] shadow-xs'
                  : 'text-emerald-100 hover:bg-emerald-800/50'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>1. Instant PWA (Recommended)</span>
            </button>

            <button
              onClick={() => setActiveTab('pwabuilder')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'pwabuilder'
                  ? 'bg-white text-[#006e2f] shadow-xs'
                  : 'text-emerald-100 hover:bg-emerald-800/50'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>2. Convert to APK (PWABuilder)</span>
            </button>

            <button
              onClick={() => setActiveTab('capacitor')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'capacitor'
                  ? 'bg-white text-[#006e2f] shadow-xs'
                  : 'text-emerald-100 hover:bg-emerald-800/50'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>3. Native Capacitor APK</span>
            </button>

            <button
              onClick={() => setActiveTab('files')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'files'
                  ? 'bg-white text-[#006e2f] shadow-xs'
                  : 'text-emerald-100 hover:bg-emerald-800/50'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Manifest & Service Worker</span>
            </button>
          </div>
        </div>

        {/* Tab Content Area */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4 text-xs">
          {/* TAB 1: PWA */}
          {activeTab === 'pwa' && (
            <div className="space-y-4">
              <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#006e2f] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">
                    Instant 1-Tap Installation (No Coding Needed)
                  </h4>
                  <p className="text-gray-600 mt-0.5">
                    FreshCart is fully configured as a Progressive Web App (PWA) with manifest.json and offline Service Worker.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h5 className="font-bold text-gray-900 uppercase tracking-wider text-[11px]">
                  Step-by-step for Android:
                </h5>

                <div className="grid gap-2.5">
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="w-6 h-6 rounded-full bg-[#006e2f] text-white font-bold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <div>
                      <p className="font-bold text-gray-900">Open App URL in Google Chrome on Android</p>
                      <div className="mt-1 flex items-center gap-2">
                        <code className="bg-white px-2 py-1 rounded-md text-gray-800 font-mono text-[11px] border border-gray-200 truncate max-w-xs">
                          {currentOrigin}
                        </code>
                        <button
                          onClick={() => handleCopy(currentOrigin, 'url')}
                          className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded-md text-gray-700 font-semibold text-[10px] flex items-center gap-1 cursor-pointer"
                        >
                          {copiedIndex === 'url' ? <Check className="w-3 h-3 text-[#006e2f]" /> : <Copy className="w-3 h-3" />}
                          <span>Copy</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="w-6 h-6 rounded-full bg-[#006e2f] text-white font-bold flex items-center justify-center shrink-0">
                      2
                    </span>
                    <div>
                      <p className="font-bold text-gray-900">Tap the 3 dots menu in Chrome</p>
                      <p className="text-gray-500 mt-0.5">
                        Located at the top-right corner of Chrome on Android.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="w-6 h-6 rounded-full bg-[#006e2f] text-white font-bold flex items-center justify-center shrink-0">
                      3
                    </span>
                    <div>
                      <p className="font-bold text-gray-900">
                        Tap "Add to Home Screen" or "Install App"
                      </p>
                      <p className="text-gray-500 mt-0.5">
                        FreshCart will be added to your Android app drawer with its native green icon and launch fullscreen without browser bars!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PWABuilder */}
          {activeTab === 'pwabuilder' && (
            <div className="space-y-4">
              <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-100 flex items-start gap-3">
                <Package className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">
                    Convert Web App URL to Android APK / AAB
                  </h4>
                  <p className="text-gray-600 mt-0.5">
                    Use Microsoft's free <strong>PWABuilder</strong> tool to generate an APK or Google Play Store bundle (.aab) in 1 minute.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <ol className="list-decimal list-inside space-y-2 text-gray-700 font-medium">
                  <li>
                    Copy your live app URL:
                    <div className="my-1.5 flex items-center gap-2">
                      <code className="bg-gray-100 px-2.5 py-1 rounded-lg text-gray-900 font-mono text-[11px] border border-gray-200">
                        {currentOrigin}
                      </code>
                      <button
                        onClick={() => handleCopy(currentOrigin, 'url2')}
                        className="px-2.5 py-1 bg-[#006e2f] text-white rounded-lg font-bold text-[10px] flex items-center gap-1 cursor-pointer"
                      >
                        {copiedIndex === 'url2' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>Copy URL</span>
                      </button>
                    </div>
                  </li>
                  <li>
                    Visit{' '}
                    <a
                      href="https://www.pwabuilder.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#006e2f] font-bold underline inline-flex items-center gap-0.5"
                    >
                      PWABuilder.com <ExternalLink className="w-3 h-3" />
                    </a>
                  </li>
                  <li>Paste the URL and click <strong>"Start"</strong>.</li>
                  <li>Click <strong>"Build My PWA"</strong> and select <strong>Android</strong>.</li>
                  <li>Download the <code>.apk</code> file to install directly or <code>.aab</code> for Google Play Console!</li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 3: Capacitor */}
          {activeTab === 'capacitor' && (
            <div className="space-y-4">
              <div className="p-3.5 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-start gap-3">
                <Terminal className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">
                    Build Native APK via Capacitor & Android Studio
                  </h4>
                  <p className="text-gray-600 mt-0.5">
                    Run these commands in your project terminal to open in Android Studio and build a native APK.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-800">Terminal CLI Commands:</span>
                  <button
                    onClick={() =>
                      handleCopy(
                        `npm install @capacitor/core @capacitor/cli\nnpx cap init FreshCart com.freshcart.app --web-dir dist\nnpx cap add android\nnpm run build\nnpx cap copy android\nnpx cap open android`,
                        'cli'
                      )
                    }
                    className="px-2 py-1 bg-[#006e2f] text-white rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    {copiedIndex === 'cli' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>Copy All Commands</span>
                  </button>
                </div>

                <pre className="bg-gray-900 text-emerald-400 p-3 rounded-2xl text-[11px] font-mono overflow-x-auto leading-relaxed shadow-inner">
{`# 1. Install Capacitor dependencies
npm install @capacitor/core @capacitor/cli

# 2. Initialize Capacitor
npx cap init FreshCart com.freshcart.app --web-dir dist

# 3. Add Android platform
npx cap add android

# 4. Build web bundle & copy to Android project
npm run build
npx cap copy android

# 5. Open in Android Studio & click "Build APK"
npx cap open android`}
                </pre>
              </div>

              <div className="pt-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-gray-800">capacitor.config.json:</span>
                  <button
                    onClick={() => handleCopy(capacitorConfig, 'capconfig')}
                    className="px-2 py-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                  >
                    {copiedIndex === 'capconfig' ? <Check className="w-3 h-3 text-[#006e2f]" /> : <Copy className="w-3 h-3" />}
                    <span>Copy Config</span>
                  </button>
                </div>
                <pre className="bg-gray-100 text-gray-800 p-3 rounded-xl text-[11px] font-mono overflow-x-auto">
                  {capacitorConfig}
                </pre>
              </div>
            </div>
          )}

          {/* TAB 4: Files */}
          {activeTab === 'files' && (
            <div className="space-y-4">
              <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900">public/manifest.json</span>
                  <span className="text-[10px] bg-green-100 text-[#006e2f] font-bold px-2 py-0.5 rounded-full">
                    Active
                  </span>
                </div>
                <p className="text-gray-500">
                  Configures app name, standalone mobile mode, brand theme color (<code>#006e2f</code>), and icons.
                </p>
              </div>

              <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-gray-900">public/sw.js (Service Worker)</span>
                  <span className="text-[10px] bg-green-100 text-[#006e2f] font-bold px-2 py-0.5 rounded-full">
                    Active
                  </span>
                </div>
                <p className="text-gray-500">
                  Enables caching and offline launch capability for Android PWA standard.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-white border-t border-gray-100 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1.5 text-gray-500 text-[11px] font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#006e2f]" />
            <span>PWA & Manifest ready for Android</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#006e2f] hover:bg-[#005321] text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
