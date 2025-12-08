'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { matchesAPI, reviewsAPI } from '@/lib/api';
import { MatchWithReviewCount, Review } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { Star } from 'lucide-react';

export default function MatchDetailPage() {
    const params = useParams();
    const matchId = parseInt(params.id as string);

    const [match, setMatch] = useState<MatchWithReviewCount | null>(null);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Review form state
    const [reviewForm, setReviewForm] = useState({
        rating: 5,
        comment: '',
        viewing_location: '직관',
        with_who: '',
    });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setIsAuthenticated(!!localStorage.getItem('token'));
        }
        loadMatchData();
    }, [matchId]);

    const loadMatchData = async () => {
        try {
            const [matchRes, reviewsRes] = await Promise.all([
                matchesAPI.getById(matchId),
                reviewsAPI.getByMatch(matchId),
            ]);
            setMatch(matchRes.data);
            setReviews(reviewsRes.data);
        } catch (error) {
            console.error('Failed to load match data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmitReview = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            await reviewsAPI.create({
                match_id: matchId,
                ...reviewForm,
            });
            // Reload reviews
            const reviewsRes = await reviewsAPI.getByMatch(matchId);
            setReviews(reviewsRes.data);
            // Reset form
            setReviewForm({
                rating: 5,
                comment: '',
                viewing_location: '직관',
                with_who: '',
            });
        } catch (error) {
            console.error('Failed to submit review:', error);
            alert('리뷰 작성에 실패했습니다.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center">로딩 중...</div>
            </div>
        );
    }

    if (!match) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="text-center">경기를 찾을 수 없습니다.</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Match Info Card */}
            <Card className="mb-8">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <Badge variant={match.status === 'Final' ? 'success' : 'default'}>
                                {match.status === 'Final' ? '종료' : '예정'}
                            </Badge>
                            <CardTitle className="mt-2">
                                {format(new Date(match.match_date), 'PPP', { locale: ko })}
                            </CardTitle>
                            <p className="text-sm text-[--color-muted-foreground]">📍 {match.stadium}</p>
                        </div>
                        {match.average_rating && (
                            <div className="text-right">
                                <div className="text-2xl font-bold">⭐ {match.average_rating.toFixed(1)}</div>
                                <div className="text-sm text-[--color-muted-foreground]">
                                    {match.review_count}개의 리뷰
                                </div>
                            </div>
                        )}
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-3 gap-4 items-center">
                        {/* Away Team */}
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto mb-2 bg-[--color-muted] rounded-full flex items-center justify-center">
                                {match.away_team.logo_url ? (
                                    <img src={match.away_team.logo_url} alt={match.away_team.name} className="w-16 h-16" />
                                ) : (
                                    <span className="text-2xl">🏟️</span>
                                )}
                            </div>
                            <div className="font-medium">{match.away_team.name}</div>
                            <div className="text-3xl font-bold mt-2">{match.away_score}</div>
                        </div>

                        {/* VS */}
                        <div className="text-center text-2xl font-bold text-[--color-muted-foreground]">
                            VS
                        </div>

                        {/* Home Team */}
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto mb-2 bg-[--color-muted] rounded-full flex items-center justify-center">
                                {match.home_team.logo_url ? (
                                    <img src={match.home_team.logo_url} alt={match.home_team.name} className="w-16 h-16" />
                                ) : (
                                    <span className="text-2xl">🏟️</span>
                                )}
                            </div>
                            <div className="font-medium">{match.home_team.name}</div>
                            <div className="text-3xl font-bold mt-2">{match.home_score}</div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Write Review Section */}
            {isAuthenticated ? (
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>리뷰 작성</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmitReview} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">평점</label>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                                            className="focus:outline-none"
                                        >
                                            <Star
                                                className={`w-8 h-8 ${star <= reviewForm.rating
                                                        ? 'fill-[--color-accent] text-[--color-accent]'
                                                        : 'text-gray-300'
                                                    }`}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">관람 방식</label>
                                <div className="flex gap-2">
                                    {['직관', '집관', '펍'].map((loc) => (
                                        <Button
                                            key={loc}
                                            type="button"
                                            variant={reviewForm.viewing_location === loc ? 'default' : 'outline'}
                                            onClick={() => setReviewForm({ ...reviewForm, viewing_location: loc })}
                                        >
                                            {loc}
                                        </Button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">누구와 함께?</label>
                                <Input
                                    type="text"
                                    value={reviewForm.with_who}
                                    onChange={(e) => setReviewForm({ ...reviewForm, with_who: e.target.value })}
                                    placeholder="예: 친구들과, 가족과, 혼자"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">코멘트</label>
                                <textarea
                                    required
                                    value={reviewForm.comment}
                                    onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                                    className="flex min-h-[100px] w-full rounded-md border border-[--color-input] bg-transparent px-3 py-2 text-base shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[--color-ring]"
                                    placeholder="경기에 대한 생각을 공유해주세요..."
                                />
                            </div>

                            <Button type="submit" className="w-full" disabled={submitting}>
                                {submitting ? '제출 중...' : '리뷰 작성'}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            ) : (
                <Card className="mb-8">
                    <CardContent className="pt-6 text-center">
                        <p className="text-[--color-muted-foreground] mb-4">
                            리뷰를 작성하려면 로그인이 필요합니다.
                        </p>
                        <Button onClick={() => (window.location.href = '/login')}>
                            로그인하기
                        </Button>
                    </CardContent>
                </Card>
            )}

            {/* Reviews List */}
            <div className="space-y-4">
                <h2 className="text-2xl font-bold">리뷰 ({reviews.length})</h2>

                {reviews.map((review) => (
                    <Card key={review.id}>
                        <CardContent className="pt-6">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <div className="font-medium">{review.author.nickname}</div>
                                    <div className="text-sm text-[--color-muted-foreground]">
                                        {format(new Date(review.created_at), 'PPP p', { locale: ko })}
                                    </div>
                                </div>
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < review.rating
                                                    ? 'fill-[--color-accent] text-[--color-accent]'
                                                    : 'text-gray-300'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <p className="mb-3">{review.comment}</p>

                            <div className="flex gap-2">
                                <Badge variant="secondary">{review.viewing_location}</Badge>
                                {review.with_who && <Badge>{review.with_who}</Badge>}
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {reviews.length === 0 && (
                    <div className="text-center text-[--color-muted-foreground] py-8">
                        아직 리뷰가 없습니다. 첫 번째 리뷰를 작성해보세요!
                    </div>
                )}
            </div>
        </div>
    );
}
