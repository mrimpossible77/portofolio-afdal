"use client"

import { motion } from "framer-motion"

export default function PortfolioWebsite() {

  return (

    <main className="
    min-h-screen
    bg-gradient-to-br
    from-slate-50
    via-white
    to-blue-50
    text-slate-800
    font-sans
    ">


      {/* HERO SECTION */}

      <motion.section

        initial={{
          opacity:0,
          y:40
        }}

        animate={{
          opacity:1,
          y:0
        }}

        transition={{
          duration:0.8
        }}

        className="
        px-8
        py-20
        max-w-6xl
        mx-auto
        "

      >


        <div className="
        grid
        md:grid-cols-2
        gap-12
        items-center
        ">



          {/* PROFILE */}


          <div>


            <div className="
            mb-8
            flex
            justify-center
            md:justify-start
            ">


              <div className="
              p-1
              rounded-[2rem]
              bg-gradient-to-r
              from-blue-500
              to-cyan-400
              shadow-xl
              ">


                <img

                  src="/MochAfdal.jpg"

                  alt="Moch Afdal Dzikri Maulana"

                  className="
                  w-48
                  h-48
                  object-cover
                  rounded-[1.8rem]
                  "

                />


              </div>


            </div>




            <p className="
            text-blue-600
            font-semibold
            mb-3
            ">

              IT Support • Network • Data Analyst

            </p>




            <h1 className="
            text-5xl
            font-bold
            leading-tight
            mb-6
            text-slate-900
            ">

              Moch Afdal
              <br/>
              Dzikri Maulana

            </h1>




            <p className="
            text-slate-600
            text-lg
            leading-relaxed
            mb-8
            ">


              Fresh Graduate S1 Teknik Informatika dengan fokus
              pada bidang IT Support, Network, dan Data Analyst.

              Memiliki pengalaman dalam troubleshooting hardware
              maupun software, administrasi jaringan, konfigurasi
              Windows Server, Active Directory, serta pengolahan
              data menggunakan Microsoft Excel dan SQL.


              <br/><br/>


              Memiliki kemampuan public speaking, negosiasi,
              komunikasi, berpikir analitis, cepat belajar teknologi
              baru, mudah beradaptasi, serta mampu bekerja secara
              mandiri maupun dalam tim.


            </p>





            <div className="
            flex
            flex-wrap
            gap-4
            ">



              <a

                href="mailto:mochadm22@gmail.com"

                className="
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-7
                py-3
                rounded-2xl
                shadow-lg
                transition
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
                px-7
                py-3
                rounded-2xl
                transition
                "

              >

                LinkedIn

              </a>



            </div>



          </div>







          {/* INFORMATION CARD */}



          <motion.div

            whileHover={{
              y:-8
            }}

            className="
            bg-white/80
            backdrop-blur-xl
            border
            border-slate-200
            rounded-[2rem]
            p-8
            shadow-xl
            "

          >



            <h2 className="
            text-2xl
            font-bold
            mb-8
            ">

              Informasi Singkat

            </h2>




            <div className="
            space-y-6
            ">



              <div>

                <p className="
                text-sm
                text-slate-400
                ">
                  Lokasi
                </p>

                <p className="font-medium">
                  Karawang, Indonesia
                </p>

              </div>





              <div>

                <p className="
                text-sm
                text-slate-400
                ">
                  Email
                </p>

                <p className="font-medium">
                  mochadm22@gmail.com
                </p>

              </div>





              <div>

                <p className="
                text-sm
                text-slate-400
                ">
                  Telepon
                </p>

                <p className="font-medium">
                  083815133989
                </p>

              </div>





              <div>

                <p className="
                text-sm
                text-slate-400
                ">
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








      {/* SKILLS SECTION */}



      <section className="
      px-8
      py-20
      bg-white
      ">



        <div className="
        max-w-6xl
        mx-auto
        ">



          <h2 className="
          text-3xl
          font-bold
          mb-10
          text-slate-900
          ">

            Keahlian

          </h2>





          <div className="
          grid
          md:grid-cols-2
          lg:grid-cols-4
          gap-6
          ">



          {
            [

              {
                title:"Networking",
                items:[
                  "MikroTik",
                  "Cisco Packet Tracer",
                  "DHCP",
                  "NAT",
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
                  "Group Policy",
                  "Remote Desktop"
                ]
              },


              {
                title:"Data",
                items:[
                  "SQL",
                  "Microsoft Excel",
                  "Python",
                  "Data Analysis"
                ]
              },


              {
                title:"Tools",
                items:[
                  "Microsoft Office",
                  "Google Colab",
                  "Spreadsheet",
                  "Database"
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

                    className="
                    text-slate-600
                    mb-2
                    "

                    >

                      • {item}

                    </p>


                  ))
                }




              </motion.div>



            ))
          }



          </div>



        </div>



      </section>

        {/* PROJECT SECTION */}

      <section className="
      px-8
      py-20
      max-w-6xl
      mx-auto
      ">


        <h2 className="
        text-3xl
        font-bold
        mb-10
        text-slate-900
        ">

          Project

        </h2>



        <div className="
        grid
        md:grid-cols-2
        gap-8
        ">




          {/* RBAC PROJECT */}


          <motion.div

          whileHover={{
            y:-10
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


            <h3 className="
            text-2xl
            font-bold
            text-blue-600
            mb-5
            ">

              Role-Based Access Control (RBAC)
              Active Directory Domain Services

            </h3>



            <div className="
            space-y-3
            text-slate-600
            leading-relaxed
            ">



              <p>
                • Merancang dan mengimplementasikan sistem Role-Based Access Control (RBAC) menggunakan Active Directory Domain Services pada Windows Server.
              </p>


              <p>
                • Melakukan konfigurasi Domain Controller, User Account, Organizational Unit (OU), dan Group Policy.
              </p>


              <p>
                • Mengatur hak akses pengguna berdasarkan role seperti Admin, Guru, Staff TU, dan Siswa.
              </p>


              <p>
                • Melakukan pengujian autentikasi serta keamanan akses pengguna dalam lingkungan Active Directory.
              </p>


              <p>
                • Membuat dokumentasi konfigurasi sistem untuk mendukung pengelolaan jaringan.
              </p>


            </div>


          </motion.div>







          {/* DATA PROJECT */}



          <motion.div

          whileHover={{
            y:-10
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



            <h3 className="
            text-2xl
            font-bold
            text-blue-600
            mb-5
            ">


              Sales Data Analysis & Dashboard


            </h3>



            <div className="
            space-y-3
            text-slate-600
            leading-relaxed
            ">


              <p>
                • Melakukan data cleaning dan validasi dataset menggunakan Microsoft Excel dan SQL.
              </p>


              <p>
                • Mengidentifikasi data duplikat, missing value, dan inkonsistensi data.
              </p>


              <p>
                • Melakukan pengolahan dataset untuk menghasilkan insight bisnis.
              </p>


              <p>
                • Membantu proses analisis dan visualisasi data untuk mendukung pengambilan keputusan.
              </p>


              <p>
                • Menyusun laporan hasil analisis secara sistematis.
              </p>



            </div>


          </motion.div>




        </div>



      </section>









      {/* EXPERIENCE & LEADERSHIP */}



      <section className="
      px-8
      py-20
      bg-gradient-to-r
      from-blue-50
      to-white
      ">



      <div className="
      max-w-6xl
      mx-auto
      ">


      <h2 className="
      text-3xl
      font-bold
      mb-10
      text-slate-900
      ">

        Experience & Leadership

      </h2>





      <div className="
      grid
      md:grid-cols-2
      gap-8
      ">





      {/* ORGANIZATION */}



      <motion.div

      whileHover={{
        y:-8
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


      <h3 className="
      text-2xl
      font-bold
      text-blue-600
      mb-4
      ">


      Ketua Pelaksana Seminar Nasional
      Legislatif School


      </h3>



      <p className="
      text-slate-500
      mb-5
      ">


      Badan Legislatif Mahasiswa | 2024 - 2025


      </p>



      <div className="
      space-y-3
      text-slate-600
      ">


      <p>
        • Memimpin pelaksanaan seminar nasional mulai dari tahap perencanaan, koordinasi, hingga evaluasi kegiatan.
      </p>


      <p>
        • Mengkoordinasikan anggota panitia dan memastikan setiap divisi menjalankan tugas sesuai timeline.
      </p>


      <p>
        • Melakukan komunikasi dan negosiasi dengan pihak internal maupun eksternal.
      </p>


      <p>
        • Mengelola kebutuhan operasional kegiatan agar berjalan sesuai target.
      </p>



      </div>


      </motion.div>








      {/* WORK EXPERIENCE */}



      <motion.div

      whileHover={{
        y:-8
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



      <h3 className="
      text-2xl
      font-bold
      text-blue-600
      mb-4
      ">


      PT. Naigai Shirts Indonesia


      </h3>



      <p className="
      text-slate-500
      mb-5
      ">

      Quality Control | 2019

      </p>




      <p className="
      text-slate-600
      leading-relaxed
      ">


      Membantu proses produksi dan pengendalian kualitas
      (Quality Control), memastikan produk sesuai standar,
      serta meningkatkan kemampuan disiplin, ketelitian,
      kerja sama tim, dan tanggung jawab.


      </p>



      </motion.div>





      </div>


      </div>


      </section>









      {/* CERTIFICATION */}



      <section className="
      px-8
      py-20
      max-w-6xl
      mx-auto
      ">



      <h2 className="
      text-3xl
      font-bold
      mb-10
      text-slate-900
      ">


      Certification & Training


      </h2>





      <div className="
      grid
      md:grid-cols-3
      gap-6
      ">



      {[

      {
        title:"Junior Network Administrator",
        desc:"Sertifikasi BNSP bidang jaringan komputer dengan kompetensi administrasi jaringan, konfigurasi perangkat jaringan, dan troubleshooting."
      },


      {
        title:"Data Analytics & GenAI - RevoU",
        desc:"Pelatihan analisis data, pengolahan dataset, penggunaan tools analisis, serta penerapan Generative AI untuk mendukung proses kerja."
      },


      {
        title:"Data Analytics - Yureka Education Center",
        desc:"Pelatihan pengolahan dan analisis data menggunakan pendekatan data-driven untuk menghasilkan insight."
      }



      ].map((cert,index)=>(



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
      text-blue-600
      mb-3
      ">

      {cert.title}


      </h3>


      <p className="
      text-slate-600
      leading-relaxed
      ">

      {cert.desc}

      </p>


      </motion.div>


      ))}



      </div>


      </section>









      {/* EDUCATION */}



      <section className="
      px-8
      py-20
      bg-white
      ">



      <div className="
      max-w-6xl
      mx-auto
      ">



      <h2 className="
      text-3xl
      font-bold
      mb-10
      ">


      Education & Personal Value


      </h2>




      <div className="
      grid
      md:grid-cols-3
      gap-6
      ">



      {[

      {
        title:"Education",
        desc:"S1 Teknik Informatika Universitas Singaperbangsa Karawang (2022 - 2026)"
      },


      {
        title:"Strength",
        desc:"Public Speaking, Negotiation, Problem Solving, Adaptability, Teamwork"
      },


      {
        title:"Career Goal",
        desc:"Berkembang sebagai IT Support Professional dengan kemampuan Network dan Data Analysis"
      }


      ].map((item,index)=>(


      <motion.div

      key={index}

      whileHover={{
        scale:1.03
      }}

      className="
      bg-slate-50
      border
      border-slate-200
      rounded-3xl
      p-6
      "

      >


      <h3 className="
      text-xl
      font-bold
      text-blue-600
      mb-3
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


      <p className="
      text-sm
      mt-2
      ">

      IT Support • Network • Data Analyst

      </p>


      </footer>



    </main>


  )
}
