import { Data } from 'effect';

export type Report = Data.TaggedEnum<{
  NoChange: {};
  NewSeason: {};
  FirstRank: {
    readonly rank: string;
    readonly matchId: string;
    readonly map: string;
    readonly lastChange: number;
    readonly kills?: number;
    readonly performanceBonus?: number;
    readonly matchLengthMs?: number;
  };
  DownRank: {
    readonly oldRank: string;
    readonly newRank: string;
    readonly matchId: string;
    readonly map: string;
    readonly lastChange: number;
    readonly streakCount?: number;
    readonly kills?: number;
    readonly performanceBonus?: number;
    readonly matchLengthMs?: number;
  };
  UpRank: {
    readonly oldRank: string;
    readonly newRank: string;
    readonly matchId: string;
    readonly map: string;
    readonly lastChange: number;
    readonly streakCount?: number;
    readonly kills?: number;
    readonly performanceBonus?: number;
    readonly matchLengthMs?: number;
  };
  DerankProtected: {
    readonly rank: string;
    readonly matchId: string;
    readonly map: string;
    readonly lastChange: number;
    readonly kills?: number;
    readonly performanceBonus?: number;
    readonly matchLengthMs?: number;
  };
  RefundedRR: {
    readonly amount: number;
    readonly currentRank: string;
  };
  WinStreak: {
    readonly streakCount: number;
    readonly matchId: string;
    readonly map: string;
    readonly lastChange: number;
    readonly kills?: number;
    readonly performanceBonus?: number;
    readonly matchLengthMs?: number;
  };
  LossStreak: {
    readonly streakCount: number;
    readonly matchId: string;
    readonly map: string;
    readonly lastChange: number;
    readonly kills?: number;
    readonly performanceBonus?: number;
    readonly matchLengthMs?: number;
  };
  MonsterCarry: {
    readonly kills: number;
    readonly deaths: number;
    readonly assists: number;
    readonly score: number;
    readonly won: boolean;
    readonly matchId: string;
    readonly map: string;
    readonly lastChange: number;
    readonly isMatchMvp?: boolean;
    readonly performanceBonus?: number;
    readonly matchLengthMs?: number;
  };
}>;

export const {
  $match: reportMatch,
  NoChange,
  FirstRank,
  DownRank,
  UpRank,
  NewSeason,
  DerankProtected,
  RefundedRR,
  WinStreak,
  LossStreak,
  MonsterCarry,
} = Data.taggedEnum<Report>();
