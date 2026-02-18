import axios from 'axios'
import React, { useState } from 'react'

export const Apidemo3 = () => {

    const [products, setProducts] = useState([])

    const getUsers = async () => {
        const response = await axios.get("https://dummyjson.com/products")
        setProducts(response.data.products)
    }

    return (
        <div>
            <h1>Apidemo3</h1>
            <button onClick={getUsers}>Get Products</button>

            <table border="1" style={{ textAlign: 'center', margin: "auto" }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Stock</th>
                        <th>Rating</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.title}</td>
                                <td>{product.stock}</td>
                                <td>{product.rating}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
