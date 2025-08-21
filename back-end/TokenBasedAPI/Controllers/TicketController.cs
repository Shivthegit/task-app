using System;

using System.Net;

using System.Net.Http;

using System.Web.Http;

using TokenBasedAPI.Models;

using TokenBasedAPI.WebApi;



namespace TokenBasedAPI.Controllers

{

    public class TicketController : ApiController

    {

        private readonly ITicketRepository ticketService = new TicketRepository();



        public class TaskIdRequest

        {

            public string TaskId { get; set; }

        }



        public class LoginRequest

        {

            public string Username { get; set; }

            public string Password { get; set; }

        }



        [HttpGet]

        [Route("api/GetTasks")]

        public HttpResponseMessage GetTasks()

        {

            var list = ticketService.GetTasks();

            return Request.CreateResponse(HttpStatusCode.OK, list);

        }



        [HttpGet]

        [Route("api/GetUsers")]

        public HttpResponseMessage GetUsers()

        {

            var list = ticketService.GetUsers();

            return Request.CreateResponse(HttpStatusCode.OK, list);

        }



        [HttpPost]

        [Route("api/GetTask")]

        public HttpResponseMessage GetTaskById(TaskIdRequest request)

        {

            var task = ticketService.GetTaskById(request.TaskId);

            return Request.CreateResponse(HttpStatusCode.OK, task);

        }



        [HttpPost]

        [Route("api/AddTask")]

        public HttpResponseMessage AddTask(UserTask taskData)

        {

            var result = ticketService.AddTask(taskData);

            return Request.CreateResponse(HttpStatusCode.OK, result);

        }



        [HttpPut]

        [Route("api/UpdateTask")]

        public HttpResponseMessage UpdateTask(UserTask updatedTask)

        {

            var result = ticketService.UpdateTask(updatedTask);

            if (result != null)

            {

                return Request.CreateResponse(HttpStatusCode.OK, result);

            }



            return Request.CreateResponse(HttpStatusCode.NotFound, new

            {

                success = false,

                message = "Task not found or failed to update"

            });

        }



        [HttpPost]

        [Route("api/AddUser")]

        public HttpResponseMessage AddUser(Users userData)

        {

            Console.WriteLine("📥 Received user: " + userData.UserName);

            var result = ticketService.AddUser(userData);

            return Request.CreateResponse(HttpStatusCode.OK, result);

        }



        [HttpPost]

        [Route("api/Login")]

        public HttpResponseMessage Login([FromBody] LoginRequest request)

        {

            if (request == null || string.IsNullOrEmpty(request.Username) || string.IsNullOrEmpty(request.Password))

            {

                return Request.CreateResponse(HttpStatusCode.BadRequest, new

                {

                    success = false,

                    message = "Username and password are required."

                });

            }



            var user = ticketService.AuthenticateUser(request.Username, request.Password);



            if (user != null)

            {

                return Request.CreateResponse(HttpStatusCode.OK, new

                {

                    success = true,

                    message = "Login successful",

                    role = user.Role,

                    username = user.UserName

                });

            }



            return Request.CreateResponse(HttpStatusCode.Unauthorized, new

            {

                success = false,

                message = "Invalid credentials"

            });

        }

    }

}