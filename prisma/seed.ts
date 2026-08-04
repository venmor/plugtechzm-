import { PrismaClient } from "@prisma/client";
import { branches, categories, conditions, products, roles } from "@plugtechzm/shared";

const prisma = new PrismaClient();

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { id: category.id },
      update: { label: category.label, parentId: category.parentId },
      create: { id: category.id, label: category.label, parentId: category.parentId },
    });
  }

  for (const condition of conditions) {
    await prisma.condition.upsert({
      where: { id: condition.id },
      update: {
        label: condition.label,
        badgeColor: condition.color,
        warrantyPeriod: condition.warranty,
        returnPolicy: condition.returnPolicy,
        inspectionNotes: condition.inspectionNotes,
        qualityScore: condition.qualityScore,
        customerMessage: condition.customerMessage,
      },
      create: {
        id: condition.id,
        label: condition.label,
        badgeColor: condition.color,
        warrantyPeriod: condition.warranty,
        returnPolicy: condition.returnPolicy,
        inspectionNotes: condition.inspectionNotes,
        qualityScore: condition.qualityScore,
        customerMessage: condition.customerMessage,
      },
    });
  }

  for (const branch of branches) {
    await prisma.branch.upsert({
      where: { id: branch.id },
      update: branch,
      create: branch,
    });
  }

  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.role },
      update: {},
      create: { name: role.role },
    });

    for (const permission of role.permissions) {
      await prisma.permission.upsert({
        where: { code: permission },
        update: {},
        create: { code: permission, description: permission.replaceAll("_", " ") },
      });
    }
  }

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: {
        name: product.name,
        price: product.price,
        oldPrice: product.oldPrice,
        costPrice: product.costPrice,
        availability: product.availability,
        imageUrl: product.image,
        tags: product.tags,
        specs: product.specs,
        features: product.features,
        included: product.included,
        laybyAvailable: product.layby.available,
        laybyDepositRate: product.layby.depositRate,
        laybyMonths: product.layby.months,
        published: true,
      },
      create: {
        id: product.id,
        name: product.name,
        brand: product.brand,
        model: product.model,
        categoryId: product.categoryId,
        conditionId: product.conditionId,
        sku: product.sku,
        barcode: product.barcode,
        supplier: product.supplier,
        price: product.price,
        oldPrice: product.oldPrice,
        costPrice: product.costPrice,
        releaseYear: product.releaseYear,
        availability: product.availability,
        warranty: product.warranty,
        imageUrl: product.image,
        tags: product.tags,
        specs: product.specs,
        features: product.features,
        included: product.included,
        laybyAvailable: product.layby.available,
        laybyDepositRate: product.layby.depositRate,
        laybyMonths: product.layby.months,
        published: true,
      },
    });

    for (const branch of branches) {
      await prisma.inventoryItem.upsert({
        where: {
          productId_branchId_serialNumber_imei: {
            productId: product.id,
            branchId: branch.id,
            serialNumber: "",
            imei: "",
          },
        },
        update: { quantity: product.stock[branch.id] ?? 0 },
        create: {
          productId: product.id,
          branchId: branch.id,
          serialNumber: "",
          imei: "",
          quantity: product.stock[branch.id] ?? 0,
        },
      });
    }
  }
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
