/* eslint-disable react-refresh/only-export-components */
import { FaGithubSquare, FaHome, FaPhone } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { FaFacebook, FaLinkedin, FaTwitter,FaKaggle } from 'react-icons/fa6';
import { SectionWrapper } from '../hoc';
import { cibLeetcode } from '@coreui/icons';
import CIcon from '@coreui/icons-react';
const Footer = () => {
  return (
    <footer className='dark:bg-dark'>
      <div
        className='container mx-auto grid grid-cols-1 
            md:grid-cols-2 gap-12'
      >
        <div className='flex flex-col'>
          <div className='flex mb-4'>
            <FaHome size={20} style={{ color: '#fff', marginRight: '2rem' }} />
            <div className='text-xl leading-none'>
              <p>Khanna</p>
              <p>Punjab.</p>
            </div>
          </div>

          <div className='flex mb-4 text-lg font-semibold'>
            <h4>
              <FaPhone
                size={20}
                style={{ color: '#fff', marginRight: '2rem' }}
              />
            </h4>
            <p>+91 8968515468</p>
          </div>

          <div className='flex mb-4  text-lg font-semibold'>
            <h4>
              <MdEmail
                size={20}
                style={{ color: '#fff', marginRight: '2rem' }}
              />
            </h4>
            <p>gerarounak890@gmail.com</p>
          </div>
        </div>

        <div>
          <h3 className='text-xl font-bold mb-2'>About Me</h3>
          <p>
            Passionate AI Engineer | Crafting Innovative Solutions
            Across Machine Learning & Software Development
          </p>
          <div className='flex space-x-4 mt-4'>
            {/* ------------------------------------------------------------------------------------------ */}
            <a
              href='https://leetcode.com/u/rgera1/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <CIcon icon={cibLeetcode} className='text-white text-3xl hover:text-gray-300' />
            </a>
            {/* ------------------------------------------------------------------------------------------ */}

            <a
              href='https://www.kaggle.com/rounak123'
              target='_blank'
              rel='noopener noreferrer'
            >
              <FaKaggle
                className='text-white text-3xl
                            hover:text-gray-300'
              />
            </a>
            <a
              href='https://github.com/rounak890'
              target='_blank'
              rel='noopener noreferrer'
            >
              <FaGithubSquare
                className='text-white text-3xl
                            hover:text-gray-300'
              />
            </a>
            <a
              href='https://www.linkedin.com/in/rounak-gera-229a46287/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <FaLinkedin
                className='text-white text-3xl
                            hover:text-gray-300'
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SectionWrapper(Footer, 'footer');
