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
            We use Ezoic and Google Analytics, which may collect data to provide
            personalized ads and website analytics.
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
            While we do not use cookies directly, Ezoic and Google Analytics may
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
        {/* Ezoic Privacy Policy */}
        <div>
          <h2 className="font-bold">Ezoic Services</h2>
          <p>
            This website uses the services of Ezoic Inc. (“Ezoic”), including to
            manage third-party interest-based advertising. Ezoic may employ a
            variety of technologies on this website, including tools to serve
            content, display advertisements and enable advertising to visitors
            of this website, which may utilize first and third-party cookies.
          </p>
        </div>
        <p>
          A cookie is a small text file sent to your device by a web server that
          enables the website to remember information about your browsing
          activity. First-party cookies are created by the site you are
          visiting, while third-party cookies are set by domains other than the
          one you're visiting. Ezoic and our partners may place third-party
          cookies, tags, beacons, pixels, and similar technologies to monitor
          interactions with advertisements and optimize ad targeting. Please
          note that disabling cookies may limit access to certain content and
          features on the website, and rejecting cookies does not eliminate
          advertisements but will result in non-personalized advertising. You
          can find more information about cookies and how to manage them here.
        </p>
        <p>
          The following information may be collected, used, and stored in a
          cookie when serving personalized ads:
        </p>
        <ul className="list-disc pl-5">
          <li>IP address</li>
          <li>Operating system type and version</li>
          <li>Device type</li>
          <li>Language preferences</li>
          <li>Web browser type</li>
          <li>Email (in a hashed or encrypted form)</li>
        </ul>
        <p>
          Ezoic and its partners may use this data in combination with
          information that has been independently collected to deliver targeted
          advertisements across various platforms and websites. Ezoic’s partners
          may also gather additional data, such as unique IDs, advertising IDs,
          geolocation data, usage data, device information, traffic data,
          referral sources, and interactions between users and websites or
          advertisements, to create audience segments for targeted advertising
          across different devices, browsers, and apps. You can find more
          information about interest-based advertising and how to manage them
          here.
        </p>
        <p>
          You can view Ezoic’s privacy policy{" "}
          <a
            href="https://www.ezoic.com/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
          , or for additional information about Ezoic’s advertising and other
          partners, you can view Ezoic’s advertising partners{" "}
          <a
            href="https://www.ezoic.com/partners"
            target="_blank"
            rel="noopener noreferrer"
          >
            here
          </a>
          .
        </p>
      </section>
    </main>
  );
}
