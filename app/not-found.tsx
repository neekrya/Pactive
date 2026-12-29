import Link from 'next/link';
import { Arrow, PageHead } from '@/components/ui';

export default function NotFound() {
  return (
    <PageHead title={['This page', 'dropped out.']}>
      <p className="lede soft">It happens to most of us around Day 7.</p>
      <Link className="btn" href="/">Start Again <Arrow /></Link>
    </PageHead>
  );
}
