import Map "mo:core/Map";
import Principal "mo:core/Principal";

module {
  type OldActor = {
    userProfiles : Map.Map<Principal, { name : Text }>;
  };

  type NewActor = {
    userProfiles : Map.Map<Principal, { name : Text }>;
    etsyConnections : Map.Map<Principal, {
      shopId : Text;
      shopName : Text;
      accessToken : Text;
      connectedAt : Int;
    }>;
  };

  public func run(old : OldActor) : NewActor {
    let newConnections = Map.empty<Principal, {
      shopId : Text;
      shopName : Text;
      accessToken : Text;
      connectedAt : Int;
    }>();
    { old with etsyConnections = newConnections };
  };
};
