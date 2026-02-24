import Layout from "@/components/Layout";
import { useEffect, useState } from "react";

interface NewsItem {
  _id: string;
  title: string;
  category: string;
  date: string;
  content: string;
  imageUrl?: string;
}

export default function NewsUpdates() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/news")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setNews(data.data);
        }
      })
      .catch((err) => console.error("Error fetching news:", err))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <Layout>
      <div className="py-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-6xl font-black text-text-dark mb-6">News & Updates</h1>
        <p className="text-xl text-text-muted font-bold max-w-2xl">
          Stay tuned for the latest announcements and updates from the Lokachakra ecosystem.
        </p>

        {isLoading ? (
          <div className="mt-12 text-blue-600 font-bold text-xl animate-pulse">
            Loading latest updates...
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full px-4">
            {news.map((item) => (
              <div key={item._id} className="bg-white p-8 rounded-[40px] shadow-xl border border-blue-50 text-left hover:border-blue-200 transition-colors">
                <div className="w-full h-48 bg-blue-50 rounded-3xl mb-6 flex items-center justify-center overflow-hidden">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 w-full h-full" />
                  )}
                </div>
                <span className="text-blue-600 font-bold mb-2 block">{item.category} • {item.date}</span>
                <h3 className="text-2xl font-black text-text-dark mb-4">{item.title}</h3>
                <p className="text-text-muted font-medium mb-6 line-clamp-3">{item.content}</p>
                <button className="text-[#0030D1] font-black flex items-center gap-2 hover:translate-x-1 transition-transform">
                  Read More <span>→</span>
                </button>
              </div>
            ))}
            {news.length === 0 && (
              <p className="col-span-full text-text-muted font-bold">No updates found at the moment.</p>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
