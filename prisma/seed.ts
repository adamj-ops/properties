import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Clean up existing data (optional - comment out if you want to preserve data)
  // await prisma.payment.deleteMany()
  // await prisma.workOrder.deleteMany()
  // await prisma.leaseResident.deleteMany()
  // await prisma.lease.deleteMany()
  // await prisma.resident.deleteMany()
  // await prisma.unit.deleteMany()
  // await prisma.property.deleteMany()
  // await prisma.userOrganization.deleteMany()
  // await prisma.invitation.deleteMany()
  // await prisma.user.deleteMany()
  // await prisma.organization.deleteMany()

  // Create test organization
  console.log('Creating organization...')
  const org = await prisma.organization.upsert({
    where: { slug: 'demo-pm-company' },
    update: {},
    create: {
      name: 'Demo Property Management',
      slug: 'demo-pm-company',
    },
  })
  console.log(`✓ Organization created: ${org.name}`)

  // Create admin user
  console.log('Creating users...')
  const hashedPassword = await bcrypt.hash('password123', 10)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@demo.com' },
    update: {},
    create: {
      email: 'admin@demo.com',
      name: 'Admin User',
      password: hashedPassword,
      emailVerified: true,
      role: 'SUPER_ADMIN',
      organizationId: org.id,
    },
  })
  console.log(`✓ Admin user created: ${adminUser.email}`)

  // Create property manager user
  const pmUser = await prisma.user.upsert({
    where: { email: 'pm@demo.com' },
    update: {},
    create: {
      email: 'pm@demo.com',
      name: 'Property Manager',
      password: hashedPassword,
      emailVerified: true,
      role: 'ORG_USER',
      organizationId: org.id,
    },
  })
  console.log(`✓ Property Manager user created: ${pmUser.email}`)

  // Create user-organization relationships
  await prisma.userOrganization.upsert({
    where: {
      userId_organizationId: {
        userId: adminUser.id,
        organizationId: org.id,
      },
    },
    update: {},
    create: {
      userId: adminUser.id,
      organizationId: org.id,
      role: 'OWNER',
    },
  })

  await prisma.userOrganization.upsert({
    where: {
      userId_organizationId: {
        userId: pmUser.id,
        organizationId: org.id,
      },
    },
    update: {},
    create: {
      userId: pmUser.id,
      organizationId: org.id,
      role: 'PROPERTY_MANAGER',
    },
  })
  console.log('✓ User-organization relationships created')

  // Create properties
  console.log('Creating properties...')
  const property1 = await prisma.property.upsert({
    where: { id: 'sample-property-1' },
    update: {},
    create: {
      id: 'sample-property-1',
      organizationId: org.id,
      name: 'Sunset Apartments',
      description: 'Beautiful 24-unit apartment complex with modern amenities',
      type: 'Rent',
      category: 'Apartment',
      status: 'Active',
      address: '123 Sunset Boulevard',
      city: 'Los Angeles',
      state: 'CA',
      zip: '90001',
      country: 'US',
      price: 2500,
      bedrooms: 2,
      bathrooms: 2,
      sizeSqft: 1200,
      yearBuilt: 2018,
      amenities: ['Pool', 'Gym', 'Parking', 'Laundry'],
      images: ['/placeholder-property.jpg'],
    },
  })
  console.log(`✓ Property created: ${property1.name}`)

  const property2 = await prisma.property.upsert({
    where: { id: 'sample-property-2' },
    update: {},
    create: {
      id: 'sample-property-2',
      organizationId: org.id,
      name: 'Downtown Lofts',
      description: '12 modern loft-style units in the heart of downtown',
      type: 'Rent',
      category: 'Apartment',
      status: 'Active',
      address: '456 Main Street',
      city: 'San Francisco',
      state: 'CA',
      zip: '94102',
      country: 'US',
      price: 3500,
      bedrooms: 1,
      bathrooms: 1,
      sizeSqft: 900,
      yearBuilt: 2020,
      amenities: ['Gym', 'Rooftop', 'Concierge', 'Pet-Friendly'],
      images: ['/placeholder-property.jpg'],
    },
  })
  console.log(`✓ Property created: ${property2.name}`)

  // Create units for property 1
  console.log('Creating units...')
  const units1 = await Promise.all([
    prisma.unit.upsert({
      where: { id: 'unit-1a' },
      update: {},
      create: {
        id: 'unit-1a',
        propertyId: property1.id,
        unitNumber: '101',
        status: 'OCCUPIED',
        bedrooms: 2,
        bathrooms: 2,
        sqft: 1200,
        marketRent: 2500,
      },
    }),
    prisma.unit.upsert({
      where: { id: 'unit-1b' },
      update: {},
      create: {
        id: 'unit-1b',
        propertyId: property1.id,
        unitNumber: '102',
        status: 'VACANT',
        bedrooms: 2,
        bathrooms: 2,
        sqft: 1200,
        marketRent: 2500,
      },
    }),
    prisma.unit.upsert({
      where: { id: 'unit-1c' },
      update: {},
      create: {
        id: 'unit-1c',
        propertyId: property1.id,
        unitNumber: '201',
        status: 'OCCUPIED',
        bedrooms: 2,
        bathrooms: 2,
        sqft: 1250,
        marketRent: 2600,
      },
    }),
  ])
  console.log(`✓ Created ${units1.length} units for ${property1.name}`)

  // Create units for property 2
  const units2 = await Promise.all([
    prisma.unit.upsert({
      where: { id: 'unit-2a' },
      update: {},
      create: {
        id: 'unit-2a',
        propertyId: property2.id,
        unitNumber: '301',
        status: 'OCCUPIED',
        bedrooms: 1,
        bathrooms: 1,
        sqft: 900,
        marketRent: 3500,
      },
    }),
    prisma.unit.upsert({
      where: { id: 'unit-2b' },
      update: {},
      create: {
        id: 'unit-2b',
        propertyId: property2.id,
        unitNumber: '302',
        status: 'READY',
        bedrooms: 1,
        bathrooms: 1,
        sqft: 900,
        marketRent: 3500,
      },
    }),
  ])
  console.log(`✓ Created ${units2.length} units for ${property2.name}`)

  // Create residents
  console.log('Creating residents...')
  const resident1 = await prisma.resident.upsert({
    where: { email: 'john.doe@example.com' },
    update: {},
    create: {
      organizationId: org.id,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1-555-0101',
    },
  })

  const resident2 = await prisma.resident.upsert({
    where: { email: 'jane.smith@example.com' },
    update: {},
    create: {
      organizationId: org.id,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@example.com',
      phone: '+1-555-0102',
    },
  })
  console.log(`✓ Created 2 residents`)

  // Create leases
  console.log('Creating leases...')
  const lease1 = await prisma.lease.upsert({
    where: { id: 'lease-1' },
    update: {},
    create: {
      id: 'lease-1',
      organizationId: org.id,
      unitId: units1[0].id,
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-12-31'),
      rentAmount: 2500,
      deposit: 2500,
      status: 'ACTIVE',
    },
  })

  const lease2 = await prisma.lease.upsert({
    where: { id: 'lease-2' },
    update: {},
    create: {
      id: 'lease-2',
      organizationId: org.id,
      unitId: units2[0].id,
      startDate: new Date('2024-06-01'),
      endDate: new Date('2025-05-31'),
      rentAmount: 3500,
      deposit: 3500,
      status: 'ACTIVE',
    },
  })
  console.log(`✓ Created 2 leases`)

  // Link residents to leases
  await prisma.leaseResident.upsert({
    where: {
      leaseId_residentId: {
        leaseId: lease1.id,
        residentId: resident1.id,
      },
    },
    update: {},
    create: {
      leaseId: lease1.id,
      residentId: resident1.id,
      isPrimary: true,
    },
  })

  await prisma.leaseResident.upsert({
    where: {
      leaseId_residentId: {
        leaseId: lease2.id,
        residentId: resident2.id,
      },
    },
    update: {},
    create: {
      leaseId: lease2.id,
      residentId: resident2.id,
      isPrimary: true,
    },
  })
  console.log('✓ Linked residents to leases')

  // Update units with current lease
  await prisma.unit.update({
    where: { id: units1[0].id },
    data: { currentLeaseId: lease1.id },
  })

  await prisma.unit.update({
    where: { id: units2[0].id },
    data: { currentLeaseId: lease2.id },
  })
  console.log('✓ Updated units with current leases')

  // Create work orders
  console.log('Creating work orders...')
  await prisma.workOrder.create({
    data: {
      organizationId: org.id,
      propertyId: property1.id,
      unitId: units1[0].id,
      leaseId: lease1.id,
      title: 'Leaky faucet in kitchen',
      description: 'Kitchen faucet drips continuously. Needs replacement or repair.',
      category: 'PLUMBING',
      priority: 'MEDIUM',
      status: 'OPEN',
    },
  })

  await prisma.workOrder.create({
    data: {
      organizationId: org.id,
      propertyId: property1.id,
      unitId: units1[2].id,
      title: 'AC not cooling properly',
      description: 'Air conditioning unit not cooling. Tenant reports warm air.',
      category: 'HVAC',
      priority: 'HIGH',
      status: 'ASSIGNED',
      assignedToId: pmUser.id,
      scheduledDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    },
  })
  console.log('✓ Created 2 work orders')

  // Create payments
  console.log('Creating payments...')
  await prisma.payment.create({
    data: {
      organizationId: org.id,
      leaseId: lease1.id,
      unitId: units1[0].id,
      residentId: resident1.id,
      amount: 2500,
      type: 'RENT',
      status: 'PAID',
      method: 'CREDIT_CARD',
      dueDate: new Date('2024-11-01'),
      paidDate: new Date('2024-11-01'),
      notes: 'November rent payment',
    },
  })

  await prisma.payment.create({
    data: {
      organizationId: org.id,
      leaseId: lease2.id,
      unitId: units2[0].id,
      residentId: resident2.id,
      amount: 3500,
      type: 'RENT',
      status: 'PENDING',
      method: 'ACH',
      dueDate: new Date('2024-12-01'),
      notes: 'December rent payment',
    },
  })
  console.log('✓ Created 2 payments')

  console.log('✅ Seed completed successfully!')
  console.log('\nTest Credentials:')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('Admin:')
  console.log('  Email: admin@demo.com')
  console.log('  Password: password123')
  console.log('')
  console.log('Property Manager:')
  console.log('  Email: pm@demo.com')
  console.log('  Password: password123')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

