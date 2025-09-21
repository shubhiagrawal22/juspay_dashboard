import { Cross, X } from "lucide-react";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleNotification } from "../utils/dashboardSlice";

const notifications = [
  { icon: "🛠️", text: "You have a bug that needs...", time: "Just now" },
  { icon: "👤", text: "New user registered", time: "59 minutes ago" },
  { icon: "🛠️", text: "You have a bug that needs...", time: "12 hours ago" },
  { icon: "📡", text: "Andil Lane subscribed to you", time: "Today, 11:59 AM" },
];

const activities = [
  {
    avatar: "https://i.pravatar.cc/30?img=1",
    text: "You have a bug that needs...",
    time: "Just now",
  },
  {
    avatar: "https://i.pravatar.cc/30?img=2",
    text: "Released a new version",
    time: "59 minutes ago",
  },
  {
    avatar: "https://i.pravatar.cc/30?img=3",
    text: "Submitted a bug",
    time: "12 hours ago",
  },
  {
    avatar: "https://i.pravatar.cc/30?img=4",
    text: "Modified A data in Page X",
    time: "Today, 11:59 AM",
  },
  {
    avatar: "https://i.pravatar.cc/30?img=5",
    text: "Deleted a page in Project X",
    time: "Feb 2, 2023",
  },
];

const contacts = [
  { avatar: "https://i.pravatar.cc/30?img=6", name: "Natali Craig" },
  { avatar: "https://i.pravatar.cc/30?img=7", name: "Drew Cano" },
  { avatar: "https://i.pravatar.cc/30?img=8", name: "Orlando Diggs" },
  { avatar: "https://i.pravatar.cc/30?img=9", name: "Andil Lane" },
  { avatar: "https://i.pravatar.cc/30?img=10", name: "Kate Morrison" },
  { avatar: "https://i.pravatar.cc/30?img=11", name: "Koray Okumus" },
];

const Notifications = () => {
  const dispatch = useDispatch();
  const { notificationToggle } = useSelector((state) => state.dashboard);

  return (
    <aside
      className={`bg-white h-screen overflow-y-auto shadow-lg fixed top-0 right-0 transition-all duration-300 
      ${notificationToggle ? "w-72 p-4" : "w-0 p-0 overflow-hidden"}`}
    >
      <div>
        <h3 className="text-gray-900 font-semibold mb-2 flex justify-between items-center">
          <span>Notifications</span>
          <span className="cursor-pointer">
            <X size={14} onClick={() => dispatch(toggleNotification())} />
          </span>
        </h3>
        <ul className="space-y-2">
          {notifications.map((item, idx) => (
            <li key={idx} className="flex items-start space-x-3">
              <div className="text-xl">{item.icon}</div>
              <div>
                <p className="text-sm text-gray-800 ">{item.text}</p>
                <p className="text-xs text-gray-500">{item.time}</p>
              </div>
            </li>
          ))}
        </ul>

        <h3 className="text-gray-900 font-semibold mt-6 mb-2">Activities</h3>
        <ul className="space-y-2">
          {activities.map((item, idx) => (
            <li key={idx} className="flex items-start space-x-3">
              <img
                src={item.avatar}
                alt=""
                className="w-8 h-8 rounded-full object-cover"
              />
              <div>
                <p className="text-sm text-gray-800 ">{item.text}</p>
                <p className="text-xs text-gray-500">{item.time}</p>
              </div>
            </li>
          ))}
        </ul>

        <h3 className="text-gray-900 font-semibold mt-6 mb-2">Contacts</h3>
        <ul className="space-y-2">
          {contacts.map((item, idx) => (
            <li key={idx} className="flex items-center space-x-3">
              <img
                src={item.avatar}
                alt=""
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-sm text-gray-800 ">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Notifications;
