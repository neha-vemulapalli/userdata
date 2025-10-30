//defines backend GraphQL endpoint URL
//reads URL from environment variable or defaults to localhost
const BACKEND = import.meta.env.VITE_BACKEND_URL || "http://localhost:8080/graphql";

//sends a GraphQL request to the backend
//parameters: query (query or mutation string to send), variables (optional obejct containg query/mutation variables)
export async function graphqlRequest(query, variables = {}) {
  //use Fetch API to send HTTP POST request to backend 
  const res = await fetch(BACKEND, {
    method: "POST",

    //inform server that the request body is JSON
    headers: { 
      "Content-Type": "application/json" 
    },
    //query and variables stringified as JSON for request body
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  //if the repsonse state is not OK or if there are any errors, throw an error
  if (!res.ok || json.errors) {
    throw new Error(json.errors ? JSON.stringify(json.errors) : res.statusText);
  }
  //contains query/mutation results 
  return json.data;
}