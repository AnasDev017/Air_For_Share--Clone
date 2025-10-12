import React, { useState, useRef, useEffect } from "react";
import { Button, List, message, Layout, Typography, Space, Spin } from "antd";
import { SaveOutlined, DeleteOutlined } from "@ant-design/icons";
import { db, doc, setDoc, getDoc, deleteDoc } from "../config/firebase";
import "antd/dist/reset.css";

const { Content } = Layout;
const { Title, Text } = Typography;

export default function FileUpload() {
  const [files, setFiles] = useState([]);
  const [imageUrls, setImageUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const fileInput = useRef(null);

  // 🧠 Load saved image URLs from Firestore on mount
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const docRef = doc(db, "data", "image");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          console.log("✅ Firestore data:", data);
          setImageUrls(data.urls || []); // ✅ Access the correct field
        } else {
          console.log("⚠️ No document found in Firestore");
        }
      } catch (err) {
        console.error("❌ Error fetching Firestore data:", err);
        message.error("Failed to load images from Firestore.");
      }
    };

    fetchImages();
  }, []);

  // 🧩 Handle File Selection
  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files).slice(0, 2);
    setFiles(selected);
  };

  // ☁️ Handle Upload to Cloudinary + Save to Firestore
  const handleSave = async () => {
    if (files.length === 0) return message.warning("⚠️ No files selected");

    try {
      setLoading(true);
      const uploadedUrls = [];

      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "First_Try");
        formData.append("cloud_name", "djsz4wyji");

        const res = await fetch(
          "https://api.cloudinary.com/v1_1/djsz4wyji/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await res.json();
        if (data.secure_url) {
          uploadedUrls.push(data.secure_url);
        } else {
          message.error(`❌ Failed to upload ${file.name}`);
        }
      }

      if (uploadedUrls.length > 0) {
        await setDoc(doc(db, "data", "image"), { urls: uploadedUrls });
        setImageUrls(uploadedUrls);
        message.success("✅ Files uploaded and saved to Firestore!");
      }
    } catch (err) {
      console.error(err);
      message.error("❌ Upload failed: " + err.message);
    } finally {
      setLoading(false);
      setFiles([]);
    }
  };

  // 🗑️ Clear all files (Firestore + UI)
  const handleClear = async () => {
    try {
      await deleteDoc(doc(db, "data", "image"));
      setFiles([]);
      setImageUrls([]);
      message.info("🧹 All files and Firestore data cleared");
    } catch (err) {
      console.error(err);
      message.error("⚠️ Failed to clear Firestore data");
    }
  };

  return (
    <Layout className="min-h-screen bg-gray-100">
      <Layout>
        <Content className="p-8 flex flex-col items-center">
          <div className="flex-1 w-full h-full max-w-3xl bg-white rounded-xl shadow-md p-8">
            <Title level={2}>Files</Title>
            {imageUrls.length > 0 && (
              <div className="mt-6 text-center">
                <p className="text-gray-500 mb-2 ">Uploaded Image Preview:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  {imageUrls.map((url, index) => (
                    <img
                      key={index}
                      src={url}
                      alt={`Uploaded ${index + 1}`}
                      className="rounded-lg shadow-md w-full object-cover"
                    />
                  ))}
                </div>

                <Button
                  icon={<DeleteOutlined />}
                  onClick={handleClear}
                  className="px-8 py-2 border border-gray-300 rounded-md text-gray-400 font-semibold bg-gray-50 hover:bg-indigo-50 hover:text-indigo-600 transition-all"
                >
                  Clear Uploaded Images
                </Button>
              </div>
            )}
            <p className="text-gray-400 mb-4">Upload your files below...</p>

            <div
              className="w-full h-48 border border-gray-300 rounded-lg p-3 text-gray-700 bg-gray-50 hover:border-indigo-400 flex flex-col justify-center items-center text-center cursor-pointer transition-all"
              onClick={() => fileInput.current.click()}
            >
              {files.length === 0 ? (
                <>
                  <p className="text-gray-600">
                    Drag & drop up to <strong>2 files</strong> or{" "}
                    <span className="text-indigo-500 cursor-pointer">
                      Browse
                    </span>
                  </p>
                </>
              ) : (
                <List
                  bordered
                  className="w-full bg-white rounded-lg"
                  dataSource={files}
                  renderItem={(fileItem, i) => (
                    <List.Item
                      actions={[
                        <Button
                          key={i}
                          type="text"
                          danger
                          onClick={() =>
                            setFiles(files.filter((_, x) => x !== i))
                          }
                        >
                          X
                        </Button>,
                      ]}
                    >
                      <Space>
                        <span className="text-xl">📎</span>
                        <div className="max-w-[180px] overflow-hidden">
                          <Text
                            strong
                            className="block truncate"
                            title={fileItem.name}
                          >
                            {fileItem.name}
                          </Text>
                          <Text type="secondary">
                            {(fileItem.size / 1024 / 1024).toFixed(2)} MB
                          </Text>
                        </div>
                      </Space>
                    </List.Item>
                  )}
                />
              )}
              <input
                ref={fileInput}
                type="file"
                multiple
                hidden
                onChange={handleFileChange}
              />
            </div>

            {files.length > 0 && (
              <div className="flex justify-end mt-4 gap-3">
                <Button
                  icon={<SaveOutlined />}
                  onClick={handleSave}
                  loading={loading}
                >
                  Save
                </Button>
                <Button
                  icon={<DeleteOutlined />}
                  onClick={handleClear}
                  disabled={loading}
                >
                  Clear All
                </Button>
              </div>
            )}

            {loading && (
              <div className="mt-4 text-center">
                <Spin size="large" />
                <p className="text-gray-500 mt-2">Uploading...</p>
              </div>
            )}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
