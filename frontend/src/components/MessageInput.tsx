import React, { useRef, useState } from "react";

function MessageInput() {
  const [text, setText] = useState("");
  const [img, setImg] = useState(null);
  const fileInputRef = useRef(0);

  return <div>MessageInput</div>;
}

export default MessageInput;
