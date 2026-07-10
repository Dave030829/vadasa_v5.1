export default function FlashBanner({ message }: { message?: string }) {
    if (!message) {
        return null;
    }

    return (
        <div className="mb-6 rounded-lg border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
            {message}
        </div>
    );
}
