import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface EtsyConnection {
    shopId: string;
    connectedAt: bigint;
    accessToken: string;
    shopName: string;
}
export interface Period {
    totalOrders: bigint;
    ordersChange: number;
    activeListings: bigint;
    revenueChange: number;
    conversionRate: number;
    totalRevenue: number;
}
export interface TrafficSource {
    value: bigint;
    source: string;
}
export interface Keyword {
    rank: bigint;
    volume: bigint;
    change: bigint;
    keyword: string;
}
export interface Listing {
    id: bigint;
    revenue: number;
    name: string;
    sales: bigint;
    conversion: number;
}
export interface SearchKeyword {
    keyword: string;
    popularity: bigint;
}
export interface Competitor {
    reviews: bigint;
    sales: bigint;
    shopName: string;
    change: number;
}
export interface TrendPoint {
    revenue: number;
    date: string;
    orders: bigint;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    connectEtsyShop(shopId: string, shopName: string, accessToken: string): Promise<void>;
    disconnectEtsyShop(): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCompetitors(): Promise<Array<Competitor>>;
    getEtsyConnectionStatus(): Promise<EtsyConnection | null>;
    getKeywordRankings(): Promise<Array<Keyword>>;
    getPopularSearches(): Promise<Array<SearchKeyword>>;
    getShopStats(): Promise<Period>;
    getTopListings(): Promise<Array<Listing>>;
    getTrafficSources(): Promise<Array<TrafficSource>>;
    getTrendData(period: string): Promise<Array<TrendPoint>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
