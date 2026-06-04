import { useState } from 'react';
import { COURSES, CATEGORIES } from '../../data';
import { Search, Star, Users, Clock, ChevronRight, SlidersHorizontal, BookOpen, Zap } from 'lucide-react';

function CourseCard({ course, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="sc-card cursor-pointer card-hover relative overflow-hidden group"
      onClick={() => onClick(course)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl transition-all duration-300" style={{ background: `linear-gradient(90deg, ${course.color}, ${course.accent})`, transform: hovered ? 'scaleX(1)' : 'scaleX(0.4)', transformOrigin: 'left' }} />

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-md" style={{ background: `linear-gradient(135deg, ${course.color}15, ${course.color}30)` }}>
            {course.icon}
          </div>
          <div>
            <span className="badge text-[10px]" style={{ background: `${course.color}15`, color: course.color }}>
              {course.category}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs font-semibold text-amber-500">
          <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
          {course.rating}
        </div>
      </div>

      {/* Title */}
      <h3 className="font-display font-bold text-sc-blue-dark text-base leading-tight mb-2 group-hover:text-sc-blue transition-colors">{course.name}</h3>
      <p className="text-blue-400 text-xs leading-relaxed mb-4 line-clamp-2">{course.description}</p>

      {/* Tools */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {course.tools.slice(0, 3).map(t => (
          <span key={t} className="text-[10px] px-2 py-1 rounded-lg font-semibold bg-blue-50 text-blue-600">{t}</span>
        ))}
        {course.tools.length > 3 && <span className="text-[10px] px-2 py-1 rounded-lg font-semibold bg-blue-50 text-blue-400">+{course.tools.length - 3}</span>}
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-4 text-xs text-blue-400 mb-4">
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{course.duration}</span>
        <span className="flex items-center gap-1"><Users className="w-3 h-3" />{course.enrolled.toLocaleString()}</span>
        <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{course.level}</span>
      </div>

      {/* Batch modes */}
      <div className="flex gap-1.5 mb-4">
        {course.mode.map(m => (
          <span key={m} className="text-[10px] px-2.5 py-1 rounded-full font-semibold border-2 border-sc-yellow text-sc-blue-dark">{m}</span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-blue-50">
        <div>
          <div className="text-xl font-display font-bold text-sc-blue-dark">₹{course.fee.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-blue-400">Course Fee</div>
        </div>
        <button className="flex items-center gap-1.5 text-xs font-semibold text-white px-4 py-2 rounded-xl transition-all duration-200" style={{ background: `linear-gradient(135deg, ${course.color}, ${course.color}CC)` }}>
          Enroll Now <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

function CourseModal({ course, onClose }) {
  if (!course) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose} style={{ background: 'rgba(10,22,40,0.6)', backdropFilter: 'blur(8px)' }}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xl animate-scale-in overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="p-6 pb-0" style={{ background: `linear-gradient(135deg, ${course.color}10, ${course.accent}15)` }}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg" style={{ background: `linear-gradient(135deg, ${course.color}20, ${course.color}40)` }}>
                {course.icon}
              </div>
              <div>
                <div className="badge mb-1" style={{ background: `${course.color}15`, color: course.color }}>{course.category}</div>
                <h2 className="font-display font-bold text-sc-blue-dark text-xl">{course.name}</h2>
              </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-xl bg-blue-100 text-blue-400 hover:bg-blue-200 flex items-center justify-center text-lg font-bold">×</button>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-blue-500 text-sm leading-relaxed">{course.description}</p>

          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Clock, label: 'Duration', val: course.duration },
              { icon: Users, label: 'Students', val: course.enrolled.toLocaleString() },
              { icon: Star, label: 'Rating', val: `${course.rating}/5.0` },
            ].map(({ icon: Icon, label, val }) => (
              <div key={label} className="text-center p-3 rounded-xl" style={{ background: '#F4F6FC' }}>
                <Icon className="w-4 h-4 text-sc-blue mx-auto mb-1" />
                <div className="font-bold text-sc-blue-dark text-sm">{val}</div>
                <div className="text-[10px] text-blue-400">{label}</div>
              </div>
            ))}
          </div>

          <div>
            <div className="text-xs font-bold text-sc-blue uppercase tracking-wider mb-2">Technologies Covered</div>
            <div className="flex flex-wrap gap-2">
              {course.tools.map(t => (
                <span key={t} className="text-xs px-3 py-1.5 rounded-xl font-semibold" style={{ background: `${course.color}10`, color: course.color }}>{t}</span>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-sc-blue uppercase tracking-wider mb-2">Course Highlights</div>
            <div className="space-y-2">
              {course.highlights.map(h => (
                <div key={h} className="flex items-center gap-2 text-sm text-sc-blue-dark">
                  <Zap className="w-4 h-4 text-sc-yellow flex-shrink-0" fill="currentColor" />
                  {h}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl" style={{ background: `linear-gradient(135deg, ${course.color}08, ${course.color}15)` }}>
            <div>
              <div className="text-2xl font-display font-bold text-sc-blue-dark">₹{course.fee.toLocaleString('en-IN')}</div>
              <div className="text-xs text-blue-400">Total Course Fee</div>
            </div>
            <button className="sc-btn-yellow text-sm">
              Start Enrollment →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Courses() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('enrolled');
  const [selected, setSelected] = useState(null);
  const [priceRange, setPriceRange] = useState([0, 60000]);

  const filtered = COURSES
    .filter(c => {
      const q = search.toLowerCase();
      return (
        (c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q) || c.tools.some(t => t.toLowerCase().includes(q))) &&
        (category === 'All' || c.category === category) &&
        c.fee >= priceRange[0] && c.fee <= priceRange[1]
      );
    })
    .sort((a, b) => {
      if (sortBy === 'enrolled') return b.enrolled - a.enrolled;
      if (sortBy === 'fee-low') return a.fee - b.fee;
      if (sortBy === 'fee-high') return b.fee - a.fee;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="space-y-6 animate-fade-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-sc-blue-dark">Course Catalog</h1>
          <p className="text-blue-400 text-sm mt-0.5">{COURSES.length} courses across {CATEGORIES.length - 1} domains</p>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="sc-card space-y-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-300" />
            <input className="sc-input pl-9" placeholder="Search courses, tools, categories..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-blue-300" />
            <select className="sc-input w-auto text-sm" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="enrolled">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="fee-low">Price: Low to High</option>
              <option value="fee-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${category === c ? 'bg-sc-blue text-white shadow-md' : 'bg-blue-50 text-blue-500 hover:bg-blue-100'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="text-sm text-blue-400">
        Showing <span className="font-bold text-sc-blue-dark">{filtered.length}</span> courses
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((course, i) => (
          <div key={course.id} className="animate-fade-slide-up" style={{ animationDelay: `${i * 0.07}s` }}>
            <CourseCard course={course} onClick={setSelected} />
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-blue-300">
          <div className="text-5xl mb-4">📚</div>
          <div className="font-semibold text-lg">No courses found</div>
          <div className="text-sm mt-1">Try a different search term or category</div>
        </div>
      )}

      <CourseModal course={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
