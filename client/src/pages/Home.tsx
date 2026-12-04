import Hero from '@/components/home/Hero';
import Welcome from '@/components/home/Welcome';
import MissionVision from '@/components/home/MissionVision';
import Leadership from '@/components/home/Leadership';
import Organizations from '@/components/home/Organizations';
import Events from '@/components/home/Events';
import Sermons from '@/components/home/Sermons';
import LifeCollage from '@/components/home/LifeCollage';
import { Helmet } from 'react-helmet';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Kingsborough Church - Where Faith Meets Community</title>
        <meta name="description" content="Kingsborough Church is a welcoming community where faith meets life. Join us for inspiring worship, meaningful connections, and opportunities to grow." />
      </Helmet>
      <div>
        <Hero />
        <Welcome />
        <MissionVision />
        <Events />
        <Leadership />
        <Organizations />
        <Sermons />
        <LifeCollage />
      </div>
    </>
  );
};

export default Home;
