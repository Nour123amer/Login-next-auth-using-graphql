import { InMemoryCache } from "@apollo/client";
import { ApolloClient, ApolloLink, HttpLink } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";


const httpLink = new HttpLink({
    uri:process.env.NEXT_PUBLIC_GRAPHQL_URL,
    credentials : "include"
});


export const getAccessToken = (): string|null =>{
    if(typeof window === "undefined") return null;
    return localStorage.getItem("accessToken");
    
}

export const setAccessToken = (token:string): void =>{
   if(typeof window === "undefined") return ;
    localStorage.setItem("accessToken", token)
}


const authLink = setContext((_, {headers})=>{
  const token = getAccessToken() || null;

  if(!token) return {headers};

  return{
    headers:{
        ...headers,
        Authorization : `Bearer ${token}`
    }
  }
});

const debugLink = new ApolloLink((operation, forward)=>{
    console.log("operation name => ", operation.operationName);
    console.log(" headers ===> ", operation.getContext().headers);
     return forward(operation)

}
)

const defaultOptions = {
    watchQuery: {
        fetchPolicy: "network-only" as const,
        errorPolicy: "all" as const,
        notifyOnNetworkStatusChange: false,
        pollInterval: 0,
    },
    query: {
        fetchPolicy: "network-only" as const,
        errorPolicy: "all" as const,
    },
    mutate: {
        fetchPolicy: "network-only" as const,
        errorPolicy: "all" as const,
    },
};

export const createApolloClient = (accessToken?: string) =>{
    const authLinkWithToken = setContext((_, {headers})=>{
        const token = accessToken || getAccessToken() || null;

        if(!token) return {headers};
        return{
            headers:{
                ...headers,
                Authorization: `Bearer ${token}`
            }
        }

    });

    return new ApolloClient({
        link : ApolloLink.from([
            authLinkWithToken,
            // debugLink,
            httpLink
        ]),
        cache: new InMemoryCache(),
        defaultOptions

    })

}



export const client = new ApolloClient({
    link: ApolloLink.from([
        authLink,
        httpLink
    ]),
    cache: new InMemoryCache(),
    defaultOptions
})