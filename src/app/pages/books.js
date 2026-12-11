export const READ = [
  { title: "The Giver", author: "Lois Lowry", rating: 6.5 },
  { title: "Tender Is the Flesh", author: "Agustina Bazterrica", rating: 7 },
  { title: "The Outsiders", author: "S. E. Hinton", rating: 8 },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", rating: 3 },
  { title: "The Kite Runner", author: "Khaled Hosseini", rating: 8 },
  { title: "Animal Farm", author: "George Orwell", rating: -1 },
  { title: "Lord of the Flies", author: "William Golding", rating: 6 },
  { title: "The Glass Castle", author: "Jeannette Walls", rating: 8.5 },
  { title: "No Longer Human", author: "Osamu Dazai", rating: 7 },
  { title: "The Beginning After The End", author: "TurtleMe", rating: 9 },
];

export const SHELF = [
  { title: "Computer Systems: A Programmer's Perspective", author: "Randal E. Bryant & David R. O'Hallaron" },
  { title: "Operating Systems: Three Easy Pieces", author: "Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau" },
  { title: "The Linux Programming Interface", author: "Michael Kerrisk" },
  { title: "Structure and Interpretation of Computer Programs", author: "Harold Abelson & Gerald Jay Sussman" },
  { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann" },
  { title: "Distributed Systems", author: "Maarten van Steen & Andrew S. Tanenbaum" },
  { title: "System Design Interview, Vol. 1", author: "Alex Xu" },
  { title: "System Design Interview, Vol. 2", author: "Alex Xu & Sahn Lam" },
  { title: "Making Embedded Systems", author: "Elecia White" },
  { title: "Programming with C++20", author: "Andreas Fertig" },
  { title: "C++ Concurrency in Action", author: "Anthony Williams" },
  { title: "C++ Software Design", author: "Klaus Iglberger" },
  { title: "The Art of Writing Efficient Programs", author: "Fedor G. Pikus" },
  { title: "Design Patterns", author: "Erich Gamma, Richard Helm, Ralph Johnson & John Vlissides" },
  { title: "Clean Code", author: "Robert C. Martin" },
  { title: "Clean Architecture", author: "Robert C. Martin" },
  { title: "Elements of Programming Interviews", author: "Adnan Aziz, Tsung-Hsien Lee & Amit Prakash" },
  { title: "AI Engineering", author: "Chip Huyen" },
  { title: "AI Systems Performance Engineering", author: "Chris Fregly" },
  { title: "Hands-On Machine Learning with Scikit-Learn and PyTorch", author: "Aurélien Géron" },
  { title: "Chip War", author: "Chris Miller" },
  { title: "The Intelligent Investor", author: "Benjamin Graham" },
  { title: "One Up On Wall Street", author: "Peter Lynch" },
  { title: "A Random Walk Down Wall Street", author: "Burton G. Malkiel" },
  { title: "Reminiscences of a Stock Operator", author: "Edwin Lefèvre" },
];

const fromShelf = (title) => {
  const book = SHELF.find((b) => b.title === title);
  if (!book) throw new Error(`Currently reading "${title}" is not on the technical shelf`);
  return book;
};

export const CURRENTLY_READING = [
  { title: "A Little Life", author: "Hanya Yanagihara" },
  fromShelf("Operating Systems: Three Easy Pieces"),
  fromShelf("System Design Interview, Vol. 1"),
  fromShelf("Computer Systems: A Programmer's Perspective"),
  fromShelf("Making Embedded Systems"),
];

const BookGroup = ({ label, children }) => (
  <div className="book-group">
    <h3 className="book-group-label">{label}</h3>
    <div className="book-list">{children}</div>
  </div>
);

const BookRow = ({ book }) => (
  <div className="book-row">
    <div>
      <p className="book-title">{book.title}</p>
      <p className="book-author">{book.author}</p>
    </div>
    {book.rating !== undefined && <span className="book-rating">{book.rating}/10</span>}
  </div>
);

const Books = () => (
  <div className="books">
    <BookGroup label="Currently reading">
      {CURRENTLY_READING.map((b) => <BookRow key={b.title} book={b} />)}
    </BookGroup>

    <BookGroup label="Read">
      {READ.map((b) => <BookRow key={b.title} book={b} />)}
    </BookGroup>

    <BookGroup label="Technical shelf">
      {SHELF.map((b) => <BookRow key={b.title} book={b} />)}
    </BookGroup>
  </div>
);

export default Books;
