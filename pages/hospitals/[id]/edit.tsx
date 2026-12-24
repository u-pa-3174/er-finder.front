import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { LuMapPinned, LuMessageSquareText } from "react-icons/lu";
import { FaPhone } from "react-icons/fa6";
import { FaAmbulance } from "react-icons/fa";
import { fetchHospitalApi, updateHospitalApi } from "../../../lib/api";
import { useAuth } from "../../../context/AuthContext";

const hospitalSchema = z.object({
  name: z.string().min(1, "病院名を入力してください"),
  address: z.string().min(1, "住所を入力してください"),
  phone_number: z.string().optional(),
  message: z.string().optional(),
  emergency_transport: z.boolean(),
});

type HospitalFormValues = z.infer<typeof hospitalSchema>;

interface HospitalData extends HospitalFormValues {
  id: number;
  image_url: string | null;
}

const EditHospitalPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const { currentUser } = useAuth();

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [currentImageUrl, setCurrentImageUrl] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<HospitalFormValues>({
    resolver: zodResolver(hospitalSchema),
  });

  useEffect(() => {
    if (id) {
      fetchHospitalApi(Number(id)).then((data: HospitalData) => {
        reset({
          name: data.name,
          address: data.address,
          phone_number: data.phone_number,
          message: data.message,
          emergency_transport: data.emergency_transport,
        });

        setCurrentImageUrl(data.image_url);
        setLoaded(true);
      });
    }
  }, [id, reset]);

  const emergencyTransport = watch("emergency_transport");
  const nameValue = watch("name");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const onSubmit = async (data: HospitalFormValues) => {
    setErrorMessage("");

    const formData = new FormData();

    formData.append("hospital[name]", data.name);
    formData.append("hospital[address]", data.address);
    formData.append("hospital[phone_number]", data.phone_number || "");
    formData.append("hospital[message]", data.message || "");
    formData.append(
      "hospital[emergency_transport]",
      String(data.emergency_transport)
    );

    if (imageFile) {
      formData.append("hospital[hospital_image]", imageFile);
    }

    try {
      await updateHospitalApi(Number(id), formData);
      router.push("/home3");
    } catch (error) {
      console.error("病院情報の更新に失敗しました。", error);
      setErrorMessage(
        "病院情報の更新に失敗しました。通信状況やサーバーの状態を確認してください。"
      );
    }
  };

  if (!loaded) return <p>Loading...</p>;

  const currentImage = previewUrl || currentImageUrl;

  return (
    <div className="page">
      <div className="hospital-box">
        <div className="title-content">
          <h1 className="list-title">病院情報編集</h1>
        </div>

        <hr className="divider" />

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="hospital-item">
            <div className="hospital-header">
              <h3>
                <input
                  className="name-input"
                  type="text"
                  {...register("name")}
                  placeholder="病院名"
                />
              </h3>
            </div>

            {errors.name && (
              <p className="error">{errors.name.message}</p>
            )}

            <div className="hospital-info-group">
              <div className="image-area">
                {currentImage ? (
                  <img
                    src={currentImage}
                    alt={nameValue}
                    className="hospital-image"
                  />
                ) : (
                  <div className="no-image">画像なし</div>
                )}

                <label className="upload-btn">
                  📷 画像をアップロード
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    style={{ display: "none" }}
                  />
                </label>
              </div>

              <div className="hospital-details">
                <div className="info">
                  <LuMapPinned
                    className="icon"
                    size={19}
                    color="#191a1bab"
                  />
                  <span>住所 :</span>

                  <input
                    className="detail-input"
                    type="text"
                    {...register("address")}
                  />
                </div>

                {errors.address && (
                  <p className="error">{errors.address.message}</p>
                )}

                <div className="info">
                  <FaPhone
                    className="phone-icon"
                    size={14}
                    color="#717374"
                    style={{
                      marginTop: "4px",
                      marginLeft: "3px",
                      marginRight: "2px",
                      flexShrink: 0,
                    }}
                  />

                  <span>電話番号 :</span>

                  <input
                    className="detail-input"
                    type="text"
                    {...register("phone_number")}
                  />
                </div>

                <div className="info">
                  <FaAmbulance
                    className="icon"
                    size={20}
                    color="#717374"
                    style={{
                      marginTop: "2px",
                      flexShrink: 0,
                    }}
                  />

                  <span>緊急搬送の可否 :</span>

                  <div className="toggle-buttons">
                    <button
                      type="button"
                      className={`toggle-btn ${
                        emergencyTransport ? "active-ok" : ""
                      }`}
                      onClick={() =>
                        setValue("emergency_transport", true)
                      }
                    >
                      可
                    </button>

                    <button
                      type="button"
                      className={`toggle-btn ${
                        !emergencyTransport ? "active-ng" : ""
                      }`}
                      onClick={() =>
                        setValue("emergency_transport", false)
                      }
                    >
                      不可
                    </button>
                  </div>
                </div>

                <div className="info">
                  <LuMessageSquareText
                    className="message-icon"
                    size={19}
                    color="#717374"
                    style={{
                      marginTop: "4px",
                      flexShrink: 0,
                    }}
                  />

                  <div className="message-field">
                    病院からのメッセージ

                    <textarea
                      className="detail-textarea"
                      {...register("message")}
                      placeholder="例：現在2名の診療が終わり次第受け入れ可能です"
                      rows={3}
                    />
                  </div>
                </div>
              </div>
            </div>

            {errorMessage && (
              <p className="error">{errorMessage}</p>
            )}

            <div className="submit-area">
              <button
                className="submit-btn"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "更新中…" : "更新する"}
              </button>

              <button
                className="cancel-btn"
                type="button"
                onClick={() =>
                  router.push(`/hospitals/${currentUser?.hospital_id}`)
                }
              >
                キャンセル
              </button>
            </div>
          </div>
        </form>
      </div>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: #f7f9fc;
          padding: 40px 20px;
          display: flex;
          justify-content: center;
        }

        .hospital-box {
          border: 2px solid #ccc;
          background-color: #ffffff;
          width: 100%;
          max-width: 750px;
        }

        .title-content {
          margin-left: 20px;
          margin-top: 20px;
        }

        .list-title {
          font-size: 26px;
          font-weight: 400;
        }

        .divider {
          border: none;
          border-top: 4px solid #2ca1e5;
          margin-top: 2px;
          margin-left: 16px;
          margin-right: 16px;
          margin-bottom: 40px;
        }

        .hospital-item {
          margin-left: 20px;
          margin-right: 20px;
          margin-bottom: 20px;
          padding-bottom: 12px;
        }

        .hospital-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .name-input {
          font-size: 20px;
          font-weight: 500;
          border: none;
          border-bottom: 1px solid #ccc;
          padding: 4px 0;
          width: 100%;
          outline: none;
        }

        .name-input:focus {
          border-bottom-color: #2c7be5;
        }

        .hospital-info-group {
          display: flex;
          gap: 30px;
          align-items: flex-start;
          margin-top: 8px;
        }

        .image-area {
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex-shrink: 0;
        }

        .hospital-image {
          width: 227px;
          height: 170px;
          object-fit: cover;
          border: 1px solid #ccc;
        }

        .no-image {
          width: 227px;
          height: 170px;
          background: #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
          font-size: 13px;
          border: 1px solid #ccc;
        }

        .upload-btn {
          display: inline-block;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 6px 14px;
          font-size: 13px;
          cursor: pointer;
          color: #1a56db;
          text-align: center;
          transition: background 0.15s;
        }

        .upload-btn:hover {
          background: #e8f0fe;
        }

        .hospital-details {
          display: flex;
          flex-direction: column;
          gap: 20px;
          flex: 1;
          min-width: 0;
        }

        .info {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 15px;
          min-width: 0;
        }

        .icon {
          margin-top: 5px;
          flex-shrink: 0;
        }

        .phone-icon {
          margin-top: 4px;
          margin-left: 3px;
          flex-shrink: 0;
        }

        .detail-input {
          flex: 1;
          min-width: 0;
          font-size: 15px;
          border: none;
          border-bottom: 1px solid #ccc;
          padding: 2px 4px;
          outline: none;
        }

        .detail-input:focus {
          border-bottom-color: #2c7be5;
        }

        .message-field {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .detail-textarea {
          width: 100%;
          box-sizing: border-box;
          font-size: 15px;
          border: 1px solid #ccc;
          border-radius: 4px;
          padding: 6px 8px;
          outline: none;
          resize: vertical;
          font-family: inherit;
          line-height: 1.6;
        }

        .detail-textarea:focus {
          border-color: #2c7be5;
        }

        .toggle-buttons {
          display: flex;
          gap: 8px;
        }

        .toggle-btn {
          padding: 2px 12px;
          border-radius: 6px;
          border: 1px solid #e2e8f0;
          background: #f1f5f9;
          color: #94a3b8;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s;
        }

        .active-ok {
          background: #e6f7f1;
          color: #1b9e6e;
          border-color: #1b9e6e;
        }

        .active-ng {
          background: #fdecea;
          color: #e53935;
          border-color: #e53935;
        }

        .submit-area {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 24px;
        }

        .submit-btn {
          background: #1a56db;
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 10px 28px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s;
        }

        .submit-btn:hover {
          background: #1240a0;
        }

        .submit-btn:disabled {
          background: #aaa;
          cursor: not-allowed;
        }

        .cancel-btn {
          background: #f1f5f9;
          color: #5a6478;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 10px 28px;
          font-size: 14px;
          cursor: pointer;
          transition: background 0.15s;
        }

        .cancel-btn:hover {
          background: #e2e8f0;
        }

        .error {
          color: #e53935;
          font-size: 12px;
          margin: 2px 0 8px 0;
        }

        @media (max-width: 1024px) {
          .hospital-box {
            max-width: 700px;
          }

          .hospital-info-group {
            gap: 20px;
          }
        }

        @media (max-width: 768px) {
          .page {
            padding: 24px 12px;
          }

          .hospital-box {
            max-width: 600px;
          }

          .hospital-info-group {
            flex-direction: column;
            gap: 24px;
          }

          .image-area {
            width: 100%;
            align-items: center;
          }

          .hospital-image,
          .no-image {
            width: 100%;
            max-width: 400px;
            height: auto;
            aspect-ratio: 4 / 3;
            box-sizing: border-box;
          }

          .upload-btn {
            width: 100%;
            max-width: 400px;
            box-sizing: border-box;
          }

          .hospital-details {
            width: 100%;
          }

          .submit-area {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .page {
            padding: 12px 8px;
          }

          .hospital-box {
            border-width: 1px;
          }

          .title-content {
            margin-left: 14px;
            margin-top: 16px;
          }

          .list-title {
            font-size: 22px;
          }

          .divider {
            margin-left: 10px;
            margin-right: 10px;
            margin-bottom: 24px;
            border-top-width: 3px;
          }

          .hospital-item {
            margin-left: 12px;
            margin-right: 12px;
            margin-bottom: 16px;
          }

          .name-input {
            font-size: 18px;
          }

          .hospital-info-group {
            gap: 20px;
          }

          .hospital-details {
            gap: 18px;
          }

          .info {
            flex-wrap: wrap;
            gap: 6px;
            font-size: 14px;
          }

          .detail-input {
            width: 100%;
            min-width: 0;
            font-size: 14px;
          }

          .message-field {
            width: 100%;
            min-width: 0;
            font-size: 14px;
          }

          .detail-textarea {
            width: 100%;
            box-sizing: border-box;
            font-size: 14px;
          }

          .submit-area {
            gap: 8px;
            margin-top: 22px;
          }

          .submit-btn,
          .cancel-btn {
            flex: 1;
            padding: 10px 12px;
            font-size: 13px;
          }
        }

        @media (max-width: 360px) {
          .hospital-item {
            margin-left: 10px;
            margin-right: 10px;
          }

          .info {
            font-size: 13px;
          }

          .toggle-buttons {
            gap: 5px;
          }

          .toggle-btn {
            padding: 3px 10px;
          }

          .submit-btn,
          .cancel-btn {
            padding: 10px 8px;
            font-size: 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default EditHospitalPage;