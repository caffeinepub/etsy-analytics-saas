import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Migration "migration";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

// Use data migration function in with-clause
(with migration = Migration.run)
actor {
  type Period = {
    totalRevenue : Float;
    totalOrders : Nat;
    conversionRate : Float;
    activeListings : Nat;
    revenueChange : Float;
    ordersChange : Float;
  };

  type TrendPoint = {
    date : Text;
    revenue : Float;
    orders : Nat;
  };

  type Listing = {
    id : Nat;
    name : Text;
    sales : Nat;
    revenue : Float;
    conversion : Float;
  };

  type Keyword = {
    keyword : Text;
    rank : Nat;
    change : Int;
    volume : Nat;
  };

  type Competitor = {
    shopName : Text;
    sales : Nat;
    reviews : Nat;
    change : Float;
  };

  type SearchKeyword = {
    keyword : Text;
    popularity : Nat;
  };

  type TrafficSource = {
    source : Text;
    value : Nat;
  };

  public type UserProfile = {
    name : Text;
  };

  public type EtsyConnection = {
    shopId : Text;
    shopName : Text;
    accessToken : Text;
    connectedAt : Int;
  };

  // Initialize the authentication system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let userProfiles = Map.empty<Principal, UserProfile>();
  let etsyConnections = Map.empty<Principal, EtsyConnection>();

  let shopStats : Period = {
    totalRevenue = 75250.0;
    totalOrders = 3120;
    conversionRate = 2.8;
    activeListings = 46;
    revenueChange = 5.3;
    ordersChange = 4.7;
  };

  let dailyTrends = [
    {
      date = "2024-05-20";
      revenue = 1300.0;
      orders = 55;
    },
    {
      date = "2024-05-21";
      revenue = 1450.0;
      orders = 62;
    },
    {
      date = "2024-05-22";
      revenue = 1280.0;
      orders = 53;
    },
    {
      date = "2024-05-23";
      revenue = 1520.0;
      orders = 67;
    },
  ];

  let weeklyTrends = [
    {
      date = "2024-W21";
      revenue = 9800.0;
      orders = 432;
    },
    {
      date = "2024-W22";
      revenue = 10400.0;
      orders = 495;
    },
    {
      date = "2024-W23";
      revenue = 9100.0;
      orders = 410;
    },
    {
      date = "2024-W24";
      revenue = 11250.0;
      orders = 508;
    },
  ];

  let monthlyTrends = [
    {
      date = "2024-01";
      revenue = 32000.0;
      orders = 1350;
    },
    {
      date = "2024-02";
      revenue = 28900.0;
      orders = 1180;
    },
    {
      date = "2024-03";
      revenue = 41300.0;
      orders = 1750;
    },
    {
      date = "2024-04";
      revenue = 37800.0;
      orders = 1623;
    },
  ];

  let topListings = [
    {
      id = 101;
      name = "Sterling Silver Hoop Earrings";
      sales = 580;
      revenue = 8700.0;
      conversion = 3.1;
    },
    {
      id = 102;
      name = "Personalized Name Necklace";
      sales = 460;
      revenue = 6800.0;
      conversion = 2.9;
    },
    {
      id = 103;
      name = "Gemstone Stud Earrings";
      sales = 410;
      revenue = 5900.0;
      conversion = 2.6;
    },
  ];

  let keywordRankings = [
    {
      keyword = "handmade jewelry";
      rank = 1;
      change = -1;
      volume = 15000;
    },
    {
      keyword = "silver earrings";
      rank = 3;
      change = 0;
      volume = 9800;
    },
    {
      keyword = "custom necklace";
      rank = 2;
      change = 1;
      volume = 11200;
    },
  ];

  let competitors = [
    {
      shopName = "SparkleWorksCo";
      sales = 39000;
      reviews = 5800;
      change = 3.6;
    },
    {
      shopName = "GemCrafted";
      sales = 29500;
      reviews = 4500;
      change = 2.3;
    },
    {
      shopName = "MetalPetals";
      sales = 25200;
      reviews = 3700;
      change = 4.1;
    },
  ];

  let popularSearches = [
    {
      keyword = "dainty necklace";
      popularity = 10100;
    },
    {
      keyword = "minimalist jewelry";
      popularity = 8800;
    },
    {
      keyword = "personalized ring";
      popularity = 7600;
    },
  ];

  let trafficSources = [
    {
      source = "Etsy Search";
      value = 20700;
    },
    {
      source = "Google";
      value = 8900;
    },
    {
      source = "Pinterest";
      value = 3200;
    },
    {
      source = "Instagram";
      value = 4500;
    },
  ];

  // User profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Etsy connection management
  public shared ({ caller }) func connectEtsyShop(shopId : Text, shopName : Text, accessToken : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can connect Etsy shops");
    };

    let connection : EtsyConnection = {
      shopId;
      shopName;
      accessToken;
      connectedAt = Time.now();
    };

    etsyConnections.add(caller, connection);
  };

  public query ({ caller }) func getEtsyConnectionStatus() : async ?EtsyConnection {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fetch Etsy connection status");
    };
    etsyConnections.get(caller);
  };

  public shared ({ caller }) func disconnectEtsyShop() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can disconnect Etsy shops");
    };
    etsyConnections.remove(caller);
  };

  // Analytics query functions
  public query ({ caller }) func getShopStats() : async Period {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fetch shop stats");
    };
    shopStats;
  };

  public query ({ caller }) func getTrendData(period : Text) : async [TrendPoint] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fetch trend data");
    };

    switch (period) {
      case ("daily") { dailyTrends };
      case ("weekly") { weeklyTrends };
      case ("monthly") { monthlyTrends };
      case (_) { Runtime.trap("Invalid period. Use 'daily', 'weekly' or 'monthly'") };
    };
  };

  public query ({ caller }) func getTopListings() : async [Listing] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fetch top listings");
    };
    topListings;
  };

  public query ({ caller }) func getKeywordRankings() : async [Keyword] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fetch keyword rankings");
    };
    keywordRankings;
  };

  public query ({ caller }) func getCompetitors() : async [Competitor] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fetch competitor data");
    };
    competitors;
  };

  public query ({ caller }) func getPopularSearches() : async [SearchKeyword] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fetch popular search keywords");
    };
    popularSearches;
  };

  public query ({ caller }) func getTrafficSources() : async [TrafficSource] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fetch traffic sources");
    };
    trafficSources;
  };
};
