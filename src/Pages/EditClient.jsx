import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';

const EditClient = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    location: '',
    status: 'Fresher',
    experienceYears: '',
    appliedRole: '',
    resume: '',
  });

  const [customRole, setCustomRole] = useState('');
  const [isOtherRole, setIsOtherRole] = useState(false);
  const [newResume, setNewResume] = useState(null);

  const roles = [
    'Data Entry / Data Analyst', 'BPO', 'Web Developer', 'Digital Marketing',
    'Mortgage', 'Medical Billing', 'Tele Marketing', 'Medical Coding', 'Tutor',
    'Accountants', 'Admin', 'Bank / Financial / Insurance / Mobile Shop',
    'Hospital / Pharmacy', 'Project Management', 'System', 'Mill', 'Courier', 'Others',
  ];

  useEffect(() => {
    API.get(`/${id}`).then((res) => {
      const clientData = res.data;

      if (!roles.includes(clientData.appliedRole)) {
        setForm({ ...clientData, appliedRole: 'Others' });
        setCustomRole(clientData.appliedRole);
        setIsOtherRole(true);
      } else {
        setForm(clientData);
        setIsOtherRole(clientData.appliedRole === 'Others');
      }
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === 'appliedRole') {
      setIsOtherRole(value === 'Others');
    }
  };

  const handleSubmit = async () => {
    const finalData = new FormData();

    finalData.append('name', form.name);
    finalData.append('mobile', form.mobile);
    finalData.append('email', form.email);
    finalData.append('location', form.location);
    finalData.append('status', form.status);
    finalData.append(
      'experienceYears',
      form.status === 'Experience' ? form.experienceYears : '0'
    );
    finalData.append(
      'appliedRole',
      form.appliedRole === 'Others' ? customRole : form.appliedRole
    );

    if (newResume) {
      finalData.append('resume', newResume);
    }

    try {
      await API.put(`/${id}`, finalData);
      navigate('/clients');
    } catch (err) {
      alert('Update failed');
      console.error(err);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Edit Client</h2>

      <div className="mb-4">
        <label className="block font-medium mb-1">Name</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
      </div>

      <div className="mb-4">
        <label className="block font-medium mb-1">Mobile Number</label>
        <input type="tel" name="mobile" value={form.mobile} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
      </div>

      <div className="mb-4">
        <label className="block font-medium mb-1">Email ID</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
      </div>

      <div className="mb-4">
        <label className="block font-medium mb-1">Location</label>
        <input type="text" name="location" value={form.location} onChange={handleChange} className="w-full border px-3 py-2 rounded" />
      </div>

      <div className="mb-4">
        <label className="block font-medium mb-1">Fresher / Experience</label>
        <select name="status" className="w-full border px-3 py-2 rounded" value={form.status} onChange={handleChange}>
          <option value="Fresher">Fresher</option>
          <option value="Experience">Experience</option>
        </select>
      </div>

      {form.status === 'Experience' && (
        <div className="mb-4">
          <label className="block font-medium mb-1">Years of Experience</label>
          <input type="number" name="experienceYears" value={form.experienceYears} onChange={handleChange} className="w-full border px-3 py-2 rounded" placeholder="e.g., 2" />
        </div>
      )}

      <div className="mb-4">
        <label className="block font-medium mb-1">Applied Role</label>
        <select name="appliedRole" className="w-full border px-3 py-2 rounded" value={form.appliedRole} onChange={handleChange}>
          <option value="">Select Role</option>
          {roles.map((role, index) => (
            <option key={index} value={role}>{role}</option>
          ))}
        </select>
      </div>

      {isOtherRole && (
        <div className="mb-4">
          <label className="block font-medium mb-1">Specify Other Role</label>
          <input type="text" value={customRole} onChange={(e) => setCustomRole(e.target.value)} className="w-full border px-3 py-2 rounded" placeholder="Enter custom role" />
        </div>
      )}

      {form.resume && (
        <div className="mb-4">
          <label className="block font-medium mb-1">Current Resume</label>
          <a
            href={`http://localhost:5000/uploads/resumes/${form.resume}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            Download Resume
          </a>
        </div>
      )}

      <div className="mb-4">
        <label className="block font-medium mb-1">Upload New Resume (PDF)</label>
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setNewResume(e.target.files[0])}
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      <button onClick={handleSubmit} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        Update
      </button>
    </div>
  );
};

export default EditClient;
