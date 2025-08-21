using MongoDB.Driver;
using System.Collections.Generic;
using TokenBasedAPI.Models;

namespace TokenBasedAPI.WebApi
{
    public class TicketRepository : ITicketRepository
    {
        private readonly IMongoCollection<UserTask> _taskCollection;
        private readonly IMongoCollection<Users> _userCollection;

        public TicketRepository()
        {
            var client = new MongoClient("mongodb://localhost:27017");
            var database = client.GetDatabase("Task");

            _taskCollection = database.GetCollection<UserTask>("Tasks");
            _userCollection = database.GetCollection<Users>("Users");
        }

        // ✅ USERS

        public List<Users> GetUsers()
        {
            return _userCollection.Find(_ => true).ToList();
        }

        public Users AddUser(Users user)
        {
            _userCollection.InsertOne(user);
            return user;
        }

        public Users AuthenticateUser(string username, string password)
        {
            return _userCollection
                .Find(u => u.UserName == username && u.Password == password)
                .FirstOrDefault();
        }

        // ✅ TASKS

        public List<UserTask> GetTasks()
        {
            return _taskCollection.Find(_ => true).ToList();
        }

        public UserTask GetTaskById(string taskId)
        {
            return _taskCollection.Find(t => t.TaskId == taskId).FirstOrDefault();
        }

        public UserTask AddTask(UserTask task)
        {
            _taskCollection.InsertOne(task);
            return task;
        }

        public UserTask UpdateTask(UserTask updatedTask)
        {
            var result = _taskCollection.ReplaceOne(t => t.TaskId == updatedTask.TaskId, updatedTask);
            return result.ModifiedCount > 0 ? updatedTask : null;
        }

        public bool DeleteTask(string taskId)
        {
            var result = _taskCollection.DeleteOne(t => t.TaskId == taskId);
            return result.DeletedCount > 0;
        }
    }
}
