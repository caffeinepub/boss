import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Order "mo:core/Order";

actor {
  // Data Persistence
  type Message = {
    id : Nat;
    sender : SenderType;
    text : Text;
    timestamp : Time.Time;
  };

  type SenderType = {
    #user;
    #assistant;
  };

  module Message {
    public func compare(message1 : Message, message2 : Message) : Order.Order {
      Nat.compare(message1.id, message2.id);
    };
  };

  var nextId = 0;
  let messagesMap = Map.empty<Nat, Message>();

  public shared ({ caller }) func saveUserMessage(text : Text) : async Message {
    if (text.isEmpty()) { Runtime.trap("Cannot send empty message") };

    let message = {
      id = nextId;
      sender = #user;
      text;
      timestamp = Time.now();
    };

    messagesMap.add(nextId, message);
    nextId += 1;
    message;
  };

  public shared ({ caller }) func saveAssistantMessage(text : Text) : async Message {
    if (text.isEmpty()) { Runtime.trap("Cannot send empty message") };

    let message = {
      id = nextId;
      sender = #assistant;
      text;
      timestamp = Time.now();
    };

    messagesMap.add(nextId, message);
    nextId += 1;
    message;
  };

  public query ({ caller }) func getMessage(id : Nat) : async Message {
    switch (messagesMap.get(id)) {
      case (null) { Runtime.trap("Message does not exist") };
      case (?message) { message };
    };
  };

  public query ({ caller }) func getAllMessages() : async [Message] {
    messagesMap.values().toArray().sort();
  };

  public shared ({ caller }) func clearHistory() : async () {
    messagesMap.clear();
    nextId := 0;
  };
};
