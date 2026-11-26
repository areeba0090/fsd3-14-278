import React from 'react'
// Function must return single element
//<> </>:fragement can be used to group multiple element
// component: any js function returns HTML directly
// component can be called as HTML tag
// The tag must be closed
// component's first character must be capital
function Hello(args){
  return (
    <>
    <h1>{args.name}</h1>
    <img src={args.imageURL} alt={args.name} style={{height:"100px",width:"75px"}}/>
    <h2>Rs.{args.price}</h2>
    <h3>Author {args.author}</h3>
    </>
  );
}

export default function App() {
  const books=[
  {
    "name": "The Psychology of Money",
    "author": "Morgan Housel",
    "price": 199,
    "rating": 4.6,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg"
  },
  {
    "name": "Atomic Habits",
    "author": "James Clear",
    "price": 399,
    "rating": 4.7,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
  },
  {
    "name": "The Let Them Theory",
    "author": "Mel Robbins",
    "price": 672,
    "rating": 4.6,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9781401971366-L.jpg"
  },
  {
    "name": "The Almanack of Naval Ravikant",
    "author": "Eric Jorgenson",
    "price": 199,
    "rating": 4.7,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9781544514215-L.jpg"
  },
  {
    "name": "Rich Dad Poor Dad",
    "author": "Robert T. Kiyosaki",
    "price": 199,
    "rating": 4.5,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
  },
  {
    "name": "Deep Work",
    "author": "Cal Newport",
    "price": 199,
    "rating": 4.6,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg"
  },
  {
    "name": "The Seven Husbands of Evelyn Hugo",
    "author": "Taylor Jenkins Reid",
    "price": 299,
    "rating": 4.6,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9781501161933-L.jpg"
  },
  {
    "name": "Man's Search for Meaning",
    "author": "Viktor E. Frankl",
    "price": 129,
    "rating": 4.7,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9780807014295-L.jpg"
  },
  {
    "name": "The Immortals of Meluha",
    "author": "Amish Tripathi",
    "price": 350,
    "rating": 4.5,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9789380658742-L.jpg"
  },
  {
    "name": "Harry Potter and the Philosopher's Stone",
    "author": "J.K. Rowling",
    "price": 450,
    "rating": 4.8,
    "imageURL": "https://covers.openlibrary.org/b/isbn/9781408855652-L.jpg"
  }
]
  return (
  <>
  <h1>Hello React</h1>
  <Hello name="Let us C" price="355" author="Yashwant Kanitkar"/>
  <Hello name="Macbeth" price="499" author="Shakespeare"/>
  <Hello {...books[0]}/>     
  {
    books.map((item)=><Hello{...item}/>)
  }                                                                                                                                                                                                                                                        
  </>
  );
}

