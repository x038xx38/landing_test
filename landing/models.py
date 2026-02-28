from django.db import models
from filer.fields.image import FilerImageField


class SliderItem(models.Model):
    title = models.CharField("Название", max_length=200)
    image = FilerImageField(
        verbose_name="Изображение",
        on_delete=models.PROTECT,
        related_name="slider_items",
    )
    is_active = models.BooleanField("Активен", default=True)
    order = models.PositiveIntegerField("Позиция", default=0, db_index=True)
    created_at = models.DateTimeField("Создано", auto_now_add=True)
    updated_at = models.DateTimeField("Обновлено", auto_now=True)

    class Meta:
        ordering = ("order", "id")
        verbose_name = "Слайд"
        verbose_name_plural = "Слайды"

    def __str__(self) -> str:
        return self.title
