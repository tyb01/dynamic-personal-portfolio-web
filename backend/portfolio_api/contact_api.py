from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.core.mail import send_mail
from django.conf import settings

class ContactView(APIView):
    def post(self, request):
        import logging
        name = request.data.get('name')
        email = request.data.get('email')
        message = request.data.get('message')
        if not (name and email and message):
            return Response({'error': 'All fields are required.'}, status=status.HTTP_400_BAD_REQUEST)
        subject = f"Portfolio Contact Form: {name}"
        body = f"Name: {name}\nEmail: {email}\nMessage:\n{message}"
        try:
            send_mail(
                subject,
                body,
                settings.DEFAULT_FROM_EMAIL,
                [settings.CONTACT_EMAIL],
                fail_silently=False,
            )
            return Response({'success': 'Message sent successfully.'}, status=status.HTTP_200_OK)
        except Exception as e:
            logging.exception("Error sending contact email")
            return Response({'error': f'Failed to send email: {str(e)}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
