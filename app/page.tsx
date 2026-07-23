"use client"

import { motion } from "framer-motion"

export default function PortfolioWebsite() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="px-8 py-20 max-w-6xl mx-auto"
      >
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="mb-8 flex justify-center md:justify-start">
              <img
                src="/profile.jpg"
                alt="Moch Afdal Dzikri Maulana"
                className="w-48 h-48 object-cover rounded-3xl border-4 border-blue-500 shadow-2xl"
              />
            </div>

            <p className="text-blue-400 font-semibold mb-3">
              IT Support/IT Helpdesk, Network & Data Analsyt
            </p>

            <h1 className="text-5xl font-bold leading-tight mb-6">
              Moch Afdal Dzikri Maulana
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Fresh Graduate S1 Teknik Informatika dengan minat di bidang IT Support dan Data Analyst,
              Memiliki pemahaman dalam instalasi dan troubleshooting perangkat keras maupun perangkat lunak, 
              administrasi jaringan dasar, serta pengelolaan sistem berbasis Windows Server dan Active Directory.
              Menguasai pengolahan dan analisis data menggunakan Microsoft Excel dan SQL untuk mendukung pengambilan keputusan. 
              Memiliki kemampuan public speaking, negosiasi, komunikasi yang baik, berpikir analitis, cepat mempelajari hal baru, 
              mudah beradaptasi, serta mampu bekerja secara mandiri maupun dalam tim untuk memberikan solusi yang efektif.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:mochadm22@gmail.com"
                className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-2xl font-medium"
              >
                Hubungi Saya
              </a>

              <a
                href="https://linkedin.com/in/moch-afdaldm/"
                target="_blank"
                className="border border-gray-700 hover:border-blue-400 transition px-6 py-3 rounded-2xl font-medium"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-2xl"
          >
            <h2 className="text-2xl font-bold mb-6">Informasi Singkat</h2>

            <div className="space-y-4 text-gray-300">
              <div>
                <p className="text-gray-500 text-sm">Lokasi</p>
                <p>Karawang, Indonesia</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Email</p>
                <p>mochadm22@gmail.com</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Telepon</p>
                <p>083815133989</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Fokus Bidang</p>
                <p>IT Support/IT Helpdesk, Network & Data Analsyt</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Skills */}
      <section className="px-8 py-16 bg-gray-900/40">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-10">Keahlian</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Networking",
                items: ["MikroTik", "NAT", "DHCP", "Firewall", "Troubleshooting"],
              },
              {
                title: "System",
                items: ["Windows Server", "Active Directory", "DNS", "Remote Desktop"],
              },
              {
                title: "Tools",
                items: ["Microsoft Office", "Microsoft Excel", "Google Colab", "SpreadSheet"],
              },
              {
                title: "Data",
                items: ["SQL", "Python", "Excel","Spreadsheet"],
              },
            ].map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
              >
                <h3 className="text-xl font-semibold mb-4 text-blue-400">
                  {skill.title}
                </h3>

                <div className="space-y-2 text-gray-300">
                  {skill.items.map((item, idx) => (
                    <p key={idx}>• {item}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="px-8 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Project</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="bg-gray-900 border border-gray-800 rounded-3xl p-8 hover:border-blue-400 transition"
          >
            <h3 className="text-2xl font-bold mb-4 text-blue-400">
              Implementation of Role-Based Access Control (RBAC) Using Active Directory Domain Services
            </h3>

            <div className="space-y-3 text-gray-300 leading-relaxed">
              <p>• Merancang dan mengimplementasikan sistem Role Based Access Control (RBAC) menggunakan
                   Active Directory Domain Services pada Windows Server</p>
              <p>• Mengelola user account, organizational unit (OU), dan group policy berdasarkan peran pengguna</p>
              <p>• Mengatur hak akses pengguna sesuai kebutuhan operasional sekolah untuk meningkatkan
                   keamanan dan efisiensi pengelolaan sistem</p>
              <p>• Melakukan konfigurasi domain controller dan pengujian autentikasi pengguna pada lingkungan
                   Active Directory</p>
              <p>• Melakukan dokumentasi sistem dan pengujian keamanan akses penggunay</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="bg-gray-900 border border-gray-800 rounded-3xl p-8 hover:border-blue-400 transition"
          >
            <h3 className="text-2xl font-bold mb-4 text-blue-400">
              Sales Data Analysis & Dashboard
            </h3>

            <div className="space-y-3 text-gray-300 leading-relaxed">
              <p>• Melakukan data cleaning dan validasi dataset penjualan menggunakan Microsoft Excel dan SQL</p>
              <p>• Mengidentifikasi data duplikat, missing values, dan inkonsistensi data untuk meningkatkan kualitas
                   dataset</p>
              <p>• Mendukung proses pengolahan data sebagai dasar pembuatan dashboard analisis penjualan</p>
              <p>• Berkolaborasi dengan tim dalam proses analisis data dan visualisasi informasi bisnis</p>
              <p>• Membantu penyusunan insight berdasarkan hasil pengolahan data</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience */}
      <section className="px-8 py-20 bg-gray-900/40">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-10">Pengalaman</h2>

          <div className="space-y-8">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gray-900 border border-gray-800 rounded-3xl p-8"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-2xl font-semibold">PT. Naigai Shirts Indonesia</h3>
                <p className="text-blue-400">2019</p>
              </div>

              <p className="text-gray-300 leading-relaxed">
                Membantu proses produksi dan pengendalian kualitas (quality control), menjaga efisiensi alur kerja, serta mengembangkan kemampuan kerja sama tim, disiplin, dan tanggung jawab.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 px-8 py-10 text-center text-gray-400">
        <p>© 2026 Moch Afdal Dzikri Maulana</p>
      </footer>
    </div>
  )
}
