"use client";

import { useState, useEffect } from "react";

export default function HomePage() {
 const latestArticles = [
  {
    title: "Top Cricket Betting Tips to Win More in 2026",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1200&auto=format&fit=crop",
    details: "Analyze pitch parameters, top-order form trends, and real-time live betting angles to boost your cricket wagering edge.",
    urlPath: "/blog/cricket-betting-tips-2026",
    publishDate: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    readTime: "7 min read"
  },
  {
    title: "Teenpatti Rules & Winning Strategies Explained",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
    details: "Master pure sequence configurations, blind betting psychological cycles, and bankroll tracking to dominate casual or high-stakes tables.",
    urlPath: "/blog/teenpatti-rules-winning-strategies",
    publishDate: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    readTime: "9 min read"
  },
  {
    title: "Best Slots Games to Play & Win Big Cash",
    image: "https://images.unsplash.com/photo-1606167668584-78701c57f13d?q=80&w=1200&auto=format&fit=crop",
    details: "We isolate volatile mechanics, cascading wild systems, and premium high-RTP slots giving you the best math setup to win.",
    urlPath: "/blog/best-slots-games-win-cash",
    publishDate: new Date(Date.now() - 7 * 60 * 60 * 1000), // 7 hours ago
    readTime: "5 min read"
  },
  {
    title: "Roulette Strategy Tips for Consistent Wins",
    image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?q=80&w=1200&auto=format&fit=crop",
    details: "Demystifying progressive systems like the Martingale, Fibonacci, and double-street strategies for consistent table tracking.",
    urlPath: "/blog/roulette-strategy-tips-consistent-wins",
    publishDate: new Date(Date.now() - 9 * 60 * 60 * 1000), // 9 hours ago
    readTime: "8 min read"
  },
];

  const blogPosts = [
  {
    title: "IPL Betting Guide: Stats, Tips and Expert Predictions",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200&auto=format&fit=crop",
    details: "Master the odds for the premier cricket tournament with expert analytics, form guides, and pitch-condition tracking.",
    urlPath: "/blog/ipl-betting-guide-predictions",
    updateTime: "May 18, 2026",
    readTime: "12 min read"
  },
  {
    title: "How to Win Consistently in Teenpatti: Expert Tips",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
    details: "Learn advanced bankroll management and psychological bluffing techniques to dominate your next Teenpatti session.",
    urlPath: "/blog/how-to-win-teenpatti-tips",
    updateTime: "April 24, 2026",
    readTime: "8 min read"
  },
  {
    title: "Best Slot Games with High RTP You Should Try",
    image: "https://images.unsplash.com/photo-1596838132731-3301c3fd4317?q=80&w=1200&auto=format&fit=crop",
    details: "Maximize your returns by targeting premium slot titles featuring an Return to Player (RTP) rate above 97%.",
    urlPath: "/blog/best-high-rtp-slots",
    updateTime: "March 12, 2026",
    readTime: "6 min read"
  },
  {
    title: "Understanding Live Casino Dealer Etiquette and Rules",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200&auto=format&fit=crop",
    details: "A comprehensive guide to interacting with real-time dealers, pacing your plays, and managing UI hotkeys.",
    urlPath: "/blog/live-casino-dealer-rules",
    updateTime: "February 28, 2026",
    readTime: "10 min read"
  },
  {
    title: "The Ultimate Crash Game Strategies for Fast Payouts",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046430?q=80&w=1200&auto=format&fit=crop",
    details: "Discover how target multipliers and automated cash-out configurations can shield your balance in fast-paced crash dynamics.",
    urlPath: "/blog/ultimate-crash-game-strategies",
    updateTime: "January 15, 2026",
    readTime: "7 min read"
  },
];

const sidebarPosts = [
  {
    title: "Welcome Bonus at EK.bet: Your Quick Guide",
    image: "https://picsum.photos/id/234/200/300",
    urlPath: "/blog/welcome-bonus-ekbet-guide",
    publishDate: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    readTime: "4 min read"
  },
  {
    title: "Top 10 Jackpots Won in April 2026",
    image: "https://picsum.photos/199/300",
    urlPath: "/blog/top-10-jackpots-april-2026",
    publishDate: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
    readTime: "6 min read"
  },
  {
    title: "Andre Snabe: Super Sixes Betting Tips",
    image: "https://picsum.photos/id/200/200/300",
    urlPath: "/blog/andre-snabe-super-sixes-tips",
    publishDate: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
    readTime: "5 min read"
  },
  {
    title: "Best Slot Games",
    image: "https://picsum.photos/198/300",
    urlPath: "/blog/best-slot-games-ranking",
    publishDate: new Date(Date.now() - 11 * 60 * 60 * 1000), // 11 hours ago
    readTime: "3 min read"
  },
];

  const prosList = [
  "Fast mobile experience",
  "Cricket & casino updates",
  "Easy blog layout",
  "Andre Snabe: Super Sixes Betting Tips",
    "Best Slot Games",
    "Not for minors",
];
const consList = [
  "Requires responsible play",
  "Odds can change quickly",
  "Not for minors",
  
   "Welcome Bonus at EK.bet: Your Quick Guide",
    "Top 10 Jackpots Won in April 2024",
];


const onboarding = [
  {
    title: "Download the App",
    details:
      "Install the Batery-Bbet gaming app and access multiplayer board and card games instantly.",
    image:
      "https://picsum.photos/500/1000?random=11",
  },
  {
    title: "Create Your Account",
    details:
      "Register securely with your mobile number and unlock personalized gaming features.",
    image:
      "https://picsum.photos/500/1000?random=12",
  },
  {
    title: "Choose Your Game",
    details:
      "Browse trending games, multiplayer rooms, tournaments, and strategy challenges.",
    image:
      "https://picsum.photos/500/1000?random=13",
  },
  {
    title: "Join Multiplayer Rooms",
    details:
      "Compete with real players across India in exciting live multiplayer rooms.",
    image:
      "https://picsum.photos/500/1000?random=14",
  },
  {
    title: "Start Winning Rewards",
    details:
      "Earn daily bonuses, referral rewards, achievement prizes, and exclusive offers.",
    image:
      "https://picsum.photos/500/1000?random=15",
  },
];



// 1. Keep track of the current time in state
  const [currentTime, setCurrentTime] = useState(new Date());

  // 2. Set up an interval to refresh the clock every 60 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // 60,000 ms = 1 minute

    return () => clearInterval(timer);
  }, []);

  // 3. Helper function to calculate the elapsed display string dynamically
  const getTimeAgoLabel = (publishDate: Date) => {
    const differenceInMs = currentTime.getTime() - publishDate.getTime();
    const totalMinutes = Math.floor(differenceInMs / (1000 * 60));
    
    if (totalMinutes < 1) {
      return "Just now";
    }
    if (totalMinutes < 60) {
      return `${totalMinutes} ${totalMinutes === 1 ? "minute" : "minutes"} ago`;
    }
    
    const totalHours = Math.floor(totalMinutes / 60);
    if (totalHours < 24) {
      return `${totalHours} ${totalHours === 1 ? "hour" : "hours"} ago`;
    }
    
    // Fallback display if post gets older than 24 hours
    return publishDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  };

  return (
    <main className="min-h-screen bg-[#060606] text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-yellow-500/10 bg-[#090909]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-12">
            <h1 className="text-4xl font-black tracking-tight">
              EK<span className="text-[#FFB300]">.bet</span>
            </h1>

            <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
  <a href="#home" className="hover:text-[#FFB300]">
    Home
  </a>

  <a href="#featured" className="hover:text-[#FFB300]">
    Features
  </a>

  <a href="#blog" className="hover:text-[#FFB300]">
    Blog
  </a>

  <a href="#guide" className="hover:text-[#FFB300]">
    Guide
  </a>

  
</nav>
          </div>

          <div className="flex items-center gap-5">
            <button className="rounded-full border border-white/10 p-3 hover:border-[#FFB300]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-4.3-4.3m1.8-5.2a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
<a 
              href="https://indno1.com/?popup=login" 
              target="_blank" 
              rel="noopener noreferrer"
              
               
            >
            <button className="rounded-xl bg-[#FFB300] px-7 py-3 font-semibold text-black transition hover:scale-105"
            onClick={() => window.open("https://indno1.com/?popup=login", "_top")}
            >
              Join Now
            </button></a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="mx-auto max-w-7xl px-6 pt-8">
        <div className="overflow-hidden rounded-[28px] border border-yellow-500/10 bg-gradient-to-r from-[#0d0d0d] to-[#111111]">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="p-10 lg:p-16">
              <span className="mb-5 inline-flex rounded-full border border-[#FFB300]/30 bg-[#FFB300]/10 px-4 py-2 text-sm font-medium text-[#FFB300]">
                Premium Gaming Guides
              </span>

              <h2 className="max-w-xl text-5xl font-black leading-tight lg:text-7xl">
                Your Guide to Winning at{" "}
                <span className="text-[#FFB300]">EK.BET</span>
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">
                Expert betting tips, casino strategies, live cricket analysis,
                and high RTP slot recommendations.
              </p>

              <div className="mt-10 flex gap-4">
                <button className="rounded-xl bg-[#FFB300] px-8 py-4 font-bold text-black">
                  Explore Guides
                </button>

                <button className="rounded-xl border border-white/10 px-8 py-4 font-semibold hover:border-[#FFB300]">
                  Learn More
                </button>
              </div>
            </div>

            <div className="relative h-full min-h-[400px]">
              <img
                src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1600&auto=format&fit=crop"
                alt="Cricket"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0a0a0a]" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section id="featured" className="mx-auto max-w-7xl px-6 py-12">
        <h3 className="mb-8 text-3xl font-bold">Latest Articles</h3>

        <div className="grid gap-6 lg:grid-cols-5">
          
            <div className="grid gap-6 md:grid-cols-2 lg:col-span-4 lg:grid-cols-4">
              {latestArticles.map((article, index) => (
                <a
                  key={index}
                  href={article.urlPath}
                  className="block cursor-pointer overflow-hidden rounded-2xl border border-white/5 bg-[#111111] transition-all duration-200 hover:-translate-y-1 hover:border-[#FFB300]/40 group"
                >
                  {/* Article Thumbnail Container */}
                  <div className="overflow-hidden h-52 w-full">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-103"
                    />
                  </div>

                  {/* Article Content Block */}
                  <div className="p-5">
                    <h4 className="line-clamp-2 text-xl font-semibold leading-7 text-white transition group-hover:text-[#FFB300]">
                      {article.title}
                    </h4>

                    <div className="mt-4 flex items-center gap-3 text-sm text-white/50">
                      {/* Automatically updates to "X hours/minutes ago" */}
                      <span className="text-[#FFB300]/90 font-medium">
                        {getTimeAgoLabel(article.publishDate)}
                      </span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          {/* Categories */}
          <div className="rounded-2xl border border-white/5 bg-[#111111] p-6">
            <h4 className="mb-6 text-2xl font-bold">Categories</h4>

            <div className="space-y-5">
              {[
                "Cricket Betting",
                "Teenpatti",
                "Slots",
                "Roulette",
                "Casino",
                "Promotions",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border-b border-white/5 pb-3 text-white/70"
                >
                  <span>{item}</span>
                  <span className="text-[#FFB300]">{14 - index}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Blog  */}
      <section  id="blog" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left */}
          <div className="space-y-6 lg:col-span-2">
  <h3 className="text-3xl font-bold">Latest from EK.BET Blog</h3>

  {blogPosts.map((post, index) => (
    <a
      key={index}
      href={post.urlPath}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-[#111111] transition hover:border-[#FFB300]/30 md:flex-row block cursor-pointer"
    >
      {/* Thumbnail Image Container */}
      <div className="md:w-[300px] md:shrink-0">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full min-h-[200px] object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content Meta Text Block */}
      <div className="flex flex-1 flex-col justify-center p-8">
        <h4 className="text-2xl font-bold leading-tight text-white transition group-hover:text-[#FFB300]">
          {post.title}
        </h4>

        <p className="mt-4 text-white/60 text-sm leading-relaxed">
          {post.details}
        </p>

        <div className="mt-6 flex items-center gap-3 text-sm text-white/50">
          <span>{post.updateTime}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
      </div>
    </a>
  ))}
</div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Search */}
            <div className=" p-5">
              <div className="flex items-center  px-4">
                
              </div>
            </div>

            {/* Popular */}
            <div className="rounded-2xl border border-white/5 bg-[#111111] p-6">
              <h4 className="mb-6 text-2xl font-bold">Popular Articles</h4>

              <div className="space-y-5">
                {sidebarPosts.map((post, index) => (
                  <div
                    key={index}
                    className="flex gap-4 border-b border-white/5 pb-4"
                  >
                    <div className="h-20 w-20 overflow-hidden rounded-xl">
                      <img
                        src={post.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <h5 className="font-semibold leading-6">{post.title}</h5>

                      <p className="mt-2 text-sm text-white/50">
                        Apr 8, 2024 • 5 min read
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="rounded-2xl border border-white/5 bg-[#111111] p-6">
               
      
               <div className="space-y-6">
  {/* Pros */}
  <div className="rounded-3xl border border-green-400/30 bg-green-400/10 p-8">
    <h2 className="mb-5 text-3xl font-black">Pros</h2>

    {prosList.map((text) => (
      <p key={text} className="mb-3 text-white/80">
        ✅ {text}
      </p>
    ))}
  </div>

  {/* Cons */}
  <div className="rounded-3xl border border-red-400/30 bg-red-400/10 p-8">
    <h2 className="mb-5 text-3xl font-black">Cons</h2>

    {consList.map((text) => (
      <p key={text} className="mb-3 text-white/80">
        ❌ {text}
      </p>
    ))}
  </div>
</div>
     

            </div>
          </div>
        </div>
      </section>

      

      {/* Guide / Feature Layout */}
<section
  id="guide"
  className="relative overflow-hidden bg-[#070707] py-24"
>
  {/* Background Glow */}
  <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#FFB300]/10 blur-[120px]" />

  <div className="relative mx-auto max-w-6xl px-5">
    {/* Heading */}
    <div className="mb-20 text-center">
      <span className="rounded-full border border-[#FFB300]/20 bg-[#FFB300]/10 px-5 py-2 text-sm font-bold uppercase tracking-[0.2em] text-[#FFB300]">
        Step By Step
      </span>

      <h2 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
        Start Playing In <span className="text-[#FFB300]">Minutes</span>
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/60">
        Join thousands of gamers and experience premium multiplayer action,
        instant rewards, and live competitive gaming.
      </p>
    </div>

    {/* Steps */}
    <div className="space-y-28">
      {onboarding.map((step, i) => (
        <div
          key={step.title}
          className={`grid items-center gap-14 lg:grid-cols-2 ${
            i % 2 === 1
              ? "lg:[&>div:first-child]:order-2"
              : ""
          }`}
        >
          {/* Mobile Mockup */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 rounded-[4rem] bg-[#FFB300]/20 blur-3xl" />

              {/* Phone */}
              <div className="relative h-[620px] w-[300px] rounded-[3.5rem] border border-[#FFB300]/20 bg-[#121212] p-3 shadow-[0_0_60px_rgba(255,179,0,.18)]">
                {/* Camera */}
                <div className="absolute left-1/2 top-4 z-20 h-7 w-32 -translate-x-1/2 rounded-full bg-black" />

                {/* Screen */}
                <div className="relative h-full overflow-hidden rounded-[3rem] bg-black">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-full w-full object-cover"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/50" />

                  {/* Step Number */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-32 w-32 items-center justify-center rounded-full border border-[#FFB300]/30 bg-black/40 backdrop-blur-xl">
                      <span className="bg-gradient-to-r from-[#FFB300] to-yellow-200 bg-clip-text text-7xl font-black text-transparent">
                        {i + 1}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Line */}
                  <div className="absolute bottom-3 left-1/2 h-1.5 w-32 -translate-x-1/2 rounded-full bg-white/60" />
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            {/* Number Badge */}
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFB300] text-2xl font-black text-black shadow-[0_0_40px_rgba(255,179,0,.35)]">
              {i + 1}
            </div>

            <h3 className="text-4xl font-black leading-tight md:text-5xl">
              {step.title}
            </h3>

            <p className="mt-7 max-w-xl text-lg leading-9 text-white/60">
              {step.details}
            </p>

            {/* Features */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-white/80">
                <span className="text-[#FFB300]">✔</span>
                Secure & Fast Experience
              </div>

              <div className="flex items-center gap-3 text-white/80">
                <span className="text-[#FFB300]">✔</span>
                Real Multiplayer Rooms
              </div>

              <div className="flex items-center gap-3 text-white/80">
                <span className="text-[#FFB300]">✔</span>
                Daily Rewards & Bonuses
              </div>
            </div>

            {/* Button */}
               <a
            href="https://indno1.com/?popup=download" 
            
            title="EK.bet Download the App"
          >
            <button title="EK.bet Download the App" className="mt-10 rounded-2xl bg-[#FFB300] px-8 py-4 text-lg font-bold text-black transition duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,179,0,.4)]"
            onClick={() => window.open("https://indno1.com/?popup=download", "_top" )}
            >
              Continue
            </button></a>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#080808]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-4xl font-black">
              EK<span className="text-[#FFB300]">.bet</span>
            </h2>

            <p className="mt-6 leading-8 text-white/60">
              Premium online gaming destination with expert betting guides,
              casino insights, and sports analytics.
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-xl font-bold">Company</h4>

            <ul className="space-y-4 text-white/60">
              <li>About Us</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Responsible Gaming</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-xl font-bold">Guides</h4>

            <ul className="space-y-4 text-white/60">
              <li>Cricket Betting</li>
              <li>Casino Games</li>
              <li>Teen Patti Tips</li>
              <li>Slot Strategies</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-xl font-bold">Support</h4>

            <ul className="space-y-4 text-white/60">
              <li>Help Center</li>
              <li>FAQs</li>
              <li>Contact</li>
              <li>Affiliate Program</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 py-6 text-center text-white/40">
          © 2026 EK.bet. All rights reserved.
        </div>
      </footer>
    </main>
  );
}