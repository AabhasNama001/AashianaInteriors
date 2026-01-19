import React, { useEffect, useState, useRef } from 'react';

const StatCounter = ({ endValue, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHasStarted(true);
      },
      { threshold: 0.5 }
    );

    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const increment = endValue / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= endValue) {
        setCount(endValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [hasStarted, endValue, duration]);

  return <span ref={countRef}>{count.toLocaleString()}{suffix}</span>;
};

const TrustSection = () => {
  const stats = [
    { label: "Kitchens Built", value: 5000, suffix: "+" },
    { label: "Factory-Made Precision", value: 100, suffix: "%" },
    { label: "Installed in Days", value: 8, suffix: "" },
    { label: "Years Experience", value: 14, suffix: "+" },
  ];

  const highlights = [
    "Lowest Price Guarantee",
    "Trusted by Builders",
    "Flawless Finishing"
  ];

  return (
    <section className="py-20 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-6">

        {/* Animated Counter Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className={`text-center border-r border-slate-700 last:border-0 ${index == 1 ? 'max-[1024px]:border-r-0 lg:border-r' : ''}`}>
              <h3 className="text-4xl xl:text-6xl font-bold text-(--tertiary-color-dark) mb-2">
                <StatCounter endValue={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-slate-400 uppercase tracking-widest text-xs md:text-sm  font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Feature Highlights Bar */}
        <div className="w-full flex   justify-center items-center  border-t border-slate-800 pt-12">
          <div className='w-[250px] sm:w-fit  flex flex-wrap justify-center items-center gap-6 md:gap-12 '>
            {highlights.map((item, index) => (
              <div key={index} className="w-fit  flex items-center gap-3">
                <svg className="w-6 h-6 text-(--tertiary-color-dark)" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-lg md:text-xl font-light text-slate-200">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;