#!/bin/bash
echo ""
echo "  ======================================"
echo "  Dentiq"
echo "  ======================================"
echo ""
echo "  Uygulama baslatiliyor..."
echo ""

docker compose -f docker-compose.prod.yml up --build -d

echo ""
echo "  Tum servisler baslatildi!"
echo ""
echo "  Frontend:  http://localhost:3000"
echo "  API:       http://localhost:5062"
echo "  Swagger:   http://localhost:5062/swagger"
echo ""
echo "  Durdurmak icin: docker compose -f docker-compose.prod.yml down"
echo ""
