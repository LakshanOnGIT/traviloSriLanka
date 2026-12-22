'use client';
import { useState } from 'react';
import EnquiryForm from '@/components/site/EnquiryForm';

/** The quote form with this tour already picked. The interest is sent to our team, so it stays English. */
export default function TourEnquiry({ interest }: { interest: string }) {
  const [interests, setInterests] = useState([interest]);
  return (
    <EnquiryForm
      interests={interests}
      onRemoveInterest={(item) => setInterests((prev) => prev.filter((i) => i !== item))}
      onSent={() => setInterests([interest])}
    />
  );
}
