package com.example.inventory;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class ProductRepository {
     
	@Autowired
	private JdbcTemplate jdbc;
	
	public int save(Product product) {
		
		String sql = "INSERT INTO Products(ITEM_NAME, SKU, CATEGORY, QUANTITY, PRICE, VALUE, STATUS, LAST_UPDATED)"+
		             "VALUES(?, ?, ?, ?, ?, ?, ?, ?)";
		
		return jdbc.update(sql,
				product.getItemName(),
				product.getSku(),
				product.getCategory(),
				product.getQuantity(),
				product.getPrice(),
				product.getValue(),
				product.getStatus(),
				product.getLastUpdated()
				);
		
		}
	
	public int updateProduct(Long id, Product product) {

	    String sql = """
	        UPDATE Products
	        SET ITEM_NAME = ?,
	            SKU = ?,
	            CATEGORY = ?,
	            QUANTITY = ?,
	            PRICE = ?,
	            VALUE = ?,
	            STATUS = ?,
	            LAST_UPDATED = ?
	        WHERE ID = ?
	    """;

	    return jdbc.update(
	        sql,
	        product.getItemName(),
	        product.getSku(),
	        product.getCategory(),
	        product.getQuantity(),
	        product.getPrice(),
	        product.getValue(),
	        product.getStatus(),
	        product.getLastUpdated(),
	        id   
	    );
	}
	
	public int deleteById(Long id) {
	    String sql = "DELETE FROM Products WHERE ID = ?";
	    return jdbc.update(sql, id);
	}

	public List<Product> findAll(){
		String sql = "SELECT * FROM Products";
		return jdbc.query(sql,new ProductRowMapper());
	}
		
}
