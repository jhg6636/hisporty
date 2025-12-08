'use client';

import { useEffect, useState } from 'react';
import { matchesAPI } from '@/lib/api';
import { MatchWithReviewCount } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

export default function HomePage() {
  const [matches, setMatches] = useState<MatchWithReviewCount[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = async () => {
    try {
      const response = await matchesAPI.getAll();
      setMatches(response.data);
    } catch (error) {
      console.error('Failed to load matches:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">로딩 중...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          오늘의 <span className="text-[--color-primary]">KBO 경기</span>
        </h1>
        <p className="text-lg text-[--color-muted-foreground]">
          당신의 야구 경험을 공유하고 다른 팬들의 이야기를 만나보세요
        </p>
      </div>

      {/* Matches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {matches.map((match) => (
          <Link key={match.id} href={`/matches/${match.id}`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant={match.status === 'Final' ? 'success' : 'default'}>
                    {match.status === 'Final' ? '종료' : '예정'}
                  </Badge>
                  {match.average_rating && (
                    <Badge variant="warning">
                      ⭐ {match.average_rating.toFixed(1)}
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-sm text-[--color-muted-foreground]">
                  {format(new Date(match.match_date), 'PPP', { locale: ko })}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Teams */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-[--color-muted] rounded-full flex items-center justify-center text-xs">
                        {match.away_team.logo_url ? (
                          <img src={match.away_team.logo_url} alt={match.away_team.name} className="w-8 h-8" />
                        ) : (
                          '🏟️'
                        )}
                      </div>
                      <span className="font-medium">{match.away_team.name}</span>
                    </div>
                    <span className="text-2xl font-bold">{match.away_score}</span>
                  </div>

                  <div className="text-center text-sm text-[--color-muted-foreground]">VS</div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-[--color-muted] rounded-full flex items-center justify-center text-xs">
                        {match.home_team.logo_url ? (
                          <img src={match.home_team.logo_url} alt={match.home_team.name} className="w-8 h-8" />
                        ) : (
                          '🏟️'
                        )}
                      </div>
                      <span className="font-medium">{match.home_team.name}</span>
                    </div>
                    <span className="text-2xl font-bold">{match.home_score}</span>
                  </div>

                  {/* Stadium */}
                  <div className="text-sm text-[--color-muted-foreground] text-center pt-2 border-t border-[--color-border]">
                    📍 {match.stadium}
                  </div>

                  {/* Review Count */}
                  <div className="text-sm text-[--color-muted-foreground] text-center">
                    💬 {match.review_count}개의 리뷰
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {matches.length === 0 && (
        <div className="text-center text-[--color-muted-foreground] py-12">
          등록된 경기가 없습니다.
        </div>
      )}
    </div>
  );
}
