using Microsoft.EntityFrameworkCore;
using backend.Model;

namespace backend.Data
{
    public class ShoppingCartContext : DbContext
    {
        public ShoppingCartContext(DbContextOptions<ShoppingCartContext> options)
            : base(options)
        {
        }

        public DbSet<Products> tblProducts { get; set; }
    }
}

