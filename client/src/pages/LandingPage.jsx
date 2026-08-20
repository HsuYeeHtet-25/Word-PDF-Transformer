import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-primary/10 via-base-100 to-secondary/10">
      <nav className="navbar px-6 lg:px-16">
        <div className="flex-1">
          <span className="text-xl font-bold text-primary">DocConvert</span>
        </div>
        <div className="flex-none">
          <Link to="/home" className="btn btn-ghost btn-sm">
            Let's get started
          </Link>
        </div>
      </nav>

      <main className="hero min-h-[calc(100vh-4rem)]">
        <div className="hero-content flex-col lg:flex-row-reverse gap-12 px-6">
          <div className="mockup-browser border border-base-300 bg-base-100 shadow-2xl max-w-lg w-full">
            <div className="mockup-browser-toolbar">
              <div className="input border border-base-300">
                docconvert.app/convert
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 p-10 bg-base-200">
              <div className="swap swap-flip text-6xl">
                <div className="swap-on">📄</div>
                <div className="swap-off">📝</div>
              </div>
              <p className="text-sm text-base-content/70 text-center">
                Word ↔ PDF in seconds
              </p>
            </div>
          </div>

          <div className="max-w-xl text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight">
              Convert{" "}
              <span className="text-primary">Word</span> &{" "}
              <span className="text-secondary">PDF</span>{" "}
              effortlessly
            </h1>
            <p className="py-6 text-lg text-base-content/70">
              Upload your document, choose a conversion direction, and download
              your file instantly. Fast, secure, and compressed PDF output.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/home" className="btn btn-primary btn-lg">
                Get Started
              </Link>
              <a href="#features" className="btn btn-outline btn-lg">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </main>

      <section id="features" className="py-20 px-6 lg:px-16 bg-base-100">
        <h2 className="text-3xl font-bold text-center mb-12">Why DocConvert?</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="card bg-base-200 shadow-md">
            <div className="card-body items-center text-center">
              <div className="text-4xl mb-2">⚡</div>
              <h3 className="card-title">Lightning Fast</h3>
              <p className="text-base-content/70">
                Convert documents in seconds with our optimized pipeline.
              </p>
            </div>
          </div>
          <div className="card bg-base-200 shadow-md">
            <div className="card-body items-center text-center">
              <div className="text-4xl mb-2">🗜️</div>
              <h3 className="card-title">Compressed PDFs</h3>
              <p className="text-base-content/70">
                Word-to-PDF conversions are automatically compressed for smaller
                file sizes.
              </p>
            </div>
          </div>
          <div className="card bg-base-200 shadow-md">
            <div className="card-body items-center text-center">
              <div className="text-4xl mb-2">🔄</div>
              <h3 className="card-title">Two-Way Conversion</h3>
              <p className="text-base-content/70">
                Toggle between Word to PDF and PDF to Word with one click.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer footer-center p-8 bg-base-200 text-base-content">
        <aside>
          <p className="font-bold text-lg">DocConvert</p>
          <p>Simple document conversion for everyone.</p>
        </aside>
      </footer>
    </div>
  );
}
