const CounterUl = ({ number, inc, dec }) => {
    return (
        <div className="text-center p-3 bg-info bg-opacity-10 border border-info  rounded-end m-5 p-5">
            <div className="h3">Counter</div>

            <button className="btn btn-outline-info " onClick={inc}>+</button>
           
            <span className={number > 0 ? "h3  m-3" : "text-danger"} style={number == 0 ? { color: "red h3" } : {}}>{number}</span>
            
            <button className="btn btn-outline-dark " disabled={number == 0} onClick={dec}>-</button>
        </div>
    )
}

export default CounterUl