import { useLocation } from "react-router-dom";

function ExamDetails() {
  const location = useLocation();
  const data = location.state || {};

  const openMaps = () => {
    if (data.center) {
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          data.center
        )}`,
        "_blank"
      );
    } else {
      alert("Exam centre not found");
    }
  };

  return (
    <div className="container py-4">

      {/* Header */}
      <div className="text-center mb-4">
        <h1 className="fw-bold">
           Smart Exam Navigator
        </h1>
        <p className="text-muted">
          Intelligent Exam Travel Assistant
        </p>
      </div>

      {/* Exam Details */}
      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="card shadow h-100">
            <div className="card-body">
              <h6 className="text-secondary">
                Candidate
              </h6>
              <h4>
                {data.candidate || "Not Found"}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow h-100">
            <div className="card-body">
              <h6 className="text-secondary">
                Exam
              </h6>
              <h4>
                {data.exam || "RE-NEET 2026"}
              </h4>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow h-100">
            <div className="card-body">
              <h6 className="text-secondary">
                Date
              </h6>
              <h4>
                {data.date || "Not Found"}
              </h4>
            </div>
          </div>
        </div>

      </div>

      {/* Exam Information */}
      <div className="card shadow mb-4">
        <div className="card-body">

          <h3 className="mb-3">
             Exam Details
          </h3>

          <p>
            <strong>Reporting Time:</strong>{" "}
            {data.reporting_time || "Not Found"}
          </p>

          <p>
            <strong>Exam Time:</strong>{" "}
            {data.exam_time || "Not Found"}
          </p>

          <p>
            <strong>Exam Centre:</strong>{" "}
            {data.center || "Not Found"}
          </p>

        </div>
      </div>

      {/* Travel Analysis */}
      <div className="card shadow mb-4">
        <div className="card-body">

          <h3 className="mb-3">
            Smart Travel Analysis
          </h3>

          <div className="row">

            <div className="col-md-3">
              <div className="border rounded p-3 text-center">
                <h5>Distance</h5>
                <h3>18 km</h3>
              </div>
            </div>

            <div className="col-md-3">
              <div className="border rounded p-3 text-center">
                <h5>Travel Time</h5>
                <h3>35 min</h3>
              </div>
            </div>

            <div className="col-md-3">
              <div className="border rounded p-3 text-center">
                <h5>Traffic</h5>
                <h3>Moderate</h3>
              </div>
            </div>

            <div className="col-md-3">
              <div className="border rounded p-3 text-center">
                <h5>Risk</h5>
                <h3>MEDIUM</h3>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Route Confidence */}
      <div className="card shadow mb-4">
        <div className="card-body">

          <h3 className="mb-3">
            Route Confidence Score
          </h3>

          <p>Google Maps Accuracy</p>
          <div className="progress mb-3">
            <div
              className="progress-bar"
              style={{ width: "85%" }}
            >
              85%
            </div>
          </div>

          <p>Address Verification</p>
          <div className="progress mb-3">
            <div
              className="progress-bar bg-success"
              style={{ width: "90%" }}
            >
              90%
            </div>
          </div>

          <p>Landmark Match</p>
          <div className="progress mb-3">
            <div
              className="progress-bar bg-warning"
              style={{ width: "80%" }}
            >
              80%
            </div>
          </div>

          <div className="alert alert-success">
            Final Confidence Score: 85%
          </div>

        </div>
      </div>

      {/* Countdown */}
      <div className="card shadow mb-4">
        <div className="card-body">

          <h3>
             Exam Countdown
          </h3>

          <div className="row text-center">

            <div className="col">
              <h1>143</h1>
              <p>Days</p>
            </div>

            <div className="col">
              <h1>12</h1>
              <p>Hours</p>
            </div>

            <div className="col">
              <h1>45</h1>
              <p>Minutes</p>
            </div>

          </div>

        </div>
      </div>

      {/* Checklist */}
      <div className="card shadow mb-4">
        <div className="card-body">

          <h3>
             Exam Checklist
          </h3>

          <ul className="list-group">
            <li className="list-group-item">
              ☑ Admit Card
            </li>

            <li className="list-group-item">
              ☑ Photo ID
            </li>

            <li className="list-group-item">
              ☑ Passport Photo
            </li>

            <li className="list-group-item">
              ☐ Water Bottle
            </li>

            <li className="list-group-item">
              ☐ Pen
            </li>
          </ul>

        </div>
      </div>

      {/* Reminder */}
      <div className="card shadow mb-4">
        <div className="card-body">

          <h3>
             Reminder
          </h3>

          <p>
            Exam Date:
            {" "}
            {data.date}
          </p>

          <p>
            Suggested Departure:
            {" "}
            11:30 AM
          </p>

          <p>
            Reach Centre:
            {" "}
            30 minutes early
          </p>

        </div>
      </div>

      {/* Exam Centre */}
      <div className="card shadow mb-4">
        <div className="card-body">

          <h3>
             Exam Centre Information
          </h3>

          <p>
            Nearby Landmark:
            Bus Stand
          </p>

          <p>
            Parking:
            Available
          </p>

          <p>
            Entry Gate:
            Gate 2
          </p>

        </div>
      </div>

      {/* Maps */}
      <div className="text-center mb-4">
        <button
          className="btn btn-primary btn-lg"
          onClick={openMaps}
        >
           Open Google Maps
        </button>
      </div>

      {/* OCR Output */}
      <div className="card shadow">
        <div className="card-body">

          <h3>
            OCR Output
          </h3>

          <pre
            style={{
              whiteSpace: "pre-wrap",
            }}
          >
            {data.raw_text}
          </pre>

        </div>
      </div>

    </div>
  );
}

export default ExamDetails;