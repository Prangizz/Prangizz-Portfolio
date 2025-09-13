import React from 'react';
import { Star } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      name: "Yenmania (xcampi)",
      rating: 5,
      comment: "Great communication, went straight to the point and adapted quickly to an already existing development platform. Final product was delivered as expected and met all our requirements.",
      project: "Blackspire Division"
    },
    {
      name: "Lorem Developer",
      rating: 5,
      comment: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      project: "Lorem Project"
    },
    {
      name: "Ipsum Studio",
      rating: 4,
      comment: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      project: "Ipsum Game"
    },
    {
      name: "Dolor Games",
      rating: 4,
      comment: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      project: "Dolor Project"
    },
    {
      name: "Sit Developer",
      rating: 5,
      comment: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      project: "Sit Game"
    },
    {
      name: "Amet Studios",
      rating: 4,
      comment: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
      project: "Amet Project"
    }
  ];

  return (
    <section id="reviews" className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center text-white mb-16 font-orbitron">
          Client <span className="text-cyan-400">Reviews</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 backdrop-blur-sm group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Rating stars */}
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    className={`w-5 h-5 ${
                      starIndex < review.rating
                        ? 'text-yellow-400 fill-current'
                        : 'text-slate-500'
                    }`}
                  />
                ))}
              </div>

              {/* Review text */}
              <p className="text-slate-300 mb-4 leading-relaxed">
                "{review.comment}"
              </p>

              {/* Client info */}
              <div className="border-t border-slate-600/50 pt-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-white font-semibold">{review.name}</h4>
                    <p className="text-cyan-400 text-sm">{review.project}</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {review.name.charAt(0)}
                  </div>
                </div>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-cyan-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;