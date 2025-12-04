/**
 * Domain Entity: User
 * Represents an authenticated user
 */
export class User {
  public readonly id: string;
  public readonly email: string;
  public readonly name: string;
  public readonly role: string;

  constructor(id: string, email: string, name: string, role: string) {
    this.id = id;
    this.email = email;
    this.name = name;
    this.role = role;
  }

  isAdmin(): boolean {
    return this.role === 'admin';
  }
}
