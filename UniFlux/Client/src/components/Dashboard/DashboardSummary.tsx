import React from 'react';
import { Clock, BookOpen, AlertCircle, CheckCircle2 } from 'lucide-react';
// 1. Added i18n import
import { useTranslation } from "react-i18next";

interface SummaryWidgetProps {
    title: string;
    value: string;
    subtitle?: string;
    icon: React.ElementType;
    color: string;
    type?: 'neutral' | 'success' | 'warning' | 'info';
}

const SummaryWidget: React.FC<SummaryWidgetProps> = ({ title, value, subtitle, icon: Icon, color, type = 'neutral' }) => {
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
    // 2. Initialize translation hook
    const { t } = useTranslation();

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {/* Next Class */}
            <SummaryWidget
                title={t('next_class')}
                value={nextClass?.subject || t('no_classes_today')}
                subtitle={nextClass?.time}
                icon={Clock}
                color="bg-indigo-500"
                type="info"
            />

            {/* Attendance Status */}
            <SummaryWidget
                title={t('attendance_status')}
                value={`${attendanceStatus.percentage}%`}
                // Translating the status string (e.g., 'Good' -> t('status_good'))
                subtitle={t(`status_${attendanceStatus.status.toLowerCase()}`)}
                icon={BookOpen}
                color="bg-blue-500"
                type={attendanceStatus.status === 'Low' ? 'warning' : 'success'}
            />

            {/* Latest Notice */}
            <SummaryWidget
                title={t('latest_notice')}
                value={recentNotice || t('no_new_notices')}
                subtitle={t('check_board_more')}
                icon={AlertCircle}
                color="bg-purple-500"
                type="info"
            />

            {/* Pending Support */}
            <SummaryWidget
                title={t('pending_grievances')}
                value={pendingGrievances.toString()}
                subtitle={pendingGrievances > 0 ? t('under_review') : t('all_resolved')}
                icon={CheckCircle2}
                color="bg-emerald-500"
                type={pendingGrievances > 0 ? 'warning' : 'success'}
            />
        </div>
    );
};

export default DashboardSummary;