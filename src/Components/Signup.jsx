import React, { useState } from "react";
import styles from "./Signup.module.css";
import { NavLink, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import BASE_URL from "./api";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  // ✅ Register
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("كلمة المرور وتأكيدها غير متطابقين");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName: formData.userName,
          email: formData.email,
          password: formData.password,
        }),
      });

      if (response.ok) {
        alert("تم إنشاء الحساب بنجاح");
        navigate("/signin");
      } else {
        alert("حصل خطأ");
      }
    } catch (error) {
      console.error(error);
      alert("مشكلة في الشبكة");
    }
  };

  // ✅ Google Login
  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const res = await fetch(`${BASE_URL}/api/auth/google-login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: credentialResponse.credential,
        }),
      });

      if (res.ok) {
        navigate("/");
      } else {
        alert("فشل تسجيل الدخول بجوجل");
      }
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ Facebook Login
  const handleFacebookLogin = () => {
    if (!window.FB) {
      alert("Facebook SDK not loaded");
      return;
    }

    window.FB.login(async function (response) {
      if (response.authResponse) {
        try {
          await fetch(`${BASE_URL}/facebook-login`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              token: response.authResponse.accessToken,
            }),
          });

          navigate("/");
        } catch (err) {
          console.log(err);
        }
      }
    });
  };

  return (
    <div className={styles.signuppage}>
      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.logo}>
          <img src="/image/logo/Logo.png" alt="Cranio ai" />
          <h4>Cranio ai</h4>
          <p>يساعدك علي متابعة جلسات العلاج وتقييم حالتك بسهوله</p>
        </div>

        {/* Form */}
        <div className={styles.data}>
          <form onSubmit={handleSubmit}>
            <label>الأسم بالكامل</label>
            <input type="text" id="userName" onChange={handleChange} />

            <label>البريد الألكتروني</label>
            <input type="email" id="email" onChange={handleChange} />

            <label>كلمة المرور</label>
            <input type="password" id="password" onChange={handleChange} />

            <label>تأكيد كلمة المرور</label>
            <input
              type="password"
              id="confirmPassword"
              onChange={handleChange}
            />

            <button type="submit">إنشاء حساب جديد</button>
          </form>
        </div>

        {/* Social Login */}
        <div className={styles.icons}>
          <img
            src="/image/buttons/facebook.png"
            alt="facebook"
            onClick={handleFacebookLogin}
            style={{ cursor: "pointer" }}
          />

          <GoogleLogin
            onSuccess={handleGoogleLogin}
            onError={() => console.log("Google Login Failed")}
          />
        </div>

        {/* Redirect */}
        <p className={styles.account}>
          لديك حساب بالفعل؟ <NavLink to="/signin">تسجيل الدخول</NavLink>
        </p>
      </div>
    </div>
  );
};

export default Signup;
