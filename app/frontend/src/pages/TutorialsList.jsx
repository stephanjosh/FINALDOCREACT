//search bar to filter the title, lists tutorials,shows selected tutorials, provides a filters
import { useState, useEffect } from "react";
import TutorialService from "../services/tutorial.service";
import { Link } from "react-router-dom";

function TutorialsList(){
    const [tutorials, setTutorials] = useState([]);
    const [currentTutorial, setCurrentTutorial] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [searchTitle, setSearchTitle] = useState("");

    useEffect(() =>{
        // retrieveTutorials();
    }, []);

    const onChangeSearchTitle = () =>{
        TutorialService.getAll()
        .then((response) =>{
            setTutorials(response.data)
            console.log(response.data)
        })
        .catch((e) =>{
            console.log(e)
        });
    };

    // const refreshList = ()=>{
    //     retrieveTutorials();
    //     setCurrentTutorial(null);
    //     setCurrentIndex(index)
    // };

    // const removeAllTutorials =() =>{
    //     TutorialService.removeAll()
    //     .then((response) =>{
    //         //the data here is actually a response body from the axios response
    //         console.log(response.data)
    //         refreshList()
    //     })
    //     .catch((e) =>{
    //         console.log(e)
    //     });
    // };

    const findByTitle = () =>{
        TutorialService.findByTitle(searchTitle)
        .then((response) =>{
            setTutorials(response.data);
            setCurrentTutorial(null)
            setCurrentIndex(-1)
            console.log(response.data)
        })
        .catch((e) =>{
            console.log(e)
        })
    }
    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* LEFT COLUMN : SEARCH + LIST */}
            <div className="flex-1">
                <div className="flex mb-4">
                    <input
                    type="text"
                    className="border border-gray-300 rounded-l px-2 py-1 w-full"
                    placeholder="Search by title"
                    value={searchTitle}
                    onChange={onChangeSearchTitle}
                    />
                    <button
                    className="bg-blue-500 text-white px-4 py-1 rounded-r"
                    onClick={findByTitle}
                    >Search</button>
                </div>
            </div>
        </div>
    )
}