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
              Junior IT Network / IT Support
            </p>

            <h1 className="text-5xl font-bold leading-tight mb-6">
              Moch Afdal Dzikri Maulana
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Fresh graduate Teknik Informatika dengan fokus pada jaringan komputer dan IT support.
              Memiliki pengalaman dalam konfigurasi dan troubleshooting jaringan menggunakan MikroTik,
              monitoring jaringan, serta analisis data menggunakan Microsoft Excel, SQL, dan Power BI.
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
                <p>IT Support, Network, Troubleshooting</p>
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
                items: ["Cisco Packet Tracer", "Microsoft Excel"],
              },
              {
                title: "Data",
                items: ["SQL", "Power BI", "Data Analysis"],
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
              Network Traffic Analysis & Monitoring
            </h3>

            <div className="space-y-3 text-gray-300 leading-relaxed">
              <p>• Konfigurasi jaringan menggunakan MikroTik (NAT, DHCP, Firewall)</p>
              <p>• Mendesain topologi jaringan menggunakan Cisco Packet Tracer</p>
              <p>• Monitoring traffic untuk identifikasi penggunaan bandwidth</p>
              <p>• Troubleshooting jaringan untuk meningkatkan stabilitas koneksi</p>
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
              <p>• Mengolah dataset 10.000+ baris menggunakan Excel dan SQL</p>
              <p>• Query data untuk validasi dan eksplorasi informasi</p>
              <p>• Membuat dashboard interaktif menggunakan Power BI</p>
              <p>• Analisis tren penjualan dan profit produk</p>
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
