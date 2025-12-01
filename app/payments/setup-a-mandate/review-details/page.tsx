"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import {
  useCancelMandateMutation,
  useCreateMandateMutation,
  useGetMandateQuery,
} from "@/lib/features/api/apiSlice";
import { RootState } from "@/lib/store";
import styles from "./review.module.css";
import { clearMandateDetails } from "@/lib/features/mandate/mandateSlice";

export default function ReviewDetailsPage() {
  const { details } = useSelector((state: RootState) => state.mandate);
  const { data: mandate, isLoading } = useGetMandateQuery();
  const [createMandate, { isLoading: isCreating }] = useCreateMandateMutation();
  const [cancelMandate, { isLoading: isCancelling }] =
    useCancelMandateMutation();
  const router = useRouter();
  const dispatch = useDispatch();

  const handleCreateMandate = async () => {
    if (details) {
      try {
        await createMandate(details).unwrap();
        alert("Mandate created successfully!");
      } catch (error) {
        alert("Failed to create mandate.");
      }
    }
  };

  const handleCancelMandate = async () => {
    if (mandate?.mandateId) {
      try {
        await cancelMandate(mandate.mandateId).unwrap();
        dispatch(clearMandateDetails());
        alert("Mandate cancelled successfully!");
        router.push("/payments");
      } catch (error) {
        alert("Failed to cancel mandate.");
      }
    }
  };

  const isMandateActive = mandate?.status === "active";

  if (isLoading) return <div>Loading...</div>;
  if (!details && !isMandateActive) {
    return (
      <div className={styles.container}>
        <p>No details to review. Please set up a new mandate.</p>
        <Link href="/payments" className={styles.link}>
          Go back to payments
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1>Review Direct Debit Details</h1>
      {details && (
        <div className={styles.details}>
          <p>
            <strong>Customer Name:</strong> {details.customerName}
          </p>
          <p>
            <strong>Account Number:</strong> {details.accountNumber}
          </p>
          <p>
            <strong>Sort Code:</strong> {details.sortCode}
          </p>
          <p>
            <strong>Amount:</strong> ${details.amount}
          </p>
        </div>
      )}
      {isMandateActive && (
        <p className={styles.status}>Mandate Status: **Active**</p>
      )}

      <div className={styles.actions}>
        {isMandateActive ? (
          <button
            onClick={handleCancelMandate}
            disabled={isCancelling}
            className={`${styles.button} ${styles.cancelButton}`}
          >
            {isCancelling ? "Cancelling..." : "Cancel a Mandate"}
          </button>
        ) : (
          <button
            onClick={handleCreateMandate}
            disabled={isCreating}
            className={`${styles.button} ${styles.submitButton}`}
          >
            {isCreating ? "Submitting..." : "Submit Mandate"}
          </button>
        )}
      </div>

      <div className={styles.backLink}>
        <Link href="/payments">Go back to payments</Link>
      </div>
    </div>
  );
}
