import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function TermsOfUse() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto prose prose-invert">
          <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Terms of Use
          </h1>
          <div className="space-y-6 text-gray-300">
            <p className="text-sm text-gray-400">Last updated: {new Date().toLocaleDateString()}</p>
            
            <section>
              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Acceptance of Terms</h2>
              <p>
                By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Use License</h2>
              <p>
                Permission is granted to temporarily access the materials on this website for personal, non-commercial transitory viewing only.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Disclaimer</h2>
              <p>
                This is a parody / satirical game and is not affiliated with any political campaign or real organization.
                The materials on this website are provided on an &apos;as is&apos; basis.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Limitations</h2>
              <p>
                In no event shall the company or its suppliers be liable for any damages arising out of the use or inability to use the materials on this website.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

