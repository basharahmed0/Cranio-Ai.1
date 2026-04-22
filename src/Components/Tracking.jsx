import React from "react";
import "./tracking.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "جلسة 1", value: 40 },
  { name: "جلسة 2", value: 55 },
  { name: "جلسة 3", value: 68 },
  { name: "جلسة 4", value: 78 },
  { name: "جلسة 5", value: 85 },
  { name: "جلسة 6", value: 91 },
];

const sessions = [
  { name: "جلسة 1", value: 40, change: "+40%" },
  { name: "جلسة 2", value: 55, change: "+15%" },
  { name: "جلسة 3", value: 68, change: "+13%" },
  { name: "جلسة 4", value: 78, change: "+10%" },
  { name: "جلسة 5", value: 85, change: "+7%" },
  { name: "جلسة 6", value: 91, change: "+6%" },
];

const Tracking = () => {
  return (
    <>
      <div className="fulltracking">
        <div className="tracking-container">
          <div className="progress-tracking">
            <h1>التقدم</h1>
            <p>تابع تحسنك عبر الجلسات العلاجية</p>
          </div>
          <div className="statsics">
            <div className="stat">
              <ul>
                <li>
                  91% <span>التحسن الحالي</span>
                </li>
                <li>
                  4 <span>يوم متبقي</span>
                </li>
                <li>
                  6 <span>جلسات مكتملة</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="graph">
            <div className="title">
              <h2>منحنى التحسن</h2>
            </div>
            <LineChart width={784} height={300} data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#6C63FF" />
            </LineChart>
            <div className="info">
              <p>
                بمعدل تحسن<span>10.2%</span> لكل جلسة، من المتوقع الوصول لـ{" "}
                <span>100%</span> خلال <span>2يوم</span>
              </p>
            </div>
          </div>

          <div className="details-session">
            <h2>تفاصيل الجلسات</h2>

            {sessions.map((session, index) => (
              <div className="session-row" key={index}>
                {/* نسبة التحسن */}
                <div className="change">{session.change}</div>

                {/* البار */}
                <div className="bar-container">
                  <div className="bar" style={{ width: `${session.value}%` }}>
                    {session.value}%
                  </div>
                </div>

                {/* اسم الجلسة */}
                <div className="session-name">{session.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Tracking;
