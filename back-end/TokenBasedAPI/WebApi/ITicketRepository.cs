using System.Collections.Generic;
using TokenBasedAPI.Models;

namespace TokenBasedAPI.WebApi
{
    public interface ITicketRepository
    {
        List<UserTask> GetTasks();
        UserTask GetTaskById(string taskId);
        UserTask AddTask(UserTask data);
        UserTask UpdateTask(UserTask updatedTask); // ✅ already added
        bool DeleteTask(string taskId);            // ✅ ADD THIS LINE
        List<Users> GetUsers();
        Users AddUser(Users data);
        Users AuthenticateUser(string username, string password);
    }
}
