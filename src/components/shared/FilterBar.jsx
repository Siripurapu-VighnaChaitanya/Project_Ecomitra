import React from 'react';
import styles from './FilterBar.module.css';
import { LayoutGrid, Smartphone, Shirt, Home, Tag, ShoppingBasket, Watch } from 'lucide-react';

const categoryIcons = {
    'All': LayoutGrid,
    'Electronics': Smartphone,
    'Fashion': Shirt,
    'Home': Home,
    'Groceries': ShoppingBasket,
    'Accessories': Watch
};

const FilterBar = ({
    categories,
    activeCategory,
    onCategoryChange,
    priceRange,
    onPriceChange,
    sortBy,
    onSortChange
}) => {
    const getIcon = (cat) => {
        const IconComponent = categoryIcons[cat] || Tag;
        return <IconComponent size={16} />;
    };

    return (
        <div className={styles.filterBar}>
            <div className={styles.scrollContainer}>
                <button
                    className={`${styles.categoryBtn} ${activeCategory === 'All' ? styles.active : ''}`}
                    onClick={() => onCategoryChange('All')}
                >
                    {getIcon('All')}
                    <span>All</span>
                </button>
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`${styles.categoryBtn} ${activeCategory === cat ? styles.active : ''}`}
                        onClick={() => onCategoryChange(cat)}
                    >
                        {getIcon(cat)}
                        <span>{cat}</span>
                    </button>
                ))}
            </div>

            <div className={styles.controls}>
                <select
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value)}
                    className={styles.select}
                >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                </select>
            </div>
        </div>
    );
};

export default FilterBar;
