from portfolio_api.models import About

About.objects.all().delete()

About.objects.create(
    name="Muhammad Tayyab",
    profile_pic="/profile.jpg",  # Place your image in frontend/public/profile.jpg
    about="A Data Science student at PUCIT with a strong foundation in programming, backend development, and AI-driven solutions. Skilled in problem-solving, algorithms, and collaboration — aiming to grow and contribute to impactful tech projects.",
    summary="Backend-focused developer with experience in Django, Python, Langchain, and AI/ML · Skilled in REST APIs, Databases, OOP, Git, and DSA · Passionate about solving real-world problems through code",
    education="Pursuing Bachelors in Data Science – PUCIT Lahore",
    contact_email="tyb3122@gmail.com",
    linkedin="https://www.linkedin.com/in/muhammad-tayyab-42792a262/",
)
print("Dummy About data inserted.")
