import React from 'react'
import '@fortawesome/fontawesome-free/css/all.min.css';
const Footer = () => {
    const date = new Date()
    const year = date.getFullYear()
  return (
    <footer >
{/*         
            <hr className='text-purple-500 text-2xl mt-5 mb-5 ml-30 mr-40 min-w-150  '/> */}
            
            <hr className='text-purple-500 text-2xl mt-5 min-w-70 ml-20 mr-20  '/>
        <div className='flex justify-between min-w-50'>
             <a href="https://blockchainx.tech/" className='min-w-30'>
            <h2 className=' mt-10 ml-19 cursor-pointer min-w-50  '>&copy;{year} BlockchainX Tech</h2>
            </a>
        
        <ul  className='flex mt-10 pb-9 mr-55 justify-between max-w-20'>
            <li className='mr-2 ml-2'>
                <a  target="_blank" href="https://www.linkedin.com/company/blockchainx/">
                  <i className="fab fa-linkedin w-6 h-6 fa-1x" ></i>   
                </a>
             </li>
            <li className='mr-2 ml-2'>
                <a href="https://x.com/Blockchainxtech">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 150" className="w-6 h-6 fill-white">
                    <g 
                    fillRule="nonzero"
                        stroke="none"
                        strokeWidth="1"
                        strokeLinecap="butt"
                        strokeLinejoin="miter"
                        strokeMiterlimit="10"
                        fontFamily="none"
                        fontWeight="none"
                        fontSize="none"
                        textAnchor="none"
                        style={{ mixBlendMode: "normal" }}
                    >
                        <g transform="scale(5.12,5.12)">
                        <path d="M5.91992,6l14.66211,21.375l-14.35156,16.625h3.17969l12.57617,-14.57812l10,14.57813h12.01367l-15.31836,-22.33008l13.51758,-15.66992h-3.16992l-11.75391,13.61719l-9.3418,-13.61719zM9.7168,8h7.16406l23.32227,34h-7.16406z"></path>
                        </g>
                    </g>
                    </svg>
                    
                 </a>
                </li>
                <li className='mr-2 ml-2'>
                    <a  target="_blank" href="https://www.instagram.com/blockchainxtech/">
                       
                         <i className="fab fa-instagram w-6 h-6"></i>
                    </a>
                </li>
                <li className='mr-2 ml-2'>
                    <a  target="_blank" href="https://www.youtube.com/channel/UCUYbLRK5Sc6BjErGvyyT7Lg">
                            <i className="fab fa-youtube w-6 h-6"></i>
                                </a>
                            </li>
                            <li className='mr-2 ml-2'>
                                <a target="_blank" href="https://www.facebook.com/blockchainxtech/">
                                    <i className="fab fa-facebook w-6 h-6"></i>
                                </a>
                            </li>
                            <li className='mr-2 ml-2'>
                                <a target="_blank" href="https://t.me/yokeshsankar">
                                    <i className='fab fa-telegram w-6 h-6'></i>
                                </a>
                            </li>
                        </ul>
                        </div>
    </footer>
  )
}

export default Footer