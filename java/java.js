//JaVaScript Function that hides the Contents on Screen Allowing user towatch Background Video
//Runs Function When Website LOads
document.addEventListener("DOMContentLoaded", function () {
    //CReates and sets the style For the BTN
    const btn = document.createElement("button");
    btn.innerText = "Hide Page";
    btn.style.position = "absolute";
    btn.style.width = "6vw";
    btn.style.top = "2vh";
    btn.style.right = "8vw";
    btn.style.padding = "10px 15px";
    btn.style.zIndex = "1";
    btn.style.background = "#222";
    btn.style.color = "#fff";
    btn.style.border = "none";
    btn.style.borderRadius = "5px";
    btn.style.cursor = "pointer";

    //Adds BTN to the PAge
    document.body.appendChild(btn);
    
    let contentHidden = false;

    //GEts Element ID Of Main Tag
    const main = document.getElementById("main");

    //The Fun Bit
    //Shows the page if COntent is visable
    //Else Hides page
    btn.addEventListener("click", function () {
      if (!main) return;

      if (contentHidden) {
        //Show Page
        main.classList.remove("hidden");
      } else {
        //Hide Page
        main.classList.add("hidden");
      }

      //Switchs TRue False State
      contentHidden = !contentHidden;
      //Switchs BTN TExt
      btn.innerText = contentHidden ? "Show Page" : "Hide Page";
    });
});
