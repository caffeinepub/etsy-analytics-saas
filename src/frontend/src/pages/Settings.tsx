import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ExternalLink,
  Loader2,
  PlugZap,
  Save,
  Settings as SettingsIcon,
  Unplug,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { EtsyConnection } from "../backend.d";
import { useActor } from "../hooks/useActor";

export function Settings() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const { data: profile } = useQuery({
    queryKey: ["callerProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });

  const { data: etsyConnection, isLoading: etsyLoading } =
    useQuery<EtsyConnection | null>({
      queryKey: ["etsyConnection"],
      queryFn: async () => {
        if (!actor) return null;
        return actor.getEtsyConnectionStatus();
      },
      enabled: !!actor && !isFetching,
    });

  const [name, setName] = useState("");
  const [shopName, setShopName] = useState("");
  const [shopId, setShopId] = useState("");
  const [accessToken, setAccessToken] = useState("");

  const profileMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.saveCallerUserProfile({ name });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
      toast.success("Profile saved successfully");
    },
    onError: () => {
      toast.error("Failed to save profile");
    },
  });

  const connectMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.connectEtsyShop(
        shopId.trim(),
        shopName.trim(),
        accessToken.trim(),
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["etsyConnection"] });
      setShopName("");
      setShopId("");
      setAccessToken("");
      toast.success("Etsy shop connected successfully!");
    },
    onError: () => {
      toast.error("Failed to connect Etsy shop");
    },
  });

  const disconnectMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.disconnectEtsyShop();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["etsyConnection"] });
      toast.success("Etsy shop disconnected");
    },
    onError: () => {
      toast.error("Failed to disconnect Etsy shop");
    },
  });

  const connectedAt = etsyConnection
    ? new Date(
        Number(etsyConnection.connectedAt / 1_000_000n),
      ).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const canConnect = shopName.trim() && shopId.trim() && accessToken.trim();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
          <SettingsIcon className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl">Settings</h1>
          <p className="text-sm text-muted-foreground">
            Manage your account and preferences
          </p>
        </div>
      </div>

      {/* Profile Card */}
      <Card className="shadow-card max-w-lg">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Profile</CardTitle>
          <CardDescription className="text-xs">
            Update your display name
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-xs font-medium">
              Display Name
            </Label>
            <Input
              id="name"
              data-ocid="settings.name.input"
              placeholder={profile?.name ?? "Enter your name"}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-9 text-sm"
            />
          </div>
          <Button
            onClick={() => profileMutation.mutate()}
            disabled={profileMutation.isPending || !name.trim()}
            data-ocid="settings.save.submit_button"
            size="sm"
            className="h-9"
          >
            {profileMutation.isPending ? (
              <>
                <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5 mr-1.5" />
                Save Changes
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Etsy Shop Connection Card */}
      <Card className="shadow-card max-w-lg" data-ocid="settings.etsy.card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-sm font-semibold">
                Etsy Shop Connection
              </CardTitle>
              <CardDescription className="text-xs mt-1">
                Connect your Etsy shop to pull live analytics data
              </CardDescription>
            </div>
            {etsyConnection && (
              <Badge
                className="bg-success/15 text-success border-success/30 text-xs gap-1"
                variant="outline"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-success inline-block" />
                Connected
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {etsyLoading ? (
            <div
              className="flex items-center gap-2 text-sm text-muted-foreground"
              data-ocid="settings.etsy.loading_state"
            >
              <Loader2 className="w-4 h-4 animate-spin" />
              Loading connection status...
            </div>
          ) : etsyConnection ? (
            <div className="space-y-4">
              <div className="rounded-lg bg-success/8 border border-success/20 p-4 space-y-2">
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  <span className="text-muted-foreground text-xs font-medium">
                    Shop Name
                  </span>
                  <span className="text-xs font-semibold">
                    {etsyConnection.shopName}
                  </span>
                  <span className="text-muted-foreground text-xs font-medium">
                    Shop ID
                  </span>
                  <span className="text-xs font-mono">
                    {etsyConnection.shopId}
                  </span>
                  <span className="text-muted-foreground text-xs font-medium">
                    Connected On
                  </span>
                  <span className="text-xs">{connectedAt}</span>
                </div>
              </div>
              <p className="text-xs text-success font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-success inline-block" />
                Live data sync is active. Dashboard pulls from your Etsy shop.
              </p>
              <Button
                variant="destructive"
                size="sm"
                className="h-9"
                data-ocid="settings.etsy.delete_button"
                disabled={disconnectMutation.isPending}
                onClick={() => {
                  if (
                    window.confirm(
                      "Are you sure you want to disconnect your Etsy shop? Live data sync will stop.",
                    )
                  ) {
                    disconnectMutation.mutate();
                  }
                }}
              >
                {disconnectMutation.isPending ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                    Disconnecting...
                  </>
                ) : (
                  <>
                    <Unplug className="w-3.5 h-3.5 mr-1.5" />
                    Disconnect
                  </>
                )}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="shopName" className="text-xs font-medium">
                  Shop Name
                </Label>
                <Input
                  id="shopName"
                  data-ocid="settings.etsy_shop_name.input"
                  placeholder="e.g. My Handmade Studio"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  className="h-9 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="shopId" className="text-xs font-medium">
                  Shop ID
                </Label>
                <Input
                  id="shopId"
                  data-ocid="settings.etsy_shop_id.input"
                  placeholder="e.g. 12345678"
                  value={shopId}
                  onChange={(e) => setShopId(e.target.value)}
                  className="h-9 text-sm font-mono"
                />
                <p className="text-xs text-muted-foreground">
                  Found in your Etsy shop URL: etsy.com/shop/YourShopName
                </p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="accessToken" className="text-xs font-medium">
                  Access Token
                </Label>
                <Input
                  id="accessToken"
                  data-ocid="settings.etsy_access_token.input"
                  type="password"
                  placeholder="Etsy API access token"
                  value={accessToken}
                  onChange={(e) => setAccessToken(e.target.value)}
                  className="h-9 text-sm font-mono"
                />
              </div>
              <div className="flex items-center justify-between pt-1">
                <Button
                  size="sm"
                  className="h-9"
                  data-ocid="settings.etsy_connect.submit_button"
                  disabled={connectMutation.isPending || !canConnect}
                  onClick={() => connectMutation.mutate()}
                >
                  {connectMutation.isPending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <PlugZap className="w-3.5 h-3.5 mr-1.5" />
                      Connect Etsy Shop
                    </>
                  )}
                </Button>
                <a
                  href="https://www.etsy.com/developers/your-api-keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline flex items-center gap-1"
                  data-ocid="settings.etsy_credentials.link"
                >
                  Get your Etsy API credentials
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
