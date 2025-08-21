using System;
using System.Web.Http;
using System.Web.Http.Owin; // ✅ Required for UseWebApi
using Microsoft.Owin;
using Microsoft.Owin.Cors;
using Microsoft.Owin.Security.OAuth;
using Owin;

[assembly: OwinStartup(typeof(TokenBasedAPI.Startup))]

namespace TokenBasedAPI
{
    public class Startup
    {
        public void Configuration(IAppBuilder app)
        {
            // Enable CORS globally
            app.UseCors(CorsOptions.AllowAll);

            // Configure OAuth token generation
            OAuthAuthorizationServerOptions options = new OAuthAuthorizationServerOptions
            {
                AllowInsecureHttp = true, // Use HTTPS in production!
                TokenEndpointPath = new PathString("/token"),
                AccessTokenExpireTimeSpan = TimeSpan.FromDays(1),
                Provider = new AuthorizationServerProvider()
            };

            // Enable the token generation and authentication
            app.UseOAuthAuthorizationServer(options);
            app.UseOAuthBearerAuthentication(new OAuthBearerAuthenticationOptions());

            // Configure Web API
            HttpConfiguration config = new HttpConfiguration();
            WebApiConfig.Register(config);

            // Hook Web API into the OWIN pipeline
            app.UseWebApi(config);
        }
    }
}
