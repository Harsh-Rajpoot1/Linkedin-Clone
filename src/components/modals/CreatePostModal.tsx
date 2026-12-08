import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  X, 
  Image as ImageIcon, 
  Video, 
  BarChart2, 
  Globe, 
  Users, 
  Lock, 
  Sparkles, 
  Smile, 
  Plus, 
  Trash2,
  Check,
  Award,
  PartyPopper,
  Newspaper,
  Hash,
  Eye,
  Briefcase
} from 'lucide-react';
import { PollData } from '../../types';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: 'text' | 'image' | 'video' | 'poll' | 'celebrate' | 'article';
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({ 
  isOpen, 
  onClose, 
  initialType = 'text' 
}) => {
  const { currentUser, createPost, showToast } = useApp();
  
  const [content, setContent] = useState('');
  const [visibility, setVisibility] = useState<'Public' | 'Connections' | 'Only me'>('Public');
  const [mediaType, setMediaType] = useState<'text' | 'image' | 'video' | 'poll' | 'celebrate' | 'article'>(initialType);
  const [imageUrl, setImageUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [articleTitle, setArticleTitle] = useState('');
  const [celebrationType, setCelebrationType] = useState<'role' | 'launch' | 'cert' | 'anniversary'>('role');
  const [showVisibilityMenu, setShowVisibilityMenu] = useState(false);
  const [isAiPolishing, setIsAiPolishing] = useState(false);

  // Poll state
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState<string[]>(['', '']);
  const [pollDuration, setPollDuration] = useState('3 days');

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleAddPollOption = () => {
    if (pollOptions.length < 4) {
      setPollOptions([...pollOptions, '']);
    }
  };

  const handlePollOptionChange = (index: number, val: string) => {
    const updated = [...pollOptions];
    updated[index] = val;
    setPollOptions(updated);
  };

  const handleRemovePollOption = (index: number) => {
    if (pollOptions.length > 2) {
      setPollOptions(pollOptions.filter((_, i) => i !== index));
    }
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
        setMediaType('image');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInsertEmoji = (emoji: string) => {
    setContent(prev => prev + ' ' + emoji + ' ');
  };

  const handleInsertHashtag = (tag: string) => {
    setContent(prev => {
      const trimmed = prev.trim();
      return trimmed ? `${trimmed} ${tag}` : tag;
    });
  };

  const handleSelectCelebration = (type: 'role' | 'launch' | 'cert' | 'anniversary') => {
    setCelebrationType(type);
    if (type === 'role') {
      setContent(`🎉 I’m thrilled to share that I’m starting a new position as Staff Distributed Systems Architect! Looking forward to collaborating with an extraordinary team and tackling complex challenges at scale.\n\nThank you to everyone who supported my journey along the way! 🚀`);
      setImageUrl('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop&q=80');
    } else if (type === 'launch') {
      setContent(`🚀 Big milestone! Today our engineering squad officially shipped our next-generation cloud streaming platform to production.\n\nHandling 50k+ req/sec with < 15ms latency. Grateful to everyone who contributed sleepless nights and architectural ingenuity! ✨`);
      setImageUrl('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop&q=80');
    } else if (type === 'cert') {
      setContent(`🎓 Proud to announce that I have successfully earned my AWS Certified Solutions Architect - Professional accreditation!\n\nContinual learning is essential in modern cloud infrastructure. On to the next frontier! 💡`);
      setImageUrl('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&auto=format&fit=crop&q=80');
    } else if (type === 'anniversary') {
      setContent(`🎂 Celebrating 3 years at TechFlow! What an exhilarating journey scaling distributed micro-frontends and mentoring emerging tech leaders. Looking forward to many more milestones ahead! 🥂`);
      setImageUrl('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1000&auto=format&fit=crop&q=80');
    }
    setMediaType('celebrate');
  };

  const handleAiPolish = () => {
    if (!content.trim()) {
      showToast('Write a draft first for AI to polish!', 'info');
      return;
    }
    setIsAiPolishing(true);
    setTimeout(() => {
      setContent(prev => {
        return `💡 Key Takeaway: ${prev}\n\nOver the past quarter, our engineering team prioritized scalable architecture, reducing technical debt while accelerating shipping velocity.\n\nWhat strategies have worked best for your team this year? Would love to learn from your experiences below! 👇\n\n#SoftwareEngineering #Leadership #TechTrends #WebDev`;
      });
      setIsAiPolishing(false);
      showToast('✨ Post enhanced with professional polish!', 'success');
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let finalPollData: PollData | undefined = undefined;
    if (mediaType === 'poll') {
      const validOptions = pollOptions.filter(o => o.trim().length > 0);
      if (!pollQuestion.trim() || validOptions.length < 2) {
        showToast('Please provide a poll question and at least 2 options.', 'error');
        return;
      }
      finalPollData = {
        question: pollQuestion.trim(),
        options: validOptions.map((opt, idx) => ({
          id: `opt-${idx + 1}`,
          text: opt.trim(),
          votes: 0
        })),
        totalVotes: 0,
        expiresIn: `${pollDuration} left`
      };
    }

    let finalContent = content.trim();
    if (mediaType === 'article' && articleTitle.trim()) {
      finalContent = `📰 **${articleTitle.trim()}**\n\n${finalContent}`;
    }

    if (!finalContent && mediaType !== 'poll' && !imageUrl && !videoUrl) {
      showToast('Please write some content or attach media.', 'info');
      return;
    }

    createPost({
      content: finalContent || (mediaType === 'poll' ? pollQuestion : 'Shared an update'),
      mediaUrl: (mediaType === 'image' || mediaType === 'celebrate') ? imageUrl : mediaType === 'video' ? videoUrl : undefined,
      mediaType: mediaType === 'poll' ? 'poll' : (mediaType === 'image' || mediaType === 'celebrate') ? 'image' : mediaType === 'video' ? 'video' : undefined,
      pollData: finalPollData,
      visibility
    });

    // Reset and close
    setContent('');
    setImageUrl('');
    setVideoUrl('');
    setArticleTitle('');
    setPollQuestion('');
    setPollOptions(['', '']);
    setMediaType('text');
    onClose();
  };

  const sampleImagePresets = [
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=1000&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=1000&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000&auto=format&fit=crop&q=80'
  ];

  const quickEmojis = ['🚀', '💡', '👏', '🎉', '🔥', '💼', '📈', '✨', '💻'];
  const popularHashtags = ['#softwareengineering', '#systemdesign', '#career', '#tech', '#hiring', '#reactjs', '#cloud'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden border border-gray-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-3">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-11 h-11 rounded-full object-cover ring-2 ring-blue-100" 
            />
            <div>
              <h3 className="font-bold text-gray-900 text-sm">{currentUser.name}</h3>
              
              {/* Visibility Selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowVisibilityMenu(!showVisibilityMenu)}
                  className="flex items-center gap-1.5 px-2.5 py-0.5 mt-0.5 rounded-full border border-gray-300 text-gray-700 text-xs font-semibold hover:bg-gray-50 transition-colors"
                >
                  {visibility === 'Public' && <Globe className="w-3.5 h-3.5" />}
                  {visibility === 'Connections' && <Users className="w-3.5 h-3.5" />}
                  {visibility === 'Only me' && <Lock className="w-3.5 h-3.5" />}
                  <span>{visibility}</span>
                </button>

                {showVisibilityMenu && (
                  <div className="absolute left-0 mt-1 w-44 bg-white rounded-xl shadow-xl border border-gray-200 py-1 z-30">
                    {(['Public', 'Connections', 'Only me'] as const).map(vis => (
                      <button
                        key={vis}
                        type="button"
                        onClick={() => {
                          setVisibility(vis);
                          setShowVisibilityMenu(false);
                        }}
                        className="w-full text-left px-3 py-1.5 text-xs text-gray-700 hover:bg-blue-50 hover:text-[#0a66c2] flex items-center justify-between font-medium"
                      >
                        <span>{vis}</span>
                        {visibility === vis && <Check className="w-3.5 h-3.5 text-[#0a66c2]" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Type Selector Tabs */}
        <div className="px-6 py-2 border-b border-gray-100 bg-gray-50/70 flex items-center gap-2 overflow-x-auto text-xs">
          <button
            type="button"
            onClick={() => setMediaType('text')}
            className={`px-3 py-1 rounded-full font-semibold transition-colors flex items-center gap-1.5 shrink-0 ${
              mediaType === 'text' ? 'bg-[#0a66c2] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            <span>Text Post</span>
          </button>

          <button
            type="button"
            onClick={() => setMediaType('image')}
            className={`px-3 py-1 rounded-full font-semibold transition-colors flex items-center gap-1.5 shrink-0 ${
              mediaType === 'image' ? 'bg-[#0a66c2] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5 text-blue-500" />
            <span>Photo</span>
          </button>

          <button
            type="button"
            onClick={() => setMediaType('video')}
            className={`px-3 py-1 rounded-full font-semibold transition-colors flex items-center gap-1.5 shrink-0 ${
              mediaType === 'video' ? 'bg-[#0a66c2] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            <Video className="w-3.5 h-3.5 text-emerald-600" />
            <span>Video</span>
          </button>

          <button
            type="button"
            onClick={() => setMediaType('poll')}
            className={`px-3 py-1 rounded-full font-semibold transition-colors flex items-center gap-1.5 shrink-0 ${
              mediaType === 'poll' ? 'bg-[#0a66c2] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5 text-amber-500" />
            <span>Poll</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectCelebration('role')}
            className={`px-3 py-1 rounded-full font-semibold transition-colors flex items-center gap-1.5 shrink-0 ${
              mediaType === 'celebrate' ? 'bg-[#0a66c2] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            <PartyPopper className="w-3.5 h-3.5 text-purple-600" />
            <span>Celebrate</span>
          </button>

          <button
            type="button"
            onClick={() => setMediaType('article')}
            className={`px-3 py-1 rounded-full font-semibold transition-colors flex items-center gap-1.5 shrink-0 ${
              mediaType === 'article' ? 'bg-[#0a66c2] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            <Newspaper className="w-3.5 h-3.5 text-orange-500" />
            <span>Article</span>
          </button>
        </div>

        {/* Body content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          
          {/* Article Title Field if article mode */}
          {mediaType === 'article' && (
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1">Article Headline</label>
              <input
                type="text"
                placeholder="Write a captivating headline..."
                value={articleTitle}
                onChange={(e) => setArticleTitle(e.target.value)}
                className="w-full px-3 py-2 text-sm font-bold border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
              />
            </div>
          )}

          {/* Celebration Sub-categories */}
          {mediaType === 'celebrate' && (
            <div className="p-3 bg-purple-50/70 border border-purple-200 rounded-xl space-y-2">
              <span className="text-xs font-bold text-purple-900 block">Select an occasion:</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'role', label: '🎉 New Role' },
                  { id: 'launch', label: '🚀 Project Launch' },
                  { id: 'cert', label: '🎓 New Certification' },
                  { id: 'anniversary', label: '🎂 Work Anniversary' }
                ].map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectCelebration(item.id as any)}
                    className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-colors ${
                      celebrationType === item.id 
                        ? 'bg-purple-600 text-white' 
                        : 'bg-white text-purple-800 border border-purple-200 hover:bg-purple-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What do you want to talk about? Share an insight, architectural milestone, question, or announcement..."
            rows={5}
            className="w-full resize-none text-base placeholder-gray-400 text-gray-900 focus:outline-none border-none leading-relaxed"
          />

          {/* Emoji and AI Enhancement Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
            {/* Quick Emoji Bar */}
            <div className="flex items-center gap-1">
              <span className="text-[11px] text-gray-400 mr-1">Insert:</span>
              {quickEmojis.map((em, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleInsertEmoji(em)}
                  className="hover:scale-125 transition-transform p-0.5 text-sm"
                  title={`Insert ${em}`}
                >
                  {em}
                </button>
              ))}
            </div>

            {/* AI Polish Button */}
            <button
              type="button"
              onClick={handleAiPolish}
              disabled={isAiPolishing}
              className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 text-purple-700 border border-purple-200 hover:bg-purple-100/50 transition-colors disabled:opacity-50"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isAiPolishing ? 'animate-spin' : ''}`} />
              <span>{isAiPolishing ? 'Refining...' : 'Enhance with AI'}</span>
            </button>
          </div>

          {/* Quick Hashtag Suggestions */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <Hash className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            {popularHashtags.map((tag, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleInsertHashtag(tag)}
                className="text-[11px] font-semibold text-[#0a66c2] bg-blue-50/60 hover:bg-blue-100 px-2 py-0.5 rounded-full whitespace-nowrap transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Image Attachment View */}
          {(mediaType === 'image' || mediaType === 'celebrate') && (
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-700">Attach Image</span>
                {imageUrl && (
                  <button 
                    type="button" 
                    onClick={() => setImageUrl('')} 
                    className="text-xs text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>

              {imageUrl ? (
                <div className="relative rounded-lg overflow-hidden max-h-60 border border-gray-200">
                  <img src={imageUrl} alt="Upload preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImageUrl('')}
                    className="absolute top-2 right-2 bg-black/70 text-white p-1 rounded-full hover:bg-black"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input
                      type="url"
                      placeholder="Paste image URL..."
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="flex-1 px-3 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-3 py-1.5 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100"
                    >
                      Upload File
                    </button>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleImageFileChange} 
                      accept="image/*" 
                      className="hidden" 
                    />
                  </div>

                  {/* Preset quick suggestions */}
                  <div>
                    <span className="text-[11px] text-gray-500 block mb-1">Or choose a high-res sample:</span>
                    <div className="flex gap-2">
                      {sampleImagePresets.map((preset, idx) => (
                        <img
                          key={idx}
                          src={preset}
                          alt="Preset"
                          onClick={() => setImageUrl(preset)}
                          className="w-16 h-12 rounded object-cover cursor-pointer hover:opacity-80 border border-gray-200 hover:border-blue-500"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Video Attachment View */}
          {mediaType === 'video' && (
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-700">Attach Video</span>
                {videoUrl && (
                  <button 
                    type="button" 
                    onClick={() => setVideoUrl('')} 
                    className="text-xs text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>

              <input
                type="url"
                placeholder="Enter MP4 or video link (e.g. https://www.w3schools.com/html/mov_bbb.mp4)..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="w-full px-3 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />

              {videoUrl && (
                <div className="mt-2 rounded-lg overflow-hidden border border-gray-300 bg-black">
                  <video src={videoUrl} controls className="w-full max-h-52 object-contain" />
                </div>
              )}
            </div>
          )}

          {/* Interactive Poll Builder */}
          {mediaType === 'poll' && (
            <div className="bg-blue-50/50 border border-blue-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                  <BarChart2 className="w-4 h-4 text-[#0a66c2]" />
                  <span>Create a Poll</span>
                </span>
                <button 
                  type="button" 
                  onClick={() => setMediaType('text')} 
                  className="text-xs text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Your question</label>
                <input
                  type="text"
                  placeholder="e.g. Which cloud architecture is your primary choice in 2026?"
                  value={pollQuestion}
                  onChange={(e) => setPollQuestion(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-700 block">Options (up to 4)</label>
                {pollOptions.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder={`Option ${idx + 1}`}
                      value={opt}
                      onChange={(e) => handlePollOptionChange(idx, e.target.value)}
                      className="flex-1 px-3 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#0a66c2]"
                    />
                    {pollOptions.length > 2 && (
                      <button 
                        type="button" 
                        onClick={() => handleRemovePollOption(idx)}
                        className="text-gray-400 hover:text-red-500 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}

                {pollOptions.length < 4 && (
                  <button
                    type="button"
                    onClick={handleAddPollOption}
                    className="flex items-center gap-1 text-xs font-semibold text-[#0a66c2] hover:underline pt-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add option</span>
                  </button>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Poll duration</label>
                <select
                  value={pollDuration}
                  onChange={(e) => setPollDuration(e.target.value)}
                  className="px-3 py-1.5 text-xs border border-gray-300 rounded-lg bg-white focus:outline-none"
                >
                  <option value="1 day">1 day</option>
                  <option value="3 days">3 days</option>
                  <option value="1 week">1 week</option>
                  <option value="2 weeks">2 weeks</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Footer toolbar & submit */}
        <div className="px-6 py-3.5 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
          {/* Media attachment buttons */}
          <div className="flex items-center gap-2 text-gray-500">
            <button
              type="button"
              onClick={() => setMediaType('image')}
              className={`p-2 rounded-full hover:bg-gray-100 hover:text-gray-700 transition-colors ${
                mediaType === 'image' ? 'text-[#0a66c2] bg-blue-50' : ''
              }`}
              title="Add photo"
            >
              <ImageIcon className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setMediaType('video')}
              className={`p-2 rounded-full hover:bg-gray-100 hover:text-gray-700 transition-colors ${
                mediaType === 'video' ? 'text-[#0a66c2] bg-blue-50' : ''
              }`}
              title="Add video"
            >
              <Video className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setMediaType('poll')}
              className={`p-2 rounded-full hover:bg-gray-100 hover:text-gray-700 transition-colors ${
                mediaType === 'poll' ? 'text-[#0a66c2] bg-blue-50' : ''
              }`}
              title="Create a poll"
            >
              <BarChart2 className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectCelebration('role')}
              className={`p-2 rounded-full hover:bg-gray-100 hover:text-gray-700 transition-colors ${
                mediaType === 'celebrate' ? 'text-[#0a66c2] bg-blue-50' : ''
              }`}
              title="Celebrate an occasion"
            >
              <PartyPopper className="w-5 h-5" />
            </button>
          </div>

          {/* Post button */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!content.trim() && mediaType !== 'poll' && !imageUrl && !videoUrl}
            className="px-6 py-2 rounded-full font-bold text-xs sm:text-sm text-white bg-[#0a66c2] hover:bg-[#004182] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            Post Content
          </button>
        </div>

      </div>
    </div>
  );
};
