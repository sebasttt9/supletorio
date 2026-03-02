import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuariosService {
  constructor(private prisma: PrismaService) { }

  private sanitizeUser<T extends { password: string }>(user: T) {
    const { password: _password, ...safeUser } = user;
    return safeUser;
  }

  async create(createUsuarioDto: CreateUsuarioDto) {
    try {
      const hashedPassword = await bcrypt.hash(createUsuarioDto.password, 10);
      const created = await this.prisma.usuario.create({
        data: {
          ...createUsuarioDto,
          password: hashedPassword,
        },
        include: {
          doctor: true,
        },
      });

      return this.sanitizeUser(created);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          const targetField = error.meta?.target as string[];
          throw new BadRequestException(
            `Ya existe un usuario con este ${targetField?.[0] || 'campo'}: ${createUsuarioDto[targetField?.[0]] || 'valor'}`,
          );
        }
      }
      throw error;
    }
  }

  async findAll() {
    const users = await this.prisma.usuario.findMany({
      include: {
        doctor: true,
      },
    });

    return users.map((user) => this.sanitizeUser(user));
  }

  async findOne(id: number) {
    const user = await this.prisma.usuario.findUnique({
      where: { id },
      include: {
        doctor: true,
      },
    });

    return user ? this.sanitizeUser(user) : null;
  }

  findByUsername(username: string) {
    return this.prisma.usuario.findUnique({
      where: { username },
      include: {
        doctor: true,
      },
    });
  }

  async update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    const data = { ...updateUsuarioDto };

    if (updateUsuarioDto.password) {
      data.password = await bcrypt.hash(updateUsuarioDto.password, 10);
    }

    const updated = await this.prisma.usuario.update({
      where: { id },
      data,
    });

    return this.sanitizeUser(updated);
  }

  remove(id: number) {
    return this.prisma.usuario.delete({
      where: { id },
    });
  }
}
