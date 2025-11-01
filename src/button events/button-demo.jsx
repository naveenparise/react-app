
 export  function ButtonDemo(){
    function handelDoubleClick(){
        window.open('m1.png',  'mobile', 'width=400 height=400');
    }

    function handelContextMenu(){
        document.onContextMenu=function(){
            alert("right click is not allowed")
            return false;
        }

    }

    return(
        <div onContextMenu={handelContextMenu}>
            <h4>Button Event</h4>
            <img onDoubleClick={handelDoubleClick} src="m1.png" width="150" height="150"/>
            <p>double click to view large image</p>
        </div>
    )
 }
