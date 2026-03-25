import React from "react";

const Home = () => {
  return (
    <div>
      <header className="max-w-7xl mx-auto px-4 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fadeIn">
          <h1 className="text-6xl font-extrabold text-slate-900 leading-tight">
            Level up your <br />
            <span className="text-teal-600">Digital Skills.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 max-w-md">
            The modern platform for the modern student. Learn at your own pace
            with expert guidance.
          </p>
          <button className="mt-8 bg-teal-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-teal-700 transition-all shadow-lg hover:shadow-teal-200">
            Start Learning Free
          </button>
        </div>
        <div className="hidden lg:block bg-linear-to-br from-teal-400 to-blue-500 rounded-3xl h-100 shadow-2xl overflow-hidden">
          {
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Students learning"
              class="rounded-2xl shadow-inner w-full h-auto object-cover"
            />
          }
        </div>
      </header>
     
    </div>
  );
};

export default Home;
