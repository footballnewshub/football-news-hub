import React, { useState, useMemo, useEffect } from 'react';
import { TrendingUp, Calendar, Filter, Star, ExternalLink, Search, Twitter, CheckCircle, AlertCircle, ThumbsUp, ThumbsDown, Flame, Trophy, Users } from 'lucide-react';

const FootballNewsApp = () => {
  const [selectedLeague, setSelectedLeague] = useState('all');
  const [selectedSource, setSelectedSource] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [sortBy, setSortBy] = useState('recent'); // 'recent', 'trending', 'top-rated'
  const [votes, setVotes] = useState({});
  const [userVotes, setUserVotes] = useState({});

  // Load votes from memory on mount
  useEffect(() => {
    const savedVotes = {};
    const savedUserVotes = {};
    newsItems.forEach(item => {
      savedVotes[item.id] = { upvotes: Math.floor(Math.random() * 500), downvotes: Math.floor(Math.random() * 50) };
      savedUserVotes[item.id] = null;
    });
    setVotes(savedVotes);
    setUserVotes(savedUserVotes);
  }, []);

  // Expanded source rankings with more X accounts
  const sources = [
    { name: 'Official League Sites', type: 'news', ranking: 1, reliability: 100, coverage: 'Official News', specialty: 'Verified', icon: '🏆' },
    { name: 'BBC Sport', type: 'news', ranking: 2, reliability: 98, coverage: 'Premier League', specialty: 'UK Football', icon: '📰' },
    { name: 'Fabrizio Romano', type: 'twitter', handle: '@FabrizioRomano', ranking: 3, reliability: 96, coverage: 'Transfers', specialty: 'Transfer Expert', icon: '🔴', followers: '19.8M' },
    { name: 'The Athletic', type: 'news', ranking: 4, reliability: 94, coverage: 'In-depth', specialty: 'Analysis', icon: '📊' },
    { name: 'David Ornstein', type: 'twitter', handle: '@David_Ornstein', ranking: 5, reliability: 95, coverage: 'Premier League', specialty: 'Club News', icon: '✅', followers: '1.2M' },
    { name: 'ESPN', type: 'news', ranking: 6, reliability: 93, coverage: 'Comprehensive', specialty: 'Global', icon: '🌍' },
    { name: 'Sky Sports', type: 'news', ranking: 7, reliability: 92, coverage: 'Premier League', specialty: 'UK Analysis', icon: '📺' },
    { name: 'Paul Joyce', type: 'twitter', handle: '@_pauljoyce', ranking: 8, reliability: 94, coverage: 'Premier League', specialty: 'Liverpool Expert', icon: '📝', followers: '582K' },
    { name: 'Adam Crafton', type: 'twitter', handle: '@AdamCrafton_', ranking: 9, reliability: 93, coverage: 'Premier League', specialty: 'Man Utd Expert', icon: '🎯', followers: '384K' },
    { name: 'James Pearce', type: 'twitter', handle: '@JamesPearceLFC', ranking: 10, reliability: 92, coverage: 'Liverpool FC', specialty: 'Liverpool Insider', icon: '🔴', followers: '726K' },
    { name: 'Sam Lee', type: 'twitter', handle: '@Sammy_Goal', ranking: 11, reliability: 91, coverage: 'Man City', specialty: 'City Insider', icon: '💙', followers: '211K' },
    { name: 'David Lynch', type: 'twitter', handle: '@dmlynch', ranking: 12, reliability: 90, coverage: 'Everton FC', specialty: 'Everton Expert', icon: '⚡', followers: '98K' },
    
    // NEW X ACCOUNTS ADDED
    { name: 'Gianluca Di Marzio', type: 'twitter', handle: '@DiMarzio', ranking: 13, reliability: 93, coverage: 'Serie A', specialty: 'Italian Expert', icon: '🇮🇹', followers: '3.2M' },
    { name: 'Matteo Moretto', type: 'twitter', handle: '@MatteMoretto', ranking: 14, reliability: 92, coverage: 'La Liga', specialty: 'Spanish Expert', icon: '🇪🇸', followers: '421K' },
    { name: 'Ben Jacobs', type: 'twitter', handle: '@JacobsBen', ranking: 15, reliability: 90, coverage: 'Premier League', specialty: 'Chelsea Expert', icon: '💙', followers: '287K' },
    { name: 'Dharmesh Sheth', type: 'twitter', handle: '@skysports_sheth', ranking: 16, reliability: 91, coverage: 'Premier League', specialty: 'Transfer News', icon: '📡', followers: '394K' },
    { name: 'Nizaar Kinsella', type: 'twitter', handle: '@NizaarKinsella', ranking: 17, reliability: 89, coverage: 'Chelsea FC', specialty: 'Chelsea Insider', icon: '💙', followers: '178K' },
    { name: 'Alasdair Gold', type: 'twitter', handle: '@AlasdairGold', ranking: 18, reliability: 90, coverage: 'Tottenham', specialty: 'Spurs Expert', icon: '⚪', followers: '264K' },
    { name: 'James Benge', type: 'twitter', handle: '@jamesbenge', ranking: 19, reliability: 88, coverage: 'Premier League', specialty: 'Multi-club', icon: '📰', followers: '156K' },
    { name: 'Simon Stone', type: 'twitter', handle: '@sistoney67', ranking: 20, reliability: 92, coverage: 'Man United', specialty: 'United Insider', icon: '🔴', followers: '692K' },
    
    // NEWS SITES
    { name: 'CBS Sports', type: 'news', ranking: 21, reliability: 88, coverage: 'Multi-league', specialty: 'US Market', icon: '🏈' },
    { name: 'Goal.com', type: 'news', ranking: 22, reliability: 85, coverage: 'Global', specialty: 'Breaking News', icon: '⚽' },
    { name: 'NBC Sports', type: 'news', ranking: 23, reliability: 87, coverage: 'Premier League', specialty: 'US Coverage', icon: '🦅' },
    { name: 'Transfer News Live', type: 'twitter', handle: '@DeadlineDayLive', ranking: 24, reliability: 82, coverage: 'Transfers', specialty: 'Rumor Mill', icon: '⏰', followers: '1.8M' },
  ];

  const newsItems = [
    {
      id: 1,
      title: 'Manchester United Sacks Ruben Amorim After Explosive Meeting',
      source: 'ESPN',
      type: 'news',
      league: 'Premier League',
      time: '15 hours ago',
      category: 'Breaking News',
      description: 'Ruben Amorim was sacked after an explosive meeting with director of football Jason Wilcox. Sources close to the club indicate mounting pressure from poor results.',
      url: 'https://www.espn.com/soccer/league/_/name/eng.1',
      engagement: { likes: 2847, retweets: 1203, comments: 892 }
    },
    {
      id: 2,
      title: '🚨 EXCLUSIVE: Kylian Mbappé to Man City - Here We Go! 🔵⚪',
      source: 'Fabrizio Romano',
      handle: '@FabrizioRomano',
      type: 'twitter',
      league: 'Premier League',
      time: '2 hours ago',
      category: 'Transfer',
      description: 'Manchester City have reached full agreement with Kylian Mbappé on personal terms. €100m package over 5 years. Medical scheduled for next week. Documents to be signed in 48h. 🤝✨',
      url: 'https://twitter.com/FabrizioRomano',
      engagement: { likes: 45231, retweets: 18492, comments: 3841 },
      verified: true
    },
    {
      id: 3,
      title: 'Understand Man United are monitoring the situation with several midfield targets',
      source: 'David Ornstein',
      handle: '@David_Ornstein',
      type: 'twitter',
      league: 'Premier League',
      time: '4 hours ago',
      category: 'Transfer',
      description: 'As revealed earlier, Manchester United remain interested in Frenkie de Jong. Talks ongoing but Barcelona\'s asking price remains a sticking point. United also looking at alternatives including Tchouaméni.',
      url: 'https://twitter.com/David_Ornstein',
      engagement: { likes: 8921, retweets: 2341, comments: 1092 },
      verified: true
    },
    {
      id: 4,
      title: 'Man City\'s Gvardiol to Have Surgery on Broken Leg',
      source: 'ESPN',
      type: 'news',
      league: 'Premier League',
      time: '16 hours ago',
      category: 'Injury News',
      description: 'Manchester City defender Josko Gvardiol faces extended absence with leg injury. Expected to be out for 8-12 weeks following surgery scheduled for Wednesday.',
      url: 'https://www.espn.com/soccer/',
      engagement: { likes: 1523, retweets: 487, comments: 234 }
    },
    {
      id: 5,
      title: 'Liverpool prepared to listen to offers for Mo Salah this summer',
      source: 'Paul Joyce',
      handle: '@_pauljoyce',
      type: 'twitter',
      league: 'Premier League',
      time: '6 hours ago',
      category: 'Transfer',
      description: 'Liverpool would consider selling Mohamed Salah if a suitable offer arrives. Saudi clubs remain interested. Salah\'s contract situation remains unresolved with talks at a standstill.',
      url: 'https://twitter.com/_pauljoyce',
      engagement: { likes: 12847, retweets: 5231, comments: 2891 },
      verified: true
    },
    {
      id: 6,
      title: 'Chelsea Draw 1-1 with Man City at Stamford Bridge',
      source: 'BBC Sport',
      type: 'news',
      league: 'Premier League',
      time: '1 day ago',
      category: 'Match Result',
      description: 'Calum McFarlane\'s halftime adjustments helped Chelsea fight back from a goal down. Raheem Sterling\'s late equalizer secured a valuable point against the champions.',
      url: 'https://www.bbc.com/sport/football',
      engagement: { likes: 3421, retweets: 892, comments: 567 }
    },
    {
      id: 7,
      title: 'Erik ten Hag provides update on Mason Mount fitness ahead of Arsenal clash',
      source: 'Adam Crafton',
      handle: '@AdamCrafton_',
      type: 'twitter',
      league: 'Premier League',
      time: '8 hours ago',
      category: 'Team News',
      description: 'Mount has returned to training and could feature vs Arsenal. Ten Hag: "Mason has worked very hard to get back. We\'ll assess him closer to the weekend but signs are positive."',
      url: 'https://twitter.com/AdamCrafton_',
      engagement: { likes: 5672, retweets: 1234, comments: 789 },
      verified: true
    },
    {
      id: 8,
      title: 'Breaking: Liverpool agree deal for Romeo Lavia from Southampton',
      source: 'James Pearce',
      handle: '@JamesPearceLFC',
      type: 'twitter',
      league: 'Premier League',
      time: '3 hours ago',
      category: 'Transfer',
      description: '£60m deal agreed for Belgian midfielder. Personal terms not expected to be an issue. Medical to take place in next 48 hours. Klopp has made Lavia his top midfield target.',
      url: 'https://twitter.com/JamesPearceLFC',
      engagement: { likes: 28934, retweets: 12847, comments: 4231 },
      verified: true
    },
    {
      id: 9,
      title: 'Pep Guardiola press conference: De Bruyne injury latest',
      source: 'Sam Lee',
      handle: '@Sammy_Goal',
      type: 'twitter',
      league: 'Premier League',
      time: '5 hours ago',
      category: 'Team News',
      description: 'Guardiola confirms Kevin De Bruyne will miss next 3-4 weeks with hamstring issue. "It\'s not as serious as first feared but we won\'t rush him back. We have options."',
      url: 'https://twitter.com/Sammy_Goal',
      engagement: { likes: 7821, retweets: 2156, comments: 891 },
      verified: true
    },
    {
      id: 10,
      title: '⚡ Everton closing in on deal for Wilfried Gnonto from Leeds',
      source: 'David Lynch',
      handle: '@dmlynch',
      type: 'twitter',
      league: 'Premier League',
      time: '7 hours ago',
      category: 'Transfer',
      description: 'Everton in advanced talks for Leeds winger. £25m fee discussed. Dyche keen to add pace to attack. Player attracted by prospect of regular PL football.',
      url: 'https://twitter.com/dmlynch',
      engagement: { likes: 4231, retweets: 1567, comments: 621 },
      verified: true
    },
    // NEW POSTS FROM NEW SOURCES
    {
      id: 11,
      title: '🇮🇹 Napoli close to signing Victor Osimhen replacement from Serie A',
      source: 'Gianluca Di Marzio',
      handle: '@DiMarzio',
      type: 'twitter',
      league: 'Serie A',
      time: '1 hour ago',
      category: 'Transfer',
      description: 'Napoli in advanced negotiations for Lautaro Martinez from Inter. €85m deal being discussed. Personal terms already agreed. Antonio Conte pushing hard for the signing.',
      url: 'https://twitter.com/DiMarzio',
      engagement: { likes: 15234, retweets: 4521, comments: 2134 },
      verified: true
    },
    {
      id: 12,
      title: 'Real Madrid monitoring Jude Bellingham situation at Dortmund',
      source: 'Matteo Moretto',
      handle: '@MatteMoretto',
      type: 'twitter',
      league: 'La Liga',
      time: '3 hours ago',
      category: 'Transfer',
      description: 'Real Madrid remain very interested in Bellingham. No formal offer yet but contacts ongoing with player\'s entourage. Florentino Perez sees him as Modric successor.',
      url: 'https://twitter.com/MatteMoretto',
      engagement: { likes: 11234, retweets: 3421, comments: 1567 },
      verified: true
    },
    {
      id: 13,
      title: 'Chelsea targeting two more signings before transfer deadline',
      source: 'Ben Jacobs',
      handle: '@JacobsBen',
      type: 'twitter',
      league: 'Premier League',
      time: '5 hours ago',
      category: 'Transfer',
      description: 'Chelsea working on deals for defensive midfielder and left-back. Moises Caicedo and Marc Cucurella top targets. Todd Boehly ready to back Pochettino with funds.',
      url: 'https://twitter.com/JacobsBen',
      engagement: { likes: 8432, retweets: 2156, comments: 891 },
      verified: true
    },
    {
      id: 14,
      title: 'Tottenham receive £40m bid for Harry Kane from Bayern Munich',
      source: 'Alasdair Gold',
      handle: '@AlasdairGold',
      type: 'twitter',
      league: 'Premier League',
      time: '2 hours ago',
      category: 'Transfer',
      description: 'Bayern Munich have submitted formal offer for Kane. Spurs chairman Daniel Levy holding out for £100m. Kane keen on move but respectful of club\'s position.',
      url: 'https://twitter.com/AlasdairGold',
      engagement: { likes: 19234, retweets: 6721, comments: 3421 },
      verified: true
    },
    {
      id: 15,
      title: 'Man United confident of completing Rasmus Hojlund deal this week',
      source: 'Simon Stone',
      handle: '@sistoney67',
      type: 'twitter',
      league: 'Premier League',
      time: '4 hours ago',
      category: 'Transfer',
      description: 'United in final stages of negotiations with Atalanta. £72m package agreed in principle. Medical scheduled for Friday. Erik ten Hag excited about striker\'s potential.',
      url: 'https://twitter.com/sistoney67',
      engagement: { likes: 13567, retweets: 4123, comments: 2891 },
      verified: true
    },
  ];

  const handleVote = (itemId, voteType) => {
    const currentVote = userVotes[itemId];
    
    setVotes(prev => {
      const newVotes = { ...prev };
      
      // Remove previous vote if exists
      if (currentVote === 'up') {
        newVotes[itemId].upvotes--;
      } else if (currentVote === 'down') {
        newVotes[itemId].downvotes--;
      }
      
      // Add new vote if different from current
      if (currentVote !== voteType) {
        if (voteType === 'up') {
          newVotes[itemId].upvotes++;
        } else {
          newVotes[itemId].downvotes++;
        }
      }
      
      return newVotes;
    });
    
    // Update user's vote
    setUserVotes(prev => ({
      ...prev,
      [itemId]: currentVote === voteType ? null : voteType
    }));
  };

  const getScore = (itemId) => {
    const vote = votes[itemId];
    if (!vote) return 0;
    return vote.upvotes - vote.downvotes;
  };

  const filteredAndSortedNews = useMemo(() => {
    let filtered = newsItems.filter(item => {
      const matchesLeague = selectedLeague === 'all' || item.league === selectedLeague;
      const matchesSource = selectedSource === 'all' || item.source === selectedSource;
      const matchesSearch = searchTerm === '' || 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTab = activeTab === 'all' || item.type === activeTab;
      return matchesLeague && matchesSource && matchesSearch && matchesTab;
    });

    // Sort based on selection
    if (sortBy === 'trending') {
      filtered = [...filtered].sort((a, b) => {
        const scoreA = getScore(a.id) + (a.engagement.likes / 100);
        const scoreB = getScore(b.id) + (b.engagement.likes / 100);
        return scoreB - scoreA;
      });
    } else if (sortBy === 'top-rated') {
      filtered = [...filtered].sort((a, b) => getScore(b.id) - getScore(a.id));
    }
    
    return filtered;
  }, [selectedLeague, selectedSource, searchTerm, activeTab, sortBy, votes]);

  const leagues = ['all', 'Premier League', 'Serie A', 'La Liga', 'NFL', 'College Football'];

  const getCategoryColor = (category) => {
    const colors = {
      'Breaking News': 'bg-red-100 text-red-700 border-red-300',
      'Transfer': 'bg-blue-100 text-blue-700 border-blue-300',
      'Match Result': 'bg-green-100 text-green-700 border-green-300',
      'Team News': 'bg-purple-100 text-purple-700 border-purple-300',
      'Game Result': 'bg-green-100 text-green-700 border-green-300',
      'Injury News': 'bg-orange-100 text-orange-700 border-orange-300',
      'Draft': 'bg-purple-100 text-purple-700 border-purple-300',
      'Playoffs': 'bg-indigo-100 text-indigo-700 border-indigo-300',
      'Analysis': 'bg-gray-100 text-gray-700 border-gray-300',
      'Transfer Window': 'bg-cyan-100 text-cyan-700 border-cyan-300',
    };
    return colors[category] || 'bg-gray-100 text-gray-700 border-gray-300';
  };

  const getReliabilityColor = (reliability) => {
    if (reliability >= 95) return 'text-green-600';
    if (reliability >= 90) return 'text-blue-600';
    if (reliability >= 85) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const getReliabilityBadge = (reliability) => {
    if (reliability >= 95) return { text: 'Tier 1', color: 'bg-green-500' };
    if (reliability >= 90) return { text: 'Tier 2', color: 'bg-blue-500' };
    if (reliability >= 85) return { text: 'Tier 3', color: 'bg-yellow-500' };
    return { text: 'Tier 4', color: 'bg-gray-500' };
  };

  const topPost = filteredAndSortedNews.length > 0 ? filteredAndSortedNews.reduce((top, item) => 
    getScore(item.id) > getScore(top.id) ? item : top
  , filteredAndSortedNews[0]) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-2xl p-8 mb-6 border border-purple-400">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white rounded-full p-3">
              <TrendingUp className="w-10 h-10 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Football News Hub</h1>
              <p className="text-purple-100 mt-1">Real-time updates from verified sources & top X accounts</p>
            </div>
          </div>
          
          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-4 mt-6 mb-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-white" />
                <div>
                  <div className="text-2xl font-bold text-white">{sources.length}</div>
                  <div className="text-xs text-purple-100">Verified Sources</div>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-300" />
                <div>
                  <div className="text-2xl font-bold text-white">{topPost ? getScore(topPost.id) : 0}</div>
                  <div className="text-xs text-purple-100">Top Story Score</div>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-300" />
                <div>
                  <div className="text-2xl font-bold text-white">{newsItems.length}</div>
                  <div className="text-xs text-purple-100">Total Stories</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex gap-3">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                activeTab === 'all' 
                  ? 'bg-white text-indigo-600 shadow-lg' 
                  : 'bg-indigo-700 text-white hover:bg-indigo-600'
              }`}
            >
              All Posts
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                activeTab === 'news' 
                  ? 'bg-white text-indigo-600 shadow-lg' 
                  : 'bg-indigo-700 text-white hover:bg-indigo-600'
              }`}
            >
              📰 News Sites
            </button>
            <button
              onClick={() => setActiveTab('twitter')}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                activeTab === 'twitter' 
                  ? 'bg-white text-indigo-600 shadow-lg' 
                  : 'bg-indigo-700 text-white hover:bg-indigo-600'
              }`}
            >
              <Twitter className="inline w-4 h-4 mr-1" /> X Posts
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Enhanced Source Rankings */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-2xl p-6 sticky top-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-6">
                <Star className="w-6 h-6 text-yellow-500" />
                <h2 className="text-xl font-bold text-gray-800">Source Rankings</h2>
              </div>
              
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                {sources.map((source) => {
                  const badge = getReliabilityBadge(source.reliability);
                  return (
                    <div 
                      key={source.name}
                      className="p-4 border-2 border-gray-200 rounded-xl hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition cursor-pointer hover:border-indigo-300 hover:shadow-md"
                      onClick={() => setSelectedSource(source.name)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xl">{source.icon}</span>
                            <span className="font-semibold text-gray-700 text-sm">#{source.ranking}</span>
                            <span className="font-bold text-gray-800 text-sm">{source.name}</span>
                            {source.type === 'twitter' && (
                              <CheckCircle className="w-3 h-3 text-blue-500" />
                            )}
                          </div>
                          {source.handle && (
                            <span className="text-xs text-gray-500 ml-6">{source.handle}</span>
                          )}
                          {source.followers && (
                            <span className="text-xs text-gray-400 ml-2">• {source.followers}</span>
                          )}
                          <div className="text-xs text-gray-600 mt-1 ml-6">{source.specialty}</div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${badge.color}`}>
                            {badge.text}
                          </span>
                          <span className={`text-xs font-bold ${getReliabilityColor(source.reliability)}`}>
                            {source.reliability}%
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className={`h-1.5 rounded-full transition-all ${
                            source.reliability >= 95 ? 'bg-green-500' :
                            source.reliability >= 90 ? 'bg-blue-500' :
                            source.reliability >= 85 ? 'bg-yellow-500' : 'bg-gray-400'
                          }`}
                          style={{ width: `${source.reliability}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                <p className="text-xs text-blue-900 font-medium">
                  <strong>Community Powered:</strong> Vote on posts to help rank source reliability!
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Enhanced News Timeline */}
          <div className="lg:col-span-2">
            {/* Enhanced Filters */}
            <div className="bg-white rounded-2xl shadow-2xl p-6 mb-6 border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-gray-800 text-lg">Filters & Sort</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">League</label>
                  <select 
                    value={selectedLeague}
                    onChange={(e) => setSelectedLeague(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  >
                    {leagues.map(league => (
                      <option key={league} value={league}>
                        {league === 'all' ? 'All Leagues' : league}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Source</label>
                  <select 
                    value={selectedSource}
                    onChange={(e) => setSelectedSource(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  >
                    <option value="all">All Sources</option>
                    {sources.map(source => (
                      <option key={source.name} value={source.name}>
                        {source.icon} {source.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Sort By</label>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  >
                    <option value="recent">📅 Most Recent</option>
                    <option value="trending">🔥 Trending</option>
                    <option value="top-rated">⭐ Top Rated</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Search News</label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search headlines..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  />
                </div>
              </div>
            </div>

            {/* News Timeline */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-6 h-6 text-purple-400" />
                <h2 className="text-xl font-bold text-white">Latest Updates</h2>
                <span className="ml-auto px-4 py-1 bg-purple-600 text-white rounded-full text-sm font-semibold">
                  {filteredAndSortedNews.length} {filteredAndSortedNews.length === 1 ? 'post' : 'posts'}
                </span>
              </div>

              {filteredAndSortedNews.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
                  <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">No posts found matching your filters.</p>
                </div>
              ) : (
                filteredAndSortedNews.map((item) => {
                  const sourceInfo = sources.find(s => s.name === item.source);
                  const badge = sourceInfo ? getReliabilityBadge(sourceInfo.reliability) : null;
                  const isTwitterPost = item.type === 'twitter';
                  const score = getScore(item.id);
                  const userVote = userVotes[item.id];
                  const itemVotes = votes[item.id] || { upvotes: 0, downvotes: 0 };
                  
                  return (
                    <div 
                      key={item.id}
                      className={`bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition border-2 ${
                        isTwitterPost ? 'border-blue-200' : 'border-gray-200'
                      }`}
                    >
                      {/* Header with Voting */}
                      <div className="flex items-start gap-4 mb-4">
                        {/* Voting Column */}
                        <div className="flex flex-col items-center gap-1 bg-gray-50 rounded-lg p-2">
                          <button
                            onClick={() => handleVote(item.id, 'up')}
                            className={`p-1 rounded transition ${
                              userVote === 'up' 
                                ? 'bg-green-500 text-white' 
                                : 'hover:bg-green-100 text-gray-600'
                            }`}
                          >
                            <ThumbsUp className="w-5 h-5" />
                          </button>
                          <span className={`font-bold text-lg ${
                            score > 0 ? 'text-green-600' : score < 0 ? 'text-red-600' : 'text-gray-600'
                          }`}>
                            {score > 0 ? '+' : ''}{score}
                          </span>
                          <button
                            onClick={() => handleVote(item.id, 'down')}
                            className={`p-1 rounded transition ${
                              userVote === 'down' 
                                ? 'bg-red-500 text-white' 
                                : 'hover:bg-red-100 text-gray-600'
                            }`}
                          >
                            <ThumbsDown className="w-5 h-5" />
                          </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              {isTwitterPost && (
                                <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-full p-2">
                                  <Twitter className="w-5 h-5 text-white" />
                                </div>
                              )}
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-gray-800">{item.source}</span>
                                  {item.verified && (
                                    <CheckCircle className="w-4 h-4 text-blue-500" />
                                  )}
                                  {badge && (
                                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${badge.color}`}>
                                      {badge.text}
                                    </span>
                                  )}
                                </div>
                                {item.handle && (
                                  <span className="text-sm text-gray-500">{item.handle}</span>
                                )}
                              </div>
                            </div>
                            <span className="text-sm text-gray-500">{item.time}</span>
                          </div>

                          {/* Category & League Tags */}
                          <div className="flex items-center gap-2 mb-3 flex-wrap">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getCategoryColor(item.category)}`}>
                              {item.category}
                            </span>
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                              {item.league}
                            </span>
                            {sourceInfo && (
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${getReliabilityColor(sourceInfo.reliability)}`}>
                                {sourceInfo.reliability}% Reliable
                              </span>
                            )}
                          </div>

                          {/* Content */}
                          <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">{item.title}</h3>
                          <p className="text-gray-700 text-base mb-4 leading-relaxed">{item.description}</p>

                          {/* Engagement & Action */}
                          <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
                            <div className="flex items-center gap-6 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <span className="font-semibold">{item.engagement.likes.toLocaleString()}</span> likes
                              </span>
                              <span className="flex items-center gap-1">
                                <span className="font-semibold">{item.engagement.retweets.toLocaleString()}</span> shares
                              </span>
                              <span className="flex items-center gap-1">
                                <span className="font-semibold">{item.engagement.comments.toLocaleString()}</span> comments
                              </span>
                              <span className="flex items-center gap-1 text-indigo-600">
                                <span className="font-semibold">{itemVotes.upvotes}</span> upvotes
                              </span>
                            </div>
                            <a 
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 font-semibold transition shadow-md hover:shadow-lg"
                            >
                              View {isTwitterPost ? 'Post' : 'Article'} <ExternalLink className="w-4 h-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FootballNewsApp;