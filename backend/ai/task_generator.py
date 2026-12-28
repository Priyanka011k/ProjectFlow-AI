
def generate_tasks(project_description: str):
    """
    Project-aware task generator.

    Generates different task lists based on keywords
    in the project description. No paid API required.
    """

    description = project_description.lower()

    tasks = [
        {
            "name": "Set up project structure",
            "description": (
                "Create the project folders, configure dependencies, "
                "initialize Git, and prepare the development environment."
            ),
            "priority": "High",
        },
        {
            "name": "Design database schema",
            "description": (
                "Identify entities, define database tables, fields, "
                "relationships, constraints, and indexes."
            ),
            "priority": "High",
        },
    ]

    # E-commerce project tasks
    if any(word in description for word in [
        "e-commerce", "ecommerce", "shopping", "online store"
    ]):
        tasks.extend([
            {
                "name": "Implement user authentication",
                "description": "Build user registration, login, password validation, and secure authentication.",
                "priority": "High",
            },
            {
                "name": "Develop product management",
                "description": "Create APIs and interfaces to add, update, delete, and display products.",
                "priority": "High",
            },
            {
                "name": "Build shopping cart",
                "description": "Allow users to add products, update quantities, remove items, and calculate totals.",
                "priority": "High",
            },
            {
                "name": "Implement checkout and payments",
                "description": "Develop the checkout workflow, order creation, and payment gateway integration.",
                "priority": "High",
            },
            {
                "name": "Build order management",
                "description": "Create order history, order details, and order status tracking.",
                "priority": "Medium",
            },
        ])

    # Project management application tasks
    if any(word in description for word in [
        "project management", "projectflow", "task manager",
        "project management application"
    ]):
        tasks.extend([
            {
                "name": "Implement project management",
                "description": "Build functionality to create, edit, delete, and track projects.",
                "priority": "High",
            },
            {
                "name": "Develop task management",
                "description": "Allow users to create, update, delete, assign, and organize tasks by status and priority.",
                "priority": "High",
            },
            {
                "name": "Build project analytics dashboard",
                "description": "Display project statistics, task completion rates, progress indicators, and project summaries.",
                "priority": "Medium",
            },
            {
                "name": "Implement AI task generation",
                "description": "Generate relevant development tasks from project descriptions and assign suitable priorities.",
                "priority": "High",
            },
            {
                "name": "Develop team management",
                "description": "Create team member management and task assignment functionality.",
                "priority": "Medium",
            },
        ])

    # AI-powered application tasks
    if any(word in description for word in [
        "artificial intelligence", "ai-powered", "ai based",
        "machine learning", "ai application"
    ]):
        tasks.extend([
            {
                "name": "Develop AI integration",
                "description": "Integrate an AI model or service to process user input and generate useful responses.",
                "priority": "High",
            },
            {
                "name": "Implement AI response handling",
                "description": "Validate AI inputs, process generated responses, and handle API errors.",
                "priority": "Medium",
            },
        ])

    # General application tasks
    if len(tasks) == 2:
        tasks.extend([
            {
                "name": "Implement core application features",
                "description": f"Develop the main functionality based on the requirements: {project_description}",
                "priority": "High",
            },
            {
                "name": "Build frontend interface",
                "description": "Create responsive pages, reusable components, and user-friendly navigation.",
                "priority": "Medium",
            },
        ])

    tasks.extend([
        {
            "name": "Integrate frontend and backend",
            "description": "Connect frontend components with backend REST APIs and verify data communication.",
            "priority": "High",
        },
        {
            "name": "Test and fix application issues",
            "description": "Perform functional testing, API testing, validation checks, and bug fixing.",
            "priority": "Medium",
        },
        {
            "name": "Deploy application",
            "description": "Configure production environment variables, deploy frontend and backend, and verify the live application.",
            "priority": "Medium",
        },
    ])

    return {"tasks": tasks}
