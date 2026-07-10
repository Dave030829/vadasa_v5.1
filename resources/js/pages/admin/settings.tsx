import { Form, router, usePage } from '@inertiajs/react';
import { Head } from '@inertiajs/react';
import AdminNav from '@/components/AdminNav';
import Badge from '@/components/Badge';
import ConfirmButton from '@/components/ConfirmButton';
import FlashBanner from '@/components/FlashBanner';
import SectionHeader from '@/components/SectionHeader';
import admin from '@/routes/admin';

type Apartment = {
    id: number;
    name: string;
    name_en: string;
    name_de: string;
    slug: string;
    price_per_night: number;
};

type PaymentSettings = {
    bank_transfer: boolean;
    card: boolean;
};

type PromoCode = {
    id: number;
    code: string;
    type: 'pct' | 'flat';
    value: number;
    label: string;
    is_active: boolean;
};

type Props = {
    apartments: Apartment[];
    paymentSettings: PaymentSettings;
    promoCodes: PromoCode[];
};

type Flash = {
    success?: string;
};

function ApartmentSettingsCard({ apartment }: { apartment: Apartment }) {
    return (
        <div className="rounded-2xl border border-gray-800 bg-gray-900 px-5 py-5">
            <p className="mb-4 truncate text-sm font-semibold text-white">
                {apartment.name}
            </p>

            <div className="space-y-5">
                <Form
                    {...admin.apartments.updatePrice.form(apartment)}
                    setDefaultsOnSuccess
                >
                    {({ processing, recentlySuccessful }) => (
                        <div>
                            <label className="mb-1 block text-xs text-gray-500">
                                Ár / éjszaka
                            </label>
                            <div className="flex items-center gap-2">
                                <div className="relative flex-1">
                                    <input
                                        type="number"
                                        name="price_per_night"
                                        defaultValue={
                                            apartment.price_per_night
                                        }
                                        min={1}
                                        max={9999999}
                                        className="w-full [appearance:textfield] rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 pr-8 text-sm text-white transition focus:ring-2 focus:ring-white/20 focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
                                    />
                                    <span className="absolute top-1/2 right-2.5 -translate-y-1/2 text-xs text-gray-400">
                                        Ft
                                    </span>
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-gray-950 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing
                                        ? '…'
                                        : recentlySuccessful
                                          ? '✓'
                                          : 'Mentés'}
                                </button>
                            </div>
                        </div>
                    )}
                </Form>

                <Form
                    {...admin.apartments.updateName.form(apartment)}
                    className="space-y-2"
                    setDefaultsOnSuccess
                >
                    {({ processing, recentlySuccessful }) => (
                        <>
                            <label className="block text-xs text-gray-500">
                                Elnevezés
                            </label>
                            {(
                                [
                                    {
                                        field: 'name',
                                        lang: 'HU',
                                        defaultValue: apartment.name,
                                    },
                                    {
                                        field: 'name_en',
                                        lang: 'EN',
                                        defaultValue: apartment.name_en,
                                    },
                                    {
                                        field: 'name_de',
                                        lang: 'DE',
                                        defaultValue: apartment.name_de,
                                    },
                                ] as const
                            ).map(({ field, lang, defaultValue }) => (
                                <div key={field} className="relative">
                                    <span className="absolute top-1/2 left-2.5 w-5 -translate-y-1/2 text-xs font-semibold text-gray-500">
                                        {lang}
                                    </span>
                                    <input
                                        type="text"
                                        name={field}
                                        defaultValue={defaultValue}
                                        className="w-full rounded-lg border border-gray-700 bg-gray-800 py-1.5 pr-3 pl-9 text-sm text-white transition focus:ring-2 focus:ring-white/20 focus:outline-none"
                                    />
                                </div>
                            ))}
                            <div className="pt-1">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-gray-950 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing
                                        ? 'Mentés…'
                                        : recentlySuccessful
                                          ? 'Mentve ✓'
                                          : 'Mentés'}
                                </button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </div>
    );
}

