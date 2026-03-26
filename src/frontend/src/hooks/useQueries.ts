import { useQuery } from "@tanstack/react-query";
import type {
  Competitor,
  Keyword,
  Listing,
  Period,
  SearchKeyword,
  TrafficSource,
  TrendPoint,
} from "../backend.d";
import { useActor } from "./useActor";

export function useShopStats() {
  const { actor, isFetching } = useActor();
  return useQuery<Period | null>({
    queryKey: ["shopStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getShopStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTrendData(period: string) {
  const { actor, isFetching } = useActor();
  return useQuery<TrendPoint[]>({
    queryKey: ["trendData", period],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTrendData(period);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTopListings() {
  const { actor, isFetching } = useActor();
  return useQuery<Listing[]>({
    queryKey: ["topListings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTopListings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useKeywordRankings() {
  const { actor, isFetching } = useActor();
  return useQuery<Keyword[]>({
    queryKey: ["keywordRankings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getKeywordRankings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCompetitors() {
  const { actor, isFetching } = useActor();
  return useQuery<Competitor[]>({
    queryKey: ["competitors"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCompetitors();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePopularSearches() {
  const { actor, isFetching } = useActor();
  return useQuery<SearchKeyword[]>({
    queryKey: ["popularSearches"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPopularSearches();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTrafficSources() {
  const { actor, isFetching } = useActor();
  return useQuery<TrafficSource[]>({
    queryKey: ["trafficSources"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTrafficSources();
    },
    enabled: !!actor && !isFetching,
  });
}
