import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowDown,
  ArrowUp,
  DollarSign,
  Package,
  ShoppingCart,
  Target,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  useCompetitors,
  useKeywordRankings,
  usePopularSearches,
  useShopStats,
  useTopListings,
  useTrafficSources,
  useTrendData,
} from "../hooks/useQueries";

function fmt(n: number) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n);
}
function fmtCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

function KpiCard({
  label,
  value,
  delta,
  icon: Icon,
  color,
  loading,
}: {
  label: string;
  value: string;
  delta: number;
  icon: React.ElementType;
  color: string;
  loading: boolean;
}) {
  const isPos = delta >= 0;
  return (
    <Card className="shadow-card border-border">
      <CardContent className="p-5">
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-7 w-32" />
            <Skeleton className="h-4 w-20" />
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {label}
              </span>
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              {value}
            </div>
            <div
              className={`flex items-center gap-1 text-xs font-medium ${isPos ? "text-success" : "text-destructive"}`}
            >
              {isPos ? (
                <ArrowUp className="w-3 h-3" />
              ) : (
                <ArrowDown className="w-3 h-3" />
              )}
              {Math.abs(delta).toFixed(1)}% vs last period
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export function Dashboard() {
  const [period, setPeriod] = useState("30d");

  const { data: stats, isLoading: statsLoading } = useShopStats();
  const { data: trend, isLoading: trendLoading } = useTrendData(period);
  const { data: listings, isLoading: listingsLoading } = useTopListings();
  const { data: keywords, isLoading: kwLoading } = useKeywordRankings();
  const { data: competitors, isLoading: compLoading } = useCompetitors();
  const { data: searches, isLoading: searchLoading } = usePopularSearches();
  const { data: traffic, isLoading: trafficLoading } = useTrafficSources();

  const trendChartData = (trend ?? []).map((p) => ({
    date: p.date,
    revenue: p.revenue,
    orders: Number(p.orders),
  }));

  const trafficChartData = (traffic ?? []).map((t) => ({
    source: t.source,
    value: Number(t.value),
  }));

  const maxPop = Math.max(
    ...(searches ?? []).map((s) => Number(s.popularity)),
    1,
  );

  return (
    <div className="p-6 space-y-6 min-h-full">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Shop Overview
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Your Etsy analytics at a glance
          </p>
        </div>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger
            data-ocid="dashboard.period.select"
            className="w-36 h-9 text-sm"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 }}
        >
          <KpiCard
            label="Total Revenue"
            value={stats ? fmtCurrency(stats.totalRevenue) : "—"}
            delta={stats?.revenueChange ?? 0}
            icon={DollarSign}
            color="bg-primary/10 text-primary"
            loading={statsLoading}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <KpiCard
            label="Total Orders"
            value={stats ? fmt(Number(stats.totalOrders)) : "—"}
            delta={stats?.ordersChange ?? 0}
            icon={ShoppingCart}
            color="bg-accent/10 text-accent"
            loading={statsLoading}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <KpiCard
            label="Active Listings"
            value={stats ? fmt(Number(stats.activeListings)) : "—"}
            delta={0}
            icon={Package}
            color="bg-success/10 text-success"
            loading={statsLoading}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <KpiCard
            label="Conversion Rate"
            value={stats ? `${stats.conversionRate.toFixed(1)}%` : "—"}
            delta={stats?.revenueChange ?? 0}
            icon={Target}
            color="bg-chart-5/10 text-chart-5"
            loading={statsLoading}
          />
        </motion.div>
      </div>

      {/* Row 1: Trend + Top Listings */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Revenue & Orders Trend */}
        <motion.div
          className="xl:col-span-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="shadow-card h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                Revenue & Orders Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              {trendLoading ? (
                <Skeleton
                  className="h-56 w-full"
                  data-ocid="trend.loading_state"
                />
              ) : (
                <ResponsiveContainer width="100%" height={220}>
                  <ComposedChart
                    data={trendChartData}
                    margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="oklch(0.90 0.008 240)"
                    />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11, fill: "oklch(0.52 0.02 240)" }}
                      tickLine={false}
                    />
                    <YAxis
                      yAxisId="left"
                      tick={{ fontSize: 11, fill: "oklch(0.52 0.02 240)" }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fontSize: 11, fill: "oklch(0.52 0.02 240)" }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 8,
                        fontSize: 12,
                        border: "1px solid oklch(0.90 0.008 240)",
                      }}
                      formatter={(val, name) => [
                        name === "revenue"
                          ? fmtCurrency(Number(val))
                          : fmt(Number(val)),
                        name === "revenue" ? "Revenue" : "Orders",
                      ]}
                    />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Bar
                      yAxisId="left"
                      dataKey="revenue"
                      fill="oklch(0.58 0.19 256)"
                      radius={[3, 3, 0, 0]}
                      maxBarSize={32}
                      name="Revenue"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="orders"
                      stroke="oklch(0.70 0.19 45)"
                      strokeWidth={2}
                      dot={false}
                      name="Orders"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Top Listings */}
        <motion.div
          className="xl:col-span-2"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card className="shadow-card h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                Top Listing Performance
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {listingsLoading ? (
                <div
                  className="p-4 space-y-2"
                  data-ocid="listings.loading_state"
                >
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-8 w-full" />
                  ))}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-xs pl-4">Listing</TableHead>
                      <TableHead className="text-xs text-right">
                        Sales
                      </TableHead>
                      <TableHead className="text-xs text-right">
                        Revenue
                      </TableHead>
                      <TableHead className="text-xs text-right pr-4">
                        Conv.
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(listings ?? []).map((l, i) => (
                      <TableRow
                        key={l.id.toString()}
                        data-ocid={`listings.item.${i + 1}`}
                      >
                        <TableCell className="text-xs font-medium pl-4 max-w-[120px] truncate">
                          {l.name}
                        </TableCell>
                        <TableCell className="text-xs text-right">
                          {fmt(Number(l.sales))}
                        </TableCell>
                        <TableCell className="text-xs text-right">
                          {fmtCurrency(l.revenue)}
                        </TableCell>
                        <TableCell className="text-xs text-right pr-4">
                          {l.conversion.toFixed(1)}%
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Row 2: Keywords + Competitors */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Keyword Rankings */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                Keyword Rankings
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {kwLoading ? (
                <div
                  className="p-4 space-y-2"
                  data-ocid="keywords.loading_state"
                >
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-8 w-full" />
                  ))}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-xs pl-4">Keyword</TableHead>
                      <TableHead className="text-xs text-center">
                        Rank
                      </TableHead>
                      <TableHead className="text-xs text-center">
                        Change
                      </TableHead>
                      <TableHead className="text-xs text-right pr-4">
                        Volume
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(keywords ?? []).map((k, i) => {
                      const change = Number(k.change);
                      return (
                        <TableRow
                          key={k.keyword}
                          data-ocid={`keywords.item.${i + 1}`}
                        >
                          <TableCell className="text-xs font-medium pl-4">
                            {k.keyword}
                          </TableCell>
                          <TableCell className="text-xs text-center">
                            #{k.rank.toString()}
                          </TableCell>
                          <TableCell className="text-xs text-center">
                            <span
                              className={`inline-flex items-center gap-0.5 font-medium ${change > 0 ? "text-success" : change < 0 ? "text-destructive" : "text-muted-foreground"}`}
                            >
                              {change > 0 ? (
                                <TrendingUp className="w-3 h-3" />
                              ) : change < 0 ? (
                                <TrendingDown className="w-3 h-3" />
                              ) : null}
                              {change !== 0 ? Math.abs(change) : "—"}
                            </span>
                          </TableCell>
                          <TableCell className="text-xs text-right pr-4">
                            {fmt(Number(k.volume))}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Competitor Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                Competitor Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {compLoading ? (
                <div
                  className="p-4 space-y-2"
                  data-ocid="competitors.loading_state"
                >
                  {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-8 w-full" />
                  ))}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-xs pl-4">Shop</TableHead>
                      <TableHead className="text-xs text-right">
                        Sales
                      </TableHead>
                      <TableHead className="text-xs text-right">
                        Reviews
                      </TableHead>
                      <TableHead className="text-xs text-right pr-4">
                        Change
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(competitors ?? []).map((c, i) => (
                      <TableRow
                        key={c.shopName}
                        data-ocid={`competitors.item.${i + 1}`}
                      >
                        <TableCell className="text-xs font-medium pl-4">
                          {c.shopName}
                        </TableCell>
                        <TableCell className="text-xs text-right">
                          {fmt(Number(c.sales))}
                        </TableCell>
                        <TableCell className="text-xs text-right">
                          {fmt(Number(c.reviews))}
                        </TableCell>
                        <TableCell
                          className={`text-xs text-right pr-4 font-medium ${c.change >= 0 ? "text-success" : "text-destructive"}`}
                        >
                          {c.change >= 0 ? "+" : ""}
                          {c.change.toFixed(1)}%
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Trend Insights header */}
      <div className="flex items-center justify-between">
        <h2 className="font-display font-semibold text-base text-foreground">
          Trend Insights
        </h2>
        <Badge variant="secondary" className="text-xs">
          Popularity
        </Badge>
      </div>

      {/* Row 3: Popular Searches + Traffic Sources */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Popular Searches */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                Popular Searches
              </CardTitle>
            </CardHeader>
            <CardContent>
              {searchLoading ? (
                <div className="space-y-3" data-ocid="searches.loading_state">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-6 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {(searches ?? []).map((s, i) => {
                    const pct = (Number(s.popularity) / maxPop) * 100;
                    return (
                      <div
                        key={s.keyword}
                        data-ocid={`searches.item.${i + 1}`}
                        className="flex items-center gap-3"
                      >
                        <span className="text-xs font-medium text-foreground w-32 shrink-0 truncate">
                          {s.keyword}
                        </span>
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground w-10 text-right">
                          {fmt(Number(s.popularity))}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Monthly Traffic Sources */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">
                Monthly Traffic Sources
              </CardTitle>
            </CardHeader>
            <CardContent>
              {trafficLoading ? (
                <Skeleton
                  className="h-48 w-full"
                  data-ocid="traffic.loading_state"
                />
              ) : (
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart
                    data={trafficChartData}
                    margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="oklch(0.90 0.008 240)"
                    />
                    <XAxis
                      dataKey="source"
                      tick={{ fontSize: 11, fill: "oklch(0.52 0.02 240)" }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "oklch(0.52 0.02 240)" }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 8,
                        fontSize: 12,
                        border: "1px solid oklch(0.90 0.008 240)",
                      }}
                    />
                    <Bar
                      dataKey="value"
                      fill="oklch(0.70 0.19 45)"
                      radius={[3, 3, 0, 0]}
                      maxBarSize={40}
                      name="Visits"
                    />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="text-center text-xs text-muted-foreground py-4">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          className="underline hover:text-foreground transition-colors"
          target="_blank"
          rel="noreferrer"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
