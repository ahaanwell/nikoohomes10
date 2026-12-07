/* eslint-disable react/no-unescaped-entities */

import { IntLink } from "./SeoLinks";

export default function BankApprovalsSection() {
  return (
    <section
      id="bank-approvals"
      aria-labelledby="bank-approvals-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="bank-approvals-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Bank Approvals & Home Loan Assistance
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />

<div className="space-y-6 text-gray-800">
  <img width={1000} height={664}
              className="w-full lg:w-1/2 m-auto mb-6"
              src="/images/home-loan.webp"
              alt="Bank Approvals & Home Loan Assistance"
              title="Bank Approvals & Home Loan Assistance"
              loading="lazy"
            />
  <section className="space-y-4">
    <p className="text-base leading-relaxed">
      <IntLink href="/home-loan-down-payment-and-emi-calculation" className="font-semibold">Home loan</IntLink> availability for <strong>Nikoo Homes 10, Thanisandra</strong> depends on the project's approval status, the lender's internal assessment and the buyer's financial eligibility. Banks and housing finance companies generally conduct independent legal and technical evaluations before considering a residential project for home loan financing.
    </p>

    <p className="text-base leading-relaxed">
      Since the project's RERA status is currently stated as applied, buyers should confirm whether the required registration and other approvals have been completed before proceeding with a loan application.
    </p>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Home Loan Assistance for Buyers</h3>

    <p className="text-base leading-relaxed">
      Eligible buyers can explore housing finance options from banks and financial institutions based on their income, credit profile and repayment capacity.
    </p>

    <ul className="list-disc space-y-2 pl-6">
      <li><strong>Loan Eligibility –</strong> The loan amount depends on income, existing financial commitments, credit history and lender policies.</li>
      <li><strong>Project Evaluation –</strong> The bank may review the project's approvals, legal records and construction details before processing the loan.</li>
      <li><strong>Loan Documentation –</strong> Applicants generally need identity proof, address proof, income documents and relevant property papers.</li>
      <li><strong>Payment Planning –</strong> Buyers should understand the loan disbursement schedule and coordinate it with the developer's payment demands.</li>
      <li><strong>Interest Rate Comparison –</strong> Comparing interest rates, processing fees, loan tenure and repayment conditions can help buyers select a suitable lender.</li>
    </ul>
  </section>

  <section className="space-y-4">
    <h3 className="text-xl font-bold">Important Home Loan Information</h3>

    <p className="text-base leading-relaxed">
      Buyers should confirm the following before applying:
    </p>

    <ul className="list-disc space-y-2 pl-6">
      <li>Whether the selected bank has completed its project-level assessment.</li>
      <li>Whether the project is eligible for loan processing under the bank's current policy.</li>
      <li>The applicable interest rate, processing charges and loan tenure.</li>
      <li>The required margin contribution and disbursement conditions.</li>
      <li>Whether the loan is disbursed according to construction progress or another agreed schedule.</li>
    </ul>

    <p className="text-base leading-relaxed">
      <strong>Note:</strong> No specific bank approval or preferred lending partner has been confirmed for Nikoo Homes 10. Home loan assistance and approval remain subject to the lender's project assessment and the individual applicant's eligibility.
    </p>
  </section>
</div>

      </div>
    </section>
  );
}