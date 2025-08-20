import clsx from "clsx"

export default function Status (props) {
const style = clsx ({
   sectionFirst: props.wonGame,
   sectionSecond : props.lostGames,
   sectionThird : props.fareWell
})

    return ( 
        <section className={style}
        aria-live="polite" role="status"
       style={{visibility: props.wonGame || props.lostGames || props.fareWell ? "visible" : "hidden",
        minHeight:"100px"
       }}
        > 
        {props.wonGame ? ( 
            <>
            <h2 className="second">You Win!</h2>
            <p className="third">Well done! 🎉</p>
             </>
):props.lostGames ? (
 <>
            <h2 className="second">Game Over</h2>
            <p className="third">You had better started learning assembly 😭</p>
             </>
):props.fareWell ? (
 <>
            <p className="fourth">{props.fareWell}</p>
             </>

):null}


        </section> 
   
    
    
   
    )
}