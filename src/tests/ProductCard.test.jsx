import {render, screen} from '@testing-library/react';
import {describe, it, expect } from 'vitest';
import ProductCard from '../components/ProductCard';

describe('ProductCard', ()=>{
  it('displays the product information', ()=>{
    render(
      <ProductCard
        name="Ceremonial Matcha"
        description="Premium Japanese Matcha Powder."
        price="$22.00"
      />
    );

    expect(screen.getByText('Ceremonial Matcha')).toBeInTheDocument();
    expect(screen.getByText('Premium Japanese Matcha Powder.')).toBeInTheDocument();
    expect(screen.getByText('$22.00')).toBeInTheDocument();
  });
});