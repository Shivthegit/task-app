using System;
using System.Configuration;
using System.Threading;
using System.Web; // ✅ Add this for IHttpModule and HttpApplication
using MongoDB.Driver;

namespace TestWeb
{
    public class Scheduler : IHttpModule
    {
        private static string _connectionString = ConfigurationManager.ConnectionStrings["prosolconnect"].ConnectionString;
        private static readonly IMongoClient _client = new MongoClient(_connectionString);
        private static readonly IMongoDatabase _db = _client.GetDatabase(MongoUrl.Create(_connectionString).DatabaseName);

        protected static Timer timer;
        protected static readonly object someAction = new object();

        public void Init(HttpApplication application)
        {
            if (timer == null)
            {
                var timerCallback = new TimerCallback(ProcessSomething);
                var startTime = 12; // in milliseconds, adjust if needed
                long timerInterval = Convert.ToInt64(ConfigurationManager.AppSettings["SchedulerInterval"]);
                timer = new Timer(timerCallback, null, startTime, timerInterval);
            }
        }

        protected void ProcessSomething(object state)
        {
            lock (someAction)
            {
                // Your background processing logic here
                // Example: _db.GetCollection<YourCollection>("YourCollectionName").DoSomething();
            }
        }

        public void Dispose() { }
    }
}
