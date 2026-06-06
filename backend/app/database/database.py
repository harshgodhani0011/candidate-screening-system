from sqlalchemy import create_engine, inspect
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = "sqlite:///./interviews.db"


def get_engine():
    return create_engine(
        DATABASE_URL,
        connect_args={"check_same_thread": False}
    )


engine = get_engine()

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()


def ensure_schema(engine_instance):
    with engine_instance.begin() as connection:
        inspector = inspect(connection)

        if not inspector.has_table("interview_answers"):
            return

        existing_columns = {column["name"] for column in inspector.get_columns("interview_answers")}

        if "score" not in existing_columns:
            connection.exec_driver_sql("ALTER TABLE interview_answers ADD COLUMN score INTEGER")

        if "feedback" not in existing_columns:
            connection.exec_driver_sql("ALTER TABLE interview_answers ADD COLUMN feedback TEXT")
