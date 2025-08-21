using System;
using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace TokenBasedAPI.Models
{
    public class Users
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string _id { get; set; }

        public string UserId { get; set; }
        public string UserName { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string EmailId { get; set; }
        public string Password { get; set; }
        public string Mobile { get; set; }
        public string Department { get; set; }
        public string Role { get; set; }

        [BsonElement("Createdon")]
        public DateTime Createdon { get; set; }

        [BsonElement("Lastlogin")]
        public DateTime? LastLogin { get; set; }

        public bool IsLive { get; set; }
    }
}
