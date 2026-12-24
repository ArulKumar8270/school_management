import React, { useState } from 'react';

const AdminDashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const users = [
    { name: 'kapildev', email: 'kapildev9025@gamil.com', school: 'tvhss', actions: ['TEACHER', 'STUDENT', 'SUBJECT'] },
    { name: 'XYZ', email: 'xyz@gmail.com', school: 'XYZ School', actions: ['TEACHER', 'STUDENT', 'SUBJECT'] },
    { name: 'test school', email: 'testschool@123.com', school: 'test school', actions: ['TEACHER', 'STUDENT', 'SUBJECT'] },
    { name: 'asdfasdf', email: 'testschool34@123.com', school: 'asdfasdfsdfkhassdf', actions: ['TEACHER', 'STUDENT', 'SUBJECT'] }
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div
        className={`bg-white text-gray-700 w-64 flex-shrink-0 ${isSidebarOpen ? 'block' : 'hidden'
          } md:block`}
      >
        <div className="h-16 flex items-center justify-center bg-gray-200">
          <span className="text-lg font-semibold">Admin Panel</span>
        </div>
        <nav className="mt-5">
          <a
            href="#"
            className="block py-2.5 px-4 rounded hover:bg-gray-100 hover:text-blue-600"
          >
            Home
          </a>
          <a
            href="#"
            className="block py-2.5 px-4 rounded hover:bg-gray-100 hover:text-blue-600"
          >
            Create School
          </a>
          <a
            href="#"
            className="block py-2.5 px-4 rounded hover:bg-gray-100 hover:text-blue-600"
          >
            Logout
          </a>
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 p-10">
        {/* Toggle button for sidebar (visible on small screens) */}
        <button
          onClick={toggleSidebar}
          className="md:hidden bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-5"
        >
          Toggle Sidebar
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-5">Dashboard</h1>

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Name
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Email
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  School
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.school}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {user.actions.map((action, i) => (
                      <button
                        key={i}
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-2"
                      >
                        {action}
                      </button>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;