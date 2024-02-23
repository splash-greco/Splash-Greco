import FormFeedback from "@/components/feedback/formFeedback";
import Footer from "@/components/footer";

export default function Feedback() {
  return (
    <>
      <div className="rounded border border-cardBorder bg-cardBackground">
        <div className="border-b border-cardBorder p-2">
          <p className="text-center font-semibold text-white">
            Lasciaci un messaggio!
          </p>
        </div>
        <FormFeedback />
      </div>
      <Footer />
    </>
  );
}
