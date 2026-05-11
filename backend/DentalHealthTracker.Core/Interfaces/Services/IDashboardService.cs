using DentalHealthTracker.Core.DTOs.Common;
using DentalHealthTracker.Core.DTOs.Dashboard;

namespace DentalHealthTracker.Core.Interfaces.Services;

public interface IDashboardService
{
    Task<ApiResponse<DashboardDto>> GetDashboardAsync(Guid userId);
    Task<ApiResponse<HealthSummaryDto>> GetHealthSummaryAsync(Guid userId);
}
