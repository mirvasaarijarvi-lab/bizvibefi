import { useTranslation } from "@/i18n/useTranslation";

type Props = {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

const MarketingConsentCheckbox = ({ id, checked, onChange }: Props) => {
  const { lang } = useTranslation();
  return (
    <div className="flex items-start gap-2">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 accent-primary"
      />
      <label htmlFor={id} className="font-body text-sm text-muted-foreground">
        {lang === "fi"
          ? "Hyväksyn, että <Good Vibes Café/> ja sen järjestäjäkumppanit keräävät yhteystietoni tulevaa markkinointia varten."
          : lang === "sv"
            ? "Jag godkänner att <Good Vibes Café/> och dess arrangörspartner samlar in mina kontaktuppgifter för framtida marknadsföring."
            : "I am OK with collecting my contact information for future marketing by <Good Vibes Café/> and its organizing partners."}{" "}
        <a
          href="https://goodvibescafe.org/privacy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline"
        >
          {lang === "fi" ? "Tietosuojaseloste" : lang === "sv" ? "Integritetspolicy" : "Privacy policy"}
        </a>
      </label>
    </div>
  );
};

export default MarketingConsentCheckbox;
