import { useFetch } from "../hooks/useFetch";
import ProductsList from "../components/ProductsList";

function Home() {
  const { data, error, isPending } = useFetch("https://dummyjson.com/products");
  return (
    <section>
      <div className="container">
        {error && <h2 className="error">{error}</h2>}
        {isPending && <h3 className="loader">Loading...</h3>}
        {data && <ProductsList products={data.products} />}
      </div>
    </section>
  );
}

export default Home;
