import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail, MapPin, Users, Pickaxe, Globe, FileDown, Leaf } from "lucide-react";

export default function SARCorporateSite() {

  const commodities = [
    { name: "Coal", desc: "Thermal and metallurgical coal supporting regional power and industrial markets." },
    { name: "Chrome", desc: "High‑grade chrome ore used in stainless steel production." },
    { name: "Manganese", desc: "Strategic manganese supply for global alloy and battery industries." },
    { name: "Lithium", desc: "Emerging lithium resources supporting the global energy transition." }
  ];

  const operations = [
    { name: "Mpumalanga Coal Basin", country: "South Africa" },
    { name: "North West Chrome Belt", country: "South Africa" },
    { name: "Kalahari Manganese Field", country: "South Africa" },
    { name: "Southern Africa Lithium Prospects", country: "Regional" }
  ];

  const leadership = [
    {
      name: "Siyanda Luthuli",
      role: "Founder & Executive Director",
      bio: "Entrepreneur and strategic advisor focused on mineral resource development, investment partnerships and African mining growth."
    },
    {
      name: "Operations Director",
      role: "Mining Operations",
      bio: "Responsible for operational performance, mine development and production optimisation."
    },
    {
      name: "Chief Financial Officer",
      role: "Finance & Investor Relations",
      bio: "Leads financial strategy, capital raising and investor engagement."
    },
    {
      name: "Exploration Director",
      role: "Geology & Resource Development",
      bio: "Oversees geological exploration and resource expansion across SAR projects."
    }
  ];

  return (

    <div className="min-h-screen bg-gray-100 text-gray-800">

      {/* HEADER */}
      <header className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          {/* LOGO */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-400 rounded-lg" />
            <div>
              <h1 className="text-lg font-bold">Shobane African Resources</h1>
              <p className="text-xs text-gray-300">SAR</p>
            </div>
          </div>

          <nav className="space-x-6 text-sm">
            <a href="#commodities">Commodities</a>
            <a href="#operations">Operations</a>
            <a href="#investors">Investors</a>
            <a href="#esg">ESG</a>
            <a href="#leadership">Leadership</a>
            <a href="#contact">Contact</a>
          </nav>

        </div>
      </header>


      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h2 className="text-4xl font-bold mb-6">Developing Africa's Strategic Mineral Resources</h2>

          <p className="text-gray-700 mb-6">
            Shobane African Resources (SAR) is a mineral development company focused on responsible exploration,
            extraction and supply of critical minerals across Africa.
          </p>

          <div className="flex gap-4">
            <Button>Our Operations</Button>

            <Button variant="outline" className="flex items-center gap-2">
              <FileDown size={16}/> Download Company Profile
            </Button>
          </div>
        </div>

        {/* PROFESSIONAL MINING IMAGE */}
        <motion.div
          initial={{opacity:0,y:40}}
          animate={{opacity:1,y:0}}
          transition={{duration:0.6}}
          className="bg-gray-300 rounded-2xl h-96 flex items-center justify-center text-gray-600">

          Mining Operations Photo

        </motion.div>

      </section>


      {/* PHOTO SECTION */}
      <section className="bg-gray-200 py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h3 className="text-3xl font-bold mb-12 text-center">Our Mining Operations</h3>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-gray-300 h-64 rounded-xl flex items-center justify-center">Open Pit Mine</div>

            <div className="bg-gray-300 h-64 rounded-xl flex items-center justify-center">Processing Plant</div>

            <div className="bg-gray-300 h-64 rounded-xl flex items-center justify-center">Exploration Drilling</div>

          </div>

        </div>

      </section>


      {/* COMMODITIES */}
      <section id="commodities" className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h3 className="text-3xl font-bold mb-12 text-center">Commodities</h3>

          <div className="grid md:grid-cols-4 gap-8">

            {commodities.map((c,i)=>(

              <Card key={i} className="rounded-2xl shadow">

                <CardContent className="p-6 space-y-4">

                  <Pickaxe/>

                  <h4 className="font-semibold">{c.name}</h4>

                  <p className="text-sm text-gray-700">{c.desc}</p>

                </CardContent>

              </Card>

            ))}

          </div>

        </div>

      </section>


      {/* INTERACTIVE MAP */}
      <section id="operations" className="bg-gray-200 py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h3 className="text-3xl font-bold mb-10 text-center">African Operations Map</h3>

          <div className="bg-gray-300 h-96 rounded-2xl flex items-center justify-center mb-12">

            Interactive Africa Map (Mapbox / Google Maps integration)

          </div>


          <div className="grid md:grid-cols-4 gap-8">

            {operations.map((o,i)=>(

              <Card key={i} className="rounded-2xl shadow">

                <CardContent className="p-6 space-y-3">

                  <MapPin/>

                  <h4 className="font-semibold">{o.name}</h4>

                  <p className="text-sm text-gray-700">{o.country}</p>

                </CardContent>

              </Card>

            ))}

          </div>

        </div>

      </section>


      {/* INVESTORS */}
      <section id="investors" className="py-20">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h3 className="text-3xl font-bold mb-6">Investor Relations</h3>

          <p className="text-gray-700 mb-10">
            SAR partners with investors, commodity traders and strategic mining operators
            to unlock Africa's mineral potential.
          </p>

          <div className="grid md:grid-cols-3 gap-8">

            <Card className="shadow">

              <CardContent className="p-6 space-y-4">

                <FileDown/>

                <h4 className="font-semibold">Investor Presentation</h4>

                <Button variant="outline">Download</Button>

              </CardContent>

            </Card>

            <Card className="shadow">

              <CardContent className="p-6 space-y-4">

                <FileDown/>

                <h4 className="font-semibold">Company Profile</h4>

                <Button variant="outline">Download</Button>

              </CardContent>

            </Card>

            <Card className="shadow">

              <CardContent className="p-6 space-y-4">

                <Globe/>

                <h4 className="font-semibold">Joint Venture Opportunities</h4>

                <Button>Partner With Us</Button>

              </CardContent>

            </Card>

          </div>

        </div>

      </section>


      {/* ESG */}
      <section id="esg" className="bg-gray-200 py-20">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <Leaf className="mx-auto mb-4" size={36}/>

          <h3 className="text-3xl font-bold mb-6">ESG & Sustainability</h3>

          <p className="text-gray-700">
            Shobane African Resources is committed to responsible mining practices, environmental
            stewardship and community development. Our ESG strategy focuses on safe mining,
            reduced environmental impact and meaningful socio‑economic benefits for host
            communities.
          </p>

        </div>

      </section>


      {/* LEADERSHIP */}
      <section id="leadership" className="py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h3 className="text-3xl font-bold mb-12 text-center">Executive Leadership</h3>

          <div className="grid md:grid-cols-4 gap-8">

            {leadership.map((l,i)=>(

              <Card key={i} className="shadow">

                <CardContent className="p-6 text-center space-y-4">

                  <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto" />

                  <h4 className="font-semibold">{l.name}</h4>

                  <p className="text-sm font-medium">{l.role}</p>

                  <p className="text-xs text-gray-600">{l.bio}</p>

                </CardContent>

              </Card>

            ))}

          </div>

        </div>

      </section>


      {/* CONTACT */}
      <section id="contact" className="bg-gray-900 text-white py-20">

        <div className="max-w-xl mx-auto px-6">

          <h3 className="text-3xl font-bold mb-6 text-center">Contact SAR</h3>

          <form className="space-y-4">

            <input className="w-full p-3 rounded-xl text-black" placeholder="Name"/>

            <input className="w-full p-3 rounded-xl text-black" placeholder="Email" type="email"/>

            <textarea className="w-full p-3 rounded-xl text-black" placeholder="Message" rows="4"/>

            <Button className="w-full flex items-center justify-center gap-2">

              <Mail size={16}/> Send Message

            </Button>

          </form>

          <p className="text-xs text-gray-400 text-center mt-4">
            Form can be integrated with EmailJS, Formspree or a backend email API.
          </p>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="py-8 text-center text-sm text-gray-500">

        © {new Date().getFullYear()} Shobane African Resources (SAR). All rights reserved.

      </footer>

    </div>

  );
}
