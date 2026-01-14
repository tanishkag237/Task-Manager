from sqlmodel import SQLModel, create_engine, Session

# SQLite database for simplicity (can switch to PostgreSQL/MySQL)
DATABASE_URL = "sqlite:///./taskmanager.db"

engine = create_engine(DATABASE_URL, echo=True, connect_args={"check_same_thread": False})

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session
