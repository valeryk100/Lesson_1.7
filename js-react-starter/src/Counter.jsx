export default function Counter() {
    function handleClick() {
        alert('Button clicked!');
    }
    
    return (
        <div>
            <h1>Counter</h1>
            <button onClick={handleClick}>Click me</button> 
        </div>
    )

}

