using Microsoft.AspNetCore.Mvc;
using backend.Data;
using backend.Model;
using System.Linq;

namespace shopping_cart_backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ShopController : ControllerBase
    {
        private readonly ShoppingCartContext _context;

        public ShopController(ShoppingCartContext context)
        {
            _context = context;
        }

        [HttpGet]
        [Route("ProductList")]
        public Response GetAllProducts()
        {
            var lstproducts = _context.tblProducts.ToList();

            return new Response
            {
                StatusCode = lstproducts.Count > 0 ? 200 : 100,
                StatusMessage = lstproducts.Count > 0 ? "Success" : "No Data Found",
                listproducts = lstproducts.Count > 0 ? lstproducts : null
            };
        }
    }
}