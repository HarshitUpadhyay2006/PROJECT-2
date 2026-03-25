const CourseCard = ({ title, category, price, icon, color }) => (
  <div className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300">
    <div className={`h-40 ${color} flex items-center justify-center text-5xl text-white`}>
      {icon}
    </div>
    <div className="p-6">
      <span className="text-xs font-bold uppercase text-teal-600 bg-teal-50 px-2 py-1 rounded">
        {category}
      </span>
      <h3 className="text-xl font-bold mt-3 text-slate-800">{title}</h3>
      <div className="mt-4 flex justify-between items-center">
        <span className="text-xl font-bold text-slate-900">{price}</span>
        <button className="text-teal-600 font-bold hover:text-teal-800">Enroll Now</button>
      </div>
    </div>
  </div>
);

export default CourseCard;