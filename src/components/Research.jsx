import { Tilt } from 'react-tilt';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import SectionWrapper from '../hoc/SectionWrapper';
import { research } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import ReactReadMoreReadLess from 'react-read-more-read-less';

const ResearchCard = ({ index, title, publication, role, points }) => {
  return (
    <motion.div variants={fadeIn('up', 'spring', index * 0.5, 0.75)}>
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full'
      >
        <div className='mt-2'>
          <h3 className='text-white font-bold text-[18px]'>{title}</h3>

          <p className='text-secondary text-[13px] mt-1'>
            {publication} • <span className='text-yellow-100'>{role}</span>
          </p>

          <div className='mt-3 text-secondary text-[14px]'>
            <ReactReadMoreReadLess
              charLimit={120}
              readMoreText={'Read more ▼'}
              readLessText={'Read less ▲'}
              readMoreClassName={'text-yellow-100'}
              readLessClassName={'text-yellow-100'}
            >
              {points.join(' ')}
            </ReactReadMoreReadLess>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Research = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    slidesToShow: 3, // research looks better with 2
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1025,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My academic work</p>
        <h2 className={styles.sectionHeadText}>Research.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn('', '', 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          These research works reflect my experience in deep learning,
          computer vision, and applied AI. My focus has been on building
          efficient ensemble models and improving performance metrics on
          real-world medical imaging datasets.
        </motion.p>
      </div>

      <div className='mt-20 gap-7'>
        <Slider {...settings}>
          {research.map((item, index) => (
            <ResearchCard key={`research-${index}`} index={index} {...item} />
          ))}
        </Slider>
      </div>
    </>
  );
};

export default SectionWrapper(Research, 'research');