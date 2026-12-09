import { useState } from "react";

export default function Form() {

    const [tytul, setTytul] = useState("")
    const [rodzaj, setRodzaj] = useState("")


      function dodajFilm(e){
        e.preventDefault()

        console.log("tytul " + tytul, "rodzaj "+  rodzaj)
      }


    


    return (
        <div className="container mt-4">

            <form onSubmit={dodajFilm}>  
            <h4>Tytuł filmu</h4>
            <input type="text" className="form-control mb-3"  value={tytul}
             onChange={(e) => setTytul(e.target.value)} />

            <h4>Rodzaj</h4>
            <select className="form-select mb-3"
            value={rodzaj}
            onChange={(e) => setRodzaj(e.target.value)}
            >
                <option value=""></option>
                <option value="1">Komedia</option>
                <option value="2">Obyczajowy</option>
                <option value="3">Sensacyjny</option>
                <option value="4">Horror</option>
            </select>

            <button type="submit" className="btn btn-primary">Dodaj</button>

             </form>
         
        </div>
           
    );
}