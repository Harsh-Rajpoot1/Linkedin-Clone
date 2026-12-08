import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Post, ReactionType } from '../../types';
import { 
  ThumbsUp, 
  MessageSquare, 
  Repeat2, 
  Send, 
  MoreHorizontal, 
  Bookmark, 
  Trash2, 
  Share2, 
  Globe, 
  Lock, 
  Users, 
  Check, 
  CornerDownRight 
} from 'lucide-react';
import { PollWidget } from './PollWidget';

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const { 
    currentUser, 
    reactToPost, 
    commentOnPost, 
    deleteComment, 
    deletePost, 
    toggleRepost, 
    toggleSavePost, 
    voteOnPoll, 
    viewUserProfile,
    startConversationWithUser,
    showToast 
  } = useApp();

  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [hoverReactionPicker, setHoverReactionPicker] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  
  const menuRef = useRef<HTMLDivElement>(null);
  const reactionTimeoutRef = useRef<any>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalReactions = (Object.values(post.reactions) as number[]).reduce((a, b) => a + b, 0);

  const reactionDetails: Record<ReactionType, { emoji: string; label: string; color: string; icon: string }> = {
    like: { emoji: '👍', label: 'Like', color: 'text-[#0a66c2]', icon: 'thumbs-up' },
    celebrate: { emoji: '👏', label: 'Celebrate', color: 'text-emerald-600', icon: 'party-popper' },
    support: { emoji: '🤝', label: 'Support', color: 'text-blue-500', icon: 'heart-handshake' },
    love: { emoji: '❤️', label: 'Love', color: 'text-rose-500', icon: 'heart' },
    insightful: { emoji: '💡', label: 'Insightful', color: 'text-amber-500', icon: 'lightbulb' },
    funny: { emoji: '😄', label: 'Funny', color: 'text-sky-500', icon: 'smile' }
  };

  const handleMouseEnterReaction = () => {
    if (reactionTimeoutRef.current) clearTimeout(reactionTimeoutRef.current);
    setHoverReactionPicker(true);
  };

  const handleMouseLeaveReaction = () => {
    reactionTimeoutRef.current = setTimeout(() => {
      setHoverReactionPicker(false);
    }, 300);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    commentOnPost(post.id, commentText);
    setCommentText('');
  };

  const isAuthor = post.author.id === currentUser.id;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Post link copied to clipboard!', 'success');
    setShowMenu(false);
  };

  return (
    <article className="bg-white rounded-xl border border-[#e0dfdc] shadow-sm overflow-hidden transition-all duration-200">
      
      {/* Header: Author Info */}
      <div className="p-4 pb-2 flex items-start justify-between relative">
        <div className="flex items-start gap-3">
          <div className="relative">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              onClick={() => viewUserProfile(post.author)}
              className="w-12 h-12 rounded-full object-cover cursor-pointer hover:opacity-90 ring-1 ring-gray-200"
            />
            {post.author.isOpenToWork && (
              <span className="absolute -bottom-1 -right-1 bg-emerald-600 text-white text-[9px] font-bold px-1 rounded-full border border-white">
                #WORK
              </span>
            )}
            {post.author.isHiring && (
              <span className="absolute -bottom-1 -right-1 bg-purple-600 text-white text-[9px] font-bold px-1 rounded-full border border-white">
                #HIRE
              </span>
            )}
          </div>

          <div>
            <h4
              onClick={() => viewUserProfile(post.author)}
              className="font-bold text-gray-900 text-sm hover:underline hover:text-[#0a66c2] cursor-pointer flex items-center gap-1.5"
            >
              <span>{post.author.name}</span>
              {isAuthor && (
                <span className="text-[10px] font-medium text-gray-400 bg-gray-100 px-1.5 py-0.2 rounded">You</span>
              )}
            </h4>
            <p className="text-xs text-gray-500 line-clamp-1 leading-tight mt-0.5">
              {post.author.headline}
            </p>
            <div className="flex items-center gap-1 text-[11px] text-gray-400 mt-0.5">
              <span>{post.createdAt}</span>
              <span>•</span>
              {post.visibility === 'Public' && <Globe className="w-3 h-3" />}
              {post.visibility === 'Connections' && <Users className="w-3 h-3" />}
              {post.visibility === 'Only me' && <Lock className="w-3 h-3" />}
            </div>
          </div>
        </div>

        {/* 3 dots menu */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-gray-200 py-1.5 z-20 animate-in fade-in duration-100">
              <button
                onClick={() => {
                  toggleSavePost(post.id);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2.5"
              >
                <Bookmark className="w-4 h-4 text-gray-500" />
                <span>{post.isSaved ? 'Unsave post' : 'Save post'}</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="w-full text-left px-3.5 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2.5"
              >
                <Share2 className="w-4 h-4 text-gray-500" />
                <span>Copy link to post</span>
              </button>

              {isAuthor && (
                <button
                  onClick={() => {
                    deletePost(post.id);
                    setShowMenu(false);
                  }}
                  className="w-full text-left px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2.5 border-t border-gray-100"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete post</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Post Text Content */}
      <div className="px-4 py-2 text-sm text-gray-800 leading-relaxed whitespace-pre-line">
        {post.content.length > 280 && !isExpanded ? (
          <>
            {post.content.slice(0, 280)}...
            <button
              onClick={() => setIsExpanded(true)}
              className="text-gray-500 hover:text-[#0a66c2] font-semibold text-xs ml-1 focus:outline-none"
            >
              ...see more
            </button>
          </>
        ) : (
          post.content
        )}
      </div>

      {/* Post Media (Image) */}
      {post.mediaType === 'image' && post.mediaUrl && (
        <div className="mt-2 bg-gray-100 max-h-[500px] overflow-hidden flex items-center justify-center">
          <img
            src={post.mediaUrl}
            alt="Post attachment"
            className="w-full max-h-[500px] object-cover hover:scale-[1.01] transition-transform duration-300"
          />
        </div>
      )}

      {/* Post Media (Poll) */}
      {post.mediaType === 'poll' && post.pollData && (
        <div className="px-4">
          <PollWidget
            pollData={post.pollData}
            onVote={(optionId) => voteOnPoll(post.id, optionId)}
          />
        </div>
      )}

      {/* Reaction count & stats bar */}
      <div className="px-4 py-2 flex items-center justify-between text-xs text-gray-500 border-b border-gray-100">
        <div className="flex items-center gap-1.5">
          {totalReactions > 0 ? (
            <div className="flex items-center gap-1">
              <span className="flex -space-x-1">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-blue-500 text-[10px] text-white">👍</span>
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-red-500 text-[10px] text-white">❤️</span>
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500 text-[10px] text-white">👏</span>
              </span>
              <span className="hover:text-[#0a66c2] hover:underline cursor-pointer font-medium ml-1">
                {post.userReaction ? `You and ${Math.max(0, totalReactions - 1)} others` : totalReactions}
              </span>
            </div>
          ) : (
            <span className="text-gray-400">Be the first to react</span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span 
            onClick={() => setShowComments(!showComments)}
            className="hover:text-[#0a66c2] hover:underline cursor-pointer"
          >
            {post.commentsCount} comments
          </span>
          <span>•</span>
          <span className="hover:text-[#0a66c2] hover:underline cursor-pointer">
            {post.repostsCount} reposts
          </span>
        </div>
      </div>

      {/* Action buttons row with Hover Reaction Picker */}
      <div className="relative px-2 py-1 flex items-center justify-between border-b border-gray-100 text-xs font-semibold text-gray-600">
        
        {/* Floating Reaction Bar */}
        {hoverReactionPicker && (
          <div
            onMouseEnter={handleMouseEnterReaction}
            onMouseLeave={handleMouseLeaveReaction}
            className="absolute -top-12 left-2 z-30 bg-white rounded-full px-3 py-1.5 shadow-2xl border border-gray-200 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2 duration-150"
          >
            {(Object.keys(reactionDetails) as ReactionType[]).map((rx) => (
              <button
                key={rx}
                onClick={() => {
                  reactToPost(post.id, rx);
                  setHoverReactionPicker(false);
                }}
                className="hover:scale-135 transition-transform duration-150 p-1 focus:outline-none"
                title={reactionDetails[rx].label}
              >
                <span className="text-xl leading-none">{reactionDetails[rx].emoji}</span>
              </button>
            ))}
          </div>
        )}

        {/* Like Button */}
        <div 
          className="relative flex-1"
          onMouseEnter={handleMouseEnterReaction}
          onMouseLeave={handleMouseLeaveReaction}
        >
          <button
            onClick={() => reactToPost(post.id, post.userReaction ? post.userReaction : 'like')}
            className={`w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg hover:bg-gray-100 transition-colors ${
              post.userReaction ? reactionDetails[post.userReaction].color + ' font-bold' : ''
            }`}
          >
            {post.userReaction ? (
              <span className="text-base leading-none">{reactionDetails[post.userReaction].emoji}</span>
            ) : (
              <ThumbsUp className="w-4 h-4" />
            )}
            <span>{post.userReaction ? reactionDetails[post.userReaction].label : 'Like'}</span>
          </button>
        </div>

        {/* Comment Button */}
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Comment</span>
        </button>

        {/* Repost Button */}
        <button
          onClick={() => toggleRepost(post.id)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg hover:bg-gray-100 transition-colors ${
            post.isReposted ? 'text-emerald-600 font-bold' : ''
          }`}
        >
          <Repeat2 className="w-4 h-4" />
          <span>Repost</span>
        </button>

        {/* Send Direct Message Button */}
        <button
          onClick={() => {
            if (post.author.id !== currentUser.id) {
              startConversationWithUser(post.author);
            } else {
              showToast('Post ready to share in chat', 'info');
            }
          }}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <Send className="w-4 h-4" />
          <span>Send</span>
        </button>
      </div>

      {/* Comment Section Drawer */}
      {showComments && (
        <div className="p-4 bg-gray-50/50 space-y-4 animate-in fade-in duration-150">
          
          {/* Add Comment Field */}
          <form onSubmit={handleCommentSubmit} className="flex gap-2.5 items-start">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-full object-cover shrink-0 ring-1 ring-gray-200 mt-1"
            />
            <div className="flex-1 relative">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a thought..."
                className="w-full px-4 py-2 text-xs sm:text-sm bg-white border border-gray-300 rounded-full focus:outline-none focus:border-[#0a66c2] pr-16"
              />
              {commentText.trim() && (
                <button
                  type="submit"
                  className="absolute right-1.5 top-1 px-3 py-1 bg-[#0a66c2] text-white text-xs font-semibold rounded-full hover:bg-[#004182] transition-colors"
                >
                  Post
                </button>
              )}
            </div>
          </form>

          {/* List of Comments */}
          <div className="space-y-3">
            {post.comments.length === 0 ? (
              <p className="text-center text-xs text-gray-400 py-2">
                No comments yet. Start the conversation!
              </p>
            ) : (
              post.comments.map(comment => (
                <div key={comment.id} className="flex gap-2.5 items-start group">
                  <img
                    src={comment.author.avatar}
                    alt={comment.author.name}
                    className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5"
                  />
                  <div className="flex-1">
                    <div className="bg-gray-100/90 hover:bg-gray-100 rounded-2xl px-3.5 py-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-bold text-gray-900 hover:underline cursor-pointer">
                            {comment.author.name}
                          </h5>
                          <p className="text-[11px] text-gray-500 line-clamp-1">
                            {comment.author.headline}
                          </p>
                        </div>
                        <span className="text-[10px] text-gray-400">{comment.createdAt}</span>
                      </div>
                      <p className="mt-1 text-gray-800 text-xs sm:text-sm leading-relaxed">
                        {comment.content}
                      </p>
                    </div>

                    {/* Comment Sub-actions */}
                    <div className="flex items-center gap-3 px-3 mt-1 text-[11px] text-gray-500 font-semibold">
                      <button className="hover:text-[#0a66c2] hover:underline">Like</button>
                      <span>•</span>
                      <button className="hover:text-[#0a66c2] hover:underline">Reply</button>
                      
                      {comment.author.id === currentUser.id && (
                        <>
                          <span>•</span>
                          <button
                            onClick={() => deleteComment(post.id, comment.id)}
                            className="text-red-500 hover:underline"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

    </article>
  );
};
