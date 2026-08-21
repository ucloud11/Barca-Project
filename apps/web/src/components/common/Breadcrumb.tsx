import { Link } from 'react-router-dom';
import { IoChevronForward } from 'react-icons/io5';

interface Crumb {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  items: Crumb[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-1 text-sm text-gray-500 mb-4">
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-1">
          {index > 0 && <IoChevronForward className="text-gray-300 text-xs" />}
          {item.path && index < items.length - 1 ? (
            <Link to={item.path} className="text-barca-blue hover:text-barca-red no-underline transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className={index === items.length - 1 ? 'text-gray-900 font-medium' : ''}>
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
