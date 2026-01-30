import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, GitBranch, GitMerge, GitCommit } from "lucide-react";

export default function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const res = await fetch("https://webhook-repo-56x8.onrender.com/events");
      const data = await res.json();
      setEvents(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEvents();
    const interval = setInterval(fetchEvents, 15000); //req every 15 seconds
    return () => clearInterval(interval);
  }, []);

   const formatEvent = (e) => {
    const time = new Date(e.timestamp).toLocaleString();
    return { ...e, formattedTime: time };
  };

  const pushEvents = events.filter((e) => e.event_type === "push");
  const pullRequestEvents = events.filter((e) => e.event_type === "pull_request");
  const mergeEvents = events.filter((e) => e.event_type === "merge");

  const EventCard = ({ event, icon: Icon }) => {
    const formatted = formatEvent(event);
    return (
      <div className="event-card group relative overflow-hidden">
        <div className="rainbow-border"></div>
        <div className="event-content">
          <div className="flex items-start gap-3">
            <div className="mt-1 flex-shrink-0">
              <Icon className="w-5 h-5 text-blue-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-base font-semibold text-white">
                {event.author}
              </p>
              <p className="text-sm text-gray-300 mt-1.5 leading-relaxed">
                {event.event_type === "push" && (
                  <>pushed to <span className="font-bold text-green-400 bg-green-400/10 px-2 py-0.5 rounded">{event.to_branch}</span></>
                )}
                {event.event_type === "pull_request" && (
                  <>submitted a pull request from <span className="font-bold text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded">{event.from_branch}</span> to <span className="font-bold text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded">{event.to_branch}</span></>
                )}
                {event.event_type === "merge" && (
                  <>merged <span className="font-bold text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded">{event.from_branch}</span> to <span className="font-bold text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded">{event.to_branch}</span></>
                )}
              </p>
              <p className="text-xs text-gray-400 mt-2 font-medium">{formatted.formattedTime}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8">
      <style>{`
        .event-card {
          position: relative;
          background: #1a1a1a;
          border-radius: 12px;
          padding: 2px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }

        .event-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.6);
        }

        .rainbow-border {
          position: absolute;
          inset: 0;
          border-radius: 12px;
          padding: 2px;
          background: linear-gradient(
            90deg,
            #ff0000,
            #ff7f00,
            #ffff00,
            #00ff00,
            #0000ff,
            #4b0082,
            #9400d3,
            #ff0000
          );
          background-size: 200% 200%;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .event-card:hover .rainbow-border {
          opacity: 1;
          animation: rainbow-rotate 3s linear infinite;
        }

        @keyframes rainbow-rotate {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 200% 50%;
          }
        }

        .event-content {
          background: #1a1a1a;
          border-radius: 10px;
          padding: 1rem;
          position: relative;
          z-index: 1;
        }

        .section-title {
          color: #e5e5e5;
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid #2a2a2a;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .empty-state {
          text-align: center;
          padding: 2rem;
          color: #4a4a4a;
          font-size: 0.875rem;
        }
      `}</style>


      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">
            GitHub Repository Activity
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="animate-spin w-10 h-10 text-gray-400" />
          </div>
        ) : (
          <div className="space-y-8">
            <Card className="bg-black/40 backdrop-blur-sm shadow-2xl border-gray-800">
              <CardContent className="p-6">
                <h2 className="section-title">
                  <GitCommit className="w-5 h-5" />
                  Push Events
                </h2>
                {pushEvents.length > 0 ? (
                  <div className="space-y-3">
                    {pushEvents.map((e) => (
                      <EventCard key={e._id} event={e} icon={GitCommit} />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">No push events yet</div>
                )}
              </CardContent>
            </Card>
            <Card className="bg-black/40 backdrop-blur-sm shadow-2xl border-gray-800">
              <CardContent className="p-6">
                <h2 className="section-title">
                  <GitBranch className="w-5 h-5" />
                  Pull Request Events
                </h2>
                {pullRequestEvents.length > 0 ? (
                  <div className="space-y-3">
                    {pullRequestEvents.map((e) => (
                      <EventCard key={e._id} event={e} icon={GitBranch} />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">No pull request events yet</div>
                )}
              </CardContent>
            </Card>
            <Card className="bg-black/40 backdrop-blur-sm shadow-2xl border-gray-800">
              <CardContent className="p-6">
                <h2 className="section-title">
                  <GitMerge className="w-5 h-5" />
                  Merge Events
                </h2>
                {mergeEvents.length > 0 ? (
                  <div className="space-y-3">
                    {mergeEvents.map((e) => (
                      <EventCard key={e._id} event={e} icon={GitMerge} />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">No merge events yet</div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
