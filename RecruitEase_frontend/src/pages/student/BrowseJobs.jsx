
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Search,
    MapPin,
    BriefcaseBusiness,
    Building2,
    ArrowUpRight,
    Sparkles
} from "lucide-react";

import api from "../../services/api";
import StudentSidebar from "./StudentSidebar";
import "./BrowseJobs.css";

const BrowseJobs = () => {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchJobs();
    }, []);

    // Fetch all available jobs
    const fetchJobs = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/student/jobs");

            console.log("Browse Jobs API:", response.data);

            // Handle API response
            const data = response.data;

            let jobsData = [];

            if (Array.isArray(data)) {
                jobsData = data;
            } else if (Array.isArray(data?.data)) {
                jobsData = data.data;
            } else if (Array.isArray(data?.jobs)) {
                jobsData = data.jobs;
            } else if (Array.isArray(data?.content)) {
                jobsData = data.content;
            }

            setJobs(jobsData);

        } catch (err) {
            console.error("Fetch Jobs Error:", err);

            setJobs([]);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Unable to load jobs. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    // Search jobs
    const filteredJobs = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        if (!query) return jobs;

        return jobs.filter((job) => {
            const searchableFields = [
                job.title,
                job.company,
                job.location,
                job.description
            ];

            return searchableFields.some((value) =>
                String(value || "").toLowerCase().includes(query)
            );
        });
    }, [jobs, searchTerm]);

    // Count unique companies
    const companyCount = new Set(
        jobs.map((job) => job.company).filter(Boolean)
    ).size;

    return (
        <div className="student-page-layout">

            <StudentSidebar />

            <main className="student-page-main browse-page-main">

                <div className="browse-jobs-container">

                    {/* Hero Section */}
                    <section className="browse-hero">

                        <div className="browse-hero-content">

                            <span className="browse-eyebrow">
                                <Sparkles size={15} />
                                YOUR NEXT OPPORTUNITY STARTS HERE
                            </span>

                            <h1>
                                Find a job that
                                <span> moves you forward.</span>
                            </h1>

                            <p>
                                Explore opportunities, discover companies,
                                and take the next step in your career.
                            </p>

                        </div>

                        <div className="browse-hero-decoration">
                            <BriefcaseBusiness
                                size={92}
                                strokeWidth={1}
                            />
                        </div>

                        {/* Search */}
                        <div className="browse-search-box">

                            <Search size={21} />

                            <input
                                type="text"
                                placeholder="Search by job title, company, or location..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
                            />

                            {searchTerm && (
                                <button
                                    type="button"
                                    className="clear-search-btn"
                                    onClick={() => setSearchTerm("")}
                                >
                                    Clear
                                </button>
                            )}

                        </div>

                    </section>

                    {/* Statistics */}
                    <section className="browse-stats">

                        <div className="browse-stat-card">

                            <div className="browse-stat-icon jobs-stat-icon">
                                <BriefcaseBusiness size={21} />
                            </div>

                            <div>
                                <span>Available opportunities</span>
                                <strong>{jobs.length}</strong>
                            </div>

                        </div>

                        <div className="browse-stat-card">

                            <div className="browse-stat-icon companies-stat-icon">
                                <Building2 size={21} />
                            </div>

                            <div>
                                <span>Companies hiring</span>
                                <strong>{companyCount}</strong>
                            </div>

                        </div>

                    </section>

                    {/* Jobs Section */}
                    <section className="browse-results-section">

                        <div className="browse-results-heading">

                            <div>
                                <span className="browse-section-label">
                                    JOB DISCOVERY
                                </span>

                                <h2>Explore opportunities</h2>

                                <p>
                                    Find roles that match your skills and interests.
                                </p>
                            </div>

                            <span className="browse-results-count">
                                {filteredJobs.length}{" "}
                                {filteredJobs.length === 1 ? "job" : "jobs"} found
                            </span>

                        </div>

                        {/* Loading */}
                        {loading ? (

                            <div className="browse-state-card">
                                <div className="browse-loader"></div>

                                <h3>Finding opportunities</h3>

                                <p>
                                    Please wait while we load available jobs.
                                </p>
                            </div>

                        ) : error ? (

                            /* API Error */
                            <div className="browse-state-card browse-error">

                                <h3>Something went wrong</h3>

                                <p>{error}</p>

                                <button onClick={fetchJobs}>
                                    Try Again
                                </button>

                            </div>

                        ) : jobs.length === 0 ? (

                            /* No Jobs */
                            <div className="browse-state-card">

                                <BriefcaseBusiness size={38} />

                                <h3>No jobs available yet</h3>

                                <p>
                                    New opportunities will appear here when
                                    companies post openings.
                                </p>

                                <button onClick={fetchJobs}>
                                    Refresh Jobs
                                </button>

                            </div>

                        ) : filteredJobs.length === 0 ? (

                            /* No Search Results */
                            <div className="browse-state-card">

                                <Search size={38} />

                                <h3>No matching jobs found</h3>

                                <p>
                                    Try searching with a different job title,
                                    company, or location.
                                </p>

                                <button onClick={() => setSearchTerm("")}>
                                    Clear Search
                                </button>

                            </div>

                        ) : (

                            /* Display Jobs */
                            <div className="jobs-grid">

                                {filteredJobs.map((job) => (

                                    <article
                                        className="job-card"
                                        key={job.id}
                                    >

                                        <div className="job-card-top">

                                            <div className="company-icon">
                                                {job.company?.charAt(0).toUpperCase() || "C"}
                                            </div>

                                            <span className="job-card-tag">
                                                Opportunity
                                            </span>

                                        </div>

                                        <div className="job-card-content">

                                            <h3>
                                                {job.title || "Untitled Position"}
                                            </h3>

                                            <p className="job-company-name">
                                                <Building2 size={15} />

                                                {job.company || "Company"}
                                            </p>

                                            <p className="job-description">
                                                {job.description ||
                                                    "Explore this opportunity and learn more about the role."}
                                            </p>

                                        </div>

                                        <div className="job-card-footer">

                                            <span className="job-location">
                                                <MapPin size={15} />

                                                {job.location ||
                                                    "Location not specified"}
                                            </span>

                                            <button
                                                className="view-job-btn"
                                                onClick={() =>
                                                    navigate(
                                                        `/student/jobs/${job.id}`
                                                    )
                                                }
                                            >
                                                View Details

                                                <ArrowUpRight size={17} />
                                            </button>

                                        </div>

                                    </article>

                                ))}

                            </div>

                        )}

                    </section>

                </div>

            </main>

        </div>
    );
};

export default BrowseJobs;
