from django.contrib import admin
from django.utils.html import format_html
from adminsortable2.admin import SortableAdminMixin

from .models import SliderItem


@admin.register(SliderItem)
class SliderItemAdmin(SortableAdminMixin, admin.ModelAdmin):
    list_display = ("preview", "title", "is_active", "order")
    list_filter = ("is_active",)
    search_fields = ("title",)
    ordering = ("order",)

    def preview(self, obj: SliderItem) -> str:
        if not obj.image_id:
            return "—"
        return format_html(
            '<img src="{}" alt="{}" style="height:48px;width:72px;object-fit:cover;border-radius:6px;" />',
            obj.image.url,
            obj.title,
        )

    preview.short_description = "Превью"
