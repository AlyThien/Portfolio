import { Text } from '@/components/ui/Text';
import { certifications } from '@/data/experience';
import { beyond, site } from '@/data/site';
import { hasPlaceholder, visibleItems } from '@/lib/placeholders';

export function Credentials() {
  const shownCertifications = visibleItems(certifications, site.showPlaceholders);
  return (
    <section className="pb-[clamp(5rem,3rem+8vw,10rem)]" aria-label="Certifications and interests">
      <div className="wrap grid gap-x-16 gap-y-16 lg:grid-cols-2">
        {shownCertifications.length > 0 && (
          <div>
            <h2 className="subheading">Certifications and achievements</h2>
            <ul className="mt-6">
              {shownCertifications.map((item) => (
                <li key={item.name} className="border-t border-line py-5">
                  <p className="text-lg font-semibold"><Text>{item.name}</Text></p>
                  <p className="mt-2 text-soft"><Text>{[item.issuer, item.date].filter(Boolean).join(', ')}</Text></p>
                  {item.href && (
                    <p className="mt-2">
                      {hasPlaceholder(item.href) ? <Text>{item.href}</Text> : <a href={item.href} className="link font-medium">View credential</a>}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <h2 className="subheading">Away from the keyboard</h2>
          <dl className="mt-6">
            {visibleItems(beyond, site.showPlaceholders).map((item) => (
              <div key={item.title} className="grid gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-[10rem_1fr]">
                <dt className="font-semibold">{item.title}</dt>
                <dd className="text-soft"><Text>{item.body}</Text></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
