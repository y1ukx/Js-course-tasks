function createRejection(id, reason) {
  return {
    id: id,
    reason: reason,
  };
}
const books = [
  { id: 101, title: "JavaScript", copies: 2 },
  { id: 102, title: "CSS", copies: 0 },
  { id: 103, title: "HTML", copies: 1 },
];

const requests = [103, 101, 103, 999, 102];
function processLoans(books, requests) {
  const updatedBooks = [];

  for (let i = 0; i < books.length; i++) {
    updatedBooks.push({ ...books[i] });
  }

  const borrowed = [];
  const rejected = [];

  for (let i = 0; i < requests.length; i++) {
    let found = null;

    // Search for the requested book
    for (let j = 0; j < updatedBooks.length; j++) {
      if (updatedBooks[j].id === requests[i]) {
        found = updatedBooks[j];
        break;
      }
    }

    if (found === null) {
      rejected.push(createRejection(requests[i], "Not Found"));
    } else if (found.copies === 0) {
      rejected.push(createRejection(requests[i], "Out of Stock"));
    }

    // Book found and copies are available
    else {
      found.copies--;

      borrowed.push(requests[i]);
    }
  }

  return {
    books: updatedBooks,
    borrowed: borrowed,
    rejected: rejected,
  };
}

const result = processLoans(books, requests);

console.log(result);