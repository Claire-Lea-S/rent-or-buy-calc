"use client";

interface InfoTooltipProps {
  text: string;
}

export default function InfoTooltip({ text }: InfoTooltipProps) {
  return (
    <span className="group relative inline-flex">
      <span className="cursor-help w-4 h-4 rounded-full bg-gray-200 text-gray-500 text-xs flex items-center justify-center font-medium hover:bg-gray-300">
        ?
      </span>
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-800 text-white text-xs rounded-lg px-3 py-2 max-w-xs whitespace-normal z-20 shadow-lg">
        {text}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800" />
      </span>
    </span>
  );
}
