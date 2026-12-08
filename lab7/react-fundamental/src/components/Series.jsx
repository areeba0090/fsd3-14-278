export default function Series(args){
  return (
    <>
    <h1>{args.name}</h1>
    <img src={args.watchURL} alt={args.name} style={{height:"100px",width:"75px"}}/>
    <h2>Rs.{args.ott}</h2>
    <h3>Author {args.director}</h3>
    </>
  );
}