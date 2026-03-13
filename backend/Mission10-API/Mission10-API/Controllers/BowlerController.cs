using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mission10_API.Models;

namespace Mission10_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BowlerController : ControllerBase
    {
        private BowlingLeagueContext _context;

        public BowlerController(BowlingLeagueContext temp)
        {
            _context = temp;
        }

        [HttpGet]
        public IEnumerable<Bowler> Get()
        {
            // Join the Team table and filter for the specific teams required
            var data = _context.Bowlers
                .Include(x => x.Team) 
                .Where(x => x.Team.TeamName == "Marlins" || x.Team.TeamName == "Sharks")
                .ToArray();

            return data;
        }
    }
}