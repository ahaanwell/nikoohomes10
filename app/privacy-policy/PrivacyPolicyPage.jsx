import PageHero from "@/components/PageHero";
import { IntLink } from "@/components/SeoLinks";

function PrivacyPolicyPage() {
  return (
    <main className="w-full bg-white px-4 md:px-0">
      <PageHero title="Privacy Policy" />
      <article className="max-w-5xl mx-auto px-4 py-10 md:px-0 text-gray-800 leading-relaxed">
        <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-900">
          Nikoo Homes 10 Privacy Policy
        </h1>
        <div className="mt-8 space-y-8">
          <p>
            This privacy policy explains how this independent informational
            website handles personal information when you browse content about
            Nikoo Homes 10 at Bhartiya City, Thanisandra, or contact the team
            through an enquiry form. It describes the information requested, why it is
            used, when it may be shared and the choices available to you. The
            website is independent and is not the official developer website.
          </p>

          <section aria-labelledby="information-collected-heading" className="space-y-3">
            <h2 id="information-collected-heading" className="text-xl font-bold text-gray-900">
              Information you may provide
            </h2>
            <p>
              Depending on the form you use, you may be asked for your name,
              mobile number, country calling code and email address. If you
              contact the team directly, the message and any details you choose
              to include may also be received. Please do not send payment card
              details, passwords, government identification numbers or other
              sensitive personal information through a website enquiry form.
            </p>
            <p>
              You can browse the public pages without submitting contact
              details. The site does not provide a user account or process
              apartment purchase payments through its enquiry forms.
            </p>
          </section>

          <section aria-labelledby="how-information-used-heading" className="space-y-3">
            <h2 id="how-information-used-heading" className="text-xl font-bold text-gray-900">
              How enquiry information is used
            </h2>
            <p>
              Information submitted through an enquiry, brochure request or
              site-visit form is used to respond to your request. This may
              include sharing Nikoo Homes 10 project information, answering
              questions about indicative prices, apartment configurations,
              floor plans or amenities, arranging a requested visit, and
              following up about the enquiry by phone, email or messaging
              service.
            </p>
            <p>
              Contact details are not needed to read the general project
              information on the website. If you no longer want follow-up
              communications, ask the team to stop using your details for
              further promotional contact.
            </p>
          </section>

          <section aria-labelledby="service-providers-heading" className="space-y-3">
            <h2 id="service-providers-heading" className="text-xl font-bold text-gray-900">
              Enquiry processing and email delivery
            </h2>
            <p>
              When you submit a form, the details you enter are sent to this
              website&apos;s server and delivered by email to the website
              operator using its configured SMTP email provider. The operator
              may use the details to respond to your request and, where needed,
              share them with the relevant authorized sales contact. The email
              and hosting providers may process information to deliver and
              secure the service under their own privacy and security
              practices.
            </p>
            <p>
              Information may also be disclosed where reasonably necessary to
              respond to your request, protect the website or its users, comply
              with applicable law, or address a valid legal request. The
              website does not use enquiry forms to collect information for
              unrelated purposes.
            </p>
          </section>

          <section aria-labelledby="external-services-heading" className="space-y-3">
            <h2 id="external-services-heading" className="text-xl font-bold text-gray-900">
              WhatsApp, phone and external websites
            </h2>
            <p>
              If you choose a WhatsApp, telephone or external website link, you
              will be using a service operated by another organization. Any
              information you provide through that service is handled under
              its own terms and privacy policy. This website does not control
              the privacy practices of external services or linked websites.
            </p>
          </section>

          <section aria-labelledby="technical-information-heading" className="space-y-3">
            <h2 id="technical-information-heading" className="text-xl font-bold text-gray-900">
              Cookies and technical information
            </h2>
            <p>
              The enquiry forms do not ask for personal information beyond the
              fields described above. When a page is delivered, hosting,
              browser or security services may process technical information
              such as network or device data to provide and protect the
              website. External services may use their own cookies or similar
              technologies. You can manage cookies through your browser
              settings, although some third-party features may then work
              differently.
            </p>
          </section>

          <section aria-labelledby="retention-security-heading" className="space-y-3">
            <h2 id="retention-security-heading" className="text-xl font-bold text-gray-900">
              Data retention and security
            </h2>
            <p>
              Enquiry details may be retained for as long as needed to respond
              to the request, manage follow-up, maintain relevant records and
              meet applicable legal requirements.               Email and hosting providers may retain related technical records
              under their own retention practices.
            </p>
            <p>
              Reasonable safeguards are used to protect information handled
              through the website. However, no website, transmission method or
              storage system can be guaranteed completely secure. Please share
              only the details needed for your enquiry.
            </p>
          </section>

          <section aria-labelledby="privacy-choices-heading" className="space-y-3">
            <h2 id="privacy-choices-heading" className="text-xl font-bold text-gray-900">
              Your privacy choices
            </h2>
            <p>
              Subject to applicable law and record-keeping requirements, you
              may ask to access or correct information you submitted, request
              deletion, or withdraw permission for further promotional
              contact. To make a request, use the{" "}
              <IntLink href="/contact">contact page</IntLink> and identify the
              phone number or email address used in your enquiry. The team may
              need to confirm your identity before acting on a request.
            </p>
          </section>

          <section aria-labelledby="children-heading" className="space-y-3">
            <h2 id="children-heading" className="text-xl font-bold text-gray-900">
              Children and minors
            </h2>
            <p>
              The website is intended for adults researching residential
              property. It is not designed for children, and the website team
              does not knowingly request personal information from anyone
              under 18. If you believe a minor has submitted information,
              contact the team so the matter can be reviewed.
            </p>
          </section>

          <section aria-labelledby="policy-updates-heading" className="space-y-3">
            <h2 id="policy-updates-heading" className="text-xl font-bold text-gray-900">
              Updates to this privacy policy
            </h2>
            <p>
              This notice may be updated when website features, enquiry
              handling or legal requirements change. The latest version will
              be published on this page. Please review it periodically if you
              continue to use the website or submit an enquiry.
            </p>
          </section>

          <p>
            For project information, use the{" "}
            <IntLink href="/disclaimer">project disclaimer</IntLink>. For
            privacy questions or requests about enquiry information, please
            contact the team through the{" "}
            <IntLink href="/contact">Nikoo Homes 10 contact page</IntLink>.
          </p>
        </div>
      </article>
    </main>
  );
}

export default PrivacyPolicyPage;
