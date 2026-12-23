from django.db.models import Max
from django.contrib.auth.models import User
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import GameResult
from .serializers import GameResultSerializer


class SaveScoreView(generics.CreateAPIView):
    serializer_class = GameResultSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class LeaderboardView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        users = (
            User.objects.annotate(best_score=Max("results__score"))
            .filter(best_score__isnull=False)
            .order_by("-best_score")[:20]
        )
        data = [{"username": u.username, "best_score": u.best_score} for u in users]
        return Response(data)
