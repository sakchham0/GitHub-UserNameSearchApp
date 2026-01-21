import "../styles/components.css";

function AlbumCard ({user}){

    return (
        <>
        
        <div className="cointainerAC">
            <img src={user.avatar_url}/>
            <p className="title"> {user.login} </p> 
            <p className="date"> {user.created_at.split("-")[0]}</p>
            <p className="songs"> {user.user_view_type}</p>
        </div>
        
        </>
    )

} 


export default AlbumCard;