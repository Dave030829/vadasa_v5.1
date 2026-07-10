import { useEffect, useState } from 'react';
import { LEGAL_CONTENT  } from '../lib/legalContent';
import type {LegalDocKey} from '../lib/legalContent';
import { cn } from '../lib/utils';

type Lang = 'en' | 'hu' | 'de';

type Props = {
    lang: Lang;
    initialDoc: LegalDocKey;
    tabLabels: Partial<Record<LegalDocKey, string>>;
    closeLabel: string;
    onClose: () => void;
    /** Which docs appear as tabs; defaults to the booking documents. */
    docs?: LegalDocKey[];
};

const DEFAULT_DOC_ORDER: LegalDocKey[] = [
    'houseRules',
    'termsOfStay',
    'cancellationPolicy',
];

export default function LegalModal({
    lang,
    initialDoc,
    tabLabels,
    closeLabel,
    onClose,
    docs = DEFAULT_DOC_ORDER,
}: Props) {
    const [active, setActive] = useState<LegalDocKey>(initialDoc);
    const content = LEGAL_CONTENT[lang];
    const doc = content[active];

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [onClose]);

    return (
        <div className="legal-overlay" onClick={onClose}>
            <div
                className="legal-dialog"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
            >
                <div className="legal-tabs">
                    {docs.map((key) => (
                        <button
                            key={key}
                            type="button"
                            className={cn('legal-tab', {
                                active: key === active,
                            })}
                            onClick={() => setActive(key)}
                        >
                            {tabLabels[key]}
                        </button>
                    ))}
                    <button
                        type="button"
                        className="legal-close"
                        aria-label={closeLabel}
                        onClick={onClose}
                    >
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        >
                            <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="legal-body">
                    <h2>{doc.title}</h2>
                    <span className="legal-updated">{doc.updated}</span>
                    {doc.sections.map((section) => (
                        <section key={section.heading}>
                            <h3>{section.heading}</h3>
                            {section.paragraphs.map((p, i) => (
                                <p key={i}>{p}</p>
                            ))}
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );
}
