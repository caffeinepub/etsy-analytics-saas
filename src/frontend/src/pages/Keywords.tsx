import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, TrendingDown, TrendingUp } from "lucide-react";
import { useKeywordRankings } from "../hooks/useQueries";

export function Keywords() {
  const { data: keywords, isLoading } = useKeywordRankings();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
          <Search className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl">Keywords</h1>
          <p className="text-sm text-muted-foreground">
            Track keyword rankings and search volumes
          </p>
        </div>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            Keyword Rankings
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-4 space-y-3" data-ocid="keywords.loading_state">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : (keywords ?? []).length === 0 ? (
            <div
              className="p-8 text-center text-muted-foreground text-sm"
              data-ocid="keywords.empty_state"
            >
              No keyword data found.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-4">Keyword</TableHead>
                  <TableHead>Rank</TableHead>
                  <TableHead>Change</TableHead>
                  <TableHead className="pr-4">Search Volume</TableHead>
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
                      <TableCell className="font-medium pl-4">
                        {k.keyword}
                      </TableCell>
                      <TableCell>#{k.rank.toString()}</TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold text-sm ${
                            change > 0
                              ? "text-success"
                              : change < 0
                                ? "text-destructive"
                                : "text-muted-foreground"
                          }`}
                        >
                          {change > 0 ? (
                            <TrendingUp className="w-3.5 h-3.5" />
                          ) : change < 0 ? (
                            <TrendingDown className="w-3.5 h-3.5" />
                          ) : null}
                          {change !== 0 ? Math.abs(change) : "—"}
                        </span>
                      </TableCell>
                      <TableCell className="pr-4">
                        {new Intl.NumberFormat("en-US").format(
                          Number(k.volume),
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
