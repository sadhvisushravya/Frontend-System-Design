import './App.css'
import {useEffect, useState} from "react";

const ProductCard = ({image, title}) => {
  return <div className="product-card">
    <img src={image} alt="title" className="product-img" />
    <span>{title}</span>
  </div>
}

const PAGE_SIZE = 10;

function App() {
  const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
  const fetchData = async () => {
    const data = await fetch('https://dummyjson.com/products?limit=500');
    const json = await data.json();
    setProducts(json.products);
  }

  useEffect(() => {
    fetchData();
  },[])

  const totalProducts = products.length;
  const noOfPages = Math.ceil(totalProducts/PAGE_SIZE);
  const start = currentPage*PAGE_SIZE;
  const end = start + PAGE_SIZE;

  const handleClick = (n) => {
      setCurrentPage(n);
  }

  const handlePrevPage = () => {
      setCurrentPage(prevState => prevState-1);
  }

  const handleNextPage = () => {
      setCurrentPage(prevState => prevState+1);
  }

  return !products.length ? (<h1>No products found</h1>)
      : (
        <div>
          <h1>
            Pagination
          </h1>
          <div className="products-container">
            {products.slice(start, end).map(p => <ProductCard key={p.id} image={p.thumbnail} title={p.title} />)}
          </div>
            <div className="pagination-container">
                <button disabled={currentPage===0} className={`arrow-pointer ${currentPage === 0 ? "hidden" : ""}`} onClick={handlePrevPage}>⬅️</button>
                {[...Array(noOfPages).keys()].map(n =>
                    <button className={`page-number ${currentPage===n ? "active" : ""}`} key={n} onClick={() => handleClick(n) }>{n}</button>
                )}
                <button disabled={currentPage === noOfPages-1} className={`arrow-pointer ${currentPage === noOfPages-1 ? "hidden" : ""}`} onClick={handleNextPage}>➡️</button>
            </div>
            <div>
                <span>Current page is: {currentPage}</span>
            </div>
        </div>
  )
}

export default App
