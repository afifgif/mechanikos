import { getServicePillar, getHomepage } from "@/lib/api";
import StrapiContent from "@/components/StrapiContent";

export default async function Home() {
  // Fetch data from Strapi
  const servicePillar = await getServicePillar();
  const homepage = await getHomepage();

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            {homepage?.attributes?.title || "Strapi Content"}
          </h1>
          <p className="text-slate-600 dark:text-slate-300">
            {homepage?.attributes?.intro || "Content managed by Strapi CMS"}
          </p>
        </header>

        {/* Service Pillar Content */}
        {servicePillar ? (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              {servicePillar.attributes.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              {servicePillar.attributes.intro}
            </p>
            
            {servicePillar.attributes.body && (
              <div className="prose prose-lg max-w-none">
                <StrapiContent content={servicePillar.attributes.body} />
              </div>
            )}
          </section>
        ) : (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-8">
            <p className="text-yellow-800 dark:text-yellow-200">
              ⚠️ No Strapi content found. Make sure Strapi is running and content is published.
            </p>
          </div>
        )}

        {/* Homepage Content */}
        {homepage?.attributes?.body && (
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              Homepage Content
            </h2>
            <div className="prose prose-lg max-w-none">
              <StrapiContent content={homepage.attributes.body} />
            </div>
          </section>
        )}

        {/* API Test Link */}
        <div className="mt-8 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            API Test
          </h3>
          <p className="text-slate-600 dark:text-slate-300 mb-2">
            Test the Strapi connection:
          </p>
          <a 
            href="/api/test" 
            className="text-blue-600 dark:text-blue-400 hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            /api/test
          </a>
        </div>
      </div>
    </div>
  );
}