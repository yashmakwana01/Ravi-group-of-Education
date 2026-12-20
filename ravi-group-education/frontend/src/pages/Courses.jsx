import { useState } from 'react';
import { Clock3 } from 'lucide-react';
import DetailModal from '../components/DetailModal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { useEnquiry } from '../components/PopupForm.jsx';
import { courses } from '../services/siteData.js';

const filters = ['All', 'Regular', 'Online', 'Distance'];

export default function Courses() {
  const [filter, setFilter] = useState('All');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const { openEnquiry } = useEnquiry();
  const visibleCourses = filter === 'All' ? courses : courses.filter((course) => course.mode === filter);
  return (
    <section className="border-t border-slate-200 bg-slatebg py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Programmes" title="Popular Courses" />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter courses">
            {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${filter === item ? 'bg-navy text-white' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'}`}>{item}</button>)}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCourses.map((course) => (
            <article key={course.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:shadow-cardHover">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${course.mode === 'Online' ? 'bg-crimson/10 text-crimson' : course.mode === 'Distance' ? 'bg-navy-soft/10 text-navy-soft' : 'bg-navy/10 text-navy'}`}>{course.mode}</span>
                <span className="flex items-center gap-1 text-xs text-slate-500"><Clock3 className="h-3.5 w-3.5" />{course.duration}</span>
              </div>
              <h2 className="mb-2 flex-1 font-heading text-base font-bold text-navy">{course.name}</h2>
              <div className="mb-4 space-y-1 text-xs text-slate-600"><p><strong className="text-navy">Eligibility:</strong> {course.eligibility}</p><p><strong className="text-navy">Fee:</strong> {course.fee}</p></div>
              <div className="flex gap-2">
                <button type="button" onClick={() => setSelectedCourse(course)} className="flex-1 rounded-lg border border-navy py-2 text-xs font-bold text-navy transition hover:bg-navy hover:text-white">View Details</button>
                <button type="button" onClick={() => openEnquiry(course.mode, '', course.name)} className="rounded-lg bg-crimson px-4 py-2 text-xs font-bold text-white transition hover:bg-crimson-dark">Apply</button>
              </div>
            </article>
          ))}
        </div>
      </div>
      {selectedCourse && <DetailModal title={selectedCourse.name} onClose={() => setSelectedCourse(null)}>
        <div className="space-y-4 text-sm">
          <div className="flex flex-wrap gap-2"><span className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">{selectedCourse.mode} Mode</span><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">Duration: {selectedCourse.duration}</span></div>
          <div className="space-y-2 rounded-xl border border-slate-200 bg-slatebg p-4 text-slate-700"><p><strong className="text-navy">Eligibility Criteria:</strong> {selectedCourse.eligibility}</p><p><strong className="text-navy">Fee Structure:</strong> {selectedCourse.fee}</p></div>
          <div className="flex justify-end"><button type="button" onClick={() => { const course = selectedCourse; setSelectedCourse(null); openEnquiry(course.mode, '', course.name); }} className="rounded-lg bg-crimson px-6 py-2.5 text-sm font-bold text-white hover:bg-crimson-dark">Apply for this Course</button></div>
        </div>
      </DetailModal>}
    </section>
  );
}
