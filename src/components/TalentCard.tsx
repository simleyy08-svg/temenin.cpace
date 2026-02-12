import React from 'react';
import { Link } from 'react-router-dom';
import { Star, CheckCircle, MapPin, Video } from 'lucide-react';
import type { Talent } from '../types';
import { formatCurrency } from '../data/sampleData';

interface TalentCardProps {
  talent: Talent;
}

const TalentCard: React.FC<TalentCardProps> = ({ talent }) => {
  return (
    <Link to={`/talent/${talent.id}`} className="talent-card">
      <div className="talent-image-container">
        <div
          className="talent-image"
          style={{ backgroundImage: `url(${talent.profileImage})` }}
        />
        {talent.isVerified && (
          <div className="verified-badge">
            <CheckCircle size={12} />
            <span>Verified</span>
          </div>
        )}
        <div className="availability-badges">
          {talent.isAvailableOnline && (
            <div className="avail-badge online">
              <Video size={10} />
              <span>Online</span>
            </div>
          )}
          {talent.isAvailableOffline && (
            <div className="avail-badge offline">
              <MapPin size={10} />
              <span>Offline</span>
            </div>
          )}
        </div>
      </div>

      <div className="talent-info">
        <div className="talent-header">
          <div className="talent-name-section">
            <h3 className="talent-name">{talent.name}</h3>
            <div className="talent-location">
              <MapPin size={14} />
              <span>{talent.location}</span>
            </div>
          </div>
          <div className="talent-rating">
            <Star className="star-icon" size={16} />
            <span>{talent.rating.toFixed(2)}</span>
          </div>
        </div>

        <div className="talent-price-subtle">
          {formatCurrency(talent.pricePerHour)}<span className="unit">/jam</span>
        </div>

        <div className="talent-roles">
          {talent.roles && talent.roles.map((role, index) => (
            <span key={index} className={`role-tag role-${role.toLowerCase().replace(/\s+/g, '-')}`}>
              {role}
            </span>
          ))}
        </div>

        <div className="talent-hobbies">
          {talent.hobbies.slice(0, 2).map((hobby, index) => (
            <span key={index} className="hobby-tag">{hobby.name}</span>
          ))}
        </div>

        <div className="view-profile-btn">
          View Profile
        </div>
      </div>

      <style>{`
        .talent-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          text-decoration: none;
          color: inherit;
        }

        .talent-card:hover {
          box-shadow: var(--shadow-xl);
          transform: translateY(-8px);
        }

        .talent-image-container {
          position: relative;
          width: 100%;
          aspect-ratio: 3/4;
          overflow: hidden;
        }

        .talent-image {
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          transition: transform 0.5s ease;
        }

        .talent-card:hover .talent-image {
          transform: scale(1.1);
        }

        .verified-badge {
          position: absolute;
          top: 0.75rem;
          left: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.375rem 0.625rem;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(4px);
          border-radius: 0.5rem;
          font-size: 0.625rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
        }

        .verified-badge svg {
          color: var(--accent);
        }

        .availability-badges {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
        }

        .avail-badge {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.25rem 0.5rem;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          border-radius: 0.25rem;
          color: white;
          font-size: 0.625rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        .avail-badge.online {
          background: rgba(0, 184, 148, 0.85);
        }

        .avail-badge.offline {
          background: rgba(0, 0, 0, 0.6);
        }

        .avail-badge svg {
          flex-shrink: 0;
        }

        .talent-price-subtle {
          font-size: 0.9375rem;
          font-weight: 700;
          color: var(--secondary);
          margin-top: -0.25rem;
        }

        .talent-price-subtle .unit {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--text-secondary);
          opacity: 0.8;
          margin-left: 0.125rem;
        }

        .talent-info {
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          flex: 1;
        }

        .talent-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .talent-name-section {
          flex: 1;
        }

        .talent-name {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
          line-height: 1.3;
        }

        .talent-location {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          margin-top: 0.25rem;
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .talent-location svg {
          flex-shrink: 0;
        }

        .talent-rating {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .talent-roles {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          margin-top: 0.25rem;
        }

        .role-tag {
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
          font-size: 0.65rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        .role-medis { background: rgba(108, 92, 231, 0.1); color: #6c5ce7; }
        .role-hobi { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .role-curhat { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }
        .role-bisnis { background: rgba(30, 41, 59, 0.08); color: #1e293b; }
        .role-profesional { background: rgba(79, 70, 229, 0.1); color: #4f46e5; }
        .role-tour-guide { background: rgba(13, 148, 136, 0.1); color: #0d9488; }
        .role-desain { background: #f1f5f9; color: #475569; }

        .star-icon {
          color: #fbbf24;
          fill: #fbbf24;
        }

        .talent-hobbies {
          display: flex;
          flex-wrap: wrap;
          gap: 0.375rem;
          margin-top: 0.5rem;
        }

        .hobby-tag {
          padding: 0.25rem 0.5rem;
          background: var(--bg-light);
          border-radius: 9999px;
          font-size: 0.6875rem;
          color: var(--text-secondary);
          white-space: nowrap;
        }

        .view-profile-btn {
          display: block;
          width: 100%;
          padding: 0.875rem;
          background: var(--primary);
          color: white;
          font-size: 0.875rem;
          font-weight: 700;
          text-align: center;
          text-decoration: none;
          border-radius: var(--radius-md);
          transition: all 0.3s ease;
          margin-top: auto;
          box-shadow: 0 8px 20px rgba(79, 70, 229, 0.2);
        }

        .view-profile-btn:hover {
          background: var(--primary-dark);
          color: white;
          box-shadow: 0 12px 25px rgba(79, 70, 229, 0.35);
          transform: translateY(-3px);
        }
      `}</style>
    </Link>
  );
};

export default TalentCard;
