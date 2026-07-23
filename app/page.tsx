"use client"

import { motion } from "framer-motion"

export default function PortfolioWebsite() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 text-slate-800 font-sans">

      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="px-8 py-20 max-w-6xl mx-auto"
      >

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>

            <div className="mb-8 flex justify-center md:justify-start">
              <div className="p-1 rounded-[2rem] bg-gradient-to-r from-blue-500 to-cyan-400 shadow-xl">

                <img
                  src="/profile.jpg"
                  alt="Moch Afdal Dzikri Maulana"
                  className="w-48 h-48 object-cover rounded-[1.8rem]"
                />

              </div>
            </div>


            <p className="text-blue-600 font-semibold mb-3">
              IT Support • Network • Data Analyst
            </p>


            <h1 className="text-5xl font-bold leading-tight mb-6 text-slate-900">
              Moch Afdal
              <br/>
              Dzikri Maulana
            </h1>


            <p className="text-slate-600 text-lg leading-relaxed mb-8">

              Fresh Graduate S1 Teknik Informatika dengan minat pada bidang
              IT Support dan Data Analyst. Memiliki pengalaman dalam instalasi
              dan troubleshooting perangkat keras maupun perangkat lunak,
              administrasi jaringan, Windows Server, Active Directory,
              serta pengolahan data menggunakan Microsoft Excel dan SQL.

              <br/><br/>

              Memiliki kemampuan public speaking, negosiasi, komunikasi,
              berpikir analitis, cepat belajar teknologi baru, mudah beradaptasi,
              serta mampu bekerja secara mandiri maupun dalam tim.

            </p>



            <div className="flex flex-wrap gap-4">

              <a
                href="mailto:mochadm22@gmail.com"
                className="
                bg-blue-600 
                hover:bg-blue-700 
                text-white
                transition
                px-7
                py-3
                rounded-2xl
                shadow-lg
                "
              >
                Hubungi Saya
              </a>


              <a
                href="https://linkedin.com/in/moch-afdaldm/"
                target="_blank"
                className="
                border
                border-slate-300
                hover:border-blue-500
                hover:text-blue-600
                transition
                px-7
                py-3
                rounded-2xl
                "
              >
                LinkedIn
              </a>

            </div>

          </div>



          {/* PROFILE CARD */}

          <motion.div

            whileHover={{
              y:-8
            }}

            transition={{
              duration:0.3
            }}

            className="
            bg-white/70
            backdrop-blur-xl
            border
            border-slate-200
            rounded-[2rem]
            p-8
            shadow-xl
            "

          >

            <h2 className="text-2xl font-bold mb-8">
              Informasi Singkat
            </h2>


            <div className="space-y-6">


              <div>
                <p className="text-sm text-slate-400">
                  Lokasi
                </p>

                <p className="font-medium">
                  Karawang, Indonesia
                </p>
              </div>



              <div>
                <p className="text-sm text-slate-400">
                  Email
                </p>

                <p className="font-medium">
                  mochadm22@gmail.com
                </p>
              </div>



              <div>
                <p className="text-sm text-slate-400">
                  Telepon
                </p>

                <p className="font-medium">
                  083815133989
                </p>
              </div>



              <div>
                <p className="text-sm text-slate-400">
                  Fokus Bidang
                </p>

                <p className="font-medium">
                  IT Support, Network & Data Analyst
                </p>
              </div>


            </div>


          </motion.div>


        </div>

      </motion.section>



      {/* SKILLS */}

      <section className="px-8 py-20 bg-white">

        <div className="max-w-6xl mx-auto">


          <h2 className="text-3xl font-bold mb-10 text-slate-900">
            Keahlian
          </h2>


          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">


          {[
            {
              title:"Networking",
              items:[
                "MikroTik",
                "NAT",
                "DHCP",
                "Firewall",
                "Troubleshooting"
              ]
            },

            {
              title:"System",
              items:[
                "Windows Server",
                "Active Directory",
                "DNS",
                "Remote Desktop"
              ]
            },

            {
              title:"Tools",
              items:[
                "Microsoft Office",
                "Microsoft Excel",
                "Google Colab",
                "Spreadsheet"
              ]
            },

            {
              title:"Data",
              items:[
                "SQL",
                "Python",
                "Excel",
                "Data Analysis"
              ]
            }

          ].map((skill,index)=>(


            <motion.div

            key={index}

            whileHover={{
              y:-8
            }}

            className="
            bg-slate-50
            border
            border-slate-200
            rounded-3xl
            p-6
            shadow-sm
            "

            >


              <h3 className="
              text-xl
              font-semibold
              mb-4
              text-blue-600
              ">
                {skill.title}
              </h3>


              {
                skill.items.map((item,i)=>(

                  <p
                  key={i}
                  className="text-slate-600 mb-2"
                  >
                    • {item}
                  </p>

                ))
              }


            </motion.div>


          ))}


          </div>


        </div>

      </section>
            {/* PROJECT */}

      <section className="px-8 py-20 max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold mb-10 text-slate-900">
          Project
        </h2>


        <div className="grid md:grid-cols-2 gap-8">


          <motion.div

            whileHover={{
              y:-10
            }}

            transition={{
              duration:0.3
            }}

            className="
            bg-white
            border
            border-slate-200
            rounded-[2rem]
            p-8
            shadow-lg
            hover:shadow-xl
            transition
            "

          >

            <h3 className="
            text-2xl
            font-bold
            mb-5
            text-blue-600
            ">

              Role-Based Access Control (RBAC)
              Active Directory Domain Services

            </h3>



            <div className="space-y-3 text-slate-600 leading-relaxed">


              <p>
                • Merancang dan mengimplementasikan sistem
                Role Based Access Control (RBAC) menggunakan
                Active Directory Domain Services pada Windows Server.
              </p>


              <p>
                • Mengelola user account, Organizational Unit (OU),
                serta Group Policy berdasarkan hak akses pengguna.
              </p>


              <p>
                • Melakukan konfigurasi Domain Controller dan
                pengujian autentikasi pengguna pada lingkungan Active Directory.
              </p>


              <p>
                • Mengatur keamanan akses pengguna sesuai kebutuhan
                operasional untuk meningkatkan efisiensi pengelolaan sistem.
              </p>


              <p>
                • Melakukan dokumentasi sistem serta pengujian
                keamanan hak akses pengguna.
              </p>


            </div>


          </motion.div>




          <motion.div

            whileHover={{
              y:-10
            }}

            transition={{
              duration:0.3
            }}

            className="
            bg-white
            border
            border-slate-200
            rounded-[2rem]
            p-8
            shadow-lg
            hover:shadow-xl
            transition
            "

          >


            <h3 className="
            text-2xl
            font-bold
            mb-5
            text-blue-600
            ">

              Sales Data Analysis & Dashboard

            </h3>



            <div className="space-y-3 text-slate-600 leading-relaxed">


              <p>
                • Melakukan data cleaning dan validasi dataset
                penjualan menggunakan Microsoft Excel dan SQL.
              </p>


              <p>
                • Mengidentifikasi data duplikat, missing value,
                serta inkonsistensi data.
              </p>


              <p>
                • Mengolah data sebagai dasar pembuatan
                dashboard analisis penjualan.
              </p>


              <p>
                • Melakukan analisis data untuk menghasilkan
                insight yang mendukung pengambilan keputusan.
              </p>


              <p>
                • Menyusun laporan hasil analisis secara sistematis.
              </p>


            </div>


          </motion.div>


        </div>


      </section>





      {/* EXPERIENCE */}


      <section className="
      px-8
      py-20
      bg-gradient-to-r
      from-blue-50
      to-white
      ">


        <div className="max-w-6xl mx-auto">


          <h2 className="
          text-3xl
          font-bold
          mb-10
          text-slate-900
          ">
            Pengalaman
          </h2>



          <motion.div

            whileHover={{
              y:-5
            }}

            className="
            bg-white
            border
            border-slate-200
            rounded-[2rem]
            p-8
            shadow-lg
            "

          >



            <div className="
            flex
            flex-col
            md:flex-row
            md:justify-between
            mb-5
            ">


              <h3 className="
              text-2xl
              font-semibold
              text-slate-900
              ">

                PT. Naigai Shirts Indonesia

              </h3>


              <p className="
              text-blue-600
              font-semibold
              ">
                2019
              </p>


            </div>




            <p className="
            text-slate-600
            leading-relaxed
            ">


              Membantu proses produksi dan pengendalian kualitas
              (Quality Control), menjaga efisiensi alur kerja,
              serta mengembangkan kemampuan kerja sama tim,
              disiplin, komunikasi, dan tanggung jawab dalam lingkungan kerja.


            </p>


          </motion.div>



        </div>


      </section>






      {/* EDUCATION / PERSONAL VALUE */}


      <section className="
      px-8
      py-20
      max-w-6xl
      mx-auto
      ">


        <div className="
        grid
        md:grid-cols-3
        gap-6
        ">


          {[
            {
              title:"Education",
              desc:"S1 Teknik Informatika Universitas Singaperbangsa Karawang"
            },


            {
              title:"Strength",
              desc:"Problem Solving, Public Speaking, Negotiation, Adaptability"
            },


            {
              title:"Career Goal",
              desc:"Berkembang sebagai IT Support Professional dengan kemampuan analisis data"
            }

          ].map((item,index)=>(


            <motion.div

            key={index}

            whileHover={{
              scale:1.03
            }}

            className="
            bg-white
            border
            border-slate-200
            rounded-3xl
            p-6
            shadow-md
            "

            >


              <h3 className="
              text-xl
              font-bold
              mb-3
              text-blue-600
              ">
                {item.title}
              </h3>


              <p className="
              text-slate-600
              ">
                {item.desc}
              </p>


            </motion.div>


          ))}


        </div>


      </section>





      {/* FOOTER */}


      <footer className="
      border-t
      border-slate-200
      py-10
      text-center
      text-slate-500
      ">


        <p>
          © 2026 Moch Afdal Dzikri Maulana
        </p>


        <p className="text-sm mt-2">
          IT Support • Network • Data Analyst
        </p>


      </footer>


    </main>
  )
}
