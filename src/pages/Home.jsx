import Hero from '../components/Hero/Hero'
import Services from '../components/Services/Services'
import FreeKundli from '../components/FreeKundli/FreeKundli'
import Courses from '../components/Courses/Courses'
import Banner from '../components/Banner/Banner'
import Store from '../components/Store/Store'
import Creator from '../components/Creator/Creator'
import TrustedBy from '../components/TrustedBy/TrustedBy'
import Videos from '../components/Videos/Videos'
import Stats from '../components/Stats/Stats'
import Testimonials from '../components/Testimonials/Testimonials'
import Blogs from '../components/Blogs/Blogs'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <FreeKundli />
      <Courses />
      <Banner />
      <Store />
      <Creator />
      <TrustedBy />
      <Stats />
      <Videos />
      <Testimonials />
      <Blogs />
    </>
  )
}
