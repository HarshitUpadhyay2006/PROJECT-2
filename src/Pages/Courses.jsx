import React, { useState } from 'react';



export default function Courses() {
  const [courses] = useState([
    {
      id: 1,
      title: 'React Fundamentals',
      description: 'Learn the basics of React',
      instructor: 'John Doe',
      price: '1,599',
      image: '../assets/react.svg',
    },
    {
      id: 2,
      title: 'Advanced JavaScript',
      description: 'Master advanced JS concepts',
      instructor: 'Jane Smith',
      price: '2,999',
      image: 'https://via.placeholder.com/300x200',
    },
    {
      id: 3,
      title: 'Tailwind CSS Mastery',
      description: 'Build beautiful UIs with Tailwind',
      instructor: 'Mike Johnson',
      price: '499',
      image: 'https://via.placeholder.com/300x200',
    },
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-teal-600 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold">Our Courses</h1>
          <p className="text-blue-100 mt-2">Learn from industry experts</p>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h2>
                <p className="text-gray-600 text-sm mb-4">{course.description}</p>
                <p className="text-gray-500 text-sm mb-4">Instructor: {course.instructor}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-teal-600">{course.price}</span>
                  <button className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700 transition">
                    Enroll
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}