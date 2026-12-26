export const SITE_URL = "https://bulk-rename-utility.com"
export const SITE_NAME = "Bulk Rename Utility"
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`
export const OG_IMAGE_WIDTH = "1200"
export const OG_IMAGE_HEIGHT = "630"

const organizationSchema = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/pwa-512x512.png`,
    width: 512,
    height: 512
  },
  sameAs: ["https://github.com/XXXiaofeng/BulkRenameUtility"]
}

const websiteSchema = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  description:
    "Free online AI bulk file renaming, photo renaming, and folder organization tools running 100% locally in your browser.",
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#organization` }
}

function makeBreadcrumbs(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url
    }))
  }
}

export const SEO_ROUTES = [
  {
    path: "/",
    outputFile: "index.html",
    priority: "1.0",
    changefreq: "weekly",
    title: "AI Bulk Rename Utility: Free Online Batch File Renamer",
    description:
      "Batch rename files online with AI prompts or regex, prefix, date, and sequence rules. 100% local browser processing for Windows and Mac with zero uploads.",
    ogType: "website",
    h1: "AI Bulk Rename Utility: Intelligent File Renaming Made Simple",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        websiteSchema,
        {
          "@type": "SoftwareApplication",
          "@id": `${SITE_URL}/#app`,
          name: "AI Bulk Rename Utility",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Windows, macOS, Linux (Chrome & Edge)",
          url: `${SITE_URL}/`,
          image: OG_IMAGE_URL,
          description:
            "Browser-based batch file renaming utility combining natural language AI commands with rule-based operations including find and replace, regex, numbering, and JavaScript.",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD"
          },
          featureList: [
            "Natural language AI file renaming",
            "Find and replace, prefix, suffix, sequential numbering, and regex rules",
            "100% client-side local processing with no file uploads",
            "Instant live preview before executing local renames"
          ]
        },
        {
          "@type": "HowTo",
          name: "How to Batch Rename Files Online with AI Bulk Rename Utility",
          description:
            "Rename hundreds of local files safely in three steps using Chrome or Edge without uploading any files.",
          step: [
            {
              "@type": "HowToStep",
              position: 1,
              name: "Import Files or Folders",
              text: "Select files or an entire folder from your computer. Only file names are read locally in your browser."
            },
            {
              "@type": "HowToStep",
              position: 2,
              name: "Choose AI Mode or Rule Mode",
              text: "Describe your desired naming pattern in plain English or stack exact rules such as prefix, date, find-and-replace, sequential numbers, and regex."
            },
            {
              "@type": "HowToStep",
              position: 3,
              name: "Preview and Execute",
              text: "Verify every new filename in the live preview table and apply the batch rename to your local files in one click."
            }
          ]
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How to use Bulk Rename Utility online?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Import your files or folder, choose either AI Mode for natural language instructions or Rule Mode for exact operations (prefix, suffix, replace, regex, numbering), preview the new names, and click Execute. No files are ever uploaded."
              }
            },
            {
              "@type": "Question",
              name: "Is Bulk Rename Utility free to use?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Rule-based batch renaming runs completely free in your browser, and AI renaming includes a free daily plan (2 AI runs per day, up to 50 files per run) with no installation required."
              }
            },
            {
              "@type": "Question",
              name: "Which browsers and operating systems are supported?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Bulk Rename Utility works on Windows, macOS, and Linux in modern desktop Chrome and Microsoft Edge browsers that support the File System Access API."
              }
            },
            {
              "@type": "Question",
              name: "Is my file data safe and private?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. All file renaming executes 100% locally on your device. File contents are never uploaded or stored on any server; in AI Mode only file names are sent to generate rename mappings."
              }
            },
            {
              "@type": "Question",
              name: "Can I use regular expressions, prefixes, and sequential numbering?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Switch to Rule Mode to chain multiple rules in any order, including insert prefix or suffix, find and replace, zero-padded sequential numbers, regular expressions, and custom JavaScript."
              }
            },
            {
              "@type": "Question",
              name: "What file types can I batch rename?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "You can batch rename any file format—including JPG, PNG, HEIC, RAW photos, PDF documents, MP4 videos, audio tracks, and source code—while preserving or customizing file extensions."
              }
            }
          ]
        }
      ]
    },
    staticHtml: `
      <section class="max-w-5xl mx-auto px-4 py-12">
        <h1 class="text-4xl font-bold text-center text-gray-900 mb-4">AI Bulk Rename Utility: Intelligent File Renaming Made Simple</h1>
        <p class="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-6">Transform your file organization with our intelligent browser-based batch file renamer. Combine natural language AI commands with precision rules—prefixes, dates, find-and-replace, sequential numbers, and regex—for Windows and Mac with 100% client-side privacy.</p>
        <p class="text-center text-green-700 font-medium mb-10">100% Client-Side Processing — Your files never leave your computer.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">How to Use AI Bulk Rename Utility</h2>
        <ol class="list-decimal pl-6 space-y-2 text-gray-700 mb-8">
          <li><strong>Import Files or Folders:</strong> Select local files or folders in Chrome or Edge without uploading anything.</li>
          <li><strong>Choose AI Mode or Rule Mode:</strong> Describe changes in plain English or build multi-step rules (Insert, Replace, Pad Number, Regex, Custom JS).</li>
          <li><strong>Preview and Execute:</strong> Review every updated filename side-by-side before applying changes locally.</li>
        </ol>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">More Local Browser File Tools</h2>
        <ul class="list-disc pl-6 space-y-2 text-blue-700 mb-8">
          <li><a href="/file-organizer">AI File Organizer</a> — Automatically sort messy folders by type, project, or custom rules.</li>
          <li><a href="/photo-renamer">Photo Renamer</a> — Batch rename JPG, PNG, HEIC, and RAW photos by date, event, or sequence.</li>
          <li><a href="/duplicate-finder">Duplicate File Finder</a> — Preview upcoming content-based duplicate file detection and cleanup guides.</li>
          <li><a href="/file-cleaner">File Cleaner</a> — Learn safe workflows for organizing and removing temporary junk files.</li>
          <li><a href="/blog">File Management Blog</a> — Read tutorials on bulk renaming conventions, photo workflows, and AI sorting.</li>
        </ul>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Why Choose Bulk Rename Utility?</h2>
        <div class="space-y-4 text-gray-700 mb-8">
          <div>
            <h3 class="text-xl font-semibold text-gray-900">Complete Privacy Protection</h3>
            <p>Unlike cloud tools that require uploading sensitive documents or photos, Bulk Rename Utility executes locally inside your browser using the File System Access API.</p>
          </div>
          <div>
            <h3 class="text-xl font-semibold text-gray-900">AI-Powered Intelligence + Rule Precision</h3>
            <p>Start fast with plain-English AI renaming prompts or switch to Rule Mode for deterministic regular expressions, zero-padded counters, case conversion, and JavaScript expressions.</p>
          </div>
        </div>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <div class="space-y-4 text-gray-700">
          <div><h3 class="font-semibold text-gray-900">How to use Bulk Rename Utility online?</h3><p>Import your files or folder, choose either AI Mode for natural language instructions or Rule Mode for exact operations, preview the new names, and click Execute. No files are ever uploaded.</p></div>
          <div><h3 class="font-semibold text-gray-900">Is Bulk Rename Utility free to use?</h3><p>Yes. Rule-based batch renaming runs completely free in your browser, and AI renaming includes a free daily plan (2 AI runs per day, up to 50 files per run) with no installation required.</p></div>
          <div><h3 class="font-semibold text-gray-900">Which browsers and operating systems are supported?</h3><p>Bulk Rename Utility works on Windows, macOS, and Linux in modern desktop Chrome and Microsoft Edge browsers that support the File System Access API.</p></div>
          <div><h3 class="font-semibold text-gray-900">Is my file data safe and private?</h3><p>Yes. All file renaming executes 100% locally on your device. File contents are never uploaded or stored on any server; in AI Mode only file names are sent to generate rename mappings.</p></div>
          <div><h3 class="font-semibold text-gray-900">Can I use regular expressions, prefixes, and sequential numbering?</h3><p>Yes. Switch to Rule Mode to chain multiple rules in any order, including insert prefix or suffix, find and replace, zero-padded sequential numbers, regular expressions, and custom JavaScript.</p></div>
          <div><h3 class="font-semibold text-gray-900">What file types can I batch rename?</h3><p>You can batch rename any file format—including JPG, PNG, HEIC, RAW photos, PDF documents, MP4 videos, audio tracks, and source code—while preserving or customizing file extensions.</p></div>
        </div>
      </section>
    `
  },
  {
    path: "/photo-renamer",
    outputFile: "photo-renamer.html",
    priority: "0.9",
    changefreq: "monthly",
    title: "Photo Renamer: Batch Rename Photos Online Free",
    description:
      "Batch rename JPG, PNG, HEIC, and RAW photos online by date prefix, event name, or sequential numbers with AI or custom rules. 100% private, zero uploads.",
    ogType: "website",
    h1: "Photo Renamer: Batch Rename Photos Like a Pro",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        makeBreadcrumbs([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Photo Renamer", url: `${SITE_URL}/photo-renamer` }
        ]),
        {
          "@type": "SoftwareApplication",
          name: "AI Photo Renamer",
          applicationCategory: "PhotographyApplication",
          operatingSystem: "Windows, macOS, Linux (Chrome & Edge)",
          url: `${SITE_URL}/photo-renamer`,
          image: OG_IMAGE_URL,
          description:
            "Free online batch photo renamer supporting date prefixes, event naming, sequential numbering, and AI naming conventions locally in the browser.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Does Photo Renamer access my actual photo content?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. The tool only reads the file names and optionally the file size and modification date. Your actual image pixels are never accessed or uploaded anywhere."
              }
            },
            {
              "@type": "Question",
              name: "Can I undo the renaming?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "You can preview all changes before executing. Once executed, the renaming is applied to your local files. We recommend backing up important files before batch operations."
              }
            },
            {
              "@type": "Question",
              name: "What photo formats are supported?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Photo Renamer works with any file type including JPG, PNG, RAW (CR2, NEF, ARW), HEIC, and more. It renames the file regardless of format."
              }
            },
            {
              "@type": "Question",
              name: "Is there a limit on how many photos I can rename?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Rule Mode handles thousands of local photos with no artificial limit. AI Mode includes a free daily plan with 2 runs per day and up to 50 photos per run."
              }
            }
          ]
        }
      ]
    },
    staticHtml: `
      <section class="max-w-5xl mx-auto px-4 py-12">
        <h1 class="text-4xl font-bold text-center text-gray-900 mb-4">Photo Renamer: Batch Rename Photos Like a Pro</h1>
        <p class="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-8">Perfect for photographers and photo enthusiasts. Quickly batch rename JPG, PNG, HEIC, and RAW photo collections by date, event, or sequential numbers directly in your browser without uploading a single image.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Why Use Photo Renamer?</h2>
        <div class="space-y-4 text-gray-700 mb-8">
          <div><h3 class="text-xl font-semibold text-gray-900">Built for Photographers</h3><p>Pre-configured templates for ISO date prefixes, client/event names, and zero-padded sequential numbers.</p></div>
          <div><h3 class="text-xl font-semibold text-gray-900">AI-Powered &amp; Rule-Based Naming</h3><p>Use plain English in AI Mode or exact regex, insert, replace, and padding rules in Rule Mode.</p></div>
          <div><h3 class="text-xl font-semibold text-gray-900">100% Local Privacy</h3><p>Your image files remain on your computer at all times. Only filenames are processed.</p></div>
        </div>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Common Photo Renaming Scenarios</h2>
        <ul class="list-disc pl-6 space-y-2 text-gray-700 mb-8">
          <li><strong>Date-Based Organization:</strong> IMG_1234.jpg → 2026-01-15_IMG_1234.jpg</li>
          <li><strong>Event Naming:</strong> DSC_0001.jpg → Wedding_John_Mary_001.jpg</li>
          <li><strong>Sequential Numbering:</strong> photo.jpg → Photo_0001.jpg, Photo_0002.jpg</li>
          <li><strong>Custom AI Naming:</strong> Add client prefixes, normalize spaces, and keep RAW+JPG pairs aligned.</li>
        </ul>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <div class="space-y-4 text-gray-700 mb-8">
          <div><h3 class="font-semibold text-gray-900">Does Photo Renamer access my actual photo content?</h3><p>No. The tool only reads the file names and optionally the file size and modification date. Your actual image pixels are never accessed or uploaded anywhere.</p></div>
          <div><h3 class="font-semibold text-gray-900">Can I undo the renaming?</h3><p>You can preview all changes before executing. Once executed, the renaming is applied to your local files. We recommend backing up important files before batch operations.</p></div>
          <div><h3 class="font-semibold text-gray-900">What photo formats are supported?</h3><p>Photo Renamer works with any file type including JPG, PNG, RAW (CR2, NEF, ARW), HEIC, and more.</p></div>
          <div><h3 class="font-semibold text-gray-900">Is there a limit on how many photos I can rename?</h3><p>Rule Mode handles thousands of local photos with no artificial limit. AI Mode includes a free daily plan with 2 runs per day and up to 50 photos per run.</p></div>
        </div>
        <p class="text-blue-700">Related: <a href="/blog/photo-renaming-best-practices">Photo Renaming Best Practices</a> · <a href="/">Bulk Rename Utility</a> · <a href="/file-organizer">AI File Organizer</a></p>
      </section>
    `
  },
  {
    path: "/file-organizer",
    outputFile: "file-organizer.html",
    priority: "0.9",
    changefreq: "weekly",
    title: "AI File Organizer: Sort Files Into Folders Automatically",
    description:
      "Automatically sort messy downloads, photos, and documents into clean folders with AI prompts. 100% private client-side execution with live folder preview.",
    ogType: "website",
    h1: "AI File Organizer: Smart File Classification Made Simple",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        makeBreadcrumbs([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "AI File Organizer", url: `${SITE_URL}/file-organizer` }
        ]),
        {
          "@type": "SoftwareApplication",
          name: "AI File Organizer",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Windows, macOS, Linux (Chrome & Edge)",
          url: `${SITE_URL}/file-organizer`,
          image: OG_IMAGE_URL,
          description:
            "AI-powered browser tool that categorizes and sorts local files into structured folders from natural language instructions without uploading file content.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
        },
        {
          "@type": "HowTo",
          name: "How to Organize Local Folders with AI File Organizer",
          step: [
            {
              "@type": "HowToStep",
              position: 1,
              name: "Import Your Files",
              text: "Select a local folder from your computer. Only filenames and metadata are analyzed."
            },
            {
              "@type": "HowToStep",
              position: 2,
              name: "Describe Your Needs",
              text: "Tell the AI how you want files grouped in plain English, such as by file type, project name, or date."
            },
            {
              "@type": "HowToStep",
              position: 3,
              name: "Review & Execute",
              text: "Inspect the proposed folder structure, drag files to adjust categories, and apply changes locally."
            }
          ]
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Is my data safe with AI File Organizer?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Absolutely. Your files never leave your computer. Only file names and optional metadata are sent to the AI for classification. Actual file contents are never accessed or transmitted."
              }
            },
            {
              "@type": "Question",
              name: "What browsers are supported?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "AI File Organizer works best on desktop Chrome and Edge browsers due to File System Access API requirements."
              }
            },
            {
              "@type": "Question",
              name: "How many files can I organize at once?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Our scalable AI batching architecture supports organizing large folders efficiently, with a free daily tier of 2 runs per day and up to 50 files per run."
              }
            },
            {
              "@type": "Question",
              name: "Is AI File Organizer free?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. It is free to use with daily limits (2 times per day, up to 50 files per run), with no software installation required."
              }
            }
          ]
        }
      ]
    },
    staticHtml: `
      <section class="max-w-5xl mx-auto px-4 py-12">
        <h1 class="text-4xl font-bold text-center text-gray-900 mb-4">AI File Organizer: Smart File Classification Made Simple</h1>
        <p class="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-8">Let AI intelligently organize messy folders into clean categories. Describe how you want your downloads, photos, or project files grouped and preview the folder tree before moving files locally.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">How Does AI File Organizer Work?</h2>
        <div class="space-y-4 text-gray-700 mb-8">
          <div><h3 class="text-xl font-semibold text-gray-900">1. Import Your Files</h3><p>Select files or entire folders from your computer. Your actual file content stays private on your device.</p></div>
          <div><h3 class="text-xl font-semibold text-gray-900">2. Describe Your Needs</h3><p>Tell the AI how you want files organized in plain English, such as grouping by file type, client, or project.</p></div>
          <div><h3 class="text-xl font-semibold text-gray-900">3. Review &amp; Execute</h3><p>Review the generated folder structure, drag files to adjust categories, then execute locally in one click.</p></div>
        </div>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Perfect Use Cases for AI File Organizer</h2>
        <ul class="list-disc pl-6 space-y-2 text-gray-700 mb-8">
          <li><strong>Photo Libraries:</strong> Group camera dumps by date, event, or subject.</li>
          <li><strong>Document Archives:</strong> Sort invoices, contracts, PDFs, and spreadsheets cleanly.</li>
          <li><strong>Music Collections:</strong> Categorize audio assets by artist, album, or genre.</li>
          <li><strong>Project Files:</strong> Separate code, design assets, and deliverables automatically.</li>
        </ul>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <div class="space-y-4 text-gray-700 mb-8">
          <div><h3 class="font-semibold text-gray-900">Is my data safe with AI File Organizer?</h3><p>Absolutely. Your files never leave your computer. Only file names and optional metadata are sent for classification.</p></div>
          <div><h3 class="font-semibold text-gray-900">What browsers are supported?</h3><p>AI File Organizer works best on desktop Chrome and Edge browsers using the File System Access API.</p></div>
          <div><h3 class="font-semibold text-gray-900">How many files can I organize at once?</h3><p>Our scalable AI architecture processes files in batches, with a free daily plan of 2 runs per day and up to 50 files per run.</p></div>
          <div><h3 class="font-semibold text-gray-900">Is AI File Organizer free?</h3><p>Yes, it is free to use online with daily limits and zero installation.</p></div>
        </div>
        <p class="text-blue-700">Related: <a href="/blog/ai-file-organization-tips">How AI Is Revolutionizing File Organization</a> · <a href="/">Bulk Rename Utility</a> · <a href="/photo-renamer">Photo Renamer</a></p>
      </section>
    `
  },
  {
    path: "/duplicate-finder",
    outputFile: "duplicate-finder.html",
    priority: "0.7",
    changefreq: "monthly",
    title: "Duplicate File Finder: Detect & Remove Duplicate Files",
    description:
      "Browser-based duplicate file finder using local hash comparison to spot identical photos, documents, and downloads without uploading files. Preview our roadmap.",
    ogType: "website",
    h1: "Duplicate File Finder - Find and Remove Duplicates",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        makeBreadcrumbs([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Duplicate File Finder", url: `${SITE_URL}/duplicate-finder` }
        ]),
        {
          "@type": "WebPage",
          name: "Duplicate File Finder",
          url: `${SITE_URL}/duplicate-finder`,
          description:
            "Upcoming client-side duplicate file finder that compares file hashes locally in your browser to identify redundant copies safely."
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How will Duplicate File Finder detect identical files?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It compares file sizes first and then computes local cryptographic hashes (such as SHA-256) directly in your browser, identifying true duplicates even when filenames differ."
              }
            },
            {
              "@type": "Question",
              name: "Are my files uploaded during duplicate scanning?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Never. Just like our Bulk Rename Utility and AI File Organizer, all scanning and hash comparisons run 100% locally on your computer."
              }
            }
          ]
        }
      ]
    },
    staticHtml: `
      <section class="max-w-5xl mx-auto px-4 py-12">
        <h1 class="text-4xl font-bold text-center text-gray-900 mb-4">Duplicate File Finder - Find and Remove Duplicates</h1>
        <p class="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-8">Identify and clean up duplicate files to reclaim disk space. Our upcoming client-side Duplicate File Finder compares local file sizes and cryptographic hashes in your browser so identical copies are caught even when their names differ.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Planned Capabilities</h2>
        <div class="space-y-4 text-gray-700 mb-8">
          <div><h3 class="text-xl font-semibold text-gray-900">Content-Based Smart Detection</h3><p>Match identical files by byte size and local SHA-256 checksums instead of relying only on filenames.</p></div>
          <div><h3 class="text-xl font-semibold text-gray-900">Fast Local Scanning</h3><p>Filter candidate groups by file size before hashing so large photo and document folders scan in seconds.</p></div>
          <div><h3 class="text-xl font-semibold text-gray-900">Safe Preview Before Removal</h3><p>Inspect every duplicate group side-by-side and choose which original copy to keep before making any changes.</p></div>
          <div><h3 class="text-xl font-semibold text-gray-900">Reclaimable Space Analysis</h3><p>See exact megabytes and gigabytes recovered across Downloads, Photos, and Archive directories.</p></div>
        </div>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">How to Reduce Duplicates Today</h2>
        <p class="text-gray-700 mb-6">While Duplicate File Finder is in active development, standardized naming and folder structure prevent most accidental copies. Use <a href="/">Bulk Rename Utility</a> to enforce consistent ISO date prefixes and <a href="/file-organizer">AI File Organizer</a> to consolidate scattered downloads into unified folders.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <div class="space-y-4 text-gray-700 mb-8">
          <div><h3 class="font-semibold text-gray-900">How will Duplicate File Finder detect identical files?</h3><p>It compares file sizes first and then computes local cryptographic hashes directly in your browser, identifying true duplicates even when filenames differ.</p></div>
          <div><h3 class="font-semibold text-gray-900">Are my files uploaded during duplicate scanning?</h3><p>Never. All scanning and hash comparisons run 100% locally on your computer.</p></div>
        </div>
        <p class="text-blue-700">Available Now: <a href="/">Bulk Rename Utility</a> · <a href="/file-organizer">AI File Organizer</a> · <a href="/photo-renamer">Photo Renamer</a> · <a href="/file-cleaner">File Cleaner</a></p>
      </section>
    `
  },
  {
    path: "/file-cleaner",
    outputFile: "file-cleaner.html",
    priority: "0.7",
    changefreq: "monthly",
    title: "File Cleaner: Safely Clean Temp & Junk Files Online",
    description:
      "Clean temporary files, cache leftovers, empty folders, and clutter safely in your browser with custom rules and local previews. Explore upcoming capabilities.",
    ogType: "website",
    h1: "File Cleaner - Clean Up Junk Files",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        makeBreadcrumbs([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "File Cleaner", url: `${SITE_URL}/file-cleaner` }
        ]),
        {
          "@type": "WebPage",
          name: "File Cleaner",
          url: `${SITE_URL}/file-cleaner`,
          description:
            "Upcoming browser-based file cleaner for identifying temporary files, logs, and folder clutter with transparent local previews."
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What types of junk files will File Cleaner detect?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It targets common clutter inside user-selected folders such as .tmp files, old log files, .DS_Store or Thumbs.db artifacts, zero-byte files, and outdated installers."
              }
            },
            {
              "@type": "Question",
              name: "Will File Cleaner ever delete files without my confirmation?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. Every cleanup action displays a complete preview list with file sizes so you stay in full control before confirming."
              }
            }
          ]
        }
      ]
    },
    staticHtml: `
      <section class="max-w-5xl mx-auto px-4 py-12">
        <h1 class="text-4xl font-bold text-center text-gray-900 mb-4">File Cleaner - Clean Up Junk Files</h1>
        <p class="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-8">Detect and clean up temporary files, old logs, system artifacts, and folder clutter safely from your browser. Built with 100% local processing and explicit preview confirmation before anything is modified.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Planned File Cleaner Features</h2>
        <div class="space-y-4 text-gray-700 mb-8">
          <div><h3 class="text-xl font-semibold text-gray-900">Smart Junk Detection</h3><p>Spot temporary files (.tmp, .bak), stale log files, OS metadata artifacts (.DS_Store, Thumbs.db), and empty directories automatically.</p></div>
          <div><h3 class="text-xl font-semibold text-gray-900">Exact Size Analysis</h3><p>Review total disk space savings per category before taking action.</p></div>
          <div><h3 class="text-xl font-semibold text-gray-900">Safe Preview Cleanup</h3><p>Nothing is removed automatically—review and deselect any file prior to confirmation.</p></div>
          <div><h3 class="text-xl font-semibold text-gray-900">Custom Cleanup Rules</h3><p>Filter by extension, file age, or filename pattern to match your workflow.</p></div>
        </div>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Keep Folders Clean Today</h2>
        <p class="text-gray-700 mb-6">Start decluttering right now by grouping scattered downloads with <a href="/file-organizer">AI File Organizer</a> and standardizing messy filenames with <a href="/">Bulk Rename Utility</a> or <a href="/photo-renamer">Photo Renamer</a>.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <div class="space-y-4 text-gray-700 mb-8">
          <div><h3 class="font-semibold text-gray-900">What types of junk files will File Cleaner detect?</h3><p>It targets common clutter inside user-selected folders such as .tmp files, old log files, .DS_Store or Thumbs.db artifacts, zero-byte files, and outdated installers.</p></div>
          <div><h3 class="font-semibold text-gray-900">Will File Cleaner ever delete files without my confirmation?</h3><p>No. Every cleanup action displays a complete preview list with file sizes so you stay in full control before confirming.</p></div>
        </div>
        <p class="text-blue-700">Explore More: <a href="/">Bulk Rename Utility</a> · <a href="/file-organizer">AI File Organizer</a> · <a href="/photo-renamer">Photo Renamer</a> · <a href="/duplicate-finder">Duplicate Finder</a></p>
      </section>
    `
  },
  {
    path: "/blog",
    outputFile: "blog.html",
    priority: "0.8",
    changefreq: "weekly",
    title: "File Management & Bulk Renaming Blog | Bulk Rename",
    description:
      "Practical tutorials on bulk file renaming, regex patterns, AI folder organization, and photo naming best practices for Windows and Mac workflows.",
    ogType: "website",
    h1: "File Management & Bulk Renaming Blog",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        makeBreadcrumbs([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Blog", url: `${SITE_URL}/blog` }
        ]),
        {
          "@type": "CollectionPage",
          name: "Bulk Rename Utility Blog",
          url: `${SITE_URL}/blog`,
          description:
            "Guides and best practices on bulk file renaming, AI file organization, and photography workflows."
        }
      ]
    },
    staticHtml: `
      <section class="max-w-5xl mx-auto px-4 py-12">
        <h1 class="text-4xl font-bold text-center text-gray-900 mb-4">File Management &amp; Bulk Renaming Blog</h1>
        <p class="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-10">Actionable guides, naming conventions, and productivity workflows to help photographers, developers, and teams rename files faster and keep digital archives organized without uploading sensitive data.</p>
        <div class="space-y-6 mb-10">
          <article>
            <h2 class="text-2xl font-bold text-gray-900"><a href="/blog/ultimate-guide-bulk-file-renaming">The Ultimate Guide to Bulk File Renaming</a></h2>
            <p class="text-gray-600">Learn how to efficiently rename hundreds of files at once using natural language AI prompts, prefixes, sequential numbering, and regular expressions.</p>
          </article>
          <article>
            <h2 class="text-2xl font-bold text-gray-900"><a href="/blog/ai-file-organization-tips">How AI is Revolutionizing File Organization</a></h2>
            <p class="text-gray-600">Discover how artificial intelligence can automatically categorize and organize messy downloads, invoices, and project folders locally in your browser.</p>
          </article>
          <article>
            <h2 class="text-2xl font-bold text-gray-900"><a href="/blog/photo-renaming-best-practices">Photo Renaming Best Practices for Photographers</a></h2>
            <p class="text-gray-600">Professional tips for naming, dating, sequencing, and backing up photo libraries across weddings, shoots, and client archives.</p>
          </article>
        </div>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Try Our Free Local Browser Tools</h2>
        <p class="text-blue-700"><a href="/">Bulk Rename Utility</a> · <a href="/file-organizer">AI File Organizer</a> · <a href="/photo-renamer">Photo Renamer</a> · <a href="/duplicate-finder">Duplicate Finder</a> · <a href="/file-cleaner">File Cleaner</a></p>
      </section>
    `
  },
  {
    path: "/blog/ultimate-guide-bulk-file-renaming",
    outputFile: "blog/ultimate-guide-bulk-file-renaming.html",
    priority: "0.8",
    changefreq: "monthly",
    title: "Ultimate Guide to Bulk File Renaming (AI & Rules)",
    description:
      "Master bulk file renaming with prefixes, ISO dates, sequential numbering, regex patterns, and AI prompts. Keep files 100% private in your browser.",
    ogType: "article",
    h1: "The Ultimate Guide to Bulk File Renaming",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        makeBreadcrumbs([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Blog", url: `${SITE_URL}/blog` },
          {
            name: "The Ultimate Guide to Bulk File Renaming",
            url: `${SITE_URL}/blog/ultimate-guide-bulk-file-renaming`
          }
        ]),
        {
          "@type": "BlogPosting",
          headline: "The Ultimate Guide to Bulk File Renaming",
          description:
            "Learn how to efficiently rename hundreds of files at once using AI and rule-based methods.",
          image: OG_IMAGE_URL,
          datePublished: "2024-12-15",
          dateModified: "2026-12-26",
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          mainEntityOfPage: `${SITE_URL}/blog/ultimate-guide-bulk-file-renaming`
        }
      ]
    },
    staticHtml: `
      <article class="max-w-4xl mx-auto px-4 py-12">
        <p class="text-sm text-gray-500 mb-4"><a href="/">Home</a> / <a href="/blog">Blog</a> / Ultimate Guide to Bulk File Renaming</p>
        <h1 class="text-4xl font-bold text-gray-900 mb-4">The Ultimate Guide to Bulk File Renaming</h1>
        <p class="text-lg text-gray-600 mb-8">Learn how to efficiently rename hundreds of files at once using AI and rule-based methods while keeping every file private on your computer.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Why Bulk Rename Files?</h2>
        <p class="text-gray-700 mb-6">Whether you are organizing vacation photos, managing client invoices, or cleaning up a downloads folder, renaming files one by one wastes hours. Bulk file renaming tools let you standardize hundreds or thousands of filenames in seconds.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Traditional Methods vs AI-Powered Renaming</h2>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">Rule-Based Renaming</h3>
        <p class="text-gray-700 mb-4">Rule-based utilities provide deterministic operations such as find and replace, adding prefixes or suffixes, zero-padded sequential numbering, and regular expression substitutions.</p>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">AI-Powered Renaming</h3>
        <p class="text-gray-700 mb-6">Modern AI tools let you type plain-English instructions like adding an ISO date prefix, replacing spaces with underscores, or converting names to lowercase—generating a preview automatically.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Best Practices for File Naming</h2>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">1. Use Consistent Naming Conventions</h3>
        <p class="text-gray-700 mb-3">Stick to one style across each project: snake_case, kebab-case, or CamelCase.</p>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">2. Include ISO Dates (YYYY-MM-DD)</h3>
        <p class="text-gray-700 mb-3">ISO dates sort chronologically in every operating system: 2026-12-15_report.pdf.</p>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">3. Avoid Special Characters</h3>
        <p class="text-gray-700 mb-3">Stick to letters, numbers, hyphens, and underscores for cross-platform safety on Windows, macOS, and Linux.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Privacy Considerations &amp; Getting Started</h2>
        <p class="text-gray-700 mb-6">Avoid uploading private files to remote servers. <a href="/">Try Bulk Rename Utility</a> directly in your browser—100% local processing with live previews. Also explore <a href="/file-organizer">AI File Organizer</a> and <a href="/photo-renamer">Photo Renamer</a>.</p>
      </article>
    `
  },
  {
    path: "/blog/ai-file-organization-tips",
    outputFile: "blog/ai-file-organization-tips.html",
    priority: "0.8",
    changefreq: "monthly",
    title: "How AI Is Revolutionizing File Organization",
    description:
      "Learn how AI file organization automatically groups cluttered downloads, documents, and photos into clean folders locally without uploading file contents.",
    ogType: "article",
    h1: "How AI is Revolutionizing File Organization",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        makeBreadcrumbs([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Blog", url: `${SITE_URL}/blog` },
          {
            name: "How AI is Revolutionizing File Organization",
            url: `${SITE_URL}/blog/ai-file-organization-tips`
          }
        ]),
        {
          "@type": "BlogPosting",
          headline: "How AI is Revolutionizing File Organization",
          description:
            "Discover how artificial intelligence can automatically categorize and organize your messy folders.",
          image: OG_IMAGE_URL,
          datePublished: "2024-12-15",
          dateModified: "2026-12-26",
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          mainEntityOfPage: `${SITE_URL}/blog/ai-file-organization-tips`
        }
      ]
    },
    staticHtml: `
      <article class="max-w-4xl mx-auto px-4 py-12">
        <p class="text-sm text-gray-500 mb-4"><a href="/">Home</a> / <a href="/blog">Blog</a> / How AI is Revolutionizing File Organization</p>
        <h1 class="text-4xl font-bold text-gray-900 mb-4">How AI is Revolutionizing File Organization</h1>
        <p class="text-lg text-gray-600 mb-8">Discover how artificial intelligence automatically categorizes and organizes messy folders while keeping actual file contents private on your device.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">The Problem with Digital Clutter</h2>
        <p class="text-gray-700 mb-6">Photos, PDFs, screenshots, and downloads pile up daily, costing knowledge workers hours every week searching for misplaced files.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Enter AI File Organization</h2>
        <p class="text-gray-700 mb-6">Instead of manually creating folders and dragging files, AI-powered organizers understand natural language goals like sorting by project, file type, or date modified.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">How It Works</h2>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">1. File Analysis &amp; Intent Understanding</h3>
        <p class="text-gray-700 mb-4">Only file names and extensions are analyzed alongside your instructions to propose a logical folder hierarchy.</p>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">2. Human Review &amp; Local Execution</h3>
        <p class="text-gray-700 mb-6">You review and drag-adjust the suggested folder tree before moving a single file locally.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Try It Yourself</h2>
        <p class="text-gray-700">Experience privacy-first sorting with <a href="/file-organizer">AI File Organizer</a>, or pair it with <a href="/">Bulk Rename Utility</a> and <a href="/blog/ultimate-guide-bulk-file-renaming">our Bulk File Renaming Guide</a>.</p>
      </article>
    `
  },
  {
    path: "/blog/photo-renaming-best-practices",
    outputFile: "blog/photo-renaming-best-practices.html",
    priority: "0.8",
    changefreq: "monthly",
    title: "Photo Renaming Best Practices for Photographers",
    description:
      "Pro photo naming conventions using ISO dates, client/event tags, zero-padded sequences, and folder structures for effortless long-term photo archives.",
    ogType: "article",
    h1: "Photo Renaming Best Practices for Photographers",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        makeBreadcrumbs([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Blog", url: `${SITE_URL}/blog` },
          {
            name: "Photo Renaming Best Practices for Photographers",
            url: `${SITE_URL}/blog/photo-renaming-best-practices`
          }
        ]),
        {
          "@type": "BlogPosting",
          headline: "Photo Renaming Best Practices for Photographers",
          description:
            "Professional tips for naming and organizing your photo library like a pro.",
          image: OG_IMAGE_URL,
          datePublished: "2024-12-15",
          dateModified: "2026-12-26",
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: { "@id": `${SITE_URL}/#organization` },
          mainEntityOfPage: `${SITE_URL}/blog/photo-renaming-best-practices`
        }
      ]
    },
    staticHtml: `
      <article class="max-w-4xl mx-auto px-4 py-12">
        <p class="text-sm text-gray-500 mb-4"><a href="/">Home</a> / <a href="/blog">Blog</a> / Photo Renaming Best Practices</p>
        <h1 class="text-4xl font-bold text-gray-900 mb-4">Photo Renaming Best Practices for Photographers</h1>
        <p class="text-lg text-gray-600 mb-8">Professional tips for naming, sequencing, and structuring photo libraries so any shoot stays searchable for decades.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Why Photo Naming Matters</h2>
        <p class="text-gray-700 mb-6">Default camera names like IMG_1234.JPG collide across cards and cameras. Consistent naming eliminates duplicates and speeds up client delivery.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Recommended Naming Format</h2>
        <p class="text-gray-700 mb-6">Use <code>[YYYY-MM-DD]_[ClientOrEvent]_[Description]_[0001].ext</code>, for example <code>2026-12-15_Wedding_Ceremony_0042.jpg</code>, with 4-digit zero padding so files sort cleanly in every viewer.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Folder Structure &amp; Backup Tips</h2>
        <p class="text-gray-700 mb-6">Organize top-level folders by Year, subfolders by Event, and separate RAW, Edited, and Final exports. Consistent filenames make automated backup verification effortless.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Get Started</h2>
        <p class="text-gray-700">Apply these conventions in seconds with our browser-based <a href="/photo-renamer">Photo Renamer</a>, <a href="/">Bulk Rename Utility</a>, and <a href="/file-organizer">AI File Organizer</a>.</p>
      </article>
    `
  },
  {
    path: "/about",
    outputFile: "about.html",
    priority: "0.6",
    changefreq: "monthly",
    title: "About Bulk Rename Utility | Private Browser File Tools",
    description:
      "Learn about Bulk Rename Utility—an open-source, privacy-first suite of browser-based AI file renaming and organization tools with zero file uploads.",
    ogType: "website",
    h1: "About Us",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        makeBreadcrumbs([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "About Us", url: `${SITE_URL}/about` }
        ]),
        {
          "@type": "AboutPage",
          name: "About Bulk Rename Utility",
          url: `${SITE_URL}/about`,
          description:
            "Our mission, story, and privacy-first approach to browser-based bulk file renaming and organization."
        }
      ]
    },
    staticHtml: `
      <section class="max-w-4xl mx-auto px-4 py-12">
        <h1 class="text-4xl font-bold text-center text-gray-900 mb-6">About Us</h1>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Our Mission</h2>
        <p class="text-gray-700 mb-6">At Bulk Rename Utility, our mission is to simplify digital organization with powerful, intuitive, and privacy-focused browser tools that help you reclaim your time without installing bulky desktop apps or uploading private files to the cloud.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Why Choose Us?</h2>
        <div class="space-y-3 text-gray-700 mb-6">
          <div><h3 class="font-semibold text-gray-900">Privacy First</h3><p>Everything runs locally inside your browser—your files never leave your computer.</p></div>
          <div><h3 class="font-semibold text-gray-900">Lightning Fast</h3><p>Rename and sort hundreds or thousands of files in seconds with zero software installation.</p></div>
          <div><h3 class="font-semibold text-gray-900">AI Powered + Open Source</h3><p>Combine natural language AI suggestions with full rule-based control in an open-source codebase.</p></div>
        </div>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">The Story &amp; Community</h2>
        <p class="text-gray-700 mb-6">Bulk Rename Utility started as a lightweight script to organize a messy photo library and grew into a complete web suite serving users worldwide. Explore <a href="/">Bulk Rename Utility</a>, <a href="/file-organizer">AI File Organizer</a>, <a href="/photo-renamer">Photo Renamer</a>, or reach out via our <a href="/contact">Contact page</a>.</p>
      </section>
    `
  },
  {
    path: "/privacy",
    outputFile: "privacy.html",
    priority: "0.5",
    changefreq: "monthly",
    title: "Privacy Policy | Bulk Rename Utility (100% Local)",
    description:
      "Read the Bulk Rename Utility Privacy Policy. All file operations run 100% client-side in your browser with zero file uploads and transparent metadata handling.",
    ogType: "website",
    h1: "Privacy Policy",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        makeBreadcrumbs([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Privacy Policy", url: `${SITE_URL}/privacy` }
        ]),
        {
          "@type": "WebPage",
          name: "Privacy Policy",
          url: `${SITE_URL}/privacy`,
          description:
            "How Bulk Rename Utility protects your privacy with 100% local browser processing."
        }
      ]
    },
    staticHtml: `
      <section class="max-w-4xl mx-auto px-4 py-12">
        <h1 class="text-4xl font-bold text-center text-gray-900 mb-6">Privacy Policy</h1>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Our Commitment to Privacy</h2>
        <p class="text-gray-700 mb-6">At Bulk Rename Utility, your files remain your business. We built our file renaming and folder organization tools with client-side privacy as the foundation.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">100% Client-Side Processing</h2>
        <p class="text-gray-700 mb-6">Your actual file contents never leave your computer. All renaming and folder moves execute locally inside your browser using modern web APIs with no file uploads or server storage.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">What Data We Access</h2>
        <h3 class="text-xl font-semibold text-gray-900 mb-2">File Metadata Only for AI Features</h3>
        <p class="text-gray-700 mb-6">When you explicitly use AI renaming or AI folder classification, only file names (and optional size/modification date) are sent to generate suggestions. File contents are never read or transmitted.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Analytics &amp; Contact</h2>
        <p class="text-gray-700">We use minimal privacy-respecting analytics to understand page visits and feature reliability. Questions? Visit our <a href="/contact">Contact page</a> or return to <a href="/">Bulk Rename Utility</a>.</p>
      </section>
    `
  },
  {
    path: "/contact",
    outputFile: "contact.html",
    priority: "0.6",
    changefreq: "monthly",
    title: "Contact Bulk Rename Utility | Support & Feature Ideas",
    description:
      "Contact the Bulk Rename Utility team via email or GitHub Issues to report bugs, suggest new renaming rules, or get help with browser file management.",
    ogType: "website",
    h1: "Contact Us",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        organizationSchema,
        makeBreadcrumbs([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Contact Us", url: `${SITE_URL}/contact` }
        ]),
        {
          "@type": "ContactPage",
          name: "Contact Bulk Rename Utility",
          url: `${SITE_URL}/contact`,
          description: "Support channels, GitHub issues, and common questions for Bulk Rename Utility."
        }
      ]
    },
    staticHtml: `
      <section class="max-w-4xl mx-auto px-4 py-12">
        <h1 class="text-4xl font-bold text-center text-gray-900 mb-4">Contact Us</h1>
        <p class="text-lg text-gray-600 text-center mb-8">Have questions, bug reports, or feature ideas for Bulk Rename Utility? Reach out anytime—we actively improve our tools based on user feedback.</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Get in Touch</h2>
        <ul class="list-disc pl-6 space-y-2 text-gray-700 mb-6">
          <li><strong>Email:</strong> <!--email_off--><a href="mailto:contact@bulk-rename-utility.com">contact@bulk-rename-utility.com</a><!--/email_off--></li>
          <li><strong>GitHub Issues:</strong> <a href="https://github.com/XXXiaofeng/BulkRenameUtility/issues" target="_blank" rel="noopener noreferrer">Report bugs or request features on GitHub</a></li>
          <li><strong>Open Source Repository:</strong> <a href="https://github.com/XXXiaofeng/BulkRenameUtility" target="_blank" rel="noopener noreferrer">BulkRenameUtility on GitHub</a></li>
        </ul>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Common Support Questions</h2>
        <div class="space-y-3 text-gray-700 mb-6">
          <div><h3 class="font-semibold text-gray-900">Is Bulk Rename Utility really free?</h3><p>Yes. Rule-based batch renaming runs free directly in your browser. AI renaming and AI File Organizer include a free daily plan (2 runs per day, up to 50 files each run) with zero downloads or installations.</p></div>
          <div><h3 class="font-semibold text-gray-900">Is my file data safe when contacting support or using the tool?</h3><p>Absolutely. All renaming and folder organization happens locally on your computer. Your file contents never leave your browser.</p></div>
          <div><h3 class="font-semibold text-gray-900">Which browsers are supported?</h3><p>Desktop Chrome and Microsoft Edge work best thanks to full File System Access API support. Firefox and Safari have partial support.</p></div>
          <div><h3 class="font-semibold text-gray-900">Can I request new rules or contribute?</h3><p>Yes! Open an issue or pull request on our open-source GitHub repository, or explore our <a href="/privacy">Privacy Policy</a>, <a href="/about">About page</a>, and <a href="/blog">Blog tutorials</a>.</p></div>
        </div>
      </section>
    `
  }
]

export function getCanonicalUrl(routePath) {
  if (!routePath || routePath === "/") return `${SITE_URL}/`
  const normalized = routePath.replace(/\/+$/, "")
  return `${SITE_URL}${normalized}`
}

export function findRouteSeo(routePath) {
  const normalized = !routePath || routePath === "/" ? "/" : routePath.replace(/\/+$/, "")
  return SEO_ROUTES.find((r) => r.path === normalized) || null
}
