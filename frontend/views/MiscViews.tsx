import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { PageHeader, Button } from '../components/SharedUI';

interface MiscViewProps {
  onBack: () => void;
}

export const HelpView: React.FC<MiscViewProps> = ({ onBack }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <PageHeader title="Help & Support" onBack={onBack} />
      
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-[#E6E9ED] space-y-8">
        <div>
          <h3 className="text-lg font-semibold text-black mb-4">Frequently Asked Questions</h3>
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-black">How do I create a new campaign?</h4>
              <p className="text-[#634B6F] font-normal text-sm mt-1">Navigate to your dashboard and click the "Create New Campaign" button. You can then select a template, choose your aspect ratios, and customise the content.</p>
            </div>
            <div>
              <h4 className="font-semibold text-black">Can I add multiple stores to one campaign?</h4>
              <p className="text-[#634B6F] font-normal text-sm mt-1">Yes! During the customisation step, you can select multiple stores from your account. The platform will automatically generate separate images for each store you select.</p>
            </div>
            <div>
              <h4 className="font-semibold text-black">What formats can I download?</h4>
              <p className="text-[#634B6F] font-normal text-sm mt-1">You can download your campaigns in PNG format for digital use (social media, WhatsApp) or PDF format for high-quality printing.</p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E6E9ED] pt-8">
          <h3 className="text-lg font-semibold text-black mb-2">Still Need Help?</h3>
          <p className="text-[#634B6F] font-normal text-sm mb-4">Our support team is available Monday to Friday, 9am to 6pm.</p>
          <a href="mailto:support@goldify.com" className="bh-btn-hover bh-btn-solid-light inline-flex items-center justify-center rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 bg-[#ECE9ED] text-[#381F49] px-4 py-2.5 text-sm">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

interface FaqItem {
  q: string;
  a: string;
  bullets?: string[];
  after?: string;
}

const FAQ_SECTIONS: { heading?: string; items: FaqItem[] }[] = [
  {
    items: [
      {
        q: 'Is Goldify free to use?',
        a: 'Yes. Goldify is free for verified jewellery retailers in India.',
      },
      {
        q: 'How do I register on Goldify?',
        a: "Click 'Register Store' or 'Explore Creative Library' and follow these steps:",
        bullets: [
          'Enter your name and email address.',
          "Enter your GST number (GSTIN) and click 'Verify'.",
          'Accept the Terms & Conditions and Privacy Policy.',
          "Click 'Send Email OTP' and enter the received code to complete registration.",
        ],
      },
      {
        q: 'Why do I need to verify my GST number?',
        a: 'Your GST number helps us verify that you are a registered jewellery retailer eligible to use Goldify.',
      },
      {
        q: 'How do I log in? Do I need a password?',
        a: 'No, password is not needed. Simply enter your registered email address and the 4-digit OTP sent to your inbox.',
        after: "If you don't receive the OTP, click 'Resend OTP' after 30 seconds.",
      },
      {
        q: 'Which languages are available?',
        a: 'Goldify is available in English and Hindi. You can switch languages using the language selector at the top of the page.',
      },
    ],
  },
  {
    heading: 'Creating Your Campaign',
    items: [
      {
        q: 'How many creatives can I customise at once?',
        a: 'You can select and customise up to three creatives at a time.',
      },
      {
        q: 'What can I customise in a creative?',
        a: 'You can add:',
        bullets: [
          'Your store name and logo',
          'Store address and contact details',
          'Website address',
          'Your own gold jewellery image',
        ],
        after: "The campaign's original design and messaging will remain unchanged.",
      },
      {
        q: 'Do I need to enter my store details every time?',
        a: "No. Save your store details once and reuse them for future campaigns. You can also manage multiple store profiles under 'My Account > Store Details'.",
      },
      {
        q: 'What type of jewellery images can I upload?',
        a: 'You can upload high-quality images of gold jewellery. Images are automatically checked to ensure they meet the campaign guidelines.',
      },
      {
        q: 'Why was my jewellery image rejected?',
        a: "Your image may have been rejected if it does not meet the campaign's gold jewellery guidelines.",
        after: 'Please upload another suitable gold jewellery image and try again.',
      },
    ],
  },
  {
    heading: 'Downloads & Account Management',
    items: [
      {
        q: 'What formats can I download?',
        a: 'Goldify offers two download formats:',
        bullets: [
          'PNG: For social media, WhatsApp and digital promotions.',
          'PDF: High-quality, print-ready files for newspaper advertisements, outdoor, posters and showroom displays.',
        ],
      },
      {
        q: 'Can I download multiple creatives together?',
        a: "Yes. You can download creatives individually or select 'Download All' to download them together.",
      },
      {
        q: 'Can I manage multiple showroom branches?',
        a: "Yes. You can add and manage multiple branches under 'My Account > Store Details' and choose the relevant branch when customising a creative.",
      },
      {
        q: 'Where can I find my previous creatives?',
        a: "Your previously created campaigns are available under 'Your Recent Campaigns' on your dashboard.",
      },
      {
        q: 'Is my business information secure?',
        a: 'Yes. Your business and store information is securely stored. Your GST number is used to verify your business registration.',
      },
    ],
  },
];

export const FaqView: React.FC<MiscViewProps> = ({ onBack }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <PageHeader title="Frequently Asked Questions" onBack={onBack} />
      <div className="space-y-10">
        {FAQ_SECTIONS.map((section, sIdx) => (
          <div key={sIdx} className="space-y-4">
            {section.heading && (
              <h2 className="text-xl font-semibold text-[#381F49] pt-2">{section.heading}</h2>
            )}
            {section.items.map((faq, i) => (
              <div key={i} className="bg-[#ECE9ED]/60 p-6 rounded-2xl border border-[#E6E9ED]">
                <h3 className="font-semibold text-black">{faq.q}</h3>
                <p className="text-[#634B6F] font-normal mt-2 leading-relaxed">{faq.a}</p>
                {faq.bullets && (
                  <ul className="list-disc pl-5 mt-2 space-y-1 text-[#634B6F] font-normal leading-relaxed">
                    {faq.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {faq.after && (
                  <p className="text-[#634B6F] font-normal mt-2 leading-relaxed">{faq.after}</p>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export type LegalDocType = 'terms_of_use' | 'terms' | 'goldify_terms' | 'privacy';

const LEGAL_DOC_TITLES: Record<LegalDocType, string> = {
  terms_of_use: 'Terms of Use',
  terms: 'Terms and Conditions',
  goldify_terms: 'Goldify Terms & Conditions',
  privacy: 'Privacy Policy',
};

const TermsOfUseContent: React.FC = () => (
  <>
    <p className="text-xs font-light text-[#634B6F]">Last updated: October 2023</p>

    <h5 className="text-black font-semibold mt-4 mb-1.5">1. Acceptance of Terms of Use</h5>
    <p className="font-normal">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor.</p>

    <h5 className="text-black font-semibold mt-4 mb-1.5">2. Permitted Platform Use</h5>
    <p className="font-normal">Mauris ipsum. Nulla metus metus, ullamcorper vel, tincidunt sed, euismod in, nibh. Quisque volutpat condimentum velit. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nam nec ante. Sed lacinia, urna non tincidunt mattis, tortor neque adipiscing diam, a cursus ipsum ante quis turpis.</p>

    <h5 className="text-black font-semibold mt-4 mb-1.5">3. Intellectual Property &amp; Assets</h5>
    <p className="font-normal">Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Proin pharetra nonummy pede. Mauris et orci. Aenean nec lorem. In porttitor. Donec laoreet nonummy augue. Suspendisse dui purus, scelerisque at, vulputate vitae, pretium mattis, nunc.</p>
  </>
);

const TermsConditionsContent: React.FC = () => (
  <>
    <p className="text-xs font-light text-[#634B6F]">Last updated: October 2023</p>

    <h5 className="text-black font-semibold mt-4 mb-1.5">1. Acceptance of Terms</h5>
    <p className="font-normal">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor. Suspendisse dictum feugiat nisl ut dapibus.</p>

    <h5 className="text-black font-semibold mt-4 mb-1.5">2. User Licence</h5>
    <p className="font-normal">Mauris ipsum. Nulla metus metus, ullamcorper vel, tincidunt sed, euismod in, nibh. Quisque volutpat condimentum velit. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nam nec ante. Sed lacinia, urna non tincidunt mattis, tortor neque adipiscing diam, a cursus ipsum ante quis turpis.</p>

    <h5 className="text-black font-semibold mt-4 mb-1.5">3. Disclaimer</h5>
    <p className="font-normal">Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Proin pharetra nonummy pede. Mauris et orci. Aenean nec lorem. In porttitor. Donec laoreet nonummy augue. Suspendisse dui purus, scelerisque at, vulputate vitae, pretium mattis, nunc.</p>

    <h5 className="text-black font-semibold mt-4 mb-1.5">4. Business &amp; Jewellery Compliance</h5>
    <p className="font-normal">Only verified gold jewellery retailers may generate and publish promotional campaigns through Goldify. All uploaded brand assets and jewellery photography must adhere to platform content guidelines.</p>
  </>
);

const PrivacyPolicyContent: React.FC = () => (
  <>
    <p className="text-xs font-light text-[#634B6F]">Last updated: October 2023</p>

    <h5 className="text-black font-semibold mt-4 mb-1.5">1. Information We Collect</h5>
    <p className="font-normal">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor.</p>

    <h5 className="text-black font-semibold mt-4 mb-1.5">2. How We Use Your Information</h5>
    <p className="font-normal">Mauris ipsum. Nulla metus metus, ullamcorper vel, tincidunt sed, euismod in, nibh. Quisque volutpat condimentum velit. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nam nec ante.</p>

    <h5 className="text-black font-semibold mt-4 mb-1.5">3. Data Security</h5>
    <p className="font-normal">Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Proin pharetra nonummy pede. Mauris et orci. Aenean nec lorem. In porttitor. Donec laoreet nonummy augue.</p>
  </>
);

const renderLegalBody = (doc: LegalDocType) => {
  switch (doc) {
    case 'terms_of_use':
      return <TermsOfUseContent />;
    case 'privacy':
      return <PrivacyPolicyContent />;
    case 'goldify_terms':
    case 'terms':
    default:
      return <TermsConditionsContent />;
  }
};

export const TermsOfUseView: React.FC<MiscViewProps> = ({ onBack }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <PageHeader title="Terms of Use" onBack={onBack} />

      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-[#E6E9ED] text-sm sm:text-base font-normal leading-relaxed text-[#634B6F]">
        <TermsOfUseContent />
      </div>
    </div>
  );
};

export const TermsView: React.FC<MiscViewProps> = ({ onBack }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <PageHeader title="Terms and Conditions" onBack={onBack} />

      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-[#E6E9ED] text-sm sm:text-base font-normal leading-relaxed text-[#634B6F]">
        <TermsConditionsContent />
      </div>
    </div>
  );
};

export const PrivacyView: React.FC<MiscViewProps> = ({ onBack }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <PageHeader title="Privacy Policy" onBack={onBack} />

      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-[#E6E9ED] text-sm sm:text-base font-normal leading-relaxed text-[#634B6F]">
        <PrivacyPolicyContent />
      </div>
    </div>
  );
};

export interface LegalModalProps {
  doc?: LegalDocType;
  onClose: () => void;
  requireConsent?: boolean;
  onAccept?: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  doc = 'terms',
  onClose,
  requireConsent = false,
  onAccept,
}) => {
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHasScrolledToBottom(false);
  }, [doc, requireConsent]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTop = 0;
    if (!requireConsent) return;
    const checkScrollable = () => {
      if (el.scrollHeight <= el.clientHeight + 8) {
        setHasScrolledToBottom(true);
      }
    };
    const frame = requestAnimationFrame(checkScrollable);
    return () => cancelAnimationFrame(frame);
  }, [doc, requireConsent]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el || hasScrolledToBottom) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 12) {
      setHasScrolledToBottom(true);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 z-[110] flex items-center justify-center p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-[#E6E9ED] overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header — Goldify Plum 900 band with Gold seam */}
        <div className="px-6 py-4 bg-[#381F49] border-b-2 border-[#F2BE42]/70 flex justify-between items-center shrink-0">
          <h3 id="legal-modal-title" className="font-semibold text-white text-lg">
            {LEGAL_DOC_TITLES[doc]}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 text-white/80 rounded-full hover:outline hover:outline-2 hover:outline-[#F2BE42] hover:outline-offset-1 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Legal Document Body */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="px-6 py-5 overflow-y-auto max-h-72 sm:max-h-80 text-sm font-normal text-[#634B6F] leading-relaxed"
        >
          {renderLegalBody(doc)}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E6E9ED] bg-[#ECE9ED]/60 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          {requireConsent ? (
            <>
              {!hasScrolledToBottom ? (
                <p className="text-xs font-light text-[#634B6F]">Please scroll to the bottom to accept</p>
              ) : (
                <div />
              )}
              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <Button type="button" variant="outline" size="sm" onClick={onClose}>
                  Decline
                </Button>
                <Button
                  type="button"
                  variant="gold"
                  size="sm"
                  disabled={!hasScrolledToBottom}
                  onClick={() => {
                    onAccept?.();
                    onClose();
                  }}
                >
                  I Agree &amp; Accept
                </Button>
              </div>
            </>
          ) : (
            <>
              <p className="text-xs font-light text-[#634B6F]">Please review carefully before using Goldify.</p>
              <Button type="button" size="sm" onClick={onClose} className="w-full sm:w-auto">
                Close
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
