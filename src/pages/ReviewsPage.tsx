import React, { useState } from 'react';
import { ReviewItem, PageRoute } from '../types';
import { REVIEWS_LIST } from '../data/locationsData';

interface ReviewsPageProps {
  onNavigate: (route: PageRoute) => void;
  onShowToast: (message: string) => void;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ onNavigate, onShowToast }) => {
  const [reviews, setReviews] = useState<ReviewItem[]>(REVIEWS_LIST);
  const [filterLocation, setFilterLocation] = useState<string>('all');
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Form states
  const [newAuthor, setNewAuthor] = useState('');
  const [newRole, setNewRole] = useState('Late Night Foodie');
  const [newLocation, setNewLocation] = useState('Senopati Flagship');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');

  const filteredReviews = reviews.filter((r) => {
    if (filterLocation === 'all') return true;
    return r.location.toLowerCase().includes(filterLocation.toLowerCase());
  });

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newComment.trim()) {
      onShowToast('Please provide your name and review message.');
      return;
    }

    const created: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: newAuthor.trim(),
      role: newRole,
      location: newLocation,
      date: 'Just now',
      rating: newRating,
      comment: newComment.trim(),
      avatarLetter: newAuthor.trim().charAt(0).toUpperCase(),
      avatarBg: 'bg-primary-container text-on-primary-container',
      verified: true,
    };

    setReviews([created, ...reviews]);
    setShowSubmitModal(false);
    setNewAuthor('');
    setNewComment('');
    onShowToast('Thank you! Your sizzle review has been posted.');
  };

  return (
    <div className="w-full bg-surface min-h-screen text-on-surface py-space-xl">
      <div className="max-w-[1280px] mx-auto px-margin">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <div className="inline-flex items-center gap-space-xs text-secondary font-label-md text-label-md uppercase tracking-wider mb-space-xs font-bold">
              <span className="material-symbols-outlined text-[18px]">verified</span>
              <span>100% Unfiltered Street Feedback</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg font-extrabold uppercase text-on-surface tracking-tight">
              Community Sizzle Feed
            </h1>
            <p className="font-body-md text-body-md text-outline mt-1 max-w-xl">
              From late night recording studios to Bali sunset sessions. Here is what happens when real foodies encounter our lace crust.
            </p>
          </div>

          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-space-lg py-3 rounded-full bg-primary-container text-on-primary-container hover:bg-secondary hover:text-on-secondary font-label-md text-label-md transition-all shadow-lg active:scale-95 font-bold flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">rate_review</span>
            <span>Write a Sizzle Review</span>
          </button>
        </div>

        {/* Rating Overview Bento Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-xl">
          <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col justify-between border border-surface-container-highest">
            <span className="font-label-sm text-label-sm text-outline uppercase">Overall Rating</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-display-hero text-headline-lg text-secondary font-black">4.9</span>
              <span className="text-outline text-sm">/ 5.0</span>
            </div>
            <div className="flex items-center text-secondary text-sm mt-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              ))}
            </div>
          </div>

          <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col justify-between border border-surface-container-highest">
            <span className="font-label-sm text-label-sm text-outline uppercase">Verified Feedbacks</span>
            <div className="font-display-hero text-headline-lg text-on-surface font-extrabold mt-2">12,480+</div>
            <span className="text-secondary font-label-sm text-label-sm font-semibold">Across GoFood, Grab, Dine-in</span>
          </div>

          <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col justify-between border border-surface-container-highest">
            <span className="font-label-sm text-label-sm text-outline uppercase">Craving Reorder Rate</span>
            <div className="font-display-hero text-headline-lg text-primary font-extrabold mt-2">99.8%</div>
            <span className="text-outline font-label-sm text-label-sm">Foodies return within 14 days</span>
          </div>

          <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col justify-between border border-surface-container-highest">
            <span className="font-label-sm text-label-sm text-outline uppercase">Average Delivery Speed</span>
            <div className="font-display-hero text-headline-lg text-tertiary font-extrabold mt-2">19.4 mins</div>
            <span className="text-outline font-label-sm text-label-sm">Thermal zip-sealed dispatch</span>
          </div>
        </div>

        {/* Location Filter Rail */}
        <div className="flex items-center gap-space-xs mb-space-lg overflow-x-auto pb-2">
          <span className="font-label-sm text-label-sm text-outline uppercase mr-2 font-bold">Filter By Joint:</span>
          {['all', 'senopati', 'kemang', 'pik', 'canggu'].map((loc) => (
            <button
              key={loc}
              onClick={() => setFilterLocation(loc)}
              className={`px-space-md py-1.5 rounded-full font-label-sm text-label-sm transition-all capitalize font-semibold ${
                filterLocation === loc
                  ? 'bg-secondary text-on-secondary shadow-sm font-bold'
                  : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'
              }`}
            >
              {loc === 'all' ? 'All Joints' : loc}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter mb-space-xl">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-surface-container rounded-2xl p-space-lg flex flex-col justify-between shadow-md border border-surface-container-highest/60 hover:border-secondary/30 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-space-sm">
                  <div className="flex text-secondary">
                    {[...Array(rev.rating)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>
                    ))}
                  </div>
                  <span className="font-label-sm text-label-sm text-outline">{rev.date}</span>
                </div>

                <p className="font-body-md text-body-md text-on-surface italic leading-relaxed">
                  &quot;{rev.comment}&quot;
                </p>
              </div>

              <div className="flex items-center gap-space-sm pt-space-md mt-space-md border-t border-surface-container-high/60">
                <div
                  className={`w-10 h-10 rounded-full font-headline-sm text-headline-sm flex items-center justify-center font-bold shadow-sm ${
                    rev.avatarBg || 'bg-secondary text-on-secondary'
                  }`}
                >
                  {rev.avatarLetter || rev.author.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface font-bold">
                    {rev.author}
                  </span>
                  <span className="font-label-sm text-label-sm text-outline">
                    {rev.role} • {rev.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Submission Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center p-margin animate-in fade-in duration-200">
          <div className="bg-surface-container rounded-2xl p-space-lg max-w-lg w-full border border-surface-container-highest shadow-2xl flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                Drop Your Sizzle Feedback
              </h3>
              <button
                onClick={() => setShowSubmitModal(false)}
                className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-outline hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="flex flex-col gap-space-sm">
              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm text-outline uppercase font-semibold">Your Name</label>
                <input
                  type="text"
                  required
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="e.g. Raditya K."
                  className="bg-surface-container-low px-space-md py-2 rounded-lg text-on-surface font-body-sm text-body-sm outline-none border border-surface-container-highest focus:border-secondary"
                />
              </div>

              <div className="grid grid-cols-2 gap-space-sm">
                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm text-outline uppercase font-semibold">Which Joint?</label>
                  <select
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="bg-surface-container-low px-space-sm py-2 rounded-lg text-on-surface font-body-sm text-body-sm outline-none border border-surface-container-highest"
                  >
                    <option value="Senopati Flagship">Senopati Flagship</option>
                    <option value="Kemang Smash Lab">Kemang Smash Lab</option>
                    <option value="PIK Seaside Hub">PIK Seaside Hub</option>
                    <option value="Canggu Sunset Bar">Canggu Sunset Bar</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-label-sm text-label-sm text-outline uppercase font-semibold">Rating</label>
                  <div className="flex items-center gap-1 py-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewRating(star)}
                        className={`material-symbols-outlined text-[24px] ${
                          star <= newRating ? 'text-secondary' : 'text-outline'
                        }`}
                        style={{ fontVariationSettings: star <= newRating ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        star
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm text-outline uppercase font-semibold">Your Review</label>
                <textarea
                  required
                  rows={4}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="How was the Maillard sear, the Hokkaido bun, and the crunch of the lace edges?"
                  className="bg-surface-container-low px-space-md py-2 rounded-lg text-on-surface font-body-sm text-body-sm outline-none border border-surface-container-highest focus:border-secondary resize-none"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-space-sm pt-space-xs">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-space-md py-2 rounded-full text-outline font-label-md text-label-md hover:text-on-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-space-lg py-2 rounded-full bg-primary-container text-on-primary-container hover:bg-secondary hover:text-on-secondary font-label-md text-label-md font-bold transition-all shadow-md active:scale-95"
                >
                  Post Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
