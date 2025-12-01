"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setMandateDetails } from "../../../lib/features/mandate/mandateSlice";
import styles from "./setup.module.css";

export default function SetupMandatePage() {
  const [formData, setFormData] = useState({
    customerName: "",
    accountNumber: "",
    sortCode: "",
    amount: 0,
  });
  const router = useRouter();
  const dispatch = useDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setMandateDetails(formData));
    router.push("/payments/setup-a-mandate/review-details");
  };

  return (
    <div className={styles.container}>
      <h1>Setup a Direct Debit</h1>
      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="customerName">Customer Name</label>
          <input
            type="text"
            id="customerName"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="accountNumber">Account Number</label>
          <input
            type="text"
            id="accountNumber"
            name="accountNumber"
            value={formData.accountNumber}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="sortCode">Sort Code</label>
          <input
            type="text"
            id="sortCode"
            name="sortCode"
            value={formData.sortCode}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className={styles.button}>
          Continue
        </button>
      </form>
    </div>
  );
}
