import React from 'react';

const Tables: React.FC = () => {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Simple Full Width Table</h3>
      </div>
      <div className="card-body p-0">
        <table className="table table-sm">
          <thead>
            <tr>
              <th style={{ width: '10px' }}>#</th>
              <th>Task</th>
              <th>Progress</th>
              <th style={{ width: '40px' }}>Label</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1.</td>
              <td>Update software</td>
              <td>
                <div className="progress progress-xs">
                  <div className="progress-bar progress-bar-danger" style={{ width: '55%' }}></div>
                </div>
              </td>
              <td><span className="badge bg-danger">55%</span></td>
            </tr>
            <tr>
              <td>2.</td>
              <td>Clean database</td>
              <td>
                <div className="progress progress-xs">
                  <div className="progress-bar bg-warning" style={{ width: '70%' }}></div>
                </div>
              </td>
              <td><span className="badge bg-warning">70%</span></td>
            </tr>
            <tr>
              <td>3.</td>
              <td>Cron job running</td>
              <td>
                <div className="progress progress-xs progress-striped active">
                  <div className="progress-bar bg-primary" style={{ width: '30%' }}></div>
                </div>
              </td>
              <td><span className="badge bg-primary">30%</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Tables;
