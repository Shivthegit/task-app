using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System;

namespace TokenBasedAPI.Models
{
    [BsonIgnoreExtraElements]  // ✅ THIS LINE IS REQUIRED
    public class UserTask
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string _id { get; set; }

        public string TaskId { get; set; }
        public string Subject { get; set; }
        public string Description { get; set; }
        public string Department { get; set; }
        public string Priority { get; set; }
        public string Category { get; set; }
        public string Status { get; set; }
        public string AssignedTo { get; set; }
        public DateTime? CreatedDate { get; set; }
        public DateTime? LastUpdated { get; set; }
        public bool IsActive { get; set; } = true;
    }
}
