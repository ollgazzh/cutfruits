from django.urls import path
from .views import SaveScoreView, LeaderboardView

urlpatterns = [
    path("", SaveScoreView.as_view(), name="save-score"),
    path("leaderboard/", LeaderboardView.as_view(), name="leaderboard"),
]
