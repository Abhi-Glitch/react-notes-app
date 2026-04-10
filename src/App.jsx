import React, { useState } from "react";
import { useRef } from "react";
import { CircleX } from "lucide-react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const [titleTouched, setTitleTouched] = useState(false);
  const [detailsTouched, setDetailsTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [titleShake, setTitleShake] = useState(false);
  const [detailsShake, setDetailsShake] = useState(false);

  const [isTyping, setIsTyping] = useState(false);
  const [typingField, setTypingField] = useState(null);

  const typingTimer = useRef(null);

  const handleTyping = (field) => {
    setTypingField(field);

    if (typingTimer.current) {
      clearTimeout(typingTimer.current);
    }
    typingTimer.current = setTimeout(() => {
      setTypingField(null);
    }, 800);
  };

  const submitHandler = (e) => {
    e.preventDefault();

    const isTitleEmpty = title.trim() === "";
    const isDetailsEmpty = details.trim() === "";

    setSubmitted(true);

    if (isTitleEmpty || isDetailsEmpty) {
      setTitleShake(false);
      setDetailsShake(false);
      setTimeout(() => {
        if (isTitleEmpty) setTitleShake(true);
        if (isDetailsEmpty) setDetailsShake(true);
        setTimeout(() => {
          setTitleShake(false);
          setDetailsShake(false);
        }, 300);
      }, 10);

      return;
    }

    const copyTask = [...task];

    copyTask.push({ title, details });

    setTask(copyTask);

    setTitle("");
    setDetails("");
    setSubmitted(false);
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  return (
    <div className="h-screen overflow-y-hidden bg-black text-white">
      <h2 className="text-2xl font-semibold mb-1 text-center text-gray-300 pt-4 underline">
        ADD NOTE
      </h2>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex justify-between items-start pt-4 pb-4 pl-10 border-b-2"
      >
        <div className="flex flex-col items-start w-3/4 gap-4">
          <input
            className={`px-5 py-2 w-full border-2 rounded outline-none font-semibold text-lg transition-colors duration-200 ${submitted && title.trim() === "" ? "border-red-400" : typingField === "title" ? "border-green-400" : "border-gray-300"} ${titleShake ? "shake" : ""}`}
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              handleTyping("title");
            }}
          />
          <textarea
            className={`px-5 py-2 w-full h-34 border-2 rounded outline-none font-normal text-base transition-colors duration-200 ${submitted && details.trim() === "" ? "border-red-400" : typingField === "details" ? "border-green-400" : "border-gray-300"} ${detailsShake ? "shake" : ""}`}
            placeholder="Enter note details"
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
              handleTyping("details");
            }}
          />

          {submitted && title.trim() === "" && (
            <p className="text-red-400 text-sm mb-1">Please enter a title..</p>
          )}
          {submitted && details.trim() === "" && (
            <p className="text-red-400 text-sm mb-1">
              Please add some details..
            </p>
          )}

          <button
            type="submit"
            className={`px-5 py-2 w-full bg-white text-black rounded outline-none font-medium transition${title.trim() === "" && details.trim() === "" ? "bg-gray-400 cursor-not-allowed" : "bg-white text-black active:scale-95"}`}
          >
            {typingField ? "Typing...." : "Create note"}
          </button>
        </div>
        <img
          className="md:h-64 h-54 "
          src="https://cdni.iconscout.com/illustration/premium/thumb/taking-notes-on-paper-illustration-svg-download-png-6868598.png"
          alt=""
        />
      </form>
      <h2 className="text-2xl font-semibold mb-1 text-center text-gray-300 mt-3 underline">
        RECENT NOTES
      </h2>
      <div className="flex flex-wrap items-start justify-start px-10 py-1 gap-6 max-h-62.5 overflow-y-auto no-scrollbar">
        {task.map(function (elem, idx) {
          return (
            <div
              key={idx}
              className="relative h-60 w-48 rounded-xl text-black py-10 px-4 bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] bg-contain bg-center bg-no-repeat"
            >
              <h2
                onClick={() => {
                  deleteNote(idx);
                }}
                className="absolute top-10 right-3 rounded-full bg-red-600 text-white cursor-pointer active:scale-75"
              >
                <CircleX size={20} />
              </h2>
              <h3 className="leading-tight text-lg font-bold mt-3 text-center">
                {elem.title}
              </h3>
              <p className="mt-3 leading-tight text-xs font-semibold text-gray-700 text-center whitespace-pre-line">
                {elem.details}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
