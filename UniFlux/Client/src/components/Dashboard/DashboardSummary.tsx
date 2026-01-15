import React from 'react';
import { Clock, BookOpen, AlertCircle, CheckCircle2 } from 'lucide-react';
<<<<<<< HEAD
=======
// 1. Added i18n import
import { useTranslation } from "react-i18next";
>>>>>>> i18n-feature

interface SummaryWidgetProps {
    title: string;
    value: string;
    subtitle?: string;
    icon: React.ElementType;
    color: string;
    type?: 'neutral' | 'success' | 'warning' | 'info';
}

const SummaryWidget: React.FC<SummaryWidgetProps> = ({ title, value, subtitle, icon: Icon, color, type = 'neutral' }) => {
<<<<<<< HEAD
    const typeColors = {
        neutral: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
        success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
        warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
        info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    };

=======
>>>>>>> i18n-feature
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-100 dark:border-gray-700 flex items-center space-x-4">
            <div className={`p-3 rounded-lg ${color}`}>
                <Icon className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1 overflow-hidden">
                <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{title}</h4>
                <div className="flex items-baseline space-x-2">
                    <span className="text-lg font-bold text-gray-900 dark:text-white truncate">{value}</span>
                </div>
                {subtitle && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">{subtitle}</p>
                )}
            </div>
        </div>
    );
};

interface DashboardSummaryProps {
    nextClass?: {
        subject: string;
        time: string;
        room?: string;
    };
    attendanceStatus: {
        percentage: number;
        status: 'Good' | 'Fair' | 'Low';
    };
    recentNotice?: string;
    pendingGrievances: number;
}

const DashboardSummary: React.FC<DashboardSummaryProps> = ({
    nextClass,
    attendanceStatus,
    recentNotice,
    pendingGrievances
}) => {
<<<<<<< HEAD
=======
    // 2. Initialize translation hook
    const { t } = useTranslation();

>>>>>>> i18n-feature
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Next Class */}
            <SummaryWidget
<<<<<<< HEAD
                title="Next Class"
                value={nextClass?.subject || 'No classes today'}
=======
                title={t('next_class')}
                value={nextClass?.subject || t('no_classes_today')}
>>>>>>> i18n-feature
                subtitle={nextClass?.time}
                icon={Clock}
                color="bg-indigo-500"
                type="info"
            />

            {/* Attendance Status */}
            <SummaryWidget
<<<<<<< HEAD
                title="Attendance Status"
                value={`${attendanceStatus.percentage}%`}
                subtitle={attendanceStatus.status}
=======
                title={t('attendance_status')}
                value={`${attendanceStatus.percentage}%`}
                // Translating the status string (e.g., 'Good' -> t('status_good'))
                subtitle={t(`status_${attendanceStatus.status.toLowerCase()}`)}
>>>>>>> i18n-feature
                icon={BookOpen}
                color="bg-blue-500"
                type={attendanceStatus.status === 'Low' ? 'warning' : 'success'}
            />

            {/* Latest Notice */}
            <SummaryWidget
<<<<<<< HEAD
                title="Latest Notice"
                value={recentNotice || 'No new notices'}
                subtitle="Check board for more"
=======
                title={t('latest_notice')}
                value={recentNotice || t('no_new_notices')}
                subtitle={t('check_board_more')}
>>>>>>> i18n-feature
                icon={AlertCircle}
                color="bg-purple-500"
                type="info"
            />

            {/* Pending Support */}
            <SummaryWidget
<<<<<<< HEAD
                title="Pending Grievances"
                value={pendingGrievances.toString()}
                subtitle={pendingGrievances > 0 ? "Under review" : "All resolved"}
=======
                title={t('pending_grievances')}
                value={pendingGrievances.toString()}
                subtitle={pendingGrievances > 0 ? t('under_review') : t('all_resolved')}
>>>>>>> i18n-feature
                icon={CheckCircle2}
                color="bg-emerald-500"
                type={pendingGrievances > 0 ? 'warning' : 'success'}
            />
        </div>
    );
};

<<<<<<< HEAD
export default DashboardSummary;
=======
export default DashboardSummary;
>>>>>>> i18n-feature
