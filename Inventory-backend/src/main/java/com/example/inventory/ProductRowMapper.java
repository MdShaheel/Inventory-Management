package com.example.inventory;

import org.springframework.jdbc.core.RowMapper;
import java.sql.ResultSet;
import java.sql.SQLException;

public class ProductRowMapper implements RowMapper<Product>{

	@Override
	public Product mapRow(ResultSet rs, int rowNum) throws SQLException {
		// TODO Auto-generated method stub
		
		Product p = new Product();
		
		p.setId(rs.getLong("ID"));
		p.setItemName(rs.getString("ITEM_NAME"));
		p.setSku(rs.getString("SKU"));
        p.setCategory(rs.getString("CATEGORY"));
        p.setQuantity(rs.getInt("QUANTITY"));
        p.setPrice(rs.getDouble("PRICE"));
        p.setValue(rs.getDouble("VALUE"));
        p.setStatus(rs.getString("STATUS"));
        p.setLastUpdated(rs.getString("LAST_UPDATED"));

        return p;
		
	}
	
}
