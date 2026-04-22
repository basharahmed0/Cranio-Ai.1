import React, { useEffect, useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import "./Signin.css";
import BASE_URL from "./api";

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!email || !password) {
      alert("من فضلك املأ كل الحقول");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/api/Auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      console.log("LOGIN RESPONSE:", data);

      console.log("LOGIN RESPONSE:", data); // 🔥 مهم جدًا

      if (!response.ok) {
        throw new Error(data?.message || "Login failed");
      }

      // 🔥 أهم سطر
      localStorage.setItem("token", data.accessToken);

      alert("تم تسجيل الدخول بنجاح");

      // 👇 خليه يروح training مش /
      navigate("/training");
    } catch (error) {
      alert(error.message || "هناك مشكلة في الاتصال");
      console.error(error);
    }
  };
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/training");
    }
  }, []);
  return (
    <div className="signin-page">
      <div className="signin-Container">
        <div className="Logo">
          <img src="/image/logo/Logo.png" alt="Cranio ai" />
          <h4>Cranio ai</h4>
          <p>يساعدك علي متابعة جلسات العلاج وتقييم حالتك بسهوله</p>
        </div>
        <div className="Data">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
          >
            <label htmlFor="email">البريد الألكتروني</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label htmlFor="password">كلمة المرور</label>
            <div className="showpassword">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <img
                src={
                  showPassword
                    ? "/image/buttons/hide.png"
                    : "/image/buttons/show.png"
                }
                alt="toggle password"
                className="eyeIcon"
                onClick={() => setShowPassword(!showPassword)}
              />
            </div>

            <a href="#" className="forgot">
              هل نسيت كلمة المرور؟
            </a>

            <button type="submit">تسجيل دخول</button>
          </form>
        </div>

        <div className="icons">
          <a href="">
            <img src="/image/buttons/twiter.png" alt="twiter" />
            <img src="/image/buttons/facebook.png" alt="facebook" />
            <img src="/image/buttons/gmail.png" alt="gmail" />
          </a>
        </div>

        <p className="account-signin">
          ليس لديك حساب بالفعل؟ <NavLink to="/signup">انشاء حساب</NavLink>
        </p>
      </div>
    </div>
  );
};

export default Signin;
