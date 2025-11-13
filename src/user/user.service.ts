import { Injectable } from '@nestjs/common';
import { User } from './entities/user.entity';
import { DeepPartial, EntityManager } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
// ResponseUserDto is likely not needed here, so it's omitted for clarity
// import { ResponseUserDto } from './dto/response-user.dto';

@Injectable()
export class UserService {
  constructor(private readonly manager: EntityManager) {}

  /**
   * Creates a new user and saves it to the database.
   * @param createUserDto The DTO containing user creation data.
   */
  create(createUserDto: CreateUserDto): Promise<User> {
    const user = this.manager.create(User, createUserDto);
    return this.manager.save(user);
  }

  /**
   * Finds all users in the database.
   */
  async findAll(): Promise<User[]> {
    return await this.manager.find(User);
  }

  /**
   * Finds a single user by ID.
   * @param id The ID of the user to find.
   */
  async findOne(id: string): Promise<User | null> {
    return await this.manager.findOne(User, { where: { id } });
  }

  /**
   * Updates a user by ID and returns the updated user object.
   * @param id The ID of the user to update.
   * @param updateUserDto The DTO containing update data.
   */
  async update(id: string, updateUserDto: UpdateUserDto): Promise<User | null> {
    // 1. Update the record
    await this.manager.update(User, id, updateUserDto as DeepPartial<User>);
    // 2. Fetch and return the updated record
    return this.manager.findOne(User, { where: { id } });
  }

  /**
   * Removes a user by ID.
   * @param id The ID of the user to remove.
   */
  async remove(id: string): Promise<void> {
    await this.manager.delete(User, id);
  }
}