from getpass import getpass

from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def main() -> None:
    password = getpass("Enter admin password to hash: ")
    confirm = getpass("Confirm admin password: ")

    if password != confirm:
        raise SystemExit("Passwords do not match.")

    if not password:
        raise SystemExit("Password cannot be empty.")

    print(pwd_context.hash(password))


if __name__ == "__main__":
    main()
