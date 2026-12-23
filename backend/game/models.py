from django.db import models
from django.contrib.auth.models import User


class GameResult(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="results")
    score = models.PositiveIntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-score"]

    def __str__(self):
        return f"{self.user.username}: {self.score}"
