import './App.css'
export default function Header() {
  return (
    <>
      <h1 className='heading'>MY TO-DO LIST </h1>
      <h3 className='heading'>Organize Your daily task</h3>
      <div className='headerpara'>
        <p className="hp ">
        Total Task <span className='fl' style={{color:'blue'}}>4</span>{" "}
      </p>
      <p className="hp fl">
        Completed <span  className='fl' style={{color:'#16A34A'}}>1</span>{" "}
      </p>
      <p className="hp fl">
        Pending <span  className='fl' style={{color:'orange'}}>3</span>{" "}
      </p>
      </div>
      
    </>
  );
}
