'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { authAPI, teamsAPI } from '@/lib/api';
import { Team } from '@/types';

export default function SignUpPage() {
    const router = useRouter();
    const [teams, setTeams] = useState<Team[]>([]);
    const [formData, setFormData] = useState({
        email: '',
        nickname: '',
        password: '',
        confirmPassword: '',
        team_id: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadTeams();
    }, []);

    const loadTeams = async () => {
        try {
            const response = await teamsAPI.getAll();
            setTeams(response.data);
        } catch (error) {
            console.error('Failed to load teams:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('비밀번호가 일치하지 않습니다.');
            return;
        }

        if (!formData.team_id) {
            setError('응원하는 팀을 선택해주세요.');
            return;
        }

        setLoading(true);

        try {
            await authAPI.signup({
                email: formData.email,
                nickname: formData.nickname,
                password: formData.password,
                team_id: parseInt(formData.team_id),
            });

            router.push('/login?registered=true');
        } catch (error: any) {
            setError(error.response?.data?.detail || '회원가입에 실패했습니다.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-md mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl">회원가입</CardTitle>
                        <CardDescription>Hisporty에 가입하고 경기 리뷰를 시작하세요</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">이메일</label>
                                <Input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="email@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">닉네임</label>
                                <Input
                                    type="text"
                                    required
                                    value={formData.nickname}
                                    onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                                    placeholder="닉네임"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">비밀번호</label>
                                <Input
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    placeholder="비밀번호"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">비밀번호 확인</label>
                                <Input
                                    type="password"
                                    required
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    placeholder="비밀번호 확인"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">응원하는 팀</label>
                                <select
                                    required
                                    value={formData.team_id}
                                    onChange={(e) => setFormData({ ...formData, team_id: e.target.value })}
                                    className="flex h-9 w-full rounded-md border border-[--color-input] bg-transparent px-3 py-1 text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[--color-ring]"
                                >
                                    <option value="">팀 선택</option>
                                    {teams.map((team) => (
                                        <option key={team.id} value={team.id}>
                                            {team.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {error && (
                                <div className="text-sm text-red-500">
                                    {error}
                                </div>
                            )}

                            <Button type="submit" className="w-full" disabled={loading}>
                                {loading ? '처리 중...' : '회원가입'}
                            </Button>

                            <p className="text-sm text-center text-[--color-muted-foreground]">
                                이미 계정이 있으신가요?{' '}
                                <a href="/login" className="text-[--color-primary] hover:underline">
                                    로그인
                                </a>
                            </p>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
