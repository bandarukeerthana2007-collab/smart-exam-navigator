import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Upload() {

    const navigate = useNavigate();

    const [file, setFile] = useState(null);

    const handleUpload = async () => {

        const formData = new FormData();

        formData.append("file", file);

        const response =
            await axios.post(
                "http://127.0.0.1:5000/upload",
                formData
            );

        navigate(
            "/exam",
            {
                state: response.data
            }
        );
    };

    return (
        <div
            style={{
                padding: "50px"
            }}
        >
            <h1>
                Upload Admit Card
            </h1>

            <input
                type="file"
                onChange={(e) =>
                    setFile(
                        e.target.files[0]
                    )
                }
            />

            <br />
            <br />

            <button
                onClick={handleUpload}
            >
                Upload
            </button>
        </div>
    );
}

export default Upload;