import Product from "./Product";
import { useGlobalContext } from "../hooks/useGlobalContext";

function ProductsList({ products }) {
  const { totalPrice, dispatch } = useGlobalContext();

  return (
    <div className="card-container">
      <div className="card-container__header">
        <p className="card-container__title">Product List: </p>
        <div>
          <span className="card-container__price">
            Total Price: ${totalPrice}
          </span>
          <button
            onClick={() =>
              dispatch({
                type: "CLEAR",
              })
            }
            className="btn card-container__btn"
          >
            Clear
          </button>
        </div>
      </div>
      {products && Array.isArray(products) ? (
        products.map((product) => (
          <Product key={product.id} product={product} />
        ))
      ) : (
        <p>No products available</p>
      )}
    </div>
  );
}

export default ProductsList;
