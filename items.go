package controllers

import (
    "net/http"
    "shopping-cart/initializers"
    "shopping-cart/models"
    "github.com/gin-gonic/gin"
)

func CreateItem(c *gin.Context) {
    var item models.Item
    if err := c.ShouldBindJSON(&item); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid item format"})
        return
    }

    result := initializers.DB.Create(&item)
    if result.Error != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create item"})
        return
    }

    c.JSON(http.StatusOK, item)
}

func ListItems(c *gin.Context) {
    var items []models.Item
    initializers.DB.Find(&items)
    c.JSON(http.StatusOK, items)
}
