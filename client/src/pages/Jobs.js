import React, { useState, useEffect, useCallback } from 'react';
import { jobAPI } from '../services/api';
import './Jobs.css';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [searchFilters, setSearchFilters] = useState({
    company: '',
    location: '',
    jobType: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    description: '',
    company: '',
    location: '',
    jobType: 'Full-time',
  });

  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      const response = await jobAPI.getAllJobs(1, 10, searchFilters);
      setJobs(response.data.jobs);
    } catch (err) {
      setError('Failed to load jobs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [searchFilters]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      const response = await jobAPI.createJob(newJob);
      setJobs([response.data.job, ...jobs]);
      setNewJob({
        title: '',
        description: '',
        company: '',
        location: '',
        jobType: 'Full-time',
      });
      setShowCreateForm(false);
    } catch (err) {
      setError('Failed to create job');
      console.error(err);
    }
  };

  const handleApplyJob = async (jobId) => {
    try {
      await jobAPI.applyJob(jobId);
      const updatedJobs = jobs.map((job) =>
        job._id === jobId
          ? {
              ...job,
              applicants: [
                ...job.applicants,
                { user: JSON.parse(localStorage.getItem('user')).id },
              ],
            }
          : job
      );
      setJobs(updatedJobs);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to apply for job');
    }
  };

  const handleDeleteJob = async (jobId) => {
    try {
      await jobAPI.deleteJob(jobId);
      setJobs(jobs.filter((job) => job._id !== jobId));
    } catch (err) {
      setError('Failed to delete job');
      console.error(err);
    }
  };

  return (
    <div className="jobs-container">
      <div className="container page-content">
        <div className="page-header">
          <div>
            <span className="page-label">Opportunities</span>
            <h1>Find your next career move.</h1>
            <p className="page-description">
              Browse curated alumni opportunities or post a new role for the community.
            </p>
          </div>
          <div className="header-actions">
            <button
              className="btn btn-primary"
              onClick={() => setShowCreateForm(!showCreateForm)}
            >
              {showCreateForm ? 'Hide Form' : 'Post a Job'}
            </button>
          </div>
        </div>

        <div className="section-panel">
          {error && <div className="error-message">{error}</div>}

          {showCreateForm && (
            <div className="create-job-card">
              <h2>Post a New Job</h2>
              <form onSubmit={handleCreateJob}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Job Title</label>
                    <input
                      type="text"
                      value={newJob.title}
                      onChange={(e) =>
                        setNewJob({ ...newJob, title: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Company</label>
                    <input
                      type="text"
                      value={newJob.company}
                      onChange={(e) =>
                        setNewJob({ ...newJob, company: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      value={newJob.location}
                      onChange={(e) =>
                        setNewJob({ ...newJob, location: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Job Type</label>
                    <select
                      value={newJob.jobType}
                      onChange={(e) =>
                        setNewJob({ ...newJob, jobType: e.target.value })
                      }
                    >
                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Contract</option>
                      <option>Internship</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={newJob.description}
                    onChange={(e) =>
                      setNewJob({ ...newJob, description: e.target.value })
                    }
                    rows="5"
                    required
                  />
                </div>

                <button type="submit" className="submit-btn">
                  Post Job
                </button>
              </form>
            </div>
          )}

          <div className="filters">
            <input
              type="text"
              placeholder="Company..."
              value={searchFilters.company}
              onChange={(e) =>
                setSearchFilters({ ...searchFilters, company: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Location..."
              value={searchFilters.location}
              onChange={(e) =>
                setSearchFilters({ ...searchFilters, location: e.target.value })
              }
            />
            <select
              value={searchFilters.jobType}
              onChange={(e) =>
                setSearchFilters({ ...searchFilters, jobType: e.target.value })
              }
            >
              <option value="">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <div className="jobs-grid">
            {loading ? (
              <div className="loading">Loading jobs...</div>
            ) : jobs.length === 0 ? (
              <p className="no-jobs">No jobs found</p>
            ) : (
              jobs.map((job) => (
                <div key={job._id} className="job-card">
                  <div className="job-header">
                    <div>
                      <h3>{job.title}</h3>
                      <p className="company-name">{job.company}</p>
                    </div>
                  </div>

                  <div className="job-details">
                    <span className="job-type">{job.jobType}</span>
                    <span className="location">?? {job.location}</span>
                  </div>

                  <p className="job-description">{job.description}</p>

                  <div className="job-skills">
                    {job.skills?.slice(0, 3).map((skill, idx) => (
                      <span key={idx} className="skill">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="job-actions">
                    <button
                      className="apply-btn"
                      onClick={() => handleApplyJob(job._id)}
                    >
                      Apply Now
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteJob(job._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Jobs;
