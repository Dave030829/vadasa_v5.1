type BadgeColor =
    | 'gray'
    | 'green'
    | 'red'
    | 'blue'
    | 'purple'
    | 'amber'
    | 'emerald'
    | 'yellow'
    | 'orange';

const COLOR_CLASSES: Record<BadgeColor, string> = {
    gray: 'bg-gray-800 text-gray-500',
    green: 'bg-green-900/50 text-green-400',
    red: 'bg-red-400/10 text-red-400',
    blue: 'bg-blue-500/15 text-blue-400',
    purple: 'bg-purple-500/15 text-purple-400',
    amber: 'bg-amber-400/10 text-amber-400',
    emerald: 'bg-emerald-400/10 text-emerald-400',
    yellow: 'bg-yellow-400/10 text-yellow-400',
    orange: 'bg-orange-400/10 text-orange-400',
};

export default function Badge({
    children,
    color = 'gray',
    className = '',
}: {
    children: React.ReactNode;
    color?: BadgeColor;
    className?: string;
}) {
    return (
        <span
            className={`rounded px-2 py-0.5 text-xs font-medium ${COLOR_CLASSES[color]} ${className}`}
        >
            {children}
        </span>
    );
}
