import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LeftSidebar } from './LeftSidebar';
import { RightSidebar } from './RightSidebar';
import { CreatePostBox } from './CreatePostBox';
import { PostCard } from './PostCard';
import { Sparkles, Clock, User, Bookmark } from 'lucide-react';

export const FeedPage: React.FC = () => {
  const { posts, searchQuery, currentUser } = useApp();
  const [feedFilter, setFeedFilter] = useState<'top' | 'recent' | 'my_posts' | 'saved'>('top');

  // Filter posts based on tab and search
  const filteredPosts = posts.filter(post => {
    // Search query matching
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchContent = post.content.toLowerCase().includes(q);
      const matchAuthor = post.author.name.toLowerCase().includes(q);
      if (!matchContent && !matchAuthor) return false;
    }

    // Filter pill matching
    if (feedFilter === 'my_posts') return post.author.id === currentUser.id;
    if (feedFilter === 'saved') return post.isSaved;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      <div className="flex flex-col md:flex-row gap-5 items-start">
        
        {/* Left column */}
        <LeftSidebar />

        {/* Center column: Main Feed */}
        <main className="flex-1 w-full max-w-2xl space-y-3">
          
          {/* Create Post Component */}
          <CreatePostBox />

          {/* Feed Filter Sort Bar */}
          <div className="flex items-center justify-between text-xs text-gray-500 py-1 px-1">
            <div className="h-[1px] bg-gray-300 flex-1 mr-3"></div>
            
            <div className="flex items-center gap-1.5 shrink-0 bg-transparent">
              <span className="font-medium text-gray-400">Sort by:</span>
              <div className="flex items-center bg-white border border-gray-200 rounded-lg p-0.5 shadow-xs">
                <button
                  onClick={() => setFeedFilter('top')}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold transition-all ${
                    feedFilter === 'top' 
                      ? 'bg-blue-50 text-[#0a66c2]' 
                      : 'text-gray-600 hover:text-black'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Top</span>
                </button>

                <button
                  onClick={() => setFeedFilter('recent')}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold transition-all ${
                    feedFilter === 'recent' 
                      ? 'bg-blue-50 text-[#0a66c2]' 
                      : 'text-gray-600 hover:text-black'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Recent</span>
                </button>

                <button
                  onClick={() => setFeedFilter('my_posts')}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold transition-all ${
                    feedFilter === 'my_posts' 
                      ? 'bg-blue-50 text-[#0a66c2]' 
                      : 'text-gray-600 hover:text-black'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>My Posts</span>
                </button>

                <button
                  onClick={() => setFeedFilter('saved')}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold transition-all ${
                    feedFilter === 'saved' 
                      ? 'bg-blue-50 text-[#0a66c2]' 
                      : 'text-gray-600 hover:text-black'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Saved</span>
                </button>
              </div>
            </div>
          </div>

          {/* Posts List */}
          <div className="space-y-3">
            {filteredPosts.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#e0dfdc] p-10 text-center shadow-sm">
                <p className="text-gray-500 font-medium text-sm">
                  {searchQuery 
                    ? `No posts found matching "${searchQuery}"`
                    : feedFilter === 'saved'
                    ? 'No saved posts yet. Click the 3 dots on any post to bookmark it!'
                    : feedFilter === 'my_posts'
                    ? 'You have not created any posts yet. Share an update above!'
                    : 'No posts to display right now.'
                  }
                </p>
              </div>
            ) : (
              filteredPosts.map(post => (
                <PostCard key={post.id} post={post} />
              ))
            )}
          </div>

        </main>

        {/* Right column */}
        <RightSidebar />

      </div>
    </div>
  );
};

