export default function Privacy() {
  return (
    <main className="rounded border border-cardBorder bg-cardBackground p-4 text-white">
      <h1 className="mb-4 text-xl font-bold">Privacy Policy</h1>
      <section className="flex flex-col space-y-4">
        <div>
          <h2 className="font-bold">Introduction</h2>
          <p>
            Welcome to Splash Greco. This Privacy Policy explains how we
            collect, use, and protect your personal information when you use our
            website, an archive of Ancient Greek texts with their respective
            translations.
          </p>
        </div>
        <div>
          <h2 className="font-bold">Information We Collect</h2>
          <p>
            We collect personal data through Firebase Authentication, which
            supports login via email and Google. This data includes your email
            address and an encrypted password. Additionally, we collect usage
            data through Google Analytics.
          </p>
        </div>
        <div>
          <h2 className="font-bold">How We Collect Information</h2>
          <p>
            User information is collected during registration and login. We also
            use Google Analytics to gather insights about how visitors use our
            site.
          </p>
        </div>
        <div>
          <h2 className="font-bold">Third-Party Services</h2>
          <p>
            We use Google Analytics, which may collect data to provide
            personalized ads and website analytics. We also use Monetag to show
            advertisements based on your interests. You can opt-out of
            interest-based advertising by Monetag by visiting their dedicated page
            at <a href="https://monetag.com/opt-out/" target="_blank" className="underline">https://monetag.com/opt-out/</a>.
          </p>
        </div>
        <div>
          <h2 className="font-bold">Purpose of Data Processing</h2>
          <p>
            The data collected is used for personalized advertising and website
            analytics to improve user experience.
          </p>
        </div>
        <div>
          <h2 className="font-bold">Legal Basis for Processing</h2>
          <p>
            We do not rely on user consent for data processing. Data processing
            is based on legitimate interests related to providing and improving
            our services.
          </p>
        </div>
        <div>
          <h2 className="font-bold">Data Sharing</h2>
          <p>
            We do not share personal user information with any third parties.
          </p>
        </div>
        <div>
          <h2 className="font-bold">Cookies</h2>
          <p>
            While we do not use cookies directly, Google Analytics may
            set cookies to enable personalized ads and analytics. You can manage
            cookie preferences through your browser settings.
          </p>
        </div>
        <div>
          <h2 className="font-bold">Data Retention</h2>
          <p>
            We retain personal data for as long as the user account exists. Once
            an account is deleted by the user, the data is removed.
          </p>
        </div>
        <div>
          <h2 className="font-bold">User Rights</h2>
          <p>
            Users can register, log in, and delete their accounts. Currently,
            users cannot modify their data or request data portability.
          </p>
        </div>
        <div>
          <h2 className="font-bold">Contact</h2>
          <p>
            For any privacy-related inquiries, you can contact us at{" "}
            <a href="mailto:splashgrecoita@gmail.com" className="underline">
              splashgrecoita@gmail.com
            </a>
            .
          </p>
        </div>
        <div>
          <h2 className="font-bold">Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy occasionally. Please review it
            periodically for any changes.
          </p>
        </div>
      </section>
    </main>
  );
}
