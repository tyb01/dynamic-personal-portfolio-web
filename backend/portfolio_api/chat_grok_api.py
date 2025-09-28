
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .groq_client import get_groq_chat_completion

class ChatGrokView(APIView):
    def post(self, request):
        user_message = request.data.get('message')
        if not user_message:
            return Response({'error': 'Message is required.'}, status=status.HTTP_400_BAD_REQUEST)
        try:
            answer = get_groq_chat_completion(user_message)
            return Response({'answer': answer})
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_502_BAD_GATEWAY)
