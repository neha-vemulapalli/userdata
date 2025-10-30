//all queries and mutations as template strings

//Query: Fetch all users with ID, name, email, and phone
export const GET_USERS = `
query { 
  users { 
    id 
    name 
    email 
    phone 
    }
}`;

//Mutation: create a user
export const CREATE_USER = `
mutation($input: UserInput!){
  createUser(input:$input){ 
    id 
    name 
    email 
    phone 
  }
}
`;

//Mutation: update user by ID
export const UPDATE_USER = `
mutation($id: ID!, $input: UserInput!){
  updateUser(id:$id,input:$input){ 
    id 
    name 
    email 
    phone 
  }
}
`;

//Mutation: delete user by ID
export const DELETE_USER = `
mutation($id: ID!){
  deleteUser(id:$id)
}`;