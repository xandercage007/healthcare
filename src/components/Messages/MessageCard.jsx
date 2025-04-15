import React from "react";
import { cn } from "@/lib/utils"; // اگر از کلاس‌نیم ترکیبی استفاده می‌کنی
import moment from "moment";
import { useTranslation } from "react-i18next";

const MessageCard = ({
  sender_name,
  subject,
  body,
  created_at,
  is_read,
  id,
  onClick,
}) => {
  const { t } = useTranslation();
  return (
    <div
      className={cn(
        "p-4 rounded-2xl shadow-[0px_0px_5px_rgba(0,0,0,.2)] mb-4 transition-all",
        is_read
          ? "bg-[var(--bg-white)]"
          : "bg-[var(--secondary-color)] cursor-pointer"
      )}
      onClick={(e) => onClick(id)}
    >
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm font-semibold text-gray-800">{subject}</h2>
        {!is_read && (
          <span className="text-xs text-blue-600 font-bold">
            {t("Labels.New")}
          </span>
        )}
      </div>
      {/* <p className="text-gray-600 text-sm mb-2">{body}</p>
       */}
      <div
        className="text-gray-600 text-sm mb-2 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: body }}
      />
      <div className="flex justify-between text-xs text-gray-500">
        <span>{sender_name}</span>
        <span>{moment(created_at).format("YYYY-MM-DD")}</span>
      </div>
    </div>
  );
};

export default MessageCard;
