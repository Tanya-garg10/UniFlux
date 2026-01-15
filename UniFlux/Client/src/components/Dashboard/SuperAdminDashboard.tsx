import React from 'react';
import { useApp } from '../../context/AppContext';
import { Users, GraduationCap, BookOpen, TrendingUp, Award, UserCheck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
<<<<<<< HEAD

const SuperAdminDashboard: React.FC = () => {
  const { students, teachers, subjects, attendance, marks } = useApp();
=======
// 1. Added i18n import
import { useTranslation } from "react-i18next";

const SuperAdminDashboard: React.FC = () => {
  const { students, teachers, subjects, attendance, marks } = useApp();
  // 2. Initialize translation hook
  const { t } = useTranslation();
>>>>>>> i18n-feature

  // Calculate statistics
  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const totalSubjects = subjects.length;
  
  const totalAttendanceRecords = attendance.length;
  const presentRecords = attendance.filter(a => a.status === 'present').length;
  const attendancePercentage = totalAttendanceRecords > 0 ? Math.round((presentRecords / totalAttendanceRecords) * 100) : 0;

  const passedStudents = marks.filter(m => m.totalMarks >= 40).length / 6; // Assuming 6 subjects per student
  const avgCGPA = students.reduce((sum, s) => sum + (s.cgpa || 0), 0) / students.length;

  // Chart data
  const departmentData = [
    { name: 'CSE', students: totalStudents, teachers: totalTeachers }
  ];

  const gradeDistribution = [
    { name: 'A+', value: marks.filter(m => m.grade === 'A+').length, color: '#10B981' },
    { name: 'A', value: marks.filter(m => m.grade === 'A').length, color: '#3B82F6' },
    { name: 'B+', value: marks.filter(m => m.grade === 'B+').length, color: '#8B5CF6' },
    { name: 'B', value: marks.filter(m => m.grade === 'B').length, color: '#F59E0B' },
    { name: 'C', value: marks.filter(m => m.grade === 'C').length, color: '#EF4444' }
  ];

  const performanceData = [
<<<<<<< HEAD
    { month: 'Sep', average: 78 },
    { month: 'Oct', average: 82 },
    { month: 'Nov', average: 79 },
    { month: 'Dec', average: 85 },
    { month: 'Jan', average: 87 }
  ];

  const stats = [
    { title: 'Total Students', value: totalStudents, icon: Users, color: 'bg-blue-500', change: '+5%' },
    { title: 'Total Teachers', value: totalTeachers, icon: GraduationCap, color: 'bg-green-500', change: '+2%' },
    { title: 'Total Subjects', value: totalSubjects, icon: BookOpen, color: 'bg-purple-500', change: '0%' },
    { title: 'Avg Attendance', value: `${attendancePercentage}%`, icon: UserCheck, color: 'bg-yellow-500', change: '+3%' },
    { title: 'Avg CGPA', value: avgCGPA.toFixed(2), icon: Award, color: 'bg-indigo-500', change: '+0.2' },
    { title: 'Pass Rate', value: `${Math.round((passedStudents / totalStudents) * 100)}%`, icon: TrendingUp, color: 'bg-red-500', change: '+8%' }
=======
    { month: t('month_sep'), average: 78 },
    { month: t('month_oct'), average: 82 },
    { month: t('month_nov'), average: 79 },
    { month: t('month_dec'), average: 85 },
    { month: t('month_jan'), average: 87 }
  ];

  const stats = [
    { title: t('total_students'), value: totalStudents, icon: Users, color: 'bg-blue-500', change: '+5%' },
    { title: t('total_teachers'), value: totalTeachers, icon: GraduationCap, color: 'bg-green-500', change: '+2%' },
    { title: t('total_subjects'), value: totalSubjects, icon: BookOpen, color: 'bg-purple-500', change: '0%' },
    { title: t('avg_attendance'), value: `${attendancePercentage}%`, icon: UserCheck, color: 'bg-yellow-500', change: '+3%' },
    { title: t('avg_cgpa'), value: avgCGPA.toFixed(2), icon: Award, color: 'bg-indigo-500', change: '+0.2' },
    { title: t('pass_rate'), value: `${Math.round((passedStudents / totalStudents) * 100)}%`, icon: TrendingUp, color: 'bg-red-500', change: '+8%' }
>>>>>>> i18n-feature
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl p-6 text-white">
<<<<<<< HEAD
        <h1 className="text-2xl font-bold mb-2">Welcome back, Super Admin!</h1>
        <p className="opacity-90">Here's what's happening at CampusCore University today.</p>
=======
        <h1 className="text-2xl font-bold mb-2">{t('welcome_back_admin')}</h1>
        <p className="opacity-90">{t('happening_at_uni')}</p>
>>>>>>> i18n-feature
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
<<<<<<< HEAD
                  <p className="text-sm text-green-600 mt-1">{stat.change} from last month</p>
=======
                  <p className="text-sm text-green-600 mt-1">{stat.change} {t('from_last_month')}</p>
>>>>>>> i18n-feature
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Statistics */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
<<<<<<< HEAD
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Department Overview</h3>
=======
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('department_overview')}</h3>
>>>>>>> i18n-feature
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
<<<<<<< HEAD
              <Bar dataKey="students" fill="#3B82F6" name="Students" />
              <Bar dataKey="teachers" fill="#10B981" name="Teachers" />
=======
              <Bar dataKey="students" fill="#3B82F6" name={t('students_label')} />
              <Bar dataKey="teachers" fill="#10B981" name={t('teachers_label')} />
>>>>>>> i18n-feature
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Grade Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
<<<<<<< HEAD
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Grade Distribution</h3>
=======
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('grade_distribution')}</h3>
>>>>>>> i18n-feature
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={gradeDistribution}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {gradeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Trend */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 lg:col-span-2">
<<<<<<< HEAD
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Average Performance Trend</h3>
=======
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('avg_performance_trend')}</h3>
>>>>>>> i18n-feature
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
<<<<<<< HEAD
              <Line type="monotone" dataKey="average" stroke="#3B82F6" strokeWidth={3} />
=======
              <Line type="monotone" dataKey="average" stroke="#3B82F6" strokeWidth={3} name={t('average_marks')} />
>>>>>>> i18n-feature
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
<<<<<<< HEAD
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
=======
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('recent_activity')}</h3>
>>>>>>> i18n-feature
        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
            <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center">
              <Users className="h-4 w-4 text-white" />
            </div>
            <div>
<<<<<<< HEAD
              <p className="text-sm font-medium text-gray-900 dark:text-white">New student registration</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Sneha Mehra joined CSE Department</p>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">2 hours ago</span>
=======
              <p className="text-sm font-medium text-gray-900 dark:text-white">{t('activity_new_enrollment')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('activity_new_enrollment_desc_super')}</p>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">2 {t('hours_ago')}</span>
>>>>>>> i18n-feature
          </div>
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
            <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
              <Award className="h-4 w-4 text-white" />
            </div>
            <div>
<<<<<<< HEAD
              <p className="text-sm font-medium text-gray-900 dark:text-white">Results published</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Semester 5 results are now available</p>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">5 hours ago</span>
=======
              <p className="text-sm font-medium text-gray-900 dark:text-white">{t('activity_results_published')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('activity_results_published_desc')}</p>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">5 {t('hours_ago')}</span>
>>>>>>> i18n-feature
          </div>
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
            <div className="h-8 w-8 bg-purple-500 rounded-full flex items-center justify-center">
              <BookOpen className="h-4 w-4 text-white" />
            </div>
            <div>
<<<<<<< HEAD
              <p className="text-sm font-medium text-gray-900 dark:text-white">New subject added</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Advanced Data Structures course created</p>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">1 day ago</span>
=======
              <p className="text-sm font-medium text-gray-900 dark:text-white">{t('activity_new_subject')}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('activity_new_subject_desc')}</p>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">1 {t('day_ago')}</span>
>>>>>>> i18n-feature
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;