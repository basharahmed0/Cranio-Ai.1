import React, { useState } from "react";
import "./Profile.css";



const Profile = () => {
  const [activeMenu, setActiveMenu] = useState("account");

  const stats = [
    { value: "4.8", label: "تقييمك" },
    { value: "15", label: "يوم متتالي" },
    { value: "95%", label: "معدل الإنجاز" },
    { value: "28", label: "تمرينة مكتملة" },
  ];

  const accountSettings = [
    { id: 1, label: "البيانات الشخصية" },
    { id: 2, label: "الاشعارات" },
    { id: 3, label: "الخصوصية" },
  ];

  const supportOptions = [
    { id: 1, label: "اتصل بنا" },
    { id: 2, label: "الأسئلة الشائعة" },
    { id: 3, label: "عن التطبيق" },
  ];

  return (
    <div className="user-profile" dir="rtl">
      {/* Header */}
     

      {/* Main Content */}
      <div className="profile-container">
        {/* Profile Section */}
        <div className="profile-section">
          {/* Avatar */}
          <div className="profile-avatar">
            <div className="avatar-circle">
              <img src="./image/loading/Container.png" alt="" />
            </div>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-box">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings Section */}
        <div className="settings-section">
          {/* Account Settings */}
          <div className="settings-group">
            <h3 className="settings-title">إعدادات الحساب</h3>
            <div className="menu-list">
              {accountSettings.map((item) => (
                <button
                  key={item.id}
                  className={`menu-item ${activeMenu === `account-${item.id}` ? "active" : ""}`}
                  onClick={() => setActiveMenu(`account-${item.id}`)}
                >
                  <span className="menu-icon">›</span>
                  <span className="menu-label">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Support & Help */}
          <div className="settings-group">
            <h3 className="settings-title">الدعم والمساعدة</h3>
            <div className="menu-list">
              {supportOptions.map((item) => (
                <button
                  key={item.id}
                  className={`menu-item ${activeMenu === `support-${item.id}` ? "active" : ""}`}
                  onClick={() => setActiveMenu(`support-${item.id}`)}
                >
                  <span className="menu-icon">›</span>
                  <span className="menu-label">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Logout Button */}
          <button className="logout-button">تسجيل الخروج <img src="./image/loading/svg.png" alt="" /></button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
