import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    const buttons = document.querySelectorAll("button");
    console.log("before for loop", i);

    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        console.log("Clicked index:", i);
      });
    }
    console.log("after for loop", i);
  }, []);

  return (
    <div>
      <button>a</button>
      <button>b</button>
      <button>c</button>
      <button>d</button>
      <button>e</button>
    </div>
  );
}