export default function Settings({
    apartments,
    paymentSettings,
    promoCodes,
}: Props) {
    const { props } = usePage<{ flash: Flash }>();
    const flash = props.flash;

    return (
        <>
            <Head title="Beállítások – Vadása Admin" />

            <div className="min-h-screen bg-gray-950 text-white">
                <AdminNav />

                <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
                    <FlashBanner message={flash?.success} />

                    <div className="mb-6">
                        <h1 className="text-xl font-semibold">
                            Beállítások
                        </h1>
                        <p className="mt-0.5 text-sm text-gray-400">
                            Apartmanok, promóciók és fizetési módok.
                        </p>
                    </div>

                    <section className="mb-8">
                        <SectionHeader
                            title="Apartmanok"
                            subtitle="Éjszakánkénti ár és elnevezés mindhárom nyelven."
                        />
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                            {apartments.map((apartment) => (
                                <ApartmentSettingsCard
                                    key={apartment.id}
                                    apartment={apartment}
                                />
                            ))}
                        </div>
                    </section>

                    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
                        <section>
                            <SectionHeader
                                title="Promóciós kódok"
                                subtitle="Csak az itt létrehozott kódok működnek. Felhasználóknak kézzel kell megadni őket."
                            />
                            <div className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">
                                {promoCodes.length > 0 && (
                                    <div className="divide-y divide-gray-800">
                                        {promoCodes.map((pc) => (
                                            <div
                                                key={pc.id}
                                                className="flex items-center gap-3 px-5 py-3.5"
                                            >
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-mono text-sm font-semibold tracking-wider text-white">
                                                            {pc.code}
                                                        </span>
                                                        <Badge
                                                            color={
                                                                pc.is_active
                                                                    ? 'green'
                                                                    : 'gray'
                                                            }
                                                        >
                                                            {pc.is_active
                                                                ? 'Aktív'
                                                                : 'Inaktív'}
                                                        </Badge>
                                                    </div>
                                                    <p className="mt-0.5 text-xs text-gray-500">
                                                        {pc.label} ·{' '}
                                                        {pc.type === 'pct'
                                                            ? `${pc.value}%`
                                                            : `${pc.value.toLocaleString('hu-HU')} Ft`}{' '}
                                                        kedvezmény
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() =>
                                                        router.patch(
                                                            admin.promoCodes.toggle.url(
                                                                pc,
                                                            ),
                                                            {},
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                    className="rounded px-2 py-1 text-xs text-gray-400 transition hover:bg-gray-800 hover:text-white"
                                                >
                                                    {pc.is_active
                                                        ? 'Kikapcsol'
                                                        : 'Bekapcsol'}
                                                </button>
                                                <ConfirmButton
                                                    compact
                                                    label="Törlés"
                                                    confirmLabel="Törlöd?"
                                                    onConfirm={() =>
                                                        router.delete(
                                                            admin.promoCodes.destroy.url(
                                                                pc,
                                                            ),
                                                            {
                                                                preserveScroll: true,
                                                            },
                                                        )
                                                    }
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <Form
                                    {...admin.promoCodes.store.form()}
                                    className={`px-5 py-4 ${promoCodes.length > 0 ? 'border-t border-gray-800' : ''}`}
                                    setDefaultsOnSuccess
                                >
                                    {({ processing }) => (
                                        <div className="space-y-3">
                                            <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                                                Új kód hozzáadása
                                            </p>
                                            <div className="grid grid-cols-2 gap-2">
                                                <input
                                                    type="text"
                                                    name="code"
                                                    placeholder="Pl. SUMMER20"
                                                    className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 font-mono text-sm tracking-wider text-white uppercase placeholder:text-gray-600 placeholder:normal-case focus:ring-2 focus:ring-white/20 focus:outline-none"
                                                    style={{
                                                        textTransform:
                                                            'uppercase',
                                                    }}
                                                />
                                                <input
                                                    type="text"
                                                    name="label"
                                                    placeholder="Leírás (pl. Nyári akció)"
                                                    className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-sm text-white placeholder:text-gray-600 focus:ring-2 focus:ring-white/20 focus:outline-none"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <select
                                                    name="type"
                                                    defaultValue="pct"
                                                    className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-sm text-white focus:ring-2 focus:ring-white/20 focus:outline-none"
                                                >
                                                    <option value="pct">
                                                        Százalék (%)
                                                    </option>
                                                    <option value="flat">
                                                        Fix összeg (Ft)
                                                    </option>
                                                </select>
                                                <div className="relative">
                                                    <input
                                                        type="number"
                                                        name="value"
                                                        placeholder="Érték"
                                                        min={1}
                                                        max={100}
                                                        className="w-full [appearance:textfield] rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-sm text-white placeholder:text-gray-600 focus:ring-2 focus:ring-white/20 focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
                                                    />
                                                </div>
                                            </div>
                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="rounded-lg bg-white px-4 py-1.5 text-xs font-semibold text-gray-950 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {processing
                                                    ? 'Létrehozás…'
                                                    : 'Kód létrehozása'}
                                            </button>
                                        </div>
                                    )}
                                </Form>
                            </div>
                        </section>

                        <section>
                            <SectionHeader
                                title="Fizetési módok"
                                subtitle="Elérhető fizetési lehetőségek."
                            />
                            <Form
                                {...admin.settings.update.form()}
                                className="rounded-2xl border border-gray-800 bg-gray-900 px-5"
                                setDefaultsOnSuccess
                            >
                                {({ processing, recentlySuccessful }) => (
                                    <>
                                        {(
                                            [
                                                {
                                                    key: 'payment_bank_transfer_enabled',
                                                    label: 'Banki átutalás',
                                                    meta: 'SEPA / EU átutalás',
                                                    enabled:
                                                        paymentSettings.bank_transfer,
                                                },
                                                {
                                                    key: 'payment_card_enabled',
                                                    label: 'Bankkártya',
                                                    meta: 'Visa, Mastercard, Amex',
                                                    enabled:
                                                        paymentSettings.card,
                                                },
                                            ] as const
                                        ).map(
                                            (
                                                { key, label, meta, enabled },
                                                i,
                                                arr,
                                            ) => (
                                                <div
                                                    key={key}
                                                    className={`flex items-center justify-between py-4 ${i < arr.length - 1 ? 'border-b border-gray-800' : ''}`}
                                                >
                                                    <div>
                                                        <p className="text-sm font-medium text-white">
                                                            {label}
                                                        </p>
                                                        <p className="mt-0.5 text-xs text-gray-500">
                                                            {meta}
                                                        </p>
                                                    </div>
                                                    <label className="relative ml-4 inline-flex cursor-pointer items-center">
                                                        <input
                                                            type="checkbox"
                                                            name={key}
                                                            defaultChecked={
                                                                enabled
                                                            }
                                                            value="1"
                                                            className="peer sr-only"
                                                        />
                                                        <div className="peer h-6 w-11 rounded-full bg-gray-700 peer-checked:bg-green-600 after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white" />
                                                    </label>
                                                </div>
                                            ),
                                        )}
                                        <div className="border-t border-gray-800 py-3.5">
                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="rounded-lg bg-white px-4 py-1.5 text-xs font-semibold text-gray-950 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {processing
                                                    ? 'Mentés…'
                                                    : recentlySuccessful
                                                      ? 'Mentve ✓'
                                                      : 'Mentés'}
                                            </button>
                                        </div>
                                    </>
                                )}
                            </Form>
                        </section>
                    </div>
                </main>
            </div>
        </>
    );
}
