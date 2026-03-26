import { Badge } from "@/components/ui/badge";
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
import { ShoppingBag } from "lucide-react";
import { useTopListings } from "../hooks/useQueries";

function fmt(n: number) {
  return new Intl.NumberFormat("en-US").format(n);
}
function fmtCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function Listings() {
  const { data: listings, isLoading } = useTopListings();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
          <ShoppingBag className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl">Listings</h1>
          <p className="text-sm text-muted-foreground">
            Manage and analyze your Etsy listings
          </p>
        </div>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">All Listings</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-4 space-y-3" data-ocid="listings.loading_state">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : (listings ?? []).length === 0 ? (
            <div
              className="p-8 text-center text-muted-foreground text-sm"
              data-ocid="listings.empty_state"
            >
              No listings found.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-4">Listing Name</TableHead>
                  <TableHead>Sales</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead>Conversion</TableHead>
                  <TableHead className="pr-4">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(listings ?? []).map((l, i) => (
                  <TableRow
                    key={l.id.toString()}
                    data-ocid={`listings.item.${i + 1}`}
                  >
                    <TableCell className="font-medium pl-4">{l.name}</TableCell>
                    <TableCell>{fmt(Number(l.sales))}</TableCell>
                    <TableCell>{fmtCurrency(l.revenue)}</TableCell>
                    <TableCell>{l.conversion.toFixed(1)}%</TableCell>
                    <TableCell className="pr-4">
                      <Badge variant="secondary" className="text-xs">
                        Active
                      </Badge>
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
