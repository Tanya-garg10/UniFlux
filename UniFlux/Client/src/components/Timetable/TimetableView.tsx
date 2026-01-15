import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Calendar, Clock, User, BookOpen, Download, Printer as Print, Search } from 'lucide-react';
import { sampleTimetable } from '../../data/sampleData';
// 1. Import translation hook
import { useTranslation } from "react-i18next";

const TimetableView: React.FC = () => {
  const { currentUser, subjects, teachers } = useApp();
  // 2. Initialize translation
  const { t } = useTranslation();
  
  const [selectedSemester, setSelectedSemester] = useState(5);
  const [viewType, setViewType] = useState<'student' | 'teacher'>('student');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample timetables (Note: In a production app, subject names/teachers usually come from a database, 
  // but UI labels like "Mathematics" should be handled via i18n if they are static)
  const semesterTimetables = {
    1: [
      {
        day: t('days.monday'),
        timeSlots: [
          { time: '9:00-10:00', subjectCode: 'MA101', subjectName: 'Mathematics I', teacherName: 'Dr. Sharma' },
          { time: '10:00-11:00', subjectCode: 'PH101', subjectName: 'Physics I', teacherName: 'Dr. Gupta' },
          { time: '11:00-12:00', subjectCode: 'CH101', subjectName: 'Chemistry I', teacherName: 'Dr. Verma' },
          { time: '1:00-2:00', subjectCode: 'EG101', subjectName: 'Engineering Graphics', teacherName: 'Prof. Singh' },
          { time: '2:00-3:00', subjectCode: 'CS101', subjectName: 'Programming Fundamentals', teacherName: 'Dr. Kumar' }
        ]
      },
    ],
    // ... other semesters follow same pattern
    5: sampleTimetable, 
  };

  const getTimetableData = () => {
    let selectedTimetable = semesterTimetables[selectedSemester as keyof typeof semesterTimetables] || sampleTimetable;

    if (currentUser?.role === 'teacher') {
      selectedTimetable = selectedTimetable.map(day => ({
        ...day,
        timeSlots: day.timeSlots.filter(slot => {
          const subject = subjects.find(s => s.code === slot.subjectCode);
          return subject?.teacherId === currentUser.id;
        })
      })).filter(day => day.timeSlots.length > 0);
    }

    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      selectedTimetable = selectedTimetable.map(day => ({
        ...day,
        timeSlots: day.timeSlots.filter(slot =>
          slot.subjectName.toLowerCase().includes(lowerSearch) ||
          slot.subjectCode.toLowerCase().includes(lowerSearch) ||
          slot.teacherName.toLowerCase().includes(lowerSearch)
        )
      })).filter(day => day.timeSlots.length > 0);
    }

    return selectedTimetable;
  };

  const timetableData = getTimetableData();

  const getTimeSlotColor = (subjectCode: string) => {
    const colors = [
      'bg-blue-100 text-blue-800 border-blue-200',
      'bg-green-100 text-green-800 border-green-200',
      'bg-purple-100 text-purple-800 border-purple-200',
      'bg-yellow-100 text-yellow-800 border-yellow-200',
      'bg-pink-100 text-pink-800 border-pink-200',
      'bg-indigo-100 text-indigo-800 border-indigo-200'
    ];
    const index = subjectCode.charCodeAt(subjectCode.length - 1) % colors.length;
    return colors[index];
  };

  const printTimetable = () => window.print();
  const exportTimetable = () => console.log('Exporting...');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('timetable.title')}</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {currentUser?.role === 'student'
              ? t('timetable.student_desc', { semester: currentUser.semester })
              : t('timetable.teacher_desc')
            }
          </p>
        </div>
        <div className="flex space-x-3">
          <button onClick={printTimetable} className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors no-print">
            <Print className="h-4 w-4" />
            <span>{t('common.print')}</span>
          </button>
          <button onClick={exportTimetable} className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors no-print">
            <Download className="h-4 w-4" />
            <span>{t('common.export')}</span>
          </button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 no-print">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('timetable.search_label')}
            </label>
            <div className="relative">
              <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={t('timetable.search_placeholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          {(currentUser?.role === 'hod' || currentUser?.role === 'superadmin') && (
            <div className="flex gap-4 w-full md:w-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('common.semester')}
                </label>
                <select
                  value={selectedSemester}
                  onChange={(e) => setSelectedSemester(parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                    <option key={sem} value={sem}>{t('common.sem_count', { num: sem })}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('common.view')}
                </label>
                <select
                  value={viewType}
                  onChange={(e) => setViewType(e.target.value as 'student' | 'teacher')}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white"
                >
                  <option value="student">{t('roles.student')}</option>
                  <option value="teacher">{t('roles.teacher')}</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Timetable Grid */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <Calendar className="h-6 w-6 text-primary-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {t('timetable.weekly_schedule')}
            </h3>
            {currentUser?.role === 'student' && (
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {t('timetable.meta_info', { semester: currentUser.semester, dept: currentUser.department })}
              </span>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider w-24">
                  {t('common.day')}
                </th>
                {['9:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-1:00', '1:00-2:00', '2:00-3:00'].map(time => (
                  <th key={time} className="px-4 py-4 text-center text-sm font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    {time}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {timetableData.map((day, dayIndex) => (
                <tr key={dayIndex} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{day.day}</div>
                  </td>
                  {['9:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-1:00', '1:00-2:00', '2:00-3:00'].map((timeSlot, slotIndex) => {
                    const slot = day.timeSlots.find(s => s.time === timeSlot);
                    if (timeSlot === '12:00-1:00') {
                      return (
                        <td key={slotIndex} className="px-4 py-4 text-center">
                          <div className="bg-gray-100 dark:bg-gray-600 rounded-lg p-3 border-2 border-dashed border-gray-300 dark:border-gray-500">
                            <div className="text-sm font-medium text-gray-600 dark:text-gray-400">{t('timetable.lunch_break')}</div>
                          </div>
                        </td>
                      );
                    }
                    return (
                      <td key={slotIndex} className="px-4 py-4 text-center">
                        {slot ? (
                          <div className={`rounded-lg p-3 border-2 ${getTimeSlotColor(slot.subjectCode)}`}>
                            <div className="text-sm font-bold">{slot.subjectCode}</div>
                            <div className="text-xs mt-1">{slot.subjectName}</div>
                            <div className="flex items-center justify-center mt-2 text-xs">
                              <User className="h-3 w-3 mr-1" />
                              {slot.teacherName}
                            </div>
                          </div>
                        ) : (
                          <div className="h-16 flex items-center justify-center text-gray-400">
                            <span className="text-xs">{t('timetable.free')}</span>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Subject Legend */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('timetable.subject_details')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map(subject => (
            <div key={subject.id} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
              <div className={`w-4 h-4 rounded ${getTimeSlotColor(subject.code).split(' ')[0]}`}></div>
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {subject.code} - {subject.name}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {subject.teacherName} • {t('timetable.credits_count', { count: subject.credits })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 no-print">
        <StatCard icon={<BookOpen className="text-blue-500" />} label={t('stats.total_subjects')} value={subjects.length} />
        <StatCard icon={<Clock className="text-green-500" />} label={t('stats.classes_per_day')} value="5" />
        <StatCard icon={<Calendar className="text-purple-500" />} label={t('stats.working_days')} value="5" />
        <StatCard icon={<User className="text-yellow-500" />} label={t('stats.total_credits')} value={subjects.reduce((sum, s) => sum + s.credits, 0)} />
      </div>
    </div>
  );
};

// Extracted StatCard for cleaner code
const StatCard = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
    <div className="flex items-center space-x-3">
      <div className="h-8 w-8">{icon}</div>
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  </div>
);

export default TimetableView;