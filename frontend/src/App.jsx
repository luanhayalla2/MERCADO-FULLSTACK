import { useState, useEffect } from 'react'
import ProductForm from './components/ProductForm'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/produtos/')
      if (response.ok) {
        const data = await response.json()
        setProducts(data)
      }
    } catch (error) {
      console.error('Erro ao buscar produtos:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleProductAdded = () => {
    fetchProducts()
  }

  return (
    <div className="App">
      <header>
        <h1>Mercado Fullstack</h1>
        <p>Gerencie seus produtos</p>
      </header>
      <main>
        <ProductForm onProductAdded={handleProductAdded} />
        <section className="products-section">
          <h2>Produtos</h2>
          {loading ? (
            <p>Carregando produtos...</p>
          ) : products.length === 0 ? (
            <p>Nenhum produto cadastrado ainda.</p>
          ) : (
            <ul className="products-list">
              {products.map((product) => (
                <li key={product.id} className="product-item">
                  <h3>{product.name}</h3>
                  <p className="price">R$ {product.price.toFixed(2)}</p>
                  <p className="description">{product.description}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
