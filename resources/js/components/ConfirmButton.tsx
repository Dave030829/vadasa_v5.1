import { useState } from 'react';

export default function ConfirmButton({
    onConfirm,
    label = 'Törlés',
    confirmLabel = 'Biztosan törlöd?',
    compact = false,
}: {
    onConfirm: () => void;
    label?: string;
    confirmLabel?: string;
    compact?: boolean;
}) {
    const [confirming, setConfirming] = useState(false);
    const sizeClasses = compact ? 'px-2 py-1' : 'px-3 py-1.5';

    return (
        <div className="flex items-center gap-2">
            {confirming && (
                <button
                    type="button"
                    onClick={() => setConfirming(false)}
                    className="px-2 py-1 text-xs text-gray-400 transition hover:text-white"
                >
                    Mégse
                </button>
            )}
            <button
                type="button"
                onClick={() => {
                    if (!confirming) {
                        setConfirming(true);

                        return;
                    }

                    setConfirming(false);
                    onConfirm();
                }}
                className={`rounded-lg ${sizeClasses} text-xs font-semibold transition ${
                    confirming
                        ? 'bg-red-500 text-white hover:bg-red-400'
                        : 'bg-gray-800 text-gray-400 hover:bg-red-500/10 hover:text-red-400'
                }`}
            >
                {confirming ? confirmLabel : label}
            </button>
        </div>
    );
}
