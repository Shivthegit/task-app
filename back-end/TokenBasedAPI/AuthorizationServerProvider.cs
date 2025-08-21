using Microsoft.Owin.Security.OAuth;
using System.Security.Claims;
using System.Threading.Tasks;
using TokenBasedAPI.WebApi;

namespace TokenBasedAPI
{
    public class AuthorizationServerProvider : OAuthAuthorizationServerProvider
    {
        private readonly ITicketRepository usr = new TicketRepository();

        public override async Task ValidateClientAuthentication(OAuthValidateClientAuthenticationContext context)
        {
            context.Validated();
        }

        public override async Task GrantResourceOwnerCredentials(OAuthGrantResourceOwnerCredentialsContext context)
        {
            var users = usr.GetUsers();
            var user = users.Find(u => u.UserName == context.UserName && u.Password == context.Password);

            if (user == null)
            {
                context.SetError("invalid_grant", "Username or password is incorrect");
                return;
            }

            var identity = new ClaimsIdentity(context.Options.AuthenticationType);
            identity.AddClaim(new Claim(ClaimTypes.Name, context.UserName));
            context.Validated(identity);
        }
    }
}
