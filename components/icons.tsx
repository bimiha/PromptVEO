import React from 'react';

export const SparklesIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3L9.5 8.5L4 11L9.5 13.5L12 19L14.5 13.5L20 11L14.5 8.5L12 3Z" />
        <path d="M3 21L4.5 16.5L9 15L4.5 13.5L3 9" />
        <path d="M15 9L16.5 4.5L21 3L16.5 1.5L15 -3" />
    </svg>
);

export const CopyIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
);

export const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
);

export const CheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

export const PrehistoricFilmLogo: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
        className={className} 
        viewBox="0 0 24 24" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M3 5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5Z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 7H21" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 17H21" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="5" y="4" width="2" height="2" fill="currentColor"/>
        <rect x="9" y="4" width="2" height="2" fill="currentColor"/>
        <rect x="13" y="4" width="2" height="2" fill="currentColor"/>
        <rect x="17" y="4" width="2" height="2" fill="currentColor"/>
        <rect x="5" y="18" width="2" height="2" fill="currentColor"/>
        <rect x="9" y="18" width="2" height="2" fill="currentColor"/>
        <rect x="13" y="18" width="2" height="2" fill="currentColor"/>
        <rect x="17" y="18" width="2" height="2" fill="currentColor"/>
        <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" transform="translate(3, 4) scale(0.6)">
            <path d="M16.5,9.5 C16.5,9.5 15.5,7.5 13,7.5 C10.5,7.5 9.5,9.5 9.5,9.5 M13,15.5 C13,17 14.5,18 16,17.5 M11,15.5 C11,17 9.5,18 8,17.5 M6,12.5 C5.5,11 7,9 8,8.5 M18,12.5 C18.5,11 17,9 16,8.5 M9.5,9.5 C8.5,12.5 9,15.5 11,15.5 L13,15.5 C15,15.5 15.5,12.5 14.5,9.5"/>
        </g>
    </svg>
);