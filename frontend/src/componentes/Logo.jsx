export default function Logo() {
    return (
        <span className="logo">
            <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="#0573B3" />
                <path d="M11 8v9a5 5 0 0 0 10 0V8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
                <path
                    d="M7.5 7v10a8.5 8.5 0 0 0 17 0V7"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    opacity=".75"
                />
            </svg>
            <span className="logo-texto">UBIKATE</span>
        </span>
    );
}
