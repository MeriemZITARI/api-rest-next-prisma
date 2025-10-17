import {PrismaClient} from '@prisma/client' 
import { NextResponse } from 'next/server';
const prisma = new PrismaClient()
export async function GET(request: Request) {
    try {
        const employees = await prisma.employees.findMany();
        return NextResponse.json(employees, { status: 200 });

    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch employees' }, { status: 500 });
    }
  
 
    }  
export async function POST(request: Request) {
    try {
        // Assurez-vous que le corps de la requête est au format JSON
        const {firstName, lastName, position, email  } = await request.json();
        if (!email || typeof email !== 'string') {
            return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
        }
        // Crée un nouvel employé dans la base de données
        const newEmployee = await prisma.employees.create({
            data: { firstName, lastName, position, email },
        });
        return NextResponse.json(newEmployee, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create employee' }, { status: 500 });
    }

}

export async function PATCH(request: Request) {
    try {
        // Assurez-vous que le corps de la requête est au format JSON
        const { id, ...data } = await request.json();
        if (!id || typeof id !== 'number') {
            return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
        }
        const updatedEmployee = await prisma.employees.update({
            where: { id },
            data,
        });
        return NextResponse.json(updatedEmployee, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update employee' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const { id } = await request.json();
        if (!id || typeof id !== 'number') {
            return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
        }
        await prisma.employees.delete({
            where: { id },
        });
        return NextResponse.json({ message: 'Employee deleted' }, { status: 200 });
    }catch (error) {
        return NextResponse.json({ error: 'Failed to delete employee' }, { status: 500 });
    }
}