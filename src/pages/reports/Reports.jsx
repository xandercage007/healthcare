import React, { useEffect, useState } from "react";
import MessageCard from "../../components/Messages/MessageCard";
import { useGetMessagesMutation, useReadMessageMutation } from "./endpoints";

const Reports = () => {
  const [getMessages] = useGetMessagesMutation();
  const [messages, setMessages] = useState([]);
  const [readMessage] = useReadMessageMutation();
  const [refetch, setRefetch] = useState(false);
  const readMessageHandler = (id) => {
    readMessage({ id, is_read: true }).then((res) => {
      if (res.data.status === 200) {
        setRefetch(!refetch);
      }
    });
  };
  useEffect(() => {
    getMessages().then((res) => {
      setMessages(res.data.data);
    });
  }, [refetch]);
  return (
    <div className="p-4 mx-auto min-h-dvh pt-[6rem]">
      {messages.map((report) => (
        <MessageCard
          key={report.id}
          id={report.id}
          sender_name={report.message.sender_name}
          subject={report.message.subject}
          body={report.message.body}
          created_at={report.message.created_at}
          is_read={report.is_read}
          onClick={readMessageHandler}
        />
      ))}
    </div>
  );
};

export default Reports;
