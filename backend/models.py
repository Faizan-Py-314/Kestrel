from sqlalchemy import String, Integer, JSON, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base

class User(Base):
    __tablename__ = 'users'

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    username: Mapped[str] = mapped_column(String, unique=True, nullable=False)
    email: Mapped[str] = mapped_column(String, unique=True, nullable=False)
    hash_password: Mapped[str] = mapped_column(String, unique=True, nullable=False)

    monitors: Mapped[list[Monitor]] = relationship(back_populates='owner', cascade='all, delete-orphan')

class Monitor(Base):
    __tablename__ = 'monitors'

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    monitor_name: Mapped[str] = mapped_column(String, nullable=False, unique=True)
    end_point: Mapped[str] = mapped_column(String, nullable=False, unique=True)
    status: Mapped[str] = mapped_column(String, nullable=False, default="Down")

    user_id: Mapped[int] = mapped_column(ForeignKey('users.id', ondelete="CASCADE"), nullable=False, index=True)

    owner: Mapped[User] = relationship(back_populates='monitors')

