import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";

actor {
  type OfficeLocation = {
    city : Text;
    address : Text;
  };

  type ContactDetails = {
    phoneNumbers : [(Text, Text)];
    emails : [(Text, Text)];
    websites : [(Text, Text)];
    socialLinks : [(Text, Text)];
  };

  type Consultant = {
    name : Text;
    phone : Text;
    email : Text;
    specialization : Text;
  };

  type Profile = {
    principal : Principal;
    name : Text;
    role : Text;
    consultant : Consultant;
  };

  type SiteInfo = {
    companyName : Text;
    description : Text;
    logoUrl : Text;
  };

  module Profile {
    public func compare(p1 : Profile, p2 : Profile) : Order.Order {
      Text.compare(p1.role, p2.role);
    };
  };

  let profiles = Map.empty<Principal, Profile>();

  let contactDetails : ContactDetails = {
    phoneNumbers = [
      ("Sales", "+1 234 567 8901"),
      ("Support", "+1 987 654 3210"),
    ];
    emails = [
      ("General", "info@example.com"),
      ("Support", "support@example.com"),
    ];
    websites = [
      ("Main Site", "www.example.com"),
      ("Support Portal", "support.example.com"),
    ];
    socialLinks = [
      ("LinkedIn", "linkedin.com/company/example"),
      ("Facebook", "facebook.com/example"),
    ];
  };

  let officeLocations = [
    {
      city = "London";
      address = "123 Main St, London";
    },
    {
      city = "Berlin";
      address = "456 Second Street, Berlin";
    },
  ];

  let siteInfo : SiteInfo = {
    companyName = "BSCSE Education";
    description = "Educational consulting particularly in the field of computer science and engineering.";
    logoUrl = "companylogo.png";
  };

  let consultants = [
    {
      name = "John Doe";
      phone = "+1 123 456 7890";
      email = "john.doe@example.com";
      specialization = "Software Engineering";
    },
    {
      name = "Jane Smith";
      phone = "+1 987 654 3210";
      email = "jane.smith@example.com";
      specialization = "Data Analysis";
    },
  ];

  public query func getSiteInfo() : async SiteInfo {
    siteInfo;
  };

  public query func getContactDetails() : async ContactDetails {
    contactDetails;
  };

  public query func getOfficeLocations() : async [OfficeLocation] {
    officeLocations;
  };

  public query ({ caller }) func getConsultants() : async [Consultant] {
    consultants;
  };

  public query func getProfile(caller : Principal) : async ?Profile {
    profiles.get(caller);
  };

  public query ({ caller }) func isRegistered() : async Bool {
    profiles.containsKey(caller);
  };
};
