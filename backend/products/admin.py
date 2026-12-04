from django.contrib import admin
from .models import Product, ProductImage, Brand

class ProductAdmin(admin.ModelAdmin):
    list_display = ("id", "name")

class ProductImageAdmin(admin.ModelAdmin):
    list_display = ("id", "product_id")

class BrandAdmin(admin.ModelAdmin):
    list_display = ("id", "name")

admin.site.register(Product, ProductAdmin)
admin.site.register(ProductImage, ProductImageAdmin)
admin.site.register(Brand, BrandAdmin)