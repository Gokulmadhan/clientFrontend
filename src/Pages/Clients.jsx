import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { FaEdit, FaTrash, FaDownload } from 'react-icons/fa';
import Papa from 'papaparse';

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusMap, setStatusMap] = useState({});
  const navigate = useNavigate();

  const fetchClients = async () => {
    try {
      const res = await API.get('/');
      setClients(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this client?')) {
      await API.delete(`/${id}`);
      fetchClients();
    }
  };

  const handleDownload = () => {
    if (clients.length === 0) return;

    const csv = Papa.unparse(
      clients.map(({ name, mobile, email, location, status, experienceYears, appliedRole }) => ({
        Name: name,
        Mobile: mobile,
        Email: email,
        Location: location,
        Status: status,
        Experience: status === 'Experience' ? experienceYears : 'N/A',
        Role: appliedRole,
      }))
    );

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'candidates.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const statusOptions = ['Interested', 'Not Interested', 'Currently Working'];

  const statusColors = {
    'Not call attended': 'bg-gray-200',
    'Interested': 'bg-green-500',
    'Not Interested': 'bg-red-400',
    'Currently Working': 'bg-yellow-200',
    'Others': 'bg-blue-500',
  };

  const filteredClients = clients.filter((client) => {
    const values = `${client.name} ${client.email} ${client.mobile} ${client.location} ${client.status} ${client.appliedRole}`;
    return values.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl sm:text-3xl font-semibold text-blue-700">Candidate List</h2>
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search..."
            className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded w-full sm:w-auto"
          >
            <FaDownload />
            <span>Download CSV</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
          <thead className="bg-blue-100 text-gray-800">
            <tr>
              <th className="px-4 py-3 text-left">S.No</th>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Mobile</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Location</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Experience</th>
              <th className="px-4 py-3 text-left">Role</th>
              <th className="px-4 py-3 text-left">Resume</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredClients.map((client, index) => {
              const currentStatus = statusMap[client._id]?.status ?? client.status;
              const effectiveStatus =
                currentStatus === 'Others'
                  ? statusMap[client._id]?.otherText || 'Others'
                  : currentStatus;

              const rowColor = statusColors[effectiveStatus] || '';

              return (
                <tr key={client._id} className={`hover:bg-gray-50 ${rowColor}`}>
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{client.name}</td>
                  <td className="px-4 py-2">{client.mobile}</td>
                  <td className="px-4 py-2">{client.email}</td>
                  <td className="px-4 py-2">{client.location}</td>
                  <td className="w-full">
                    <select
                      className="w-full border rounded"
                      value={currentStatus}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value === 'Others') {
                          setStatusMap((prev) => ({
                            ...prev,
                            [client._id]: { status: value, otherText: '' },
                          }));
                        } else {
                          setStatusMap((prev) => ({
                            ...prev,
                            [client._id]: { status: value, otherText: '' },
                          }));

                          API.put(`/${client._id}`, {
                            ...client,
                            status: value,
                          }).then(fetchClients);
                        }
                      }}
                    >
                      {statusOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>

                    {currentStatus === 'Others' && (
                      <input
                        type="text"
                        placeholder="Enter custom status"
                        className="border rounded w-full mt-1"
                        value={statusMap[client._id]?.otherText || ''}
                        onChange={(e) =>
                          setStatusMap((prev) => ({
                            ...prev,
                            [client._id]: {
                              ...prev[client._id],
                              otherText: e.target.value,
                            },
                          }))
                        }
                        onBlur={async () => {
                          const otherText = statusMap[client._id]?.otherText || '';
                          if (otherText.trim()) {
                            await API.put(`/${client._id}`, {
                              ...client,
                              status: otherText.trim(),
                            });
                            fetchClients();
                          }
                        }}
                      />
                    )}
                  </td>
                  <td className="px-4 py-2">
                    {client.status === 'Experience' ? client.experienceYears : 'N/A'}
                  </td>
                  <td className="px-4 py-2">{client.appliedRole}</td>
                  <td className="px-4 py-2">
                    {client.resume ? (
                      <a
                        href={`http://localhost:5000/uploads/resumes/${client.resume}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        Download
                      </a>
                    ) : (
                      <span className="text-gray-400">N/A</span>
                    )}
                  </td>
                  <td className="px-4 py-2 flex flex-wrap gap-2">
                    <button
                      className="flex items-center gap-1 bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
                      onClick={() => navigate(`/edit/${client._id}`)}
                    >
                      <FaEdit className="text-sm" />
                      <span>Edit</span>
                    </button>
                    <button
                      className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                      onClick={() => handleDelete(client._id)}
                    >
                      <FaTrash className="text-sm" />
                      <span>Delete</span>
                    </button>
                  </td>
                </tr>
              );
            })}
            {filteredClients.length === 0 && (
              <tr>
                <td colSpan="10" className="px-4 py-4 text-center text-gray-500">
                  No Candidate found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Clients;
