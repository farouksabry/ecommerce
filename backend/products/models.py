import uuid
from pathlib import Path
from django.db import models
from merchants.models import Store

class Brand(models.Model):
    name = models.CharField(max_length=50)
    
    def __str__(self):
        return self.name

class Product(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    store = models.ForeignKey(Store, on_delete=models.CASCADE, related_name="products")
    stock = models.PositiveIntegerField(default=0)
    brand = models.ForeignKey(Brand, on_delete=models.CASCADE, related_name="products")

    def __str__(self):
        return self.name
    
    @property
    def in_stock(self):
        return self.stock > 0

def product_image_path(instance, filename):
    extension = Path(filename).suffix.lower()
    return f"products/product-{instance.product_id}/{uuid.uuid4()}{extension}"

class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="images")
    image = models.ImageField(upload_to=product_image_path)

    def __str__(self):
        return f"Image for {self.product.name}"
