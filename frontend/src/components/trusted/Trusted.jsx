import React from 'react';
import './_trusted.scss';
import {
  amazon,
  slack,
  discord,
  stackOverflow,
  bitcoin,
  google,
  reddit,
  adobe,
  github,
  mastercard,
} from './images';

const Trusted = () => {
  return (
    <div className="trust">
      <div className="max__width">
        <div className='marquee' >
          <div className="companies">
            <img src={amazon} alt="vector-1" className="img img-1" />
            <img src={slack} alt="vector-2" className="img img-2" />
            <img src={discord} alt="vector-3" className="img img-3" />
            <img src={stackOverflow} alt="vector-4" className="img img-4" />
            <img src={bitcoin} alt="vector-5" className="img img-5" />
            <img src={google} alt="vector-6" className="img img-6" />
            <img src={reddit} alt="vector-7" className="img img-7" />
            <img src={adobe} alt="vector-8" className="img img-8" />
            <img src={github} alt="vector-9" className="img img-9" />
            <img src={mastercard} alt="vector-10" className="img img-10" />
          </div>
          <div className="companies">
            <img src={amazon} alt="vector-1" className="img img-1" />
            <img src={slack} alt="vector-2" className="img img-2" />
            <img src={discord} alt="vector-3" className="img img-3" />
            <img src={stackOverflow} alt="vector-4" className="img img-4" />
            <img src={bitcoin} alt="vector-5" className="img img-5" />
            <img src={google} alt="vector-6" className="img img-6" />
            <img src={reddit} alt="vector-7" className="img img-7" />
            <img src={adobe} alt="vector-8" className="img img-8" />
            <img src={github} alt="vector-9" className="img img-9" />
            <img src={mastercard} alt="vector-10" className="img img-10" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trusted;
