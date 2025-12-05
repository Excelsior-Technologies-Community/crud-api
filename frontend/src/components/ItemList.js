import React from 'react';

const ItemList = ({ items, onEdit, onDelete }) => {
    if (items.length === 0) {
        return (
            <div className="empty-state">
                <p>No items found. Create your first item above!</p>
            </div>
        );
    }

    return (
        <div className="items-container">
            <h2>Items List ({items.length})</h2>

            <div className="items-grid">
                {items.map((item) => (
                    <div key={item._id} className="item-card">

                        <div className="item-header">
                            <h3>{item.name}</h3>

                            {/* FIX HERE → Correct backticks */}
                            <span className={`badge ${item.inStock ? 'in-stock' : 'out-of-stock'}`}>
                                {item.inStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </div>

                        <p className="item-description">{item.description}</p>

                        <div className="item-details">
                            <div className="item-price">${item.price.toFixed(2)}</div>
                            <div className="item-category">{item.category}</div>
                        </div>

                        <div className="item-actions">
                            <button
                                className="btn btn-edit"
                                onClick={() => onEdit(item)}
                            >
                                Edit
                            </button>

                            <button
                                className="btn btn-delete"
                                onClick={() => onDelete(item._id)}
                            >
                                Delete
                            </button>
                        </div>

                        <div className="item-footer">
                            <small>Created: {new Date(item.createdAt).toLocaleDateString()}</small>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
};

export default ItemList;
