import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import csv from 'csv-parser';

const prisma = new PrismaClient();

async function main() {
  const rows: any[] = [];

  fs.createReadStream('./data/All_IIT_NIT_IIIT_Fee_Restructured.csv')
    .pipe(csv())
    .on('data', (row) => rows.push(row))
    .on('end', async () => {
      console.log(`Found ${rows.length} rows`);

      await prisma.collegeFeeV2.deleteMany();

      await prisma.collegeFeeV2.createMany({
        data: rows.map((row) => ({
          college: row['College']?.trim(),
          category: row['Category']?.trim(),

          tuitionFee: Number(row['Tution Fee']) || 0,

          semesterFee:
            Number(row['Semester Fee ( Non-Refundable )']) || 0,

          nonRefundableOneTimePayment:
            Number(row['Non-refundable one time payment']) || 0,

          hostelMessFee:
            Number(row['Hostel  & Mess Fee']) || 0,

          refundableDeposit:
            Number(
              row[
                'Refundable Deposit (one time payment at the time of Admission )'
              ]
            ) || 0,

          totalAmount:
            Number(row['Total Amount']) || 0,
        })),
        skipDuplicates: true,
      });

      console.log('College fee data imported successfully');

      await prisma.$disconnect();
    });
}

main().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
  process.exit(1);
});