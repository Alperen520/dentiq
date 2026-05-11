FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 5062

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["DentalHealthTracker.API/DentalHealthTracker.API.csproj", "DentalHealthTracker.API/"]
COPY ["DentalHealthTracker.Business/DentalHealthTracker.Business.csproj", "DentalHealthTracker.Business/"]
COPY ["DentalHealthTracker.DataAccess/DentalHealthTracker.DataAccess.csproj", "DentalHealthTracker.DataAccess/"]
COPY ["DentalHealthTracker.Core/DentalHealthTracker.Core.csproj", "DentalHealthTracker.Core/"]
RUN dotnet restore "DentalHealthTracker.API/DentalHealthTracker.API.csproj"
COPY . .
RUN dotnet build "DentalHealthTracker.API/DentalHealthTracker.API.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "DentalHealthTracker.API/DentalHealthTracker.API.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENV ASPNETCORE_URLS=http://+:5062
ENTRYPOINT ["dotnet", "DentalHealthTracker.API.dll"]
