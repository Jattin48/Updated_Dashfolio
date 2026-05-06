// LoadingSkeleton.tsx - Reusable loading skeleton component
import './LoadingSkeleton.css';

export function CardSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-content">
        <div className="skeleton-line skeleton-title"></div>
        <div className="skeleton-line skeleton-text"></div>
        <div className="skeleton-line skeleton-text" style={{ width: '80%' }}></div>
      </div>
    </div>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div className="skeleton-project-card">
      <div className="skeleton-image" style={{ height: '200px' }}></div>
      <div className="skeleton-content">
        <div className="skeleton-line skeleton-title"></div>
        <div className="skeleton-line skeleton-text"></div>
        <div className="skeleton-line skeleton-text"></div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
          <div className="skeleton-pill"></div>
          <div className="skeleton-pill"></div>
          <div className="skeleton-pill"></div>
        </div>
      </div>
    </div>
  );
}

export function TextSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="skeleton-text-block">
      {Array.from({ length: lines }).map((_, i) => (
        <div 
          key={i} 
          className="skeleton-line" 
          style={{ width: i === lines - 1 ? '80%' : '100%' }}
        ></div>
      ))}
    </div>
  );
}

export function HeaderSkeleton() {
  return (
    <div className="skeleton-header">
      <div className="skeleton-line skeleton-title" style={{ width: '60%', marginBottom: '12px' }}></div>
      <div className="skeleton-line skeleton-text" style={{ width: '100%', marginBottom: '8px' }}></div>
      <div className="skeleton-line skeleton-text" style={{ width: '90%' }}></div>
    </div>
  );
}

export default CardSkeleton;
