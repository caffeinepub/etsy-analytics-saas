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
import { Users } from "lucide-react";
import { useCompetitors } from "../hooks/useQueries";

export function Competitors() {
  const { data: competitors, isLoading } = useCompetitors();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
          <Users className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl">Competitors</h1>
          <p className="text-sm text-muted-foreground">
            Monitor competitor shops and performance
          </p>
        </div>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            Competitor Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div
              className="p-4 space-y-3"
              data-ocid="competitors.loading_state"
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : (competitors ?? []).length === 0 ? (
            <div
              className="p-8 text-center text-muted-foreground text-sm"
              data-ocid="competitors.empty_state"
            >
              No competitor data found.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-4">Shop Name</TableHead>
                  <TableHead>Sales</TableHead>
                  <TableHead>Reviews</TableHead>
                  <TableHead className="pr-4">Change</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(competitors ?? []).map((c, i) => (
                  <TableRow
                    key={c.shopName}
                    data-ocid={`competitors.item.${i + 1}`}
                  >
                    <TableCell className="font-medium pl-4">
                      {c.shopName}
                    </TableCell>
                    <TableCell>
                      {new Intl.NumberFormat("en-US").format(Number(c.sales))}
                    </TableCell>
                    <TableCell>
                      {new Intl.NumberFormat("en-US").format(Number(c.reviews))}
                    </TableCell>
                    <TableCell
                      className={`pr-4 font-semibold ${c.change >= 0 ? "text-success" : "text-destructive"}`}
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
    </div>
  );
}
