import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, 
  Send, 
  Image as ImageIcon, 
  Smile, 
  Paperclip, 
  MoreVertical, 
  ExternalLink,
  CheckCheck,
  Sparkles
} from 'lucide-react';

export const MessagingPage: React.FC = () => {
  const { 
    currentUser, 
    conversations, 
    messages, 
    activeConversationId, 
    setActiveConversationId, 
    sendMessage,
    viewUserProfile 
  } = useApp();

  const [messageInput, setMessageInput] = useState('');
  const [chatSearch, setChatSearch] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConv = conversations.find(c => c.id === activeConversationId) || conversations[0] || null;
  const activeMessages = activeConv ? (messages[activeConv.id] || []) : [];

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeConv) return;
    sendMessage(activeConv.id, messageInput.trim());
    setMessageInput('');
  };

  const handleQuickReply = (text: string) => {
    if (!activeConv) return;
    sendMessage(activeConv.id, text);
  };

  const filteredConversations = conversations.filter(c =>
    c.participant.name.toLowerCase().includes(chatSearch.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(chatSearch.toLowerCase())
  );

  const quickReplies = [
    "Sounds fantastic! Let's connect.",
    "Thanks for reaching out! Happy to chat.",
    "Sent you the details over email as well.",
    "What time works best for you this week?"
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      <div className="bg-white rounded-xl border border-[#e0dfdc] shadow-sm overflow-hidden flex flex-col md:flex-row h-[780px]">
        
        {/* Left column: Conversations List */}
        <aside className="w-full md:w-80 lg:w-96 border-r border-gray-200 flex flex-col h-full bg-white shrink-0">
          
          {/* Header */}
          <div className="p-3.5 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-base">Messaging</h3>
            <span className="text-xs text-[#0a66c2] font-semibold cursor-pointer hover:underline">
              {conversations.length} Active
            </span>
          </div>

          {/* Search bar */}
          <div className="p-3 border-b border-gray-100">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search messages..."
                value={chatSearch}
                onChange={(e) => setChatSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-[#0a66c2]"
              />
            </div>
          </div>

          {/* Conversation items */}
          <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
            {filteredConversations.length === 0 ? (
              <div className="p-6 text-center text-xs text-gray-400">
                No conversations found.
              </div>
            ) : (
              filteredConversations.map(conv => {
                const isSelected = activeConv?.id === conv.id;
                return (
                  <div
                    key={conv.id}
                    onClick={() => setActiveConversationId(conv.id)}
                    className={`p-3.5 flex items-start gap-3 cursor-pointer transition-colors ${
                      isSelected ? 'bg-blue-50/70 border-l-4 border-l-[#0a66c2]' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="relative shrink-0">
                      <img
                        src={conv.participant.avatar}
                        alt={conv.participant.name}
                        className="w-12 h-12 rounded-full object-cover ring-1 ring-gray-200"
                      />
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-gray-900 text-xs sm:text-sm truncate">
                          {conv.participant.name}
                        </h4>
                        <span className="text-[10px] text-gray-400 shrink-0">
                          {conv.lastMessageTimestamp}
                        </span>
                      </div>

                      <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                        {conv.lastMessage}
                      </p>

                      {conv.unreadCount > 0 && (
                        <span className="inline-block mt-1 px-1.5 py-0.2 bg-[#0a66c2] text-white text-[10px] font-bold rounded-full">
                          {conv.unreadCount} new
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Right column: Chat details */}
        <section className="flex-1 flex flex-col h-full bg-[#f9fafb]">
          {activeConv ? (
            <>
              {/* Chat Header */}
              <div className="px-5 py-3.5 bg-white border-b border-gray-200 flex items-center justify-between shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={activeConv.participant.avatar}
                      alt={activeConv.participant.name}
                      onClick={() => viewUserProfile(activeConv.participant)}
                      className="w-10 h-10 rounded-full object-cover cursor-pointer hover:opacity-90 ring-1 ring-gray-200"
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></span>
                  </div>

                  <div>
                    <h4 
                      onClick={() => viewUserProfile(activeConv.participant)}
                      className="font-bold text-gray-900 text-sm hover:underline hover:text-[#0a66c2] cursor-pointer"
                    >
                      {activeConv.participant.name}
                    </h4>
                    <p className="text-[11px] text-gray-500 line-clamp-1">
                      {activeConv.participant.headline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => viewUserProfile(activeConv.participant)}
                    className="px-3 py-1 text-xs font-semibold text-[#0a66c2] border border-[#0a66c2] rounded-full hover:bg-blue-50 transition-colors flex items-center gap-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">View Profile</span>
                  </button>
                </div>
              </div>

              {/* Messages Stream */}
              <div className="flex-1 p-5 overflow-y-auto space-y-3">
                
                {/* Intro bubble */}
                <div className="text-center py-4">
                  <img
                    src={activeConv.participant.avatar}
                    alt={activeConv.participant.name}
                    className="w-16 h-16 rounded-full object-cover mx-auto ring-2 ring-gray-200 shadow-sm"
                  />
                  <h4 className="font-bold text-gray-900 text-sm mt-2">{activeConv.participant.name}</h4>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto mt-0.5">{activeConv.participant.headline}</p>
                  <p className="text-[11px] text-gray-400 mt-1">Connected on LinkedIn</p>
                  <div className="w-24 h-[1px] bg-gray-200 mx-auto my-3"></div>
                </div>

                {activeMessages.map(msg => {
                  const isMine = msg.senderId === currentUser.id;
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[78%] sm:max-w-[65%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm shadow-xs leading-relaxed ${
                          isMine
                            ? 'bg-[#0a66c2] text-white rounded-tr-none'
                            : 'bg-white text-gray-900 border border-gray-200 rounded-tl-none'
                        }`}
                      >
                        {msg.text}
                      </div>

                      <div className="flex items-center gap-1 mt-1 text-[10px] text-gray-400 px-1">
                        <span>{msg.timestamp}</span>
                        {isMine && <CheckCheck className="w-3 h-3 text-[#0a66c2]" />}
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Reply Pills */}
              <div className="px-5 py-2 bg-white border-t border-gray-100 flex items-center gap-2 overflow-x-auto">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                {quickReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickReply(reply)}
                    className="text-[11px] font-medium text-gray-600 bg-gray-100 hover:bg-blue-50 hover:text-[#0a66c2] px-3 py-1 rounded-full whitespace-nowrap transition-colors shrink-0"
                  >
                    {reply}
                  </button>
                ))}
              </div>

              {/* Message Composer */}
              <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-200">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Write a message..."
                    className="w-full pl-4 pr-24 py-2.5 text-xs sm:text-sm bg-gray-50 border border-gray-300 rounded-full focus:outline-none focus:bg-white focus:border-[#0a66c2]"
                  />

                  <div className="absolute right-2 flex items-center gap-1">
                    <button
                      type="submit"
                      disabled={!messageInput.trim()}
                      className="p-1.5 rounded-full text-white bg-[#0a66c2] hover:bg-[#004182] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-all"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-8 text-center text-gray-400">
              Select a conversation to start chatting
            </div>
          )}
        </section>

      </div>
    </div>
  );
};

