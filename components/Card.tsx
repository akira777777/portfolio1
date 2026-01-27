import React, { memo } from 'react';

interface CardProps {
  image?: string;
  title: string;
  description?: string;
  tags?: string[];
  onClick?: () => void;
}

const CardComponent: React.FC<CardProps> = ({ image, title, description, tags }) => {
  return (
    <div
      className="w-[300px] h-[400px] rounded-3xl overflow-hidden bg-[#181818] border border-[#383737] group hover:shadow-xl transition-all duration-300 text-left focus-within:ring-2 focus-within:ring-blue-500"
      role="article"
      aria-label={title}
    >
      {/* Image */}
      {image && (
        <div className="w-full h-[60%] overflow-hidden bg-gradient-to-br from-[#262626] to-[#181818]">
          <img
            src={image}
            alt={`${title} project showcase`}
            loading="lazy"
            className="w-full h-full object-cover brightness-75 group-hover:brightness-100 transition-all duration-300"
          />
        </div>
      )}

      {/* Content */}
      <div className="h-[40%] p-6 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">{title}</h3>
          {description && <p className="text-xs text-gray-400 line-clamp-2">{description}</p>}
        </div>

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3" role="list">
            {tags.slice(0, 2).map((tag) => (
              <span
                key={`tag-${tag}`}
                className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-[#262626] text-gray-300 rounded-full border border-[#383737]"
                role="listitem"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const Card = memo(CardComponent);
