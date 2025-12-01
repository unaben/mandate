'use client';

import Link from 'next/link';
import { useGetMandateQuery } from '../../lib/features/api/apiSlice';
import styles from './payments.module.css';

export default function PaymentsPage() {
  const { data: mandate, isLoading, isError } = useGetMandateQuery();

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching mandate status.</div>;

  const isMandateActive = mandate?.status === 'active';

  return (
    <div className={styles.container}>
      <h1>Payments</h1>
      <nav>
        {isMandateActive ? (
          <Link href="/payments/setup-a-mandate/review-details" className={styles.link}>
            Manage a Direct Debit
          </Link>
        ) : (
          <Link href="/payments/setup-a-mandate" className={styles.link}>
            Setup a Direct Debit
          </Link>
        )}
      </nav>
    </div>
  );
}