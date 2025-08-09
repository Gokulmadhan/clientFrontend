import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

const Database = () => {
  const [status, setStatus] = useState('Fresher');
  const [experienceYears, setExperienceYears] = useState('');
  const [appliedRole, setAppliedRole] = useState('');
  const [customRole, setCustomRole] = useState('');
  const [resume, setResume] = useState(null);
  const [form, setForm] = useState({ name: '', mobile: '', email: '', location: '' });

  const navigate = useNavigate();

  const roles = [
    'Data Entry / Data Analyst', 'BPO', 'Web Developer', 'Digital Marketing', 'Mortgage',
    'Medical Billing', 'Tele Marketing', 'Medical Coding', 'Tutor', 'Accountants', 'Admin',
    'Bank / Financial / Insurance / Mobile Shop', 'Hospital / Pharmacy', 'Project Management',
    'System', 'Mill', 'Courier', 'Others'
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const finalRole = appliedRole === 'Others' ? customRole : appliedRole;

    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('mobile', form.mobile);
    formData.append('email', form.email);
    formData.append('location', form.location);
    formData.append('status', status);
    formData.append('experienceYears', status === 'Experience' ? experienceYears : '0');
    formData.append('appliedRole', finalRole);
    if (resume) formData.append('resume', resume);

    try {
      await API.post('/', formData);
      navigate('/clients');
    } catch (err) {
      alert('Submission failed');
      console.error(err);
    }
  };

  const swiperImages = [
    'https://source.unsplash.com/random/300x300?tech',
    'https://source.unsplash.com/random/300x300?coding',
    'https://source.unsplash.com/random/300x300?office',
    'https://source.unsplash.com/random/300x300?career'
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4 items-start justify-center min-h-screen">
      {/* Left Swiper */}
      <div className="hidden lg:block w-1/4">
        <Swiper
          direction="vertical"
          modules={[Autoplay]}
          autoplay={{ delay: 2000 }}
          loop
          spaceBetween={20}
          slidesPerView={2}
        >
          {swiperImages.map((src, index) => (
            <SwiperSlide key={index}>
              <img src={src} alt={`slide-${index}`} className="rounded shadow-md" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Form Center */}
      <div className="w-full lg:w-2/4 bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-3xl font-semibold mb-6 text-center text-blue-700">Candidate Information</h2>

        <div className="space-y-4">
          {['name', 'mobile', 'email', 'location'].map((field) => (
            <div key={field}>
              <label className="block text-gray-700 font-medium mb-1 capitalize">
                {field === 'email' ? 'Email ID' : field}
              </label>
              <input
                type={field === 'email' ? 'email' : field === 'mobile' ? 'tel' : 'text'}
                name={field}
                value={form[field]}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-2 rounded"
                placeholder={`Enter ${field}`}
              />
            </div>
          ))}

          <div>
            <label className="block text-gray-700 font-medium mb-1">Upload Resume (PDF)</label>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  setResume(file);
                }
              }}
              className="w-full border border-gray-300 px-3 py-2 rounded"
            />

            {resume && (
              <div className="mt-2 space-y-1">
                <p className="text-sm text-gray-700">Selected: <strong>{resume.name}</strong></p>
                <div className="space-x-3">
                  <a
                    href={URL.createObjectURL(resume)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
                  >
                    View
                  </a>
                  <a
                    href={URL.createObjectURL(resume)}
                    download={resume.name}
                    className="inline-block bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
                  >
                    Download
                  </a>
                </div>
              </div>
            )}
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Fresher / Experience</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-gray-300 px-3 py-2 rounded"
            >
              <option value="Fresher">Fresher</option>
              <option value="Experience">Experience</option>
            </select>
          </div>

          {status === 'Experience' && (
            <div>
              <label className="block text-gray-700 font-medium mb-1">Years of Experience</label>
              <input
                type="number"
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
                className="w-full border border-gray-300 px-3 py-2 rounded"
                placeholder="e.g., 2"
              />
            </div>
          )}

          <div>
            <label className="block text-gray-700 font-medium mb-1">Applied Role</label>
            <select
              value={appliedRole}
              onChange={(e) => setAppliedRole(e.target.value)}
              className="w-full border border-gray-300 px-3 py-2 rounded"
            >
              <option value="">Select Role</option>
              {roles.map((role, index) => (
                <option key={index} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          {appliedRole === 'Others' && (
            <div>
              <label className="block text-gray-700 font-medium mb-1">Specify Other Role</label>
              <input
                type="text"
                value={customRole}
                onChange={(e) => setCustomRole(e.target.value)}
                className="w-full border border-gray-300 px-3 py-2 rounded"
                placeholder="Enter custom role"
              />
            </div>
          )}

          <div className="text-center">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded"
            >
              Submit
            </button>
          </div>
        </div>
      </div>

      {/* Right Swiper */}
      <div className="hidden lg:block w-1/4">
        <Swiper
          direction="vertical"
          modules={[Autoplay]}
          autoplay={{ delay: 2000 }}
          loop
          spaceBetween={20}
          slidesPerView={2}
        >
          {swiperImages.map((src, index) => (
            <SwiperSlide key={index}>
              <img src={src} alt={`slide-${index}`} className="rounded shadow-md" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Database;
