
import products from './data'
function Product() {
  return (
    <section className="product-section">
        <h2> Products</h2>
      <div className="products">
          {products.map((product)=>(
            <div className="card">
                <h3>{product.name}</h3>
                <p>{product.price}</p>
                <p>{product.category}</p>
            </div>
        ))}
      </div>
    </section>
  )
}

export default Product
