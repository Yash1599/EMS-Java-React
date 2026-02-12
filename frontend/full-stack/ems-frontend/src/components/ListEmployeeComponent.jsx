
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { listEmployees,deleteEmployee } from '../services/EmployeeServices';

// const ListEmployeeComponent = () => {
//     const [employees, setEmployees] = useState([]);
//     const navigate = useNavigate()

//     const [error, setError] = useState(null); // To handle API errors
    
//     useEffect(() => {
//         getAllEmployees();
//     }, []);

//     const getAllEmployees = () => {
//         listEmployees()
//             .then((response) => {
//                 setEmployees(response.data);
//                 console.log(response.data); // Logging the employee data (optional)
//             })
//             .catch((error) => {
//                 console.log(error);
//                 setError("Failed to fetch employees. Please try again later."); // Set error message
//             });
//     };

//     const removeEmployee = (employeeId) => {
//        deleteEmployee(employeeId).then((response) =>{
//         getAllEmployees();

//        }).catch(error =>{
//            console.log(error);
//        })
        
//     }

//     function addNewEmployee() {
//         navigate('/add-employee')
//     }

//     const updateEmployee = (id) =>{
//       navigate(`/edit-employee/${id}`)
//     }


//     return (
//         <div className="container">
//           <br /><br /> 
//             <h2 className="text-center">List Employees</h2>

//             {error && <div className='alert alert-danger'>{error}</div>}
//             {/* <Link to = "/add-employee" className = "btn btn-primary mb-2" > Add Employee </Link> */}
//             <button className = "add-employee-button" onClick={addNewEmployee }>Add Employee</button>
//             {/* Display error message if API call fails */}
//             {error && <div className="alert alert-danger">{error}</div>}

//             <table className="table table-bordered table-striped">
//                 <thead>
//                     <tr>
//                         <th>Employee Id</th>
//                         <th>Employee First Name</th>
//                         <th>Employee Last Name</th>
//                         <th>Employee Email Id</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {employees.length === 0 ? (
//                         <tr>
//                             <td colSpan="5" className="text-center">
//                                 No employees found.
//                             </td>
//                         </tr>
//                     ) : (
//                         employees.map((employee) => (
//                             <tr key={employee.id}>
//                                 <td>{employee.id}</td>
//                                 <td>{employee.firstName}</td>
//                                 <td>{employee.lastName}</td>
//                                 <td>{employee.email}</td>
//                                 <td>
//                                     <button className="btn btn-info update" onClick={() => updateEmployee(employee.id)} >Update</button>
//                                     <button className = "btn btn-danger delete" onClick = {() => removeEmployee(employee.id)}
//                                     style = {{marginLeft:"10px"}}> Delete</button>
//                                 </td>
//                             </tr>
//                         ))
//                     )}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default ListEmployeeComponent;

import React, {useState, useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import {listEmployees, deleteEmployee} from '../services/EmployeeServices'

const ListEmployeeComponent = () => {

    const [employees, setEmployees] = useState([])

    const navigate = useNavigate()

    useEffect(() => {
        getAllEmployees();
    }, [])

    const getAllEmployees = () => {
        listEmployees().then((response) => {
            setEmployees(response.data)
            console.log(response.data);
        }).catch(error =>{
            console.log(error);
        })
    }

    const removeEmployee = (employeeId) => {
       deleteEmployee(employeeId).then((response) =>{
        getAllEmployees();

       }).catch(error =>{
           console.log(error);
       })
        
    }

    function addNewEmployee() {
        navigate('/add-employee')
    }

    const updateEmployee = (id) => {
        navigate(`/edit-employee/${id}`)
    }

    return (

        <div className="card shadow-lg border-0">
  <div className="card-body">
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h3 className="fw-bold mb-0">Employees</h3>
      <button className="btn btn-success"
        onClick={addNewEmployee}>
        + Add Employee
      </button>
    </div>

    <table className="table table-hover align-middle">
      <thead className="table-light">
        <tr>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th className="text-center">Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map(emp => (
          <tr key={emp.id}>
            <td>{emp.id}</td>
            <td>{emp.firstName}</td>
            <td>{emp.lastName}</td>
            <td>{emp.email}</td>
            <td className="text-center">
              <button className="btn btn-sm btn-outline-primary me-2"
                onClick={() => updateEmployee(emp.id)}>
                Edit
              </button>
              <button className="btn btn-sm btn-outline-danger"
                onClick={() => removeEmployee(emp.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>


    )
}

export default ListEmployeeComponent