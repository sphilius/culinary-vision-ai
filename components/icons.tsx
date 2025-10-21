
import React from 'react';

export const ChefHatIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.89 2.1L12.55 1.5C12.24 1 11.76 1 11.45 1.5L11.11 2.1C10.53 3.09 9.38 3.56 8.33 3.28L7.6 3.1C6.93 2.92 6.24 3.48 6.24 4.19V4.9C6.24 6.08 5.31 7.01 4.13 7.01H3.41C2.73 7.01 2.29 7.7 2.58 8.33L2.83 8.9C3.21 9.79 3.21 10.81 2.83 11.7L2.58 12.27C2.29 12.89 2.73 13.59 3.41 13.59H4.13C5.31 13.59 6.24 14.52 6.24 15.7V16.41C6.24 17.12 6.93 17.68 7.6 17.5L8.33 17.32C9.38 17.04 10.53 17.51 11.11 18.5L11.45 19.1C11.76 19.6 12.24 19.6 12.55 19.1L12.89 18.5C13.47 17.51 14.62 17.04 15.67 17.32L16.4 17.5C17.07 17.68 17.76 17.12 17.76 16.41V15.7C17.76 14.52 18.69 13.59 19.87 13.59H20.59C21.27 13.59 21.71 12.89 21.42 12.27L21.17 11.7C20.79 10.81 20.79 9.79 21.17 8.9L21.42 8.33C21.71 7.7 21.27 7.01 20.59 7.01H19.87C18.69 7.01 17.76 6.08 17.76 4.9V4.19C17.76 3.48 17.07 2.92 16.4 3.1L15.67 3.28C14.62 3.56 13.47 3.09 12.89 2.1ZM12 15C10.34 15 9 13.66 9 12C9 10.34 10.34 9 12 9C13.66 9 15 10.34 15 12C15 13.66 13.66 15 12 15Z" />
    <path d="M12 2C11.45 2 11 2.45 11 3V17.75C11 18.16 11.34 18.5 11.75 18.5C11.85 18.5 11.95 18.48 12.04 18.43C12.33 18.29 12.5 17.99 12.5 17.66L13.5 11.5L15 14L16 13L14 10.5L16.5 7.5L15.5 6.5L13.5 8.5L13 3.5C12.83 2.67 12.17 2 12 2Z" transform="translate(0, 3)"/>
  </svg>
);

export const UploadIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
    </svg>
);

export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

export const PlayIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
    </svg>
);

export const StopIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 7.5A2.25 2.25 0 0 1 7.5 5.25h9a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9Z" />
    </svg>
);
