import "./styles.css";
import { useState, useEffect, createContext, useContext } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import axios from "axios";
//creating custom hooks
const useName = (input) => {
  const [val, setVal] = useState(input);
  const changeValue = (input) => {
    setVal(input);
  };
  return [val, changeValue];
};
//creating context
export const MyContext = createContext({});
export default function App() {
  const [formValues, setFormValues] = useState({});
  const [val, changeValue] = useName(10);
  console.log(val);
  //api calls
  useEffect(() => {
    const api = "https://jsonplaceholder.typicode.com/posts";
    async function getPosts() {
      const posts = await axios.get(api);
      console.log(posts);
    }
    getPosts();
    const postData = async () => {
      const res = await axios.post(api, {
        id: 101,
        title: "foo",
        body: "bar",
        userId: 1,
      });
      console.log("res", res);
    };
    postData();
  }, []);
  const handleOnSubmit = (e) => {
    e.preventDefault();
    console.log(formValues);
    changeValue(20);
  };
  const handleInput = (name, val) => {
    setFormValues({
      ...formValues,
      [name]: val,
    });
  };
  return (
    <MyContext.Provider value={{ name: "raviteja" }}>
      <div className="App">
        <form onSubmit={handleOnSubmit}>
          firstname:{" "}
          <input
            type="text"
            name="name"
            id=""
            onChange={(e) => handleInput("firstName", e.target.value)}
          />
          lastName:{" "}
          <input
            type="text"
            name="lastname"
            id=""
            onChange={(e) => handleInput("lastName", e.target.value)}
          />
          <button>submit</button>
        </form>

        <RoutingComponent />
      </div>
    </MyContext.Provider>
  );
}
function Home() {
  return <h2>Home</h2>;
}
function About() {
  return <h2>About</h2>;
}
export function RoutingComponent() {
  const contextValue = useContext(MyContext);
  console.log("contextValue", contextValue);
  return (
    <div>
      <BrowserRouter>
        <Link to="/home">Home </Link>
        <Link to="/about">about </Link>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
      //like below we can create routes wherever it is needed
      <BrowserRouter>
        <Link to="/home">Home </Link>
        <Link to="/about">about </Link>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
