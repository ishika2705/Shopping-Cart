package main

import (
    "shopping-cart/initializers"
    "shopping-cart/routes"
    "shopping-cart/middleware"

    "github.com/gin-gonic/gin"
)

func init() {
    initializers.LoadEnv()
    initializers.ConnectDB()
    initializers.SyncDatabase()
}

func main() {
    r := gin.Default()

    r.Use(middleware.CORSMiddleware())

    routes.AuthRoutes(r)
    routes.ItemRoutes(r)
    routes.CartRoutes(r)
    routes.OrderRoutes(r)

    r.Run() 
}
