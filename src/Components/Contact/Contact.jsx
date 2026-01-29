import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

const Contact = () => {
  const [title, setTitle] = useState([]);
  const [showContact, setShowContact] = useState("");
  const [contactList, setContactList] = useState([]);
  const navigate = useNavigate();

  const getAllContace = async () => {
    const res = await fetch(`http://localhost:3000/contact`);
    const data = await res.json();
    // console.log(data, "data");
    setContactList(data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getAllContace();
  }, [setContactList]);

  const submitHandlar = async (e) => {
    e.preventDefault();
    const newContact = {
      title: title,
      discription: showContact,
    };
    await fetch(`http://localhost:3000/contact`, {
      method: "POST",
      body: JSON.stringify(newContact),
      headers: {
        "Content-type": "application/json",
      },
    });
    getAllContace();
    setTitle("");
    setShowContact("");
  };

  const handelDelete = async (contact) => {
    await fetch(`http://localhost:3000/contact/${contact.id}`, {
      method: "DELETE",
    });
    getAllContace();
  };

  return (
    <>
      <form onSubmit={submitHandlar}>
        <input
          type="text"
          placeholder="Type Title"
          className="input"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <div>
          <textarea
            className="textarea h-26 mt-2"
            placeholder="Type Discription..."
            required
            value={showContact}
            onChange={(e) => setShowContact(e.target.value)}
          ></textarea>
        </div>
        <div className="m-6 ">
          <button className="px-4 py-2 bg-blue-600 text-white rounded mr-4">
            Submit
          </button>
          <button
            onClick={() => navigate("/add-new")}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Add New
          </button>
        </div>
      </form>
      {contactList.map((contact) => (
        <li key={contact.id} className="flex justify-between items-center p-3">
          <h1>{contact.title.slice(0, 20)}</h1>
          <p>{contact.discription.slice(0, 50)}</p>
          <button
            onClick={() => handelDelete(contact)}
            className="btn bg-red-500 hover:bg-red-800"
          >
            Delete
          </button>
        </li>
      ))}
    </>
  );
};

export default Contact;
