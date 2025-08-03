package middleware

import (
    "fmt"
    "net/http"
    "os"
    "strings"
    "time"

    "github.com/gin-gonic/gin"
    "github.com/golang-jwt/jwt/v5"
)

func RequireAuth(c *gin.Context) {
    tokenString := c.GetHeader("Authorization")
    if tokenString == "" || !strings.HasPrefix(tokenString, "Bearer ") {
        c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "Authorization token required"})
        return
    }

    tokenString = strings.TrimPrefix(tokenString, "Bearer ")

    token, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
        if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
            return nil, fmt.Errorf("unexpected signing method")
        }
        return []byte(os.Getenv("JWT_SECRET")), nil
    })

    if err != nil || !token.Valid {
        c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "Invalid token"})
        return
    }

    claims, ok := token.Claims.(jwt.MapClaims)
    if !ok || claims["sub"] == nil {
        c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "Invalid claims"})
        return
    }

    if float64(time.Now().Unix()) > claims["exp"].(float64) {
        c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "Token expired"})
        return
    }

    c.Set("userID", uint(claims["sub"].(float64)))

    c.Next()
}
