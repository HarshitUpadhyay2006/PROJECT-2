import React, { useState } from 'react';

function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-100">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-teal-600 to-indigo-600 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">Stay Updated</h3>
              <p className="text-slate-100">Get the latest courses and learning tips delivered to your inbox</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 rounded-lg font-semibold transition duration-200"
              >
                Subscribe
              </button>
            </form>
            {subscribed && <p className="text-green-200 col-span-full">Thank you for subscribing!</p>}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">EduLearn</h4>
            <p className="text-slate-400 mb-4 leading-relaxed">
              Transform your skills and accelerate your career with our world-class online courses and expert instructors.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54v-2.205c0-2.508 1.493-3.894 3.776-3.894 1.094 0 2.24.195 2.24.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20v-7.21H5.5V9.25h2.79V7.25c0-2.75 1.68-4.25 4.13-4.25 1.17 0 2.18.09 2.47.13v2.86h-1.7c-1.33 0-1.59.63-1.59 1.56v2.05h3.19l-.41 3.54h-2.78V20" />
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.474-2.231-1.662-2.231-1.012 0-1.614.686-1.878 1.348-.097.238-.122.571-.122.904v5.548h-3.554s.046-9.004 0-9.976h3.554v1.413c.44-.679 1.228-1.646 2.983-1.646 2.179 0 3.813 1.429 3.813 4.504v5.705zM5.337 9.433c-1.144 0-1.915-.759-1.915-1.708 0-.955.771-1.71 1.954-1.71 1.176 0 1.915.759 1.915 1.71 0 .949-.739 1.708-1.954 1.708zm1.581 11.019H3.656V9.476h3.262v11.976zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </a>
              <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 002.856-3.254c-3.679 1.638-6.876 2.776-10.589 3.415.342-1.194.754-2.343 1.226-3.422C15.812 2.646 13.88 3.461 12 4.69c2.594-2.973 5.69-5.166 9.130-5.130 1.644-.873 3.539-1.226 5.541-1.275-.857.593-1.738 1.138-2.666 1.605z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">Home</a>
              </li>
              <li>
                <a href="#courses" className="text-slate-400 hover:text-teal-500 transition duration-200">Courses</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">About Us</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">Contact</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">Blog</a>
              </li>
            </ul>
          </div>

          {/* Course Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Categories</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">Web Development</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">Data Science</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">Cyber Security</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">Mobile Development</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">Cloud Computing</a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Support</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">Help Center</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">Terms & Conditions</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">FAQ</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-teal-500 transition duration-200">Contact Us</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm mb-4 md:mb-0">
              &copy; 2026 EduLearn. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 text-sm hover:text-teal-500 transition duration-200">
                Accessibility
              </a>
              <a href="#" className="text-slate-400 text-sm hover:text-teal-500 transition duration-200">
                Cookie Settings
              </a>
              <a href="#" className="text-slate-400 text-sm hover:text-teal-500 transition duration-200">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

