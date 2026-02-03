package com.example.inventory;

public class Product {
     private long id;
     private String itemName;
     private String sku;
     private String category;
     private int quantity;
     private double price;
     private double value;
     private String status;
     private String lastUpdated;
     
     public long getId() {
    	 return id;
     }
     public void setId(long id) {
    	 this.id=id;
     }
     public String getItemName() {
    	 return itemName;
     }
     public void setItemName(String itemName) {
    	 this.itemName=itemName;
     }
     public String getSku() {
    	 return sku;
     }
     public void setSku(String sku) {
    	 this.sku=sku;
     }
     public String getCategory() {
    	 return category;
     }
     public void setCategory(String category) {
    	 this.category=category;
     }
     public int getQuantity() {
    	 return quantity;
     }
     public void setQuantity(int quantity) {
    	 this.quantity=quantity;
     }
     public double getPrice() {
    	 return price;
     }
     public void setPrice(double price) {
    	 this.price=price;
     }
     public double getValue() {
    	 return value;
     }
     public void setValue(double value) {
    	 this.value=value;
     }
     public String getStatus() {
    	 return status;
     }
     public void setStatus(String status) {
    	 this.status=status;
     }
     public String getLastUpdated() {
    	 return lastUpdated;
     }
     public void setLastUpdated(String lastUpdated) {
    	 this.lastUpdated = lastUpdated;
     }
}
