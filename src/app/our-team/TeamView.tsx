"use client";

import Photo from "@/components/Photo";
import { Icon, PageHero, SectionHeading } from "@/components/ui";
import { useLanguage } from "@/context/LanguageContext";
import { management, staff, staffRoles } from "@/data/siteData";

function Avatar({ name, photo }: { name: string; photo: string }) {
  if (photo) return <Photo src={photo} alt={name} sizes="160px" className="size-24 rounded-full object-cover" />;
  const initials = name
    .replace(/[^A-Za-z ]/g, " ")
    .split(" ")
    .filter((w) => w.length > 1)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div className="grid size-24 place-items-center rounded-full bg-brand-50 font-heading text-3xl font-semibold text-brand" aria-hidden="true">
      {initials}
    </div>
  );
}

export default function TeamView() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        image="school-family-2"
        eyebrow={t("The people behind the school", "സ്‌കൂളിന് പിന്നിലെ മനുഷ്യർ")}
        title={t("Our Team", "ഞങ്ങളുടെ ടീം")}
        intro={t("Volunteers, teachers, therapists and caregivers who show up for our students every day.", "എല്ലാ ദിവസവും ഞങ്ങളുടെ വിദ്യാർത്ഥികൾക്കായി എത്തുന്ന സന്നദ്ധപ്രവർത്തകർ, അധ്യാപകർ, തെറാപ്പിസ്റ്റുകൾ, പരിചാരകർ.")}
      />

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow={t("Management committee", "മാനേജ്‌മെന്റ് കമ്മിറ്റി")} title={t("Leadership", "നേതൃത്വം")} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {management.map((m) => (
              <article key={m.name} className="card flex flex-col items-center p-8 text-center">
                <Avatar name={m.name} photo={m.photo} />
                <h3 className="mt-5 text-xl font-semibold">{t(m.name, m.nameMl)}</h3>
                <p className="font-semibold text-brand">{t(m.position, m.positionMl)}</p>
                {m.phone && (
                  <a href={`tel:+91${m.phone.replace(/\D/g, "")}`} className="btn mt-5 border-2 border-line text-ink hover:bg-sand">
                    <Icon name="phone" /> {m.phone.replace(/(\d{5})(\d{5})/, "$1 $2")}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            tone="leaf"
            eyebrow={t("Teachers & staff", "അധ്യാപകരും ജീവനക്കാരും")}
            title={t("Our dedicated staff", "ഞങ്ങളുടെ സമർപ്പിത ജീവനക്കാർ")}
            intro={t("A team of specialists who plan, teach, care and drive — every single day.", "ആസൂത്രണം ചെയ്യുന്ന, പഠിപ്പിക്കുന്ന, പരിചരിക്കുന്ന, വണ്ടിയോടിക്കുന്ന — എല്ലാ ദിവസവും.")}
          />
          {staff.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {staff.map((s) => (
                <article key={s.name} className="card flex flex-col items-center p-6 text-center">
                  <Avatar name={s.name} photo={s.photo} />
                  <h3 className="mt-4 text-lg font-semibold">{t(s.name, s.nameMl)}</h3>
                  <p className="text-muted">{t(s.position, s.positionMl)}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {staffRoles.map((r) => (
                <div key={r.en} className="flex items-center gap-4 rounded-2xl border border-line bg-cream p-5">
                  <span className="text-3xl" aria-hidden="true">
                    {r.icon}
                  </span>
                  <span className="text-lg font-semibold">{t(r.en, r.ml)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
