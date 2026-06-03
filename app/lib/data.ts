import postgres from 'postgres';
 
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
export async function getPayments() {
  const payments = await sql`
    SELECT p.downpaymentamount, p.payment_date, p.whomustpay, p.referenceapto, p.paid,
           a.name AS apartment_name, u.username AS user_name    
    FROM payments p
    JOIN apartments a ON p.referenceapto = a.id
    JOIN users u ON p.whomustpay = u.id
  `;
  return payments;
}   