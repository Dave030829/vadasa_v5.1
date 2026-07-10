import type { ReactNode } from 'react';

export default function SectionHeader({
    title,
    subtitle,
    action,
}: {
    title: string;
    subtitle?: string;
    action?: ReactNode;
}) {
    return (
        <div className="mb-4 flex items-end justify-between gap-3">
            <div>
                <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
                    {title}
                </h2>
                {subtitle && (
                    <p className="mt-0.5 text-xs text-gray-500">{subtitle}</p>
                )}
            </div>
            {action}
        </div>
    );
}
