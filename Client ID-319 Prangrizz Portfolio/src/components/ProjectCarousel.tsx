import React, { useEffect, useRef } from 'react';

const ProjectCarousel = () => {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.innerHTML = `
      const track = document.querySelector(".carousel-track");
      const cards = Array.from(track.children);
      const nextButton = document.querySelector(".carousel-button.next");
      const prevButton = document.querySelector(".carousel-button.prev");
      const container = document.querySelector(".carousel-container");
      const indicators = document.querySelectorAll(".indicator");

      let currentIndex = 0;
      let cardWidth = cards[0].offsetWidth;
      let cardMargin = parseInt(window.getComputedStyle(cards[0]).marginRight) * 2;

      function debounce(func, wait, immediate) {
        var timeout;
        return function () {
          var context = this, args = arguments;
          var later = function () {
            timeout = null;
            if (!immediate) func.apply(context, args);
          };
          var callNow = immediate && !timeout;
          clearTimeout(timeout);
          timeout = setTimeout(later, wait);
          if (callNow) func.apply(context, args);
        };
      }

      function initializeCarousel() {
        cardWidth = cards[0].offsetWidth;
        cardMargin = parseInt(window.getComputedStyle(cards[0]).marginRight) * 2;
        const initialOffset = container.offsetWidth / 2 - cardWidth / 2;
        track.style.transform = \`translateX(\${initialOffset}px)\`;
        updateCarousel();
      }

      function updateCarousel() {
        cards.forEach((card, index) => {
          card.classList.remove("is-active", "is-prev", "is-next", "is-far-prev", "is-far-next");

          if (index === currentIndex) {
            card.classList.add("is-active");
          } else if (index === currentIndex - 1) {
            card.classList.add("is-prev");
          } else if (index === currentIndex + 1) {
            card.classList.add("is-next");
          } else if (index < currentIndex - 1) {
            card.classList.add("is-far-prev");
          } else if (index > currentIndex + 1) {
            card.classList.add("is-far-next");
          }
        });

        indicators.forEach((indicator, index) => {
          indicator.classList.toggle("active", index === currentIndex);
        });
      }

      function moveToSlide(targetIndex) {
        if (targetIndex < 0 || targetIndex >= cards.length) return;

        const amountToMove = targetIndex * (cardWidth + cardMargin);
        const containerCenter = container.offsetWidth / 2;
        const cardCenter = cardWidth / 2;
        const targetTranslateX = containerCenter - cardCenter - amountToMove;

        track.style.transform = \`translateX(\${targetTranslateX - 25}px)\`;
        currentIndex = targetIndex;
        updateCarousel();
      }

      nextButton?.addEventListener("click", () => {
        const nextIndex = currentIndex + 1;
        if (nextIndex < cards.length) moveToSlide(nextIndex);
      });

      prevButton?.addEventListener("click", () => {
        const prevIndex = currentIndex - 1;
        if (prevIndex >= 0) moveToSlide(prevIndex);
      });

      indicators.forEach((indicator, index) => {
        indicator.addEventListener("click", () => moveToSlide(index));
      });

      window.addEventListener("resize", debounce(() => {
        initializeCarousel();
        moveToSlide(currentIndex);
      }, 250));

      setTimeout(() => {
        initializeCarousel();
        moveToSlide(2);
      }, 100);
    `;
    
    const timer = setTimeout(() => {
      document.body.appendChild(script);
    }, 500);

    return () => {
      clearTimeout(timer);
      try {
        document.body.removeChild(script);
      } catch (e) {
        // Script might already be removed
      }
    };
  }, []);

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center text-white mb-16 font-orbitron">
          Featured <span className="text-cyan-400">Projects</span>
        </h2>

        <div className="carousel-container" ref={carouselRef}>
          <div className="carousel-track">
            <div className="carousel-card">
              <div className="card-image-container">
                <img src="https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg" alt="RPG Adventure" className="card-image" />
              </div>
              <div className="card-content">
                <h3 className="card-title text-xl font-bold text-cyan-400" data-text="RPG Adventure">RPG Adventure</h3>
                <p className="card-description">Epic multiplayer RPG with advanced quest systems, custom inventory management, and dynamic world events powered by Knit framework.</p>
                <div className="card-progress">
                  <div className="progress-value" style={{width: '85%'}}></div>
                </div>
                <div className="card-stats">
                  <span>PHASE III</span>
                  <span>85% COMPLETE</span>
                </div>
              </div>
              <div className="tech-details">
                <div className="tech-tag">Knit Framework</div>
                <div className="tech-tag">DataStore2</div>
                <div className="tech-tag">UI Animations</div>
              </div>
            </div>

            <div className="carousel-card">
              <div className="card-image-container">
                <img src="https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg" alt="Battle Royale" className="card-image" />
              </div>
              <div className="card-content">
                <h3 className="card-title text-xl font-bold text-purple-400" data-text="Battle Royale Arena">Battle Royale Arena</h3>
                <p className="card-description">High-performance battle royale game with optimized networking, custom weapon systems, and advanced anti-cheat measures.</p>
                <div className="card-progress">
                  <div className="progress-value" style={{width: '72%'}}></div>
                </div>
                <div className="card-stats">
                  <span>PHASE II</span>
                  <span>72% COMPLETE</span>
                </div>
              </div>
              <div className="tech-details">
                <div className="tech-tag">Remote Events</div>
                <div className="tech-tag">Game Optimization</div>
                <div className="tech-tag">Anti-Cheat</div>
              </div>
            </div>

            <div className="carousel-card">
              <div className="card-image-container">
                <img src="https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg" alt="Tycoon Empire" className="card-image" />
              </div>
              <div className="card-content">
                <h3 className="card-title text-xl font-bold text-emerald-400" data-text="Tycoon Empire">Tycoon Empire</h3>
                <p className="card-description">Complex business simulation with automated systems, player progression tracking, and persistent data management using suphisDataStore.</p>
                <div className="card-progress">
                  <div className="progress-value" style={{width: '94%'}}></div>
                </div>
                <div className="card-stats">
                  <span>PHASE III</span>
                  <span>94% COMPLETE</span>
                </div>
              </div>
              <div className="tech-details">
                <div className="tech-tag">suphisDataStore</div>
                <div className="tech-tag">Automation Systems</div>
                <div className="tech-tag">Economy Balance</div>
              </div>
            </div>

            <div className="carousel-card">
              <div className="card-image-container">
                <img src="https://images.pexels.com/photos/159644/art-supplies-brushes-rulers-scissors-159644.jpeg" alt="UI Framework" className="card-image" />
              </div>
              <div className="card-content">
                <h3 className="card-title text-xl font-bold text-amber-400" data-text="UI Design System">UI Design System</h3>
                <p className="card-description">Comprehensive UI framework with reusable components, smooth animations, and responsive design patterns for Roblox games.</p>
                <div className="card-progress">
                  <div className="progress-value" style={{width: '67%'}}></div>
                </div>
                <div className="card-stats">
                  <span>PHASE II</span>
                  <span>67% COMPLETE</span>
                </div>
              </div>
              <div className="tech-details">
                <div className="tech-tag">UI Design</div>
                <div className="tech-tag">ModuleScripts</div>
                <div className="tech-tag">Animation System</div>
              </div>
            </div>

            <div className="carousel-card">
              <div className="card-image-container">
                <img src="https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg" alt="Test Name" className="card-image" />
              </div>
              <div className="card-content">
                <h3 className="card-title text-xl font-bold text-rose-400" data-text="Test Name">Test Name</h3>
                <p className="card-description">This is a fast-paced PvP arena-style game where players compete to become the most powerful by collecting Orbs scattered across the map. These orbs increase your spin speed and power level, allowing you to attack harder, move faster, and dominate the battlefield.</p>
                <div className="card-progress">
                  <div className="progress-value" style={{width: '75%'}}></div>
                </div>
                <div className="card-stats">
                  <span>PHASE III</span>
                  <span>75% COMPLETE</span>
                </div>
              </div>
              <div className="tech-details">
                <div className="tech-tag">PvP Combat</div>
                <div className="tech-tag">RemoteFunctions</div>
                <div className="tech-tag">Power Systems</div>
              </div>
            </div>
          </div>

          <button className="carousel-button prev">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button className="carousel-button next">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          <div className="carousel-indicators">
            <div className="indicator active"></div>
            <div className="indicator"></div>
            <div className="indicator"></div>
            <div className="indicator"></div>
            <div className="indicator"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectCarousel;