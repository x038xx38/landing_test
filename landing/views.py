from django.views.generic import TemplateView

from .models import SliderItem

class LandingPageView(TemplateView):
    template_name = 'landing/index.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context["slides"] = SliderItem.objects.filter(is_active=True).order_by("order", "id")
        return context
