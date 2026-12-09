import { useState } from 'react';
import { Radio, Play } from 'lucide-react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import VideoPlayer from '../../components/VideoPlayer/VideoPlayer';
import { LIVE_CHANNELS } from '../../utils/constants';

export default function LiveTV() {
  const [activeChannel, setActiveChannel] = useState(LIVE_CHANNELS[0]);

  return (
    <div className="min-h-screen bg-[#0F171E] text-white flex flex-col">
      <Header />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-8 space-y-8">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <Radio className="w-7 h-7 text-[#00A8E1]" />
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold">
                Live TV Channels
              </h1>
              <p className="text-xs sm:text-sm text-[#AAB4BE]">
                Always-on curated demo channels powered by open cinema streams
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full bg-red-500/15 border border-red-500/40 px-3 py-1 text-xs font-bold text-red-400">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            ON AIR NOW
          </span>
        </div>

        {/* Active Channel Player */}
        <section className="space-y-4">
          <div className="rounded-xl bg-[#19232D] border border-white/10 p-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#00A8E1]">
                {activeChannel.category}
              </span>
              <h2 className="font-display text-lg sm:text-xl font-bold">
                {activeChannel.name} — {activeChannel.program}
              </h2>
            </div>
            <p className="text-xs text-[#AAB4BE]">
              {activeChannel.description}
            </p>
          </div>

          <VideoPlayer
            title={`${activeChannel.name}: ${activeChannel.program}`}
            streamUrl={activeChannel.streamUrl}
            streamCredit={`${activeChannel.name} — Demo Broadcast Stream`}
          />
        </section>

        {/* Channel Guide */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold">Channel Guide</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {LIVE_CHANNELS.map((channel) => {
              const selected = channel.id === activeChannel.id;
              return (
                <button
                  key={channel.id}
                  type="button"
                  onClick={() => setActiveChannel(channel)}
                  className={`text-left rounded-xl p-5 border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#1E2C3A] border-[#00A8E1] shadow-lg shadow-[#00A8E1]/15'
                      : 'bg-[#19232D] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-[#00A8E1]">
                      {channel.category}
                    </span>
                    <span className="rounded bg-red-500/20 px-2 py-0.5 text-[10px] font-bold text-red-400">
                      {channel.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {channel.name}
                  </h3>
                  <p className="text-sm font-medium text-[#D3DCE6] mt-1">
                    {channel.program}
                  </p>
                  <p className="text-xs text-[#AAB4BE] mt-2 line-clamp-2">
                    {channel.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A8E1]">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    {selected ? 'Currently Watching' : 'Tune In'}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
