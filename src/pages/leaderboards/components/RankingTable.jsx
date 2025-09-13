import React from 'react';
import RankingCard from './RankingCard';
import Icon from '../../../components/AppIcon';

const RankingTable = ({ 
  students, 
  currentUserId, 
  onViewProfile, 
  onSendCongrats,
  loading = false 
}) => {
  if (loading) {
    return (
      <div className="bg-card rounded-lg p-8 shadow-elevation-1">
        <div className="flex items-center justify-center space-x-2">
          <Icon name="Loader2" size={20} className="animate-spin" />
          <span className="text-muted-foreground">Loading rankings...</span>
        </div>
      </div>
    );
  }

  if (!students || students?.length === 0) {
    return (
      <div className="bg-card rounded-lg p-8 shadow-elevation-1 text-center">
        <Icon name="Trophy" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
        <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
          No Rankings Available
        </h3>
        <p className="text-muted-foreground">
          Complete some eco-challenges to see your ranking here!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Top 3 Podium - Desktop Only */}
      <div className="hidden lg:block">
        {students?.slice(0, 3)?.length === 3 && (
          <div className="bg-card rounded-lg p-6 shadow-elevation-1 mb-6">
            <h3 className="font-heading text-lg font-semibold text-foreground mb-4 text-center">
              🏆 Top Performers
            </h3>
            <div className="flex items-end justify-center space-x-8">
              {/* Second Place */}
              <div className="text-center">
                <div className="relative mb-3">
                  <div className="w-16 h-20 bg-gradient-to-t from-gray-400 to-gray-300 rounded-t-lg flex items-end justify-center pb-2">
                    <span className="font-data text-white font-bold">2</span>
                  </div>
                </div>
                <RankingCard
                  student={students?.[1]}
                  rank={2}
                  isCurrentUser={students?.[1]?.id === currentUserId}
                  onViewProfile={onViewProfile}
                  onSendCongrats={onSendCongrats}
                  showActions={false}
                />
              </div>

              {/* First Place */}
              <div className="text-center">
                <div className="relative mb-3">
                  <div className="w-16 h-24 bg-gradient-to-t from-yellow-500 to-yellow-400 rounded-t-lg flex items-end justify-center pb-2">
                    <span className="font-data text-white font-bold">1</span>
                  </div>
                  <Icon 
                    name="Crown" 
                    size={24} 
                    color="var(--color-warning)" 
                    className="absolute -top-6 left-1/2 transform -translate-x-1/2"
                  />
                </div>
                <RankingCard
                  student={students?.[0]}
                  rank={1}
                  isCurrentUser={students?.[0]?.id === currentUserId}
                  onViewProfile={onViewProfile}
                  onSendCongrats={onSendCongrats}
                  showActions={false}
                />
              </div>

              {/* Third Place */}
              <div className="text-center">
                <div className="relative mb-3">
                  <div className="w-16 h-16 bg-gradient-to-t from-amber-600 to-amber-500 rounded-t-lg flex items-end justify-center pb-2">
                    <span className="font-data text-white font-bold">3</span>
                  </div>
                </div>
                <RankingCard
                  student={students?.[2]}
                  rank={3}
                  isCurrentUser={students?.[2]?.id === currentUserId}
                  onViewProfile={onViewProfile}
                  onSendCongrats={onSendCongrats}
                  showActions={false}
                />
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Full Rankings List */}
      <div className="space-y-3">
        {students?.map((student, index) => (
          <RankingCard
            key={student?.id}
            student={student}
            rank={index + 1}
            isCurrentUser={student?.id === currentUserId}
            onViewProfile={onViewProfile}
            onSendCongrats={onSendCongrats}
          />
        ))}
      </div>
    </div>
  );
};

export default RankingTable;